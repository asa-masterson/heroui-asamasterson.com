import { ViteReactSSG } from "vite-react-ssg";

import { routes } from "./App.tsx";
import { initConsent } from "@/lib/consent";
import "@/styles/globals.css";

export const createRoot = ViteReactSSG(
  {
    routes,
    basename: import.meta.env.BASE_URL,
  },
  async ({ isClient }) => {
    if (!isClient) return;

    try {
      const Sentry = await import("@sentry/browser");
      Sentry.init({ dsn: import.meta.env.VITE_GLITCHTIP_DSN });
    } catch (err) {
      console.error("[init] Failed to load Sentry:", err);
    }

    try {
      // Loads GA4 only if the visitor previously clicked "Accept".
      initConsent();
    } catch (err) {
      console.warn("[consent] Failed to initialise analytics:", err);
    }
  },
);
