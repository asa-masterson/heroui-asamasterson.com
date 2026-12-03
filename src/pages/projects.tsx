import { useEffect, useRef, useState } from "react";
import SEOHead from "@/seo/SEOHead";
import { pageMeta } from "@/seo/meta";
import { useTrackPageReadBottom, trackCustomEvent } from "@/lib/analytics";
import DefaultLayout from "@/layouts/default";
import { LineIcon, type LineIconName } from "@/components/icons";

import PinkScreenshotUrl from "../images/pink-screenshot.png";
import ToruLogoUrl from "../images/toru_digital_logo.jpg";

const pageStyles = `
  /* ════════════════════════════════════════════════
     PAGE HERO
  ════════════════════════════════════════════════ */
  .proj-hub-hero {
    max-width: 900px;
    margin: 0 auto;
    width: 100%;
    padding: 2.5rem 2rem 0;
  }
  @media (max-width: 640px) { .proj-hub-hero { padding: 1.75rem 1.25rem 0; } }

  .proj-hub-eyebrow {
    font-family: 'DM Mono', monospace;
    font-size: 0.7rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--brand);
    margin-bottom: 1rem;
  }
  .proj-hub-title {
    font-family: 'DM Serif Display', serif;
    font-size: clamp(2.4rem, 7vw, 5.5rem);
    line-height: 0.95;
    letter-spacing: -0.02em;
    margin: 0 0 1.25rem;
  }
  .proj-hub-title-outline {
    display: block;
    -webkit-text-stroke: 2px var(--stroke-color);
    color: transparent;
  }
  .proj-hub-title-solid {
    display: block;
    color: var(--brand);
  }
  .proj-hub-sub {
    font-family: 'DM Serif Display', serif;
    font-style: italic;
    font-size: 1.05rem;
    line-height: 1.7;
    color: var(--muted);
    max-width: 520px;
  }

  /* ════════════════════════════════════════════════
     SQUARE CARD GRID
  ════════════════════════════════════════════════ */
  .sq-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
  }
  @media (max-width: 700px) { .sq-grid { grid-template-columns: 1fr 1fr; } }
  @media (max-width: 400px) { .sq-grid { grid-template-columns: 1fr; } }

  .sq-card {
    background: var(--card-bg);
    border: 1px solid var(--card-border);
    border-radius: 16px;
    overflow: hidden;
    transition: border-color 0.2s, transform 0.2s;
    display: flex;
    flex-direction: column;
    text-decoration: none;
    color: inherit;
    position: relative;
  }
  .sq-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, var(--brand), rgba(255,84,255,0.2));
    opacity: 0;
    transition: opacity 0.2s;
    z-index: 1;
  }
  .sq-card:hover { border-color: var(--brand); transform: translateY(-3px); }
  .sq-card:hover::before { opacity: 1; }

  /* Square thumbnail */
  .sq-card-thumb {
    width: 100%;
    aspect-ratio: 1 / 1;
    object-fit: cover;
    display: block;
  }

  /* Square icon placeholder */
  .sq-card-icon {
    width: 100%;
    aspect-ratio: 1 / 1;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--tag-bg);
    font-size: 3rem;
  }

  .sq-card-body {
    padding: 0.85rem 1rem 0.5rem;
    flex: 1;
  }
  .sq-card-name {
    font-family: 'DM Serif Display', serif;
    font-size: 0.95rem;
    margin-bottom: 0.3rem;
    line-height: 1.25;
  }
  .sq-card-desc {
    font-size: 0.76rem;
    color: var(--muted);
    line-height: 1.5;
  }
  .sq-card-footer {
    padding: 0.55rem 1rem;
    border-top: 1px solid var(--card-border);
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
    margin-top: auto;
  }
  .sq-card-tag {
    font-family: 'DM Mono', monospace;
    font-size: 0.58rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--brand);
    background: var(--tag-bg);
    padding: 0.15rem 0.45rem;
    border-radius: 3px;
  }
  .sq-card-tag-leaderboard {
    color: #8a6800;
    background: rgba(180, 140, 0, 0.1);
    border: 1px solid rgba(180, 140, 0, 0.3);
  }
  .sq-card-tag-players {
    color: #1a7a4a;
    background: rgba(26, 122, 74, 0.08);
    border: 1px solid rgba(26, 122, 74, 0.22);
  }
  .dark .sq-card-tag-leaderboard {
    color: #ffd700;
    background: rgba(255, 215, 0, 0.1);
    border: 1px solid rgba(255, 215, 0, 0.25);
  }
  .dark .sq-card-tag-players {
    color: #aaffcc;
    background: rgba(100, 255, 160, 0.08);
    border: 1px solid rgba(100, 255, 160, 0.22);
  }

  /* Status badge — top-right corner */
  .sq-card-badge {
    position: absolute;
    top: 0.6rem;
    right: 0.6rem;
    font-family: 'DM Mono', monospace;
    font-size: 0.55rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 0.2rem 0.5rem;
    border-radius: 4px;
    backdrop-filter: blur(6px);
    z-index: 2;
  }
  .sq-card-badge-wip {
    background: rgba(0,0,0,0.12);
    color: #444;
    border: 1px solid rgba(0,0,0,0.15);
  }
  .dark .sq-card-badge-wip {
    background: rgba(0,0,0,0.5);
    color: rgba(255,255,255,0.75);
    border: 1px solid rgba(255,255,255,0.1);
  }
  .sq-card-badge-live {
    background: rgba(0,200,100,0.18);
    color: #00c864;
    border: 1px solid rgba(0,200,100,0.3);
  }
  .sq-card-badge-oss {
    background: rgba(255,84,255,0.12);
    color: var(--brand);
    border: 1px solid rgba(255,84,255,0.3);
  }

  /* Dim WIP cards slightly */
  .sq-card-wip .sq-card-icon { opacity: 0.55; }
  .sq-card-wip .sq-card-name { opacity: 0.65; }
  .sq-card-wip .sq-card-desc { opacity: 0.55; }

  /* ════════════════════════════════════════════════
     FEATURED — DISSERTATION
  ════════════════════════════════════════════════ */
  .feat-wrap { max-width: 900px; margin: 2.5rem auto 0; padding: 0 2rem; }
  @media (max-width: 640px) { .feat-wrap { padding: 0 1.25rem; } }
  .feat-card {
    position: relative;
    border-radius: 20px;
    padding: 2rem 2rem 1.75rem;
    background:
      radial-gradient(120% 140% at 100% 0%, rgba(255,84,255,0.16) 0%, rgba(255,84,255,0) 55%),
      var(--card-bg);
    border: 1px solid rgba(255,84,255,0.45);
    box-shadow: 0 0 0 1px rgba(255,84,255,0.08), 0 24px 60px -28px rgba(255,84,255,0.45);
    overflow: hidden;
  }
  @media (max-width: 640px) { .feat-card { padding: 1.5rem 1.25rem 1.35rem; } }
  .feat-card::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
    background: linear-gradient(90deg, var(--brand), rgba(255,84,255,0.15));
  }
  .feat-eyebrow {
    display: inline-flex; align-items: center; gap: 0.5rem;
    font-family: 'DM Mono', monospace; font-size: 0.62rem; letter-spacing: 0.16em;
    text-transform: uppercase; color: var(--brand);
    background: rgba(255,84,255,0.1); border: 1px solid rgba(255,84,255,0.3);
    padding: 0.3rem 0.6rem; border-radius: 999px; margin-bottom: 1rem;
  }
  @media (max-width: 560px) { .feat-eyebrow { border-radius: 10px; line-height: 1.6; letter-spacing: 0.12em; } }
  .feat-badges { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; margin-bottom: 1rem; }
  .feat-badges .feat-eyebrow { margin-bottom: 0; }
  .feat-grade {
    font-family: 'DM Mono', monospace; font-size: 0.66rem; letter-spacing: 0.12em; text-transform: uppercase;
    color: #111; background: var(--brand); padding: 0.32rem 0.7rem; border-radius: 999px; font-weight: 500;
  }
  .feat-title {
    font-family: 'DM Serif Display', serif;
    font-size: clamp(1.5rem, 3.6vw, 2.3rem); line-height: 1.12; margin: 0 0 0.85rem;
  }
  .feat-title em { color: var(--brand); font-style: normal; }
  .feat-desc { font-size: 0.92rem; line-height: 1.7; color: var(--muted); max-width: 680px; margin: 0 0 1.4rem; }
  .feat-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.75rem; margin-bottom: 1.5rem; }
  @media (max-width: 560px) { .feat-stats { grid-template-columns: 1fr; } }
  .feat-stat { border: 1px solid var(--card-border); border-radius: 12px; padding: 0.85rem 1rem; background: var(--tag-bg); }
  .feat-stat-num { font-family: 'DM Serif Display', serif; font-size: 1.7rem; line-height: 1; color: var(--brand); }
  .feat-stat-label { font-family: 'DM Mono', monospace; font-size: 0.6rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); margin-top: 0.45rem; line-height: 1.45; }
  .feat-tags { display: flex; flex-wrap: wrap; gap: 0.35rem; margin-bottom: 1.4rem; }
  .feat-actions { display: flex; flex-wrap: wrap; gap: 0.65rem; }
  .feat-btn {
    font-family: 'DM Mono', monospace; font-size: 0.72rem; letter-spacing: 0.08em; text-transform: uppercase;
    padding: 0.75rem 1.1rem; border-radius: 10px; text-decoration: none; transition: transform 0.15s, filter 0.15s;
    border: 1px solid var(--brand);
  }
  .feat-btn:hover { transform: translateY(-2px); filter: brightness(1.08); }
  .feat-btn-primary { background: var(--brand); color: #111; }
  .feat-btn-ghost { background: transparent; color: var(--foreground); border-color: var(--card-border); }
  .feat-btn-ghost:hover { border-color: var(--brand); color: var(--brand); }

  /* ════════════════════════════════════════════════
     SECTION RAIL — desktop-only side navigation
  ════════════════════════════════════════════════ */
  .sec-rail { display: none; }
  @media (min-width: 1240px) {
    .sec-rail {
      display: flex; flex-direction: column; gap: 0.15rem;
      position: fixed; left: max(1.25rem, calc((100vw - 900px) / 2 - 175px)); top: 50%;
      transform: translateY(-50%); z-index: 20;
      padding: 0.5rem 0;
      opacity: 0; pointer-events: none; transition: opacity 0.3s;
    }
    .sec-rail.is-visible { opacity: 1; pointer-events: auto; }
  }
  .sec-rail-link {
    display: flex; align-items: center; gap: 0.6rem;
    font-family: 'DM Mono', monospace; font-size: 0.62rem; letter-spacing: 0.14em; text-transform: uppercase;
    color: var(--muted); text-decoration: none; padding: 0.45rem 0.5rem; border-radius: 6px;
    opacity: 0.45; transition: opacity 0.2s, color 0.2s;
  }
  .sec-rail-link::before {
    content: ''; width: 14px; height: 1px; background: currentColor; transition: width 0.2s;
  }
  .sec-rail-link:hover { opacity: 0.85; }
  .sec-rail-link.is-active { opacity: 1; color: var(--brand); }
  .sec-rail-link.is-active::before { width: 28px; }
  .sec-rail-link:focus-visible { outline: 2px solid var(--brand); outline-offset: 2px; opacity: 1; }
  .sec-rail-more {
    font-family: 'DM Mono', monospace; font-size: 0.55rem; letter-spacing: 0.14em; text-transform: uppercase;
    color: var(--muted); opacity: 0.4; padding: 0.6rem 0.5rem 0; animation: sec-rail-bob 1.8s ease-in-out infinite;
  }
  .sec-rail-link svg { flex-shrink: 0; }

  /* Wayfinding: icon in section eyebrows */
  .eyebrow-ico { display: inline-flex; align-items: center; gap: 0.45rem; }
  .eyebrow-ico svg { color: var(--brand); }

  /* Quick-jump chips under the hero (all screen sizes; the rail is desktop-only) */
  .jump-row { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 1.5rem; }
  .jump-chip {
    display: inline-flex; align-items: center; gap: 0.45rem;
    font-family: 'DM Mono', monospace; font-size: 0.68rem; letter-spacing: 0.1em; text-transform: uppercase;
    padding: 0.5rem 0.9rem; border-radius: 999px;
    border: 1px solid var(--card-border); color: var(--foreground); text-decoration: none;
    background: var(--card-bg);
    transition: border-color 0.15s, color 0.15s, transform 0.15s;
  }
  .jump-chip svg { color: var(--brand); }
  .jump-chip:hover { border-color: var(--brand); color: var(--brand); transform: translateY(-2px); }
  .jump-chip:focus-visible { outline: 2px solid var(--brand); outline-offset: 2px; }

  /* "Play" hint on game cards */
  .sq-card-play {
    position: absolute; top: 0.6rem; left: 0.6rem; z-index: 2;
    display: inline-flex; align-items: center; gap: 0.3rem;
    font-family: 'DM Mono', monospace; font-size: 0.58rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase;
    padding: 0.3rem 0.55rem; border-radius: 999px;
    background: var(--brand); color: #111;
    box-shadow: 0 2px 10px rgba(0,0,0,0.35);
    transition: transform 0.2s;
  }
  .sq-card:hover .sq-card-play { transform: scale(1.06); }

  @keyframes sec-rail-bob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(3px); } }
  @media (prefers-reduced-motion: reduce) { .sec-rail-more { animation: none; } }
`;

