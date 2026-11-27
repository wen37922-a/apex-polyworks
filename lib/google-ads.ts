export const rfqConversion = {
  storageKey: "apex-rfq-conversion-pending",
  sentStorageKey: "apex-rfq-conversion-sent",
  lastResultStorageKey: "apex-rfq-conversion-last-result",
  retryIntervalMs: 100,
  readyTimeoutMs: 5000
} as const;

type CleanupStorage = Pick<Storage, "removeItem">;

// Retired keys must stay unreadable to conversion code, even if the browser
// rejects their removal. Future tracking must start with a fresh namespace.
export function discardLegacyRfqConversions(storage?: CleanupStorage) {
  try {
    const targetStorage = storage ?? (typeof window === "undefined" ? undefined : window.sessionStorage);
    if (!targetStorage) {
      return;
    }

    const keys = [
      rfqConversion.storageKey,
      rfqConversion.sentStorageKey,
      rfqConversion.lastResultStorageKey
    ];

    for (const key of keys) {
      try {
        targetStorage.removeItem(key);
      } catch {
        // Try the remaining keys when clearing one record is denied.
      }
    }
  } catch {
    // Some browsers deny access to sessionStorage itself.
  }
}

export function isTrackingDebugSearch(search: string) {
  try {
    const searchParams = new URLSearchParams(search);
    return (
      searchParams.get("tracking_debug") === "1" ||
      searchParams.get("debug_mode") === "1"
    );
  } catch {
    return false;
  }
}

export function getRfqThankYouPath(search: string) {
  return isTrackingDebugSearch(search)
    ? "/thank-you?tracking_debug=1"
    : "/thank-you";
}

// Leave the RFQ acceptance and navigation flow in place while tracking is paused.
export function storePendingRfqConversion({
  storage
}: {
  apiSucceeded: boolean;
  material: string;
  sourcePage: string;
  eventId?: string;
  storage?: CleanupStorage;
}) {
  discardLegacyRfqConversions(storage);
  return null;
}

type QueuePendingResult =
  | { status: "no_pending"; eventId?: never }
  | { status: "in_flight"; eventId: string };

export async function queuePendingRfqConversion(
  { storage }: { storage?: CleanupStorage } = {}
): Promise<QueuePendingResult> {
  discardLegacyRfqConversions(storage);
  return { status: "no_pending" };
}

export type RfqConversionDebugResult = {
  status:
    | "queued"
    | "already_sent"
    | "gtag_timeout"
    | "queue_failed"
    | "no_pending"
    | "invalid_pending";
  eventId: string;
  recordedAt: string;
  ga4Queued: boolean;
  adsQueued: boolean;
  pendingRemoved: boolean;
};

export function getLastRfqConversionDebugResult(
  _storage?: CleanupStorage
): RfqConversionDebugResult | null {
  return null;
}
