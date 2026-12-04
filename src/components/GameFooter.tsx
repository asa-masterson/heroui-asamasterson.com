import { useLocation } from "react-router-dom";

import { GAMES, findGame } from "@/data/games";

const css = `
  .gi-wrap { width:100%; max-width:860px; margin:2.5rem auto 0; padding:0 1.25rem 1.5rem; color:#e8e8e8; text-align:left; }
  .gi-eyebrow { font-family:'DM Mono',monospace; font-size:.62rem; letter-spacing:.16em; text-transform:uppercase; color:#ff54ff; margin-bottom:.4rem; }
  .gi-title { font-family:'DM Serif Display',serif; font-size:1.6rem; line-height:1.15; margin-bottom:.6rem; }
  .gi-about { font-size:.9rem; line-height:1.7; color:rgba(232,232,232,.78); max-width:680px; margin-bottom:1.5rem; }
  .gi-grid { display:grid; grid-template-columns:1.4fr 1fr; gap:1rem; }
  @media (max-width:720px){ .gi-grid { grid-template-columns:1fr; } }
  .gi-card { border:1px solid rgba(255,84,255,.15); border-radius:14px; background:rgba(255,255,255,.02); padding:1rem 1.1rem; }
  .gi-h { font-family:'DM Mono',monospace; font-size:.6rem; letter-spacing:.16em; text-transform:uppercase; color:rgba(232,232,232,.55); margin-bottom:.6rem; }
  .gi-ol { margin:0; padding-left:1.25rem; list-style:decimal; display:grid; gap:.45rem; font-size:.84rem; line-height:1.55; }
  .gi-ol li::marker { color:#ff54ff; font-family:'DM Mono',monospace; font-size:.75rem; }
  .gi-ctrl { display:flex; justify-content:space-between; gap:.75rem; padding:.4rem 0; font-size:.82rem; }
  .gi-ctrl + .gi-ctrl { border-top:1px dashed rgba(255,84,255,.15); }
  .gi-ctrl-k { color:rgba(232,232,232,.6); }
  .gi-ctrl-v { font-family:'DM Mono',monospace; font-size:.72rem; text-align:right; }
  .gi-tips { margin:1rem 0 0; padding:0; list-style:none; display:grid; gap:.4rem; font-size:.82rem; line-height:1.55; }
  .gi-tips li { padding-left:1rem; position:relative; }
  .gi-tips li::before { content:'◆'; position:absolute; left:0; top:.35rem; font-size:.5rem; color:#ff54ff; }
  .gi-meta { margin-top:1rem; font-size:.75rem; color:rgba(232,232,232,.5); }
  .gi-more { margin-top:1.5rem; }
  .gi-more-row { display:flex; flex-wrap:wrap; gap:.45rem; }
  .gi-chip { font-family:'DM Mono',monospace; font-size:.64rem; letter-spacing:.08em; text-transform:uppercase; padding:.45rem .8rem; border-radius:999px; border:1px solid rgba(255,84,255,.25); color:#e8e8e8; text-decoration:none; transition:border-color .15s,color .15s; }
  .gi-chip:hover { border-color:#ff54ff; color:#ff54ff; }

  .gf-footer { width:100%; margin-top:auto; border-top:1px solid rgba(255,84,255,.12); padding:1rem 1.5rem; display:flex; gap:2rem; flex-wrap:wrap; justify-content:center; align-items:center; }
  .gf-link   { font-family:'DM Mono',monospace; font-size:.65rem; letter-spacing:.1em; text-transform:uppercase; color:rgba(255,84,255,.6); text-decoration:none; padding:.25rem 0; transition:color .15s; }
  .gf-link:hover { color:#ff54ff; }
`;

function GameInfoSection() {
  const { pathname } = useLocation();
  const game = findGame(pathname);

  if (!game) return null;

  const others = GAMES.filter((g) => g.path !== game.path);

  return (
    <section aria-labelledby="gi-title" className="gi-wrap">
      <p className="gi-eyebrow">About this game · {game.players}</p>
      <h2 className="gi-title" id="gi-title">
        How to play {game.name}
      </h2>
      <p className="gi-about">{game.about}</p>

      <div className="gi-grid">
        <div className="gi-card">
          <p className="gi-h">How to play</p>
          <ol className="gi-ol">
            {game.howToPlay.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <ul className="gi-tips">
            {game.tips.map((tip) => (
              <li key={tip}>
                <strong>Tip:</strong> {tip}
              </li>
            ))}
          </ul>
        </div>
        <div className="gi-card">
          <p className="gi-h">Controls</p>
          {game.controls.map((c) => (
            <div key={c.label} className="gi-ctrl">
              <span className="gi-ctrl-k">{c.label}</span>
              <span className="gi-ctrl-v">{c.value}</span>
            </div>
          ))}
          <p className="gi-meta">
            Free, no sign-up, works on desktop and mobile. Built by Asa
            Masterson with {game.builtWith}.
          </p>
        </div>
      </div>

      <nav aria-label="More games" className="gi-more">
        <p className="gi-h">More games</p>
        <div className="gi-more-row">
          {others.map((g) => (
            <a key={g.path} className="gi-chip" href={g.path}>
              {g.name}
            </a>
          ))}
        </div>
      </nav>
    </section>
  );
}

export default function GameFooter() {
  return (
    <>
      <style>{css}</style>
      <GameInfoSection />
      <footer className="gf-footer">
        <a className="gf-link" href="/">
          ← Home
        </a>
        <a className="gf-link" href="/projects/">
          Projects & Games
        </a>
        <a className="gf-link" href="/about/">
          About
        </a>
      </footer>
    </>
  );
}
