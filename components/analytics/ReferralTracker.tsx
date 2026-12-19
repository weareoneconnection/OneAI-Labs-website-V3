"use client";

import { useEffect } from "react";
import { analyticsEvents, trackEvent } from "@/lib/analytics";
import { referralSource } from "@/lib/referral";
import type { Locale } from "@/lib/i18n";

/** Counts visits that arrive from a search engine or an AI assistant. Only the name of the service is
 * sent: never the address the visitor came from, and never what they searched for.
 */
export function ReferralTracker({ locale }: { locale: Locale }) {
  useEffect(() => {
    const source = referralSource(document.referrer, location.search);
    if (!source) return;
    let tries = 0;
    const timer = setInterval(() => {
      if (!window.gtag && ++tries < 20) return;
      clearInterval(timer);
      if (window.gtag) trackEvent(analyticsEvents.searchReferral, { source: source.name, source_type: source.type, locale });
    }, 500);
    return () => clearInterval(timer);
  }, [locale]);
  return null;
}
