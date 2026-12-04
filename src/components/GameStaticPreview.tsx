import type { PageMeta } from "@/seo/meta";
import SEOHead from "@/seo/SEOHead";
import { Navbar } from "@/components/navbar";
import GameFooter from "@/components/GameFooter";

interface Props {
  meta: PageMeta;
  title: string;
  description: string;
  tags?: string[];
}

const loaderCss = `
  .gsp-loader {
    min-height: calc(100vh - 140px);
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: 0.6rem; padding: 2rem 1.25rem; color: #e8e8e8; text-align: center;
  }
  .gsp-spinner {
    width: 44px; height: 44px; border-radius: 50%;
    border: 3px solid rgba(255,84,255,.18); border-top-color: #ff54ff;
    animation: gsp-spin .8s linear infinite; margin-bottom: .6rem;
  }
  @keyframes gsp-spin { to { transform: rotate(360deg); } }
  @media (prefers-reduced-motion: reduce) { .gsp-spinner { animation-duration: 2.4s; } }
  .gsp-title { font-family: 'DM Serif Display', serif; font-size: 2rem; line-height: 1.1; }
  .gsp-sub { font-family: 'DM Mono', monospace; font-size: .7rem; letter-spacing: .14em; text-transform: uppercase; color: rgba(232,232,232,.55); max-width: 520px; }
  .gsp-tags { font-family: 'DM Mono', monospace; font-size: .6rem; letter-spacing: .12em; text-transform: uppercase; color: #ff54ff; opacity: .8; }
`;

export default function GameStaticPreview({
  meta,
  title,
  description,
  tags,
}: Props) {
  return (
    <>
      <SEOHead meta={meta} />
      {/* Dark background matching game pages — no visible flash for users */}
      <div
        style={{
          minHeight: "100vh",
          background: "#0d0d0d",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Navbar />
        {/* Loader fills the game's space until the game mounts. The full
            "how to play" text sits below the fold in GameFooter, so crawlers
            and no-JS visitors still get real content. */}
        <style>{loaderCss}</style>
        <div
          aria-busy="true"
          aria-live="polite"
          className="gsp-loader"
          role="status"
        >
          <span aria-hidden="true" className="gsp-spinner" />
          <h1 className="gsp-title">{title}</h1>
          <p className="gsp-sub">Loading game…</p>
          {tags && tags.length > 0 && (
            <p className="gsp-tags">{tags.join(" · ")}</p>
          )}
          <noscript>
            <p className="gsp-sub">{description}</p>
            <p className="gsp-sub">This game needs JavaScript to run.</p>
          </noscript>
        </div>
        <GameFooter />
      </div>
    </>
  );
}
