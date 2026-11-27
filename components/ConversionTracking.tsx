"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { captureMarketingAttribution } from "@/lib/attribution";
import { discardLegacyRfqConversions } from "@/lib/google-ads";

export function ConversionTracking() {
  const pathname = usePathname();

  useEffect(() => {
    captureMarketingAttribution();
    discardLegacyRfqConversions();
  }, [pathname]);

  useEffect(() => {
    const discardOnRestore = () => discardLegacyRfqConversions();
    window.addEventListener("pageshow", discardOnRestore);
    return () => window.removeEventListener("pageshow", discardOnRestore);
  }, []);

  return null;
}