// ─── project data ─────────────────────────────────────────────────────────────

type Status = "live" | "wip" | "oss";

interface Project {
  name: string;
  desc: string;
  tags: string[];
  icon?: string;
  img?: string;
  href?: string;
  status: Status;
  analyticsKey?: string;
}

const webProjects: Project[] = [
  {
    name: "pigsare.pink",
    desc: "Personality-first portfolio built with vanilla HTML, CSS & JS — self-hosted on Coolify.",
    tags: ["HTML", "CSS", "JS", "Coolify"],
    img: PinkScreenshotUrl,
    href: "https://pigsare.pink/",
    status: "live",
    analyticsKey: "pigsarepink_link_click",
  },
  {
    name: "asamasterson.com",
    desc: "This site — React + HeroUI, vite-react-ssg for static generation, deployed via Docker on my VPS.",
    tags: ["React", "Vite", "HeroUI", "Docker"],
    icon: "🐷",
    href: "https://github.com/asa-masterson/heroui-asamasterson.com",
    status: "oss",
    analyticsKey: "github_link_click",
  },
  {
    name: "PageViews Counter",
    desc: "FastAPI + Redis backend tracking page views across projects, with a live increment endpoint.",
    tags: ["Python", "FastAPI", "Redis"],
    icon: "📊",
    href: "https://github.com/asa-masterson/fastapi-redis-counter",
    status: "oss",
    analyticsKey: "github_link_click",
  },
  {
    name: "Lotto Number Picker",
    desc: "Cross-platform lottery number generator — configure number range, generate picks, and view stats. Built with Flutter & C++.",
    tags: ["Flutter", "Dart", "C++"],
    icon: "🎱",
    href: "https://lotto.pigsare.pink",
    status: "live",
    analyticsKey: "lotto_picker_link_click",
  },
  {
    name: "Toru Challenge",
    desc: "Hackathon FastAPI backend for jewellery e-commerce — product reviews & queries, Docker + MySQL.",
    tags: ["FastAPI", "Docker", "MySQL"],
    img: ToruLogoUrl,
    href: "https://github.com/asa-masterson/toru-backend",
    status: "oss",
    analyticsKey: "github_link_click",
  },
];

