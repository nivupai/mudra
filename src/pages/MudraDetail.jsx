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
      <div className="container detail-page">
        <p>Mudra not found.</p>
        <Link to="/archive" className="btn secondary">Back to archive</Link>
      </div>
    );
  }

  const related = mudra.related.map(getMudra).filter(Boolean);
  const otherSpellings = mudra.aka.filter((a) => a.toLowerCase() !== mudra.name.toLowerCase());

  return (
    <div className="container detail-page">
      <Link to="/archive" className="back-link">← Back to archive</Link>

      <div className="detail-grid">
        <div className="detail-gallery">
          <div className="detail-main-img">
            <img src={mudra.images[active]} alt={mudra.name} />
          </div>
          <div className="detail-thumbs">
            {mudra.images.map((src, i) => (
              <button
                key={src}
                className={"detail-thumb" + (i === active ? " active" : "")}
                onClick={() => setActive(i)}
                aria-label={`Photo ${i + 1}`}
              >
                <img src={src} alt="" />
              </button>
            ))}
          </div>
        </div>

        <div className="detail-info">
          <span className={`pill ${mudra.category}`}>
            {mudra.category === "single" ? "Single hand (Asamyukta)" : "Double hand (Samyukta)"}
          </span>
          <h1>{mudra.name}</h1>
          {mudra.meaning && <p className="detail-meaning">{mudra.meaning}</p>}
          {otherSpellings.length > 0 && (
            <p className="detail-aka">Also written {otherSpellings.join(", ")}</p>
          )}
          <p className="detail-desc">{mudra.description}</p>

          {mudra.formation && (
            <section className="detail-section">
              <h2>How to form it</h2>
              <p>{mudra.formation}</p>
            </section>
          )}

          {mudra.uses.length > 0 && (
            <section className="detail-section">
              <h2>Uses (viniyoga)</h2>
              <ul className="detail-uses">
                {mudra.uses.map((u) => (
                  <li key={u}>{u}</li>
                ))}
              </ul>
            </section>
          )}

          <div className="detail-actions">
            <Link to={`/recognize?mudra=${mudra.slug}`} className="btn gold">
              Practice with the camera
            </Link>
            <Link to="/flashcards" className="btn secondary">Flashcards</Link>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="detail-block">
          <h2 className="detail-block-title">Don't confuse with</h2>
          <div className="detail-related">
            {related.map((r) => (
              <Link key={r.slug} to={`/archive/${r.slug}`} className="detail-related-card">
                <img src={r.images[0]} alt="" loading="lazy" />
                <div>
                  <strong>{r.name}</strong>
                  <span>{r.description}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <NatyashastraPassage mudra={mudra} />
    </div>
  );
}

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

  const searchTerm = ns ? ns.name : mudra.name;
  const searchLink = `/natyashastra?q=${encodeURIComponent(searchTerm)}`;

  return (
    <section className="detail-block detail-ns">
      <h2 className="detail-block-title">In the Natyashastra</h2>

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

      {ns && passage && passage !== "error" && passage.text && (
        <>
          <p className="detail-ns-note">
            Bharata calls this hasta <strong>{ns.name}</strong>. Here is how he
            defines it and what it shows (chapter 9, The Gestures of Hands,
            {passage.pages.length > 1 ? "pages" : "page"} {passage.pages.join("–")}). The Natyashastra is older than
            the Abhinaya Darpana, so the form or uses can differ from what you
            learn in class.
          </p>
          <blockquote
            className={"detail-ns-quote" + (passage.text.length > 420 && !expanded ? " clamped" : "")}
          >
            {passage.text}
          </blockquote>
          {passage.text.length > 420 && (
            <button className="detail-ns-more" onClick={() => setExpanded((e) => !e)}>
              {expanded ? "Show less" : "Read the full passage"}
            </button>
          )}
          <p className="detail-ns-credit">Manomohan Ghosh's English translation (1951).</p>
        </>
      )}

      <Link to={searchLink} className="btn secondary detail-ns-search">
        Search the Natyashastra for {searchTerm}
      </Link>
    </section>
  );
}
