import type { SimpleIcon } from "simple-icons";

import { useState } from "react";

import { trackCustomEvent } from "@/lib/analytics";
import {
  featuredStack,
  readableHex,
  stackGroups,
} from "@/data/stack";

const styles = `
  .stk-featured {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 0.85rem;
    margin-bottom: 2rem;
  }
  @media (max-width: 860px) { .stk-featured { grid-template-columns: 1fr 1fr; } }
  @media (max-width: 420px) { .stk-featured { grid-template-columns: 1fr; } }

  .stk-card {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 0.7rem;
    padding: 1.1rem 1.1rem 1rem;
    border-radius: 16px;
    background: var(--card-bg);
    border: 1px solid var(--card-border);
    color: inherit;
    text-decoration: none;
    transition: border-color 0.2s, transform 0.2s;
  }
  .stk-card:hover { border-color: var(--brand); transform: translateY(-3px); }
  .stk-card:focus-visible { outline: 2px solid var(--brand); outline-offset: 2px; }

  .stk-card-logo {
    width: 44px; height: 44px;
    border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    background: var(--stk-tint, var(--tag-bg));
    color: var(--stk-color, currentColor);
  }
  .stk-card-name {
    font-family: 'DM Serif Display', serif;
    font-size: 1.1rem;
    line-height: 1.2;
  }
  .stk-card-proof {
    font-size: 0.78rem;
    line-height: 1.5;
    color: var(--muted);
    flex: 1;
  }
  .stk-card-go {
    font-family: 'DM Mono', monospace;
    font-size: 0.6rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--brand);
    opacity: 0.7;
    transition: opacity 0.2s;
  }
  .stk-card:hover .stk-card-go { opacity: 1; }

  .stk-groups {
    display: flex;
    flex-direction: column;
    border-top: 1px solid var(--card-border);
  }
  .stk-group {
    display: grid;
    grid-template-columns: 190px 1fr;
    gap: 1rem;
    align-items: start;
    padding: 1rem 0;
    border-bottom: 1px solid var(--card-border);
  }
  @media (max-width: 640px) {
    .stk-group { grid-template-columns: 1fr; gap: 0.6rem; }
  }
  .stk-group-label {
    font-family: 'DM Mono', monospace;
    font-size: 0.62rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--muted);
    padding-top: 0.45rem;
  }
  .stk-chips { display: flex; flex-wrap: wrap; gap: 0.45rem; }
  .stk-hint {
    display: flex; align-items: center; gap: 0.5rem;
    margin: 0 0 0.25rem;
    font-family: 'DM Mono', monospace; font-size: 0.6rem; letter-spacing: 0.14em; text-transform: uppercase;
    color: var(--muted);
  }
  .stk-hint svg { color: var(--brand); flex-shrink: 0; }
  .stk-hint-touch { display: none; }
  @media (hover: none) {
    .stk-hint-mouse { display: none; }
    .stk-hint-touch { display: inline; }
  }

  .stk-chip {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.42rem 0.8rem 0.42rem 0.6rem;
    border-radius: 999px;
    border: 1px solid var(--card-border);
    background: var(--card-bg);
    color: inherit;
    font: inherit;
    font-size: 0.78rem;
    line-height: 1;
    cursor: help;
    transition: border-color 0.15s, background 0.15s;
    -webkit-tap-highlight-color: transparent;
  }
  .stk-chip:focus-visible { outline: 2px solid var(--brand); outline-offset: 2px; }
  .stk-chip-logo { color: var(--stk-color, currentColor); flex-shrink: 0; display: inline-flex; }
  .stk-chip-where {
    font-family: 'DM Mono', monospace;
    font-size: 0.58rem;
    letter-spacing: 0.06em;
    color: var(--muted);
    max-width: 0;
    overflow: hidden;
    white-space: nowrap;
    opacity: 0;
    transition: max-width 0.3s, opacity 0.2s;
  }

  /* Open state: hovered (mouse), tapped/focused, or the teaching default */
  .stk-chip.is-open,
  .stk-chip:focus-visible { border-color: var(--stk-color, var(--brand)); }
  .stk-chip.is-open .stk-chip-where,
  .stk-chip:focus-visible .stk-chip-where { max-width: 220px; opacity: 1; }
  @media (hover: hover) {
    .stk-chip:hover { border-color: var(--stk-color, var(--brand)); }
    .stk-chip:hover .stk-chip-where { max-width: 220px; opacity: 1; }
  }
  /* First chip stays open as a hint until the visitor interacts with the list */
  .stk-root:not(.has-interacted) .stk-chip.is-default {
    border-color: var(--stk-color, var(--brand));
    background: var(--stk-tint, var(--tag-bg));
  }
  .stk-root:not(.has-interacted) .stk-chip.is-default .stk-chip-where {
    max-width: 220px; opacity: 1;
  }

  @media (max-width: 560px) {
    .stk-featured { grid-template-columns: 1fr; gap: 0.6rem; }
    .stk-card {
      display: grid;
      grid-template-columns: 44px 1fr;
      grid-template-rows: auto auto;
      column-gap: 0.85rem; row-gap: 0.2rem;
      padding: 0.9rem 1rem;
    }
    .stk-card-logo { grid-row: 1 / span 2; align-self: center; }
    .stk-card-name { font-size: 1rem; }
    .stk-card-proof { font-size: 0.74rem; }
    .stk-card-go { display: none; }
    .stk-card:hover { transform: none; }
    .stk-chip { font-size: 0.8rem; padding: 0.5rem 0.85rem 0.5rem 0.65rem; }
    .stk-group { padding: 0.85rem 0; }
  }
`;