const browserGames: Project[] = [
  {
    name: "Dot Chomper",
    desc: "Eat all the dots, grab power pellets to chase ghosts. Keyboard on desktop, d-pad on mobile. Submit your score to the global leaderboard.",
    tags: ["1 Player", "React", "Canvas API", "Leaderboard"],
    icon: "👻",
    href: "/projects/pacman/",
    status: "live",
    analyticsKey: "pacman_link_click",
  },
  {
    name: "Paddle Battle",
    desc: "1 player vs AI or 2 player local. Keyboard on desktop, touch on mobile.",
    tags: ["1–2 Players", "React", "Canvas API"],
    icon: "🏓",
    href: "/projects/pong/",
    status: "live",
    analyticsKey: "pong_link_click",
  },
  {
    name: "2048",
    desc: "Slide tiles to reach 2048. Arrow keys or WASD on desktop, swipe on mobile. Submit your score to the global leaderboard.",
    tags: ["1 Player", "React", "TypeScript", "Leaderboard"],
    icon: "🟪",
    href: "/projects/2048/",
    status: "live",
    analyticsKey: "game2048_link_click",
  },
  {
    name: "Battleships",
    desc: "Classic naval strategy — 1 player vs hunt-and-target AI, or pass-and-play 2 player. Sink all five enemy ships before yours go down.",
    tags: ["1–2 Players", "React", "TypeScript", "Strategy"],
    icon: "🚢",
    href: "/projects/battleships/",
    status: "live",
    analyticsKey: "battleships_link_click",
  },
  {
    name: "Block Dash",
    desc: "Navigate a glowing block through endless neon pillars — speed and gap size get harder over time. The original game from my old site, now with a global leaderboard.",
    tags: ["1 Player", "React", "Canvas API", "Leaderboard"],
    icon: "🟪",
    href: "/projects/block-dash/",
    status: "live",
    analyticsKey: "blockdash_link_click",
  },
  {
    name: "Dots & Boxes",
    desc: "Draw lines between dots to complete boxes and claim them. 1 player vs greedy AI or 2 players on the same screen.",
    tags: ["1–2 Players", "React", "TypeScript", "Strategy"],
    icon: "⬛",
    href: "/projects/dots-and-boxes/",
    status: "live",
    analyticsKey: "dotsboxes_link_click",
  },
];

