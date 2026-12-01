import { useEffect, useRef, useState } from "react";

import {
  OPEN_SETTINGS_EVENT,
  readConsent,
  saveConsent,
  type ConsentState,
} from "@/lib/consent";

const styles = `
  .cc-root {
    position: fixed;
    z-index: 9000;
    left: 1rem;
    right: 1rem;
    bottom: 1rem;
    max-width: 420px;
    background: #ffffff;
    color: var(--foreground);
    border: 1px solid rgba(255,84,255,0.35);
    border-radius: 14px;
    box-shadow: 0 18px 50px -12px rgba(17,24,39,0.25);
    padding: 1.25rem 1.25rem 1.1rem;
    animation: cc-in 0.35s cubic-bezier(.2,.8,.2,1) both;
  }
  .dark .cc-root {
    background: #0d0d0d;
    border-color: rgba(255,84,255,0.25);
    box-shadow: 0 18px 50px -12px rgba(0,0,0,0.8);
  }
  @media (min-width: 640px) { .cc-root { left: 1.5rem; bottom: 1.5rem; right: auto; } }
  @media (prefers-reduced-motion: reduce) { .cc-root { animation: none; } }
  @keyframes cc-in { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }

  .cc-eyebrow {
    font-family: 'DM Mono', monospace;
    font-size: 0.62rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--brand);
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin: 0 0 0.4rem;
  }
  .cc-eyebrow::before {
    content: "";
    width: 6px; height: 6px; border-radius: 999px;
    background: var(--brand);
    box-shadow: 0 0 0 3px rgba(255,84,255,0.18);
  }
  .cc-title {
    font-family: 'DM Serif Display', serif;
    font-size: 1.35rem;
    line-height: 1.2;
    margin: 0 0 0.5rem;
    color: var(--foreground);
  }
  .cc-body {
    font-size: 0.85rem;
    line-height: 1.55;
    color: var(--muted);
    margin: 0 0 1rem;
  }
  .cc-body a { color: var(--foreground); text-decoration: underline; text-decoration-color: var(--brand); text-underline-offset: 3px; }
  .cc-body a:hover { color: var(--brand); }

  .cc-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem; }
  .cc-btn {
    font-family: 'DM Mono', monospace;
    font-size: 0.72rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 0.75rem 0.5rem;
    border-radius: 9px;
    cursor: pointer;
    border: 1px solid var(--foreground);
    transition: transform 0.12s, background 0.15s, color 0.15s, border-color 0.15s;
  }
  .cc-btn:active { transform: translateY(1px); }
  .cc-btn:focus-visible { outline: 2px solid var(--brand); outline-offset: 2px; }
  /* Equal size & weight for both choices — no nudging (ICO / EDPB guidance). */
  .cc-btn-reject { background: var(--foreground); color: #ffffff; }
  .dark .cc-btn-reject { color: #0d0d0d; }
  .cc-btn-accept { background: var(--brand); border-color: var(--brand); color: #111111; }
  .cc-btn:hover { filter: brightness(1.08); }

  .cc-foot {
    font-family: 'DM Mono', monospace;
    font-size: 0.6rem;
    letter-spacing: 0.06em;
    color: var(--muted);
    margin: 0.85rem 0 0;
    text-align: center;
  }
`;

export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<ConsentState | null>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const existing = readConsent();
    setCurrent(existing);
    if (existing === null) setOpen(true);

    const reopen = () => {
      setCurrent(readConsent());
      setOpen(true);
      requestAnimationFrame(() => titleRef.current?.focus());
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, reopen);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, reopen);
  }, []);

  if (!open) return null;

  const choose = (state: ConsentState) => {
    saveConsent(state);
    setCurrent(state);
    setOpen(false);
  };

  return (
    <>
      <style>{styles}</style>
      <section
        aria-describedby="cc-body"
        aria-labelledby="cc-title"
        className="cc-root"
        role="region"
      >
        <p className="cc-eyebrow">Cookies</p>
        <h2 ref={titleRef} className="cc-title" id="cc-title" tabIndex={-1}>
          Mind if I count your visit?
        </h2>
        <p className="cc-body" id="cc-body">
          With your OK, I&apos;ll use Google Analytics cookies to see which pages and
          games people use, so I can improve the site. No ads, no selling data —
          and nothing is set unless you accept.{" "}
          <a href="/privacy/#cookies">Privacy policy</a>
        </p>
        <div className="cc-actions">
          <button
            className="cc-btn cc-btn-reject"
            type="button"
            onClick={() => choose("denied")}
          >
            Reject
          </button>
          <button
            className="cc-btn cc-btn-accept"
            type="button"
            onClick={() => choose("granted")}
          >
            Accept
          </button>
        </div>
        <p className="cc-foot">
          {current
            ? `Currently: ${current === "granted" ? "accepted" : "rejected"} · change any time`
            : "Change your mind any time via “Cookie settings” in the footer"}
        </p>
      </section>
    </>
  );
}