function Logo({ icon, size }: { icon?: SimpleIcon; size: number }) {
  if (!icon) {
    // Generic "database" glyph for things without a brand mark (e.g. SQL).
    return (
      <svg
        aria-hidden="true"
        fill="none"
        height={size}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        viewBox="0 0 24 24"
        width={size}
      >
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14a9 3 0 0 0 18 0V5" />
        <path d="M3 12a9 3 0 0 0 18 0" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      fill="currentColor"
      height={size}
      role="img"
      viewBox="0 0 24 24"
      width={size}
    >
      <path d={icon.path} />
    </svg>
  );
}

function colourVars(icon?: SimpleIcon): React.CSSProperties | undefined {
  const hex = icon ? readableHex(icon) : undefined;

  if (!hex) return undefined;

  return {
    ["--stk-color" as string]: hex,
    ["--stk-tint" as string]: `${hex}1f`,
  };
}

export default function StackSection() {
  const [open, setOpen] = useState<string | null>(null);
  const [interacted, setInteracted] = useState(false);

  const touch = () => setInteracted(true);

  return (
    <div className={`stk-root${interacted ? " has-interacted" : ""}`}>
      <style>{styles}</style>

      <div className="stk-featured">
        {featuredStack.map((item) => (
          <a
            key={item.name}
            className="stk-card"
            href={item.href}
            rel={item.external ? "noopener noreferrer" : undefined}
            style={colourVars(item.icon)}
            target={item.external ? "_blank" : undefined}
            onClick={() =>
              trackCustomEvent("stack_card_click", { location: item.name })
            }
          >
            <span className="stk-card-logo">
              <Logo icon={item.icon} size={24} />
            </span>
            <span className="stk-card-name">{item.name}</span>
            <span className="stk-card-proof">{item.proof}</span>
            <span className="stk-card-go">See it →</span>
          </a>
        ))}
      </div>

      <p className="stk-hint">
        <svg
          aria-hidden="true"
          fill="none"
          height={14}
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          viewBox="0 0 24 24"
          width={14}
        >
          <path d="M22 14a8 8 0 0 1-8 8" />
          <path d="M18 11v-1a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
          <path d="M14 10V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1" />
          <path d="M10 9.5V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10" />
          <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
        </svg>
        <span className="stk-hint-mouse">Hover a tool to see where I&apos;ve used it</span>
        <span className="stk-hint-touch">Tap a tool to see where I&apos;ve used it</span>
      </p>

      <div className="stk-groups">
        {stackGroups.map((group, gi) => (
          <div key={group.label} className="stk-group">
            <p className="stk-group-label">{group.label}</p>
            <ul aria-label={group.label} className="stk-chips">
              {group.items.map((item, i) => {
                const key = `${group.label}:${item.name}`;
                const isOpen = open === key;

                return (
                  <li key={item.name}>
                    <button
                      aria-expanded={item.where ? isOpen : undefined}
                      className={[
                        "stk-chip",
                        isOpen && "is-open",
                        gi === 0 && i === 0 && "is-default",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      style={colourVars(item.icon)}
                      title={item.where ? `${item.name} — ${item.where}` : item.name}
                      type="button"
                      onClick={() => {
                        touch();
                        setOpen(isOpen ? null : key);
                      }}
                      onFocus={touch}
                      onMouseEnter={touch}
                    >
                      <span className="stk-chip-logo">
                        <Logo icon={item.icon} size={15} />
                      </span>
                      {item.name}
                      {item.where && (
                        <span className="stk-chip-where">· {item.where}</span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