// ─── sub-components ───────────────────────────────────────────────────────────

const statusLabel: Record<Status, string> = {
  live: "Live",
  wip: "WIP",
  oss: "Open source",
};

function ProjectCard({ p, playable }: { p: Project; playable?: boolean }) {
  const badgeClass =
    p.status === "live"
      ? "sq-card-badge sq-card-badge-live"
      : p.status === "oss"
        ? "sq-card-badge sq-card-badge-oss"
        : "sq-card-badge sq-card-badge-wip";

  const inner = (
    <>
      {p.img ? (
        <img alt={p.name} className="sq-card-thumb" src={p.img} />
      ) : (
        <div className="sq-card-icon">{p.icon}</div>
      )}
      <span className={badgeClass}>{statusLabel[p.status]}</span>
      {playable && p.href && p.status !== "wip" && (
        <span aria-hidden="true" className="sq-card-play">
          <LineIcon name="play" size={10} /> Play
        </span>
      )}
      <div className="sq-card-body">
        <p className="sq-card-name">{p.name}</p>
        <p className="sq-card-desc">{p.desc}</p>
      </div>
      {p.tags.length > 0 && (
        <div className="sq-card-footer">
          {p.tags.map((t) => {
            const isLB = t === "Leaderboard";
            const isP  = t === "1 Player" || t === "1–2 Players";
            return (
              <span
                key={t}
                className={`sq-card-tag${isLB ? " sq-card-tag-leaderboard" : isP ? " sq-card-tag-players" : ""}`}
              >
                {isLB ? "🏆 " : isP ? "👤 " : ""}{t}
              </span>
            );
          })}
        </div>
      )}
    </>
  );

  const cardClass = `sq-card${p.status === "wip" ? " sq-card-wip" : ""}`;

  if (p.href) {
    return (
      <a
        className={cardClass}
        href={p.href}
        rel="noopener noreferrer"
        target="_blank"
        onClick={() =>
          p.analyticsKey &&
          trackCustomEvent(p.analyticsKey, { location: "projects_page" })
        }
      >
        {inner}
      </a>
    );
  }

  return <div className={cardClass}>{inner}</div>;
}

