import { trackCustomEvent } from "@/lib/analytics";

type Module = { title: string; mark: number; dissertation?: boolean };

const UON_YEARS: { label: string; modules: Module[] }[] = [
  {
    label: "Year 1 · 2023/24",
    modules: [
      { title: "Problem Solving and Programming", mark: 79 },
      { title: "Digital Footprints", mark: 90 },
      { title: "Computer Systems", mark: 69 },
      { title: "Web Development", mark: 90 },
      { title: "Software Engineering Fundamentals", mark: 74 },
      { title: "Database Design and Development", mark: 74 },
    ],
  },
  {
    label: "Year 2 · 2024/25",
    modules: [
      { title: "Quality and User-Centred Systems", mark: 56 },
      { title: "Server Administration and Security", mark: 58 },
      { title: "Group Project", mark: 70 },
      { title: "Web Programming", mark: 78 },
      { title: "Object-Relational Databases", mark: 76 },
      { title: "Systems Design and Development", mark: 68 },
    ],
  },
  {
    label: "Year 3 · 2025/26",
    modules: [
      { title: "Business Intelligence", mark: 71 },
      { title: "IT Project Management", mark: 70 },
      { title: "Modern Databases", mark: 75 },
      { title: "Cybersecurity and Applied Cryptography", mark: 58 },
      { title: "Computing Project Dissertation", mark: 83, dissertation: true },
    ],
  },
];

const styles = `
  .edu-x { border-bottom: 1px solid var(--card-border); }
  .edu-x:first-child { border-top: 1px solid var(--card-border); }
  .edu-x > summary { list-style: none; cursor: pointer; }
  .edu-x > summary::-webkit-details-marker { display: none; }
  .edu-x > summary:focus-visible { outline: 2px solid var(--brand); outline-offset: 2px; border-radius: 6px; }

  .edu-x-row {
    display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem;
    padding: 1.1rem 0;
  }
  .edu-x-right { display: flex; flex-direction: column; align-items: flex-end; gap: 0.45rem; flex-shrink: 0; }
  .edu-x-toggle {
    display: inline-flex; align-items: center; gap: 0.35rem;
    font-family: 'DM Mono', monospace; font-size: 0.58rem; letter-spacing: 0.14em; text-transform: uppercase;
    color: var(--brand); padding: 0.3rem 0.6rem; border-radius: 999px;
    border: 1px solid rgba(255,84,255,0.35);
    transition: background 0.15s;
  }
  .edu-x > summary:hover .edu-x-toggle { background: var(--tag-bg); }
  .edu-x-toggle svg { transition: transform 0.2s; }
  .edu-x[open] .edu-x-toggle svg { transform: rotate(180deg); }
  .edu-x-toggle .when-open { display: none; }
  .edu-x[open] .edu-x-toggle .when-open { display: inline; }
  .edu-x[open] .edu-x-toggle .when-closed { display: none; }

  .edu-x-body { padding: 0 0 1.4rem; }
  .edu-x-intro { font-size: 0.85rem; line-height: 1.65; color: var(--muted); max-width: 640px; margin-bottom: 1rem; }
  .edu-x-intro strong { color: var(--foreground); font-weight: 600; }

  .edu-x-stats { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.1rem; }
  .edu-x-stat {
    font-family: 'DM Mono', monospace; font-size: 0.62rem; letter-spacing: 0.1em; text-transform: uppercase;
    padding: 0.4rem 0.75rem; border-radius: 999px;
    border: 1px solid var(--card-border); background: var(--card-bg);
  }
  .edu-x-stat-hi { border-color: var(--brand); color: var(--brand); background: var(--tag-bg); }

  .edu-years { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.85rem; }
  @media (max-width: 860px) { .edu-years { grid-template-columns: 1fr; } }
  .edu-year {
    border: 1px solid var(--card-border); border-radius: 14px; background: var(--card-bg);
    padding: 0.9rem 1rem;
  }
  .edu-year-label {
    font-family: 'DM Mono', monospace; font-size: 0.58rem; letter-spacing: 0.16em; text-transform: uppercase;
    color: var(--muted); margin-bottom: 0.6rem;
  }
  .edu-mod { display: flex; justify-content: space-between; align-items: baseline; gap: 0.75rem; padding: 0.32rem 0; }
  .edu-mod + .edu-mod { border-top: 1px dashed var(--card-border); }
  .edu-mod-title { font-size: 0.8rem; line-height: 1.35; }
  .edu-mod-title a { color: var(--brand); text-decoration: none; }
  .edu-mod-title a:hover { text-decoration: underline; }
  .edu-mod-mark { font-family: 'DM Mono', monospace; font-size: 0.72rem; color: var(--muted); flex-shrink: 0; }
  .edu-mod-mark.is-first { color: var(--brand); }
  .edu-x-note { font-size: 0.72rem; color: var(--muted); margin-top: 0.8rem; font-style: italic; }

  .edu-x-points { display: grid; gap: 0.45rem; margin: 0; padding: 0; list-style: none; }
  .edu-x-points li { font-size: 0.82rem; line-height: 1.55; padding-left: 1rem; position: relative; }
  .edu-x-points li::before { content: '◆'; position: absolute; left: 0; color: var(--brand); font-size: 0.55rem; top: 0.35rem; }

  @media (max-width: 640px) {
    .edu-x-row { flex-direction: column; gap: 0.6rem; }
    .edu-x-right { flex-direction: row-reverse; align-items: center; justify-content: space-between; width: 100%; }
  }
`;

