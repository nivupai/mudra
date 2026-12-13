import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getMudra } from "../data/mudras";
import { loadChunks } from "../data/natyashastraSearch";
import { extractHastaPassage } from "../data/natyashastraHasta";
import "./MudraDetail.css";

export default function MudraDetail() {
  const { slug } = useParams();
  const mudra = getMudra(slug);
  const [active, setActive] = useState(0);

  useEffect(() => setActive(0), [slug]);

  if (!mudra) {
    return (
      <div className="container">
        <h1 className="section-title">Mudra not found</h1>
        <Link to="/archive" className="btn secondary">All hastas</Link>
      </div>
    );
  }

  const related = mudra.related.map(getMudra).filter(Boolean);

  return (
    <div className="detail-page">
      <div className="detail-band wallbg">
        <div className="detail-band-light" aria-hidden="true" />
        <div className="detail-band-inner">
          <Link to="/archive" className="detail-back">← All hastas</Link>

          <section className="detail-top">
            <div className="detail-gallery reveal">
              <div className="niche detail-niche">
                <div className="niche-pic">
                  <div className="niche-glow" aria-hidden="true" />
                  <img className="niche-hand detail-hand" src={mudra.images[active]} alt={`A hand in ${mudra.name}`} />
                </div>
              </div>
              {mudra.images.length > 1 && (
                <div className="detail-thumbs">
                  {mudra.images.map((src, i) => (
                    <button
                      key={src}
                      className={"detail-thumb" + (i === active ? " active" : "")}
                      onClick={() => setActive(i)}
                      aria-label={`Photo ${i + 1} of ${mudra.images.length}`}
                      aria-pressed={i === active}
                    >
                      <img src={src} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="detail-info reveal">
              <p className="eyebrow">
                {mudra.category === "single" ? "Single hand · Asamyukta" : "Double hand · Samyukta"}
              </p>
              <h1 style={{ "--len": Math.max(mudra.name.length, 6) }}>{mudra.name}</h1>
              {mudra.formation && (
                <>
                  <h2 className="detail-h leaf-label">How to form it</h2>
                  <p className="detail-form">{mudra.formation}</p>
                </>
              )}

              <div className="detail-actions">
                <Link to={`/recognize?mudra=${mudra.slug}`} className="btn">
                  Practise with the camera →
                </Link>
                <Link to="/flashcards" className="btn secondary">Flashcards →</Link>
              </div>
            </div>
          </section>
        </div>
        <div className="detail-band-fade" aria-hidden="true" />
      </div>

      <div className="detail-lower">
        {mudra.uses.length > 0 && (
          <section className="detail-block reveal">
            <h2>What it can show</h2>
            <p className="detail-kicker">Viniyoga</p>
            <ul className="detail-uses">
              {mudra.uses.map((u) => (
                <li key={u}>
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
                    <circle cx="8" cy="8" r="7" fill="#E08A1E" />
                    <circle cx="8" cy="8" r="3.5" fill="#F2B54C" />
                  </svg>
                  {u}
                </li>
              ))}
            </ul>
          </section>
        )}

        <NatyashastraPassage mudra={mudra} />

        {related.length > 0 && (
          <section className="detail-block reveal">
            <h2>Don't confuse with</h2>
            <div className="detail-related">
              {related.map((r) => (
                <Link key={r.slug} to={`/archive/${r.slug}`} className="detail-related-card">
                  <div className="niche detail-mini">
                    <div className="niche-pic">
                      <div className="niche-glow" aria-hidden="true" />
                      <img className="niche-hand" src={r.images[0]} alt="" loading="lazy" />
                    </div>
                  </div>
                  <div>
                    <strong>{r.name}</strong>
                    <span>{r.description}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

// Break a long passage into palm-leaf sized pieces at sentence ends.
function leaves(text, size = 260) {
  const sentences = text.match(/[^.!?]+[.!?]+["')\]]*\s*|[^.!?]+$/g) || [text];
  const out = [];
  let cur = "";
  for (const s of sentences) {
    // a piece that starts in lower case follows an abbreviation like "lit.", not a sentence end
    if (cur && (cur + s).length > size && !/^[a-z]/.test(s.trim())) {
      out.push(cur.trim());
      cur = s;
    } else {
      cur += s;
    }
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

const LEAVES_SHOWN = 2;

function NatyashastraPassage({ mudra }) {
  const ns = mudra.natyashastra;
  const [passage, setPassage] = useState(null); // { text, pages } | "error"
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    setPassage(null);
    setExpanded(false);
    if (!ns) return;
    let cancelled = false;
    loadChunks()
      .then((all) => {
        if (cancelled) return;
        const chunks = ns.chunks.map((i) => all[i]).filter(Boolean);
        const pages = [...new Set(chunks.map((c) => c.page))];
        setPassage({ text: extractHastaPassage(chunks, ns.name), pages });
      })
      .catch(() => !cancelled && setPassage("error"));
    return () => {
      cancelled = true;
    };
  }, [mudra.slug, ns]);

  // a hasta Bharata describes opens at its verse in chapter 9; the others search
  const readLink = ns
    ? `/natyashastra/9?hasta=${encodeURIComponent(ns.name)}`
    : `/natyashastra/search?q=${encodeURIComponent(mudra.name)}`;
  const loaded = ns && passage && passage !== "error" && passage.text;
  const all = loaded ? leaves(passage.text) : [];
  const shown = expanded ? all : all.slice(0, LEAVES_SHOWN);

  return (
    <section className="detail-block detail-ns reveal">
      <h2>
        In the <em>Natyashastra</em>
      </h2>

      {!ns && (
        <p className="detail-ns-note">
          {mudra.name} isn't one of the hastas Bharata describes in the
          Natyashastra. It comes from the later Abhinaya Darpana, the text most
          Bharatanatyam schools teach from.
        </p>
      )}

      {ns && passage === null && <p className="detail-ns-note">Loading the passage…</p>}
      {ns && passage === "error" && (
        <p className="detail-ns-note">Couldn't load the passage. Try the search instead.</p>
      )}

      {loaded && (
        <>
          <p className="detail-kicker">Chapter 9</p>
          <div className="olai-stack">
            {shown.map((t, i) => (
              <div key={i} className={"olai" + (i % 2 ? " o2" : "")}>
                <span className="olai-hole left" aria-hidden="true" />
                <span className="olai-hole right" aria-hidden="true" />
                <p>{t}</p>
              </div>
            ))}
          </div>
          {all.length > LEAVES_SHOWN && (
            <button className="detail-ns-more" onClick={() => setExpanded((e) => !e)}>
              {expanded ? "Show less" : "Read the full passage"}
            </button>
          )}
        </>
      )}

      <Link to={readLink} className="detail-ns-search">
        {ns ? "Read this in chapter 9 →" : `Search the Natyashastra for ${mudra.name} →`}
      </Link>
    </section>
  );
}