function Section({
  id,
  icon,
  playable,
  eyebrow,
  titleOutline,
  titleSolid,
  sub,
  projects,
}: {
  id?: string;
  icon?: LineIconName;
  playable?: boolean;
  eyebrow: string;
  titleOutline: string;
  titleSolid: string;
  sub: string;
  projects: Project[];
}) {
  return (
    <>
      <div className="section-divider" />
      {id && <div id={id} style={{ scrollMarginTop: "80px" }} />}
      <div className="section-wrap">
        <div className="section-header">
          <p className="section-eyebrow eyebrow-ico">
            {icon && <LineIcon name={icon} size={14} />}
            {eyebrow}
          </p>
          <h2 className="section-title">
            <span className="section-title-outline">{titleOutline} </span>
            <span className="section-title-solid">{titleSolid}</span>
          </h2>
          <p className="section-sub">{sub}</p>
        </div>
        <div className="sq-grid">
          {projects.map((p) => (
            <ProjectCard key={p.name} p={p} playable={playable} />
          ))}
        </div>
      </div>
    </>
  );
}

// ─── featured: dissertation ──────────────────────────────────────────────────

const DISSERTATION_PDF = "/dissertation/rust-lite-observer-dissertation.pdf";
const DISSERTATION_REPO = "https://github.com/asa-masterson/rust-lite-observer";

