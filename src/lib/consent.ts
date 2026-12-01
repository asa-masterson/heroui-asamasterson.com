/**
 * Cookie consent + Google Analytics 4 loader.
 *
 * UK GDPR / PECR and EU GDPR / ePrivacy:
 *  - Nothing from Google is loaded and no cookies are set until the visitor
 *    actively clicks "Accept". Ignoring the banner = no tracking.
 *  - Reject is offered with equal prominence on the first layer.
 *  - Consent can be withdrawn at any time ("Cookie settings" in the footer);
 *    withdrawing disables GA immediately and deletes the _ga cookies.
 *  - The stored choice expires after 12 months and the visitor is asked again.
 *  - Google signals and ad personalisation are switched off.
 *
 * The choice itself is kept in localStorage, which is strictly necessary to
 * remember the visitor's decision and so does not itself need consent.
 */

export type ConsentState = "granted" | "denied";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

const STORAGE_KEY = "am_cookie_consent";
const CONSENT_VERSION = 1; // bump if what we ask for changes → everyone is re-asked
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

export const OPEN_SETTINGS_EVENT = "am:open-cookie-settings";
export const CONSENT_CHANGE_EVENT = "am:consent-change";

// asamasterson.com GA4 property (Asa's Portfolio → asamasterson.com).
// Not a secret; VITE_GA_MEASUREMENT_ID can override it per environment.
export const GA_MEASUREMENT_ID =
  (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim() ||
  "G-9T66HWLFV4";

let gaLoaded = false;

type StoredConsent = { v: number; state: ConsentState; ts: number };

export function readConsent(): ConsentState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredConsent;
    if (parsed.v !== CONSENT_VERSION) return null;
    if (Date.now() - parsed.ts > MAX_AGE_MS) return null;
    return parsed.state === "granted" || parsed.state === "denied"
      ? parsed.state
      : null;
  } catch {
    return null;
  }
}

export function saveConsent(state: ConsentState) {
  try {
    const value: StoredConsent = { v: CONSENT_VERSION, state, ts: Date.now() };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    // Storage blocked — choice still applies for this page view.
  }
  applyConsent(state);
  window.dispatchEvent(
    new CustomEvent<ConsentState>(CONSENT_CHANGE_EVENT, { detail: state }),
  );
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}

/** Call once on the client at start-up: restores a previous "Accept". */
export function initConsent() {
  const state = readConsent();
  if (state) applyConsent(state);
}

export function hasAnalyticsConsent() {
  return readConsent() === "granted";
}

/** Send a GA4 event — silently does nothing without consent. */
export function gaEvent(
  name: string,
  params?: Record<string, string | number | boolean | null | undefined>,
) {
  if (!gaLoaded || !window.gtag || !hasAnalyticsConsent()) return;
  window.gtag("event", name, params ?? {});
}

function applyConsent(state: ConsentState) {
  if (!GA_MEASUREMENT_ID) return;

  if (state === "granted") {
    window[`ga-disable-${GA_MEASUREMENT_ID}`] = false;
    if (!gaLoaded) loadGa(GA_MEASUREMENT_ID);
    else window.gtag?.("consent", "update", { analytics_storage: "granted" });
    return;
  }

  // Denied / withdrawn: stop all hits and remove anything already stored.
  window[`ga-disable-${GA_MEASUREMENT_ID}`] = true;
  if (gaLoaded) {
    window.gtag?.("consent", "update", { analytics_storage: "denied" });
  }
  deleteGaCookies();
}

function loadGa(id: string) {
  gaLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };

  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    functionality_storage: "denied",
    personalization_storage: "denied",
  });
  window.gtag("js", new Date());
  window.gtag("config", id, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}

function deleteGaCookies() {
  const host = window.location.hostname;
  const parts = host.split(".");
  const domains = new Set<string>(["", host, `.${host}`]);
  for (let i = 0; i < parts.length - 1; i++) {
    domains.add(`.${parts.slice(i).join(".")}`);
  }

  document.cookie.split(";").forEach((c) => {
    const name = c.split("=")[0]?.trim();
    if (!name || !(name === "_ga" || name.startsWith("_ga_") || name === "_gid")) {
      return;
    }
    domains.forEach((d) => {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    });
  });
}