function Toggle() {
  return (
    <span className="edu-x-toggle">
      <span className="when-closed">More</span>
      <span className="when-open">Less</span>
      <svg
        aria-hidden="true"
        fill="none"
        height={10}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.5}
        viewBox="0 0 24 24"
        width={10}
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </span>
  );
}

function Row({
  institution,
  detail,
  period,
  expandable,
}: {
  institution: string;
  detail: string;
  period: string;
  expandable?: boolean;
}) {
  return (
    <div className="edu-x-row">
      <div>
        <p className="edu-institution">{institution}</p>
        <p className="edu-detail">{detail}</p>
      </div>
      <div className="edu-x-right">
        <span className="edu-period">{period}</span>
        {expandable && <Toggle />}
      </div>
    </div>
  );
}

const track =
  (which: string) => (e: React.SyntheticEvent<HTMLDetailsElement>) => {
    if (e.currentTarget.open) {
      trackCustomEvent("education_expand", { location: which });
    }
  };

export default function EducationList() {
  return (
    <div className="edu-list">
      <style>{styles}</style>

      <details className="edu-x" onToggle={track("uon")}>
        <summary>
          <Row
            expandable
            detail="BSc (Hons) Business Computing · First Class"
            institution="University of Northampton"
            period="2023 – 2026"
          />
        </summary>
        <div className="edu-x-body">
          <p className="edu-x-intro">
            Business Computing is a <strong>computing degree</strong> —
            programming, databases, web, servers and security — with business
            modules like project management and business intelligence alongside.
            Here&apos;s everything I studied.
          </p>
          <div className="edu-x-stats">
            <span className="edu-x-stat edu-x-stat-hi">
              First Class Honours
            </span>
            <span className="edu-x-stat">Dissertation · 83%</span>
            <span className="edu-x-stat">360 credits</span>
          </div>
          <div className="edu-years">
            {UON_YEARS.map((year) => (
              <div key={year.label} className="edu-year">
                <p className="edu-year-label">{year.label}</p>
                {year.modules.map((m) => (
                  <div key={m.title} className="edu-mod">
                    <span className="edu-mod-title">
                      {m.dissertation ? (
                        <a href="/projects/#dissertation">{m.title} →</a>
                      ) : (
                        m.title
                      )}
                    </span>
                    <span
                      className={`edu-mod-mark${m.mark >= 70 ? " is-first" : ""}`}
                    >
                      {m.mark}%
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <p className="edu-x-note">
            UK university marking: 70%+ is First Class level, 60–69% is a 2:1.
          </p>
        </div>
      </details>

      <details className="edu-x" onToggle={track("tlevel")}>
        <summary>
          <Row
            expandable
            detail="T Level in Digital Production, Design and Development · Merit"
            institution="City of Oxford College (Activate Learning)"
            period="2021 – 2023"
          />
        </summary>
        <div className="edu-x-body">
          <p className="edu-x-intro">
            T Levels are the newer technical alternative to A Levels — a
            two-year course <strong>equivalent to three A Levels</strong>,
            designed with employers and built around a substantial industry
            placement.
          </p>
          <ul className="edu-x-points">
            <li>
              Software development, web, data and digital design — hands-on,
              project-based work.
            </li>
            <li>
              Industry placement at <strong>Oxfordshire County Council</strong>{" "}
              as a Customer Support Engineer (Apr 2022 – Jun 2023).
            </li>
            <li>Graded Merit overall.</li>
          </ul>
        </div>
      </details>

      <div className="edu-x">
        <Row
          detail="8 · GCSE Computer Science   ·   6 · GCSE Mathematics"
          institution="Gosford Hill School"
          period="2016 – 2021"
        />
      </div>
    </div>
  );
}