function FeaturedDissertation() {
  return (
    <>
      <div className="section-divider" />
      <div id="dissertation" style={{ scrollMarginTop: "80px" }} />
      <div className="section-wrap">
        <div className="section-header">
          <p className="section-eyebrow eyebrow-ico">
            <LineIcon name="graduation" size={14} />
            01 · Dissertation
          </p>
          <h2 className="section-title">
            <span className="section-title-outline">Final-Year </span>
            <span className="section-title-solid">Dissertation.</span>
          </h2>
          <p className="section-sub">
            My BSc Business Computing dissertation and the open-source agent
            built for it.
          </p>
        </div>
      <article className="feat-card">
        <div className="feat-badges">
          <span className="feat-eyebrow">
            ★ Featured · University of Northampton
          </span>
          <span className="feat-grade">Graded 83% · First</span>
        </div>
        <h2 className="feat-title">
          Rust Lite Observer — <em>a lightweight, adaptive</em> alternative to
          Prometheus exporter stacks
        </h2>
        <p className="feat-desc">
          A single statically-linked Rust binary that replaces node_exporter
          and cAdvisor, exposes a Prometheus-compatible <code>/metrics</code>{" "}
          endpoint, and adapts its collection interval to system pressure.
          Benchmarked on a live 2&nbsp;vCPU / 4&nbsp;GB ARM64 VPS against a
          production Prometheus stack, and released as open source under
          Apache&nbsp;2.0.
        </p>
        <div className="feat-stats">
          <div className="feat-stat">
            <div className="feat-stat-num">99.6%</div>
            <div className="feat-stat-label">
              Less RAM than the exporter stack (target was 30%)
            </div>
          </div>
          <div className="feat-stat">
            <div className="feat-stat-num">4.3 MiB</div>
            <div className="feat-stat-label">
              Average RAM vs 1,058 MiB for Prometheus + exporters
            </div>
          </div>
          <div className="feat-stat">
            <div className="feat-stat-num">6 / 6</div>
            <div className="feat-stat-label">
              Project objectives met, Grafana-compatible as-is
            </div>
          </div>
        </div>
        <div className="feat-tags">
          {["Rust", "Prometheus", "Observability", "Docker", "ARM64", "Green computing"].map(
            (t) => (
              <span key={t} className="sq-card-tag">
                {t}
              </span>
            ),
          )}
        </div>
        <div className="feat-actions">
          <a
            className="feat-btn feat-btn-primary"
            href={DISSERTATION_PDF}
            rel="noopener noreferrer"
            target="_blank"
            onClick={() =>
              trackCustomEvent("dissertation_pdf_click", { location: "projects_page" })
            }
          >
            Read the dissertation (PDF)
          </a>
          <a
            className="feat-btn feat-btn-ghost"
            href={DISSERTATION_REPO}
            rel="noopener noreferrer"
            target="_blank"
            onClick={() =>
              trackCustomEvent("dissertation_github_click", { location: "projects_page" })
            }
          >
            Source on GitHub
          </a>
        </div>
      </article>
      </div>
    </>
  );
}

// ─── side rail ───────────────────────────────────────────────────────────────

