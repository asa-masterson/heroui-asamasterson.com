import { useEffect } from "react";

import { gaEvent } from "@/lib/consent";

type EventMeta = {
  [key: string]: string | number | boolean | null | undefined;
};

/**
 * Event names and params are unchanged from the Swetrix setup, so reports in
 * GA4 line up with the old Swetrix custom events. Register `location`,
 * `score`, `rank` as event-scoped custom dimensions in GA4 to report on them.
 */
export function trackCustomEvent(ev: string, meta?: EventMeta) {
  try {
    gaEvent(ev, meta);
  } catch (err) {
    console.warn("[analytics] Failed to track event:", err);
  }
}

export function useTrackPageReadBottom(page: string) {
  useEffect(() => {
    let tracked = false;

    const onScroll = () => {
      if (tracked) {
        return;
      }

      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const viewportHeight = window.innerHeight;
      const pageHeight = document.documentElement.scrollHeight;

      if (scrollTop + viewportHeight >= pageHeight - 24) {
        tracked = true;
        trackCustomEvent(`${page}_funnel_bottom`);
        window.removeEventListener("scroll", onScroll);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [page]);
}
