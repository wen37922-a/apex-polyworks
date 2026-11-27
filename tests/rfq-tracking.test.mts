import assert from "node:assert/strict";
import test from "node:test";
import { getPagePath, inferMaterial } from "../lib/analytics.ts";
import {
  discardLegacyRfqConversions,
  getLastRfqConversionDebugResult,
  getRfqThankYouPath,
  queuePendingRfqConversion,
  rfqConversion,
  storePendingRfqConversion
} from "../lib/google-ads.ts";

const legacyKeys = [
  "apex-rfq-conversion-pending",
  "apex-rfq-conversion-sent",
  "apex-rfq-conversion-last-result"
];
const attributionKey = "apex-marketing-attribution";
const conversionInput = {
  apiSucceeded: true,
  material: "PEEK Rod",
  sourcePage: "/products/peek-rod?tracking_debug=1",
  eventId: "synthetic-rfq-event"
};

class StorageProbe {
  values = new Map<string, string>();
  removed: string[] = [];
  reads = 0;
  writes = 0;
  private readonly failingRemoveKey?: string;

  constructor(failingRemoveKey?: string) {
    this.failingRemoveKey = failingRemoveKey;
  }

  getItem() {
    this.reads += 1;
    throw new Error("Tracking storage was read while paused");
  }

  setItem() {
    this.writes += 1;
    throw new Error("Tracking storage was written while paused");
  }

  removeItem(key: string) {
    this.removed.push(key);
    if (key === this.failingRemoveKey) {
      throw new Error("Storage removal denied");
    }
    this.values.delete(key);
  }
}

function seedLegacyRecords(storage: StorageProbe) {
  storage.values.set(
    rfqConversion.storageKey,
    JSON.stringify({
      pending: true,
      material: conversionInput.material,
      sourcePage: conversionInput.sourcePage,
      submittedAt: "2026-11-25T00:00:00Z",
      eventId: conversionInput.eventId
    })
  );
  storage.values.set(rfqConversion.sentStorageKey, "synthetic-sent-event");
  storage.values.set(rfqConversion.lastResultStorageKey, "{malformed");
  storage.values.set(attributionKey, "unrelated-first-party-attribution");
}

async function withTrackingWindow(
  globals: Record<string, PropertyDescriptor>,
  run: () => void | Promise<void>
) {
  const original = new Map<string, PropertyDescriptor | undefined>();
  try {
    for (const [key, descriptor] of Object.entries(globals)) {
      original.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
      Object.defineProperty(globalThis, key, { configurable: true, ...descriptor });
    }
    await run();
  } finally {
    for (const [key, descriptor] of original) {
      if (descriptor) {
        Object.defineProperty(globalThis, key, descriptor);
      } else {
        Reflect.deleteProperty(globalThis, key);
      }
    }
  }
}

test("debug query parameters are preserved on the thank-you redirect", () => {
  assert.equal(
    getRfqThankYouPath("?tracking_debug=1"),
    "/thank-you?tracking_debug=1"
  );
  assert.equal(
    getRfqThankYouPath("?debug_mode=1"),
    "/thank-you?tracking_debug=1"
  );
  assert.equal(getRfqThankYouPath("?utm_source=google"), "/thank-you");
  assert.equal(getRfqThankYouPath(""), "/thank-you");
});

test("RFQ source page and material inference keep their original behavior", async () => {
  await withTrackingWindow({
    window: {
      value: {
        location: {
          pathname: "/products/peek-rod",
          search: "?utm_source=google"
        }
      }
    }
  }, () => {
    assert.equal(getPagePath(), "/products/peek-rod?utm_source=google");
    assert.equal(getPagePath("/request-a-quote"), "/request-a-quote");
    assert.equal(inferMaterial(getPagePath()), "PEEK Rod");
    assert.equal(inferMaterial("/unmatched"), "not_specified");
  });
});