const RAIL_SECTIONS = [
  { id: "dissertation", label: "01 · Dissertation", short: "Dissertation", icon: "graduation" },
  { id: "web", label: "02 · Web", short: "Web", icon: "globe" },
  { id: "games", label: "03 · Games", short: "Games", icon: "gamepad" },
] as const satisfies ReadonlyArray<{ id: string; label: string; short: string; icon: LineIconName }>;

function jumpTo(id: string, source: string) {
  const el = document.getElementById(id);

  if (!el) return false;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
  trackCustomEvent("projects_rail_click", { location: `${source}:${id}` });

  return true;
}

function SectionRail() {
  const [active, setActive] = useState<string>(RAIL_SECTIONS[0].id);
  const [visible, setVisible] = useState(false);
  const railRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const marker = window.innerHeight * 0.35;
      let current: string = RAIL_SECTIONS[0].id;

      for (const { id } of RAIL_SECTIONS) {
        const el = document.getElementById(id);

        if (el && el.getBoundingClientRect().top <= marker) current = id;
      }
      setActive(current);

      // Hide once the footer reaches the rail, so it never sits over/under it.
      const footer = document.querySelector("footer");
      const rail = railRef.current;
      const railBottom = rail
        ? window.innerHeight / 2 + rail.offsetHeight / 2
        : window.innerHeight * 0.65;
      const footerTop = footer
        ? footer.getBoundingClientRect().top
        : Number.POSITIVE_INFINITY;

      setVisible(window.scrollY > 120 && footerTop > railBottom + 32);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const last = RAIL_SECTIONS[RAIL_SECTIONS.length - 1].id;

  return (
    <nav
      ref={railRef}
      aria-label="Sections on this page"
      className={`sec-rail${visible ? " is-visible" : ""}`}
    >
      {RAIL_SECTIONS.map(({ id, label, icon }) => (
        <a
          key={id}
          aria-current={active === id ? "true" : undefined}
          className={`sec-rail-link${active === id ? " is-active" : ""}`}
          href={`#${id}`}
          onClick={(e) => {
            if (jumpTo(id, "rail")) e.preventDefault();
          }}
        >
          <LineIcon name={icon} size={13} />
          {label}
        </a>
      ))}
      {active !== last && <span className="sec-rail-more">More below ↓</span>}
    </nav>
  );
}

// ─── page ─────────────────────────────────────────────────────────────────────

export default function ProjectsPage() {
  useTrackPageReadBottom("projects");

  return (
    <DefaultLayout>
      <SEOHead meta={pageMeta.projects} />
      <style>{pageStyles}</style>
      <SectionRail />

      <div className="proj-hub-hero">
        <p className="proj-hub-eyebrow">Projects & Games</p>
        <h1 className="proj-hub-title">
          <span className="proj-hub-title-outline">What I've</span>
          <span className="proj-hub-title-solid">Built.</span>
        </h1>
        <p className="proj-hub-sub">
          A hub for everything I've shipped — web apps, browser games, tools,
          and experiments. Most things live on GitHub; some are self-hosted on
          my own infrastructure.
        </p>
        <nav aria-label="Jump to section" className="jump-row">
          {RAIL_SECTIONS.map(({ id, short, icon }) => (
            <a
              key={id}
              className="jump-chip"
              href={`#${id}`}
              onClick={(e) => {
                if (jumpTo(id, "chips")) e.preventDefault();
              }}
            >
              <LineIcon name={icon} size={14} />
              {short}
            </a>
          ))}
        </nav>
      </div>

      <FeaturedDissertation />

      <Section
        eyebrow="02 · Web"
        icon="globe"
        id="web"
        projects={webProjects}
        sub="Full-stack web apps, APIs, and sites."
        titleOutline="Web"
        titleSolid="Projects."
      />

      <Section
        playable
        eyebrow="03 · Games"
        icon="gamepad"
        id="games"
        projects={browserGames}
        sub="Browser games — playable on mobile & desktop."
        titleOutline="Mobile &"
        titleSolid="Desktop Games."
      />

      <div className="section-divider" style={{ marginBottom: "3rem" }} />
    </DefaultLayout>
  );
}
