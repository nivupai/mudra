import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { SINGLE_HAND, DOUBLE_HAND } from "../data/mudras";
import { TECHNIQUE, getSection } from "../data/technique";
import "./Archive.css";

const HASTA_TABS = [
  { key: "single", label: "Single hand · Asamyukta", list: SINGLE_HAND },
  { key: "double", label: "Double hand · Samyukta", list: DOUBLE_HAND },
];

// The archive's sections. The hastas are the photo wall; the rest are text.
const SECTIONS = [
  { key: "hastas", to: "/archive", label: "Hastas" },
  ...TECHNIQUE.map((s) => ({ key: s.key, to: `/archive/s/${s.key}`, label: s.title })),
];

export default function Archive() {
  const { section: sectionKey } = useParams();
  const section = sectionKey ? getSection(sectionKey) : null;
  const current = section ? section.key : "hastas";

  return (
    <div className="archive-page wallbg">
      <div className="archive-light" aria-hidden="true" />
      <div className="archive-inner">
        <header className="archive-head reveal">
          <p className="eyebrow">{section ? section.sanskrit : "Hasta kosha"}</p>
          <h1>{section ? section.title : "The hastas"}</h1>
        </header>

        <nav className="archive-sections" aria-label="Archive sections">
          {SECTIONS.map((s) => (
            <Link key={s.key} to={s.to} className={"archive-section" + (s.key === current ? " active" : "")}>
              {s.label}
            </Link>
          ))}
        </nav>

        {sectionKey && !section && <p className="archive-intro">That section doesn't exist.</p>}
        {section ? <Technique key={section.key} section={section} /> : !sectionKey && <Hastas />}
      </div>
    </div>
  );
}

function Hastas() {
  const [tab, setTab] = useState("single");
  const shown = HASTA_TABS.find((t) => t.key === tab).list;
  return (
    <>
      <div className="archive-tabs" role="tablist">
        {HASTA_TABS.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={tab === t.key}
            className={"archive-tab" + (tab === t.key ? " active" : "")}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="archive-wall">
        {shown.map((m, i) => (
          <Link
            key={m.slug}
            to={`/archive/${m.slug}`}
            className="archive-niche reveal"
            style={{ "--reveal-delay": `${(i % 4) * 0.09}s` }}
          >
            <div className="niche">
              <div className="niche-pic">
                <div className="niche-glow" aria-hidden="true" style={{ animationDelay: `${-(i % 5) * 0.7}s` }} />
                <img className="niche-hand" src={m.images[0]} alt="" loading="lazy" />
              </div>
              <span className="leaf-label">{m.name}</span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

// A text section: each group is a heading and a wall of small stone tablets.
function Technique({ section }) {
  return (
    <>
      {section.intro && <p className="archive-intro reveal">{section.intro}</p>}

      {section.groups.length > 1 && (
        <nav className="archive-jump" aria-label={`In ${section.title}`}>
          {section.groups.map((g) => (
            <a
              key={g.key}
              href={`#${g.key}`}
              onClick={(e) => {
                // the site uses hash routes, so scroll by hand
                e.preventDefault();
                document.getElementById(g.key)?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
            >
              {g.title}
            </a>
          ))}
        </nav>
      )}

      {section.groups.map((g) => (
        <section key={g.key} id={g.key} className="tech-group">
          {g.title && (
            <header className="tech-group-head reveal">
              <h2>{g.title}</h2>
              {g.sub && <p>{g.sub}</p>}
            </header>
          )}
          <div className="tech-grid">
            {g.items.map((it, i) => (
              <article key={it.name} className="tech-card slab reveal" style={{ "--reveal-delay": `${(i % 3) * 0.1}s` }}>
                <div className="tech-card-light" aria-hidden="true" />
                <h3>{it.name}</h3>
                {it.gloss && <p className="tech-gloss">{it.gloss}</p>}
                {it.syllables && <p className="tech-syllables">{it.syllables}</p>}
                <p className="tech-how">{it.how}</p>
                {it.uses && (
                  <p className="tech-uses">
                    <span>Shows</span> {it.uses.join(" · ")}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
