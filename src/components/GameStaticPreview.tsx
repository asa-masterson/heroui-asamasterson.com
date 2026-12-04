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
        {/* Visible summary for crawlers and no-JS visitors; the game replaces this once loaded */}
        <div
          style={{
            maxWidth: 860,
            margin: "2.5rem auto 0",
            padding: "0 1.25rem",
            color: "#e8e8e8",
          }}
        >
          <h1
            style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: "2rem",
              marginBottom: "0.5rem",
            }}
          >
            {title}
          </h1>
          <p style={{ fontSize: "0.95rem", lineHeight: 1.7, opacity: 0.8 }}>
            {description}
          </p>
          {tags && tags.length > 0 && (
            <p
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.65rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#ff54ff",
                marginTop: "0.75rem",
              }}
            >
              {tags.join(" · ")}
            </p>
          )}
        </div>
        <GameFooter />
      </div>
    </>
  );
}