test("successful and rejected RFQ responses create no conversion record", () => {
  const storage = new StorageProbe();
  for (const input of [
    { ...conversionInput, apiSucceeded: false, material: "" },
    { ...conversionInput, apiSucceeded: false },
    conversionInput
  ]) {
    assert.equal(storePendingRfqConversion({ ...input, storage }), null);
    assert.equal(storage.values.has(rfqConversion.storageKey), false);
  }
  assert.equal(storage.reads, 0);
  assert.equal(storage.writes, 0);
});

test("old pending, sent and debug records are discarded without reading their contents", () => {
  const storage = new StorageProbe();
  seedLegacyRecords(storage);

  discardLegacyRfqConversions(storage);
  assert.deepEqual(storage.removed, legacyKeys);
  assert.deepEqual([...storage.values], [[attributionKey, "unrelated-first-party-attribution"]]);
  assert.equal(storage.reads, 0);
  assert.equal(storage.writes, 0);
});

test("stale pending records never enqueue GA4 or Ads across duplicate mounts", async () => {
  const storage = new StorageProbe();
  seedLegacyRecords(storage);
  const dataLayer: unknown[] = [];
  let gtagCalls = 0;
  const targetWindow = {
    gtag() { gtagCalls += 1; },
    dataLayer
  };

  await withTrackingWindow({ window: { value: targetWindow } }, async () => {
    const results = await Promise.all([
      queuePendingRfqConversion({ storage }),
      queuePendingRfqConversion({ storage }),
      queuePendingRfqConversion({ storage })
    ]);
    assert.deepEqual(results, Array.from({ length: 3 }, () => ({ status: "no_pending" })));
    assert.equal(getLastRfqConversionDebugResult(), null);
  });

  assert.equal(gtagCalls, 0);
  assert.deepEqual(dataLayer, []);
  assert.equal(storage.values.has(rfqConversion.storageKey), false);
  assert.equal(storage.reads, 0);
  assert.equal(storage.writes, 0);
});

test("direct thank-you access creates no Google fallback", async () => {
  const storage = new StorageProbe();
  const targetWindow = {};
  await withTrackingWindow({ window: { value: targetWindow } }, async () => {
    assert.deepEqual(
      await queuePendingRfqConversion({ storage }),
      { status: "no_pending" }
    );
  });
  assert.equal("gtag" in targetWindow, false);
  assert.equal("dataLayer" in targetWindow, false);
  assert.equal(storage.values.size, 0);
});

test("failing to clear one old key does not restore queueing or stop other removals", async () => {
  const storage = new StorageProbe(rfqConversion.storageKey);
  seedLegacyRecords(storage);
  const oldPending = storage.values.get(rfqConversion.storageKey);

  assert.deepEqual(await queuePendingRfqConversion({ storage }), { status: "no_pending" });
  assert.deepEqual(storage.removed, legacyKeys);
  assert.equal(storage.values.get(rfqConversion.storageKey), oldPending);
  assert.equal(storage.values.has(rfqConversion.sentStorageKey), false);
  assert.equal(storage.values.has(rfqConversion.lastResultStorageKey), false);
  assert.equal(storage.reads, 0);
  assert.equal(storage.writes, 0);
});

test("denied sessionStorage access does not break cleanup or RFQ success", async () => {
  const denyingDescriptor = {
    get() { throw new Error("sessionStorage unavailable"); }
  };
  const browserWindow = Object.defineProperty({}, "sessionStorage", denyingDescriptor);

  await withTrackingWindow({
    window: { value: browserWindow },
    sessionStorage: denyingDescriptor
  }, async () => {
    assert.doesNotThrow(() => discardLegacyRfqConversions());
    assert.equal(storePendingRfqConversion(conversionInput), null);
    assert.deepEqual(await queuePendingRfqConversion(), { status: "no_pending" });
    assert.equal(getLastRfqConversionDebugResult(), null);
  });
  assert.equal("gtag" in browserWindow, false);
  assert.equal("dataLayer" in browserWindow, false);
});
