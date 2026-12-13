import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ABOUT, FOR_DANCERS, MISSING, loadReaderIndex, parseRef } from "../data/natyashastraReader";
import "./NatyaReader.css";

const TRY = ["peacock", "eight rasas", "karanas"];

// The front page of the Natyashastra: search box, the chapters a dancer
// reaches for first, then every chapter in the order of the text.
export default function NatyaContents() {
  const navigate = useNavigate();
  const [chapters, setChapters] = useState(null); // null | [] | "error"
  const [query, setQuery] = useState("");

  useEffect(() => {
    let cancelled = false;
    loadReaderIndex()
      .then((list) => !cancelled && setChapters(list))
      .catch(() => !cancelled && setChapters("error"));
    return () => {
      cancelled = true;
    };
  }, []);

  function onSubmit(e) {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    const ref = parseRef(q);
    if (ref) navigate(`/natyashastra/${ref.chapter}?verse=${ref.verse}`);
    else navigate(`/natyashastra/search?q=${encodeURIComponent(q)}`);
  }

  const list = Array.isArray(chapters) ? chapters : [];
  const byNumber = new Map(list.map((c) => [c.n, c]));
  const picks = FOR_DANCERS.map((n) => byNumber.get(n)).filter(Boolean);

  return (
    <div className="rd-page rd-contents">
      <p className="eyebrow rd-center">Bharata Muni</p>
      <h1 className="rd-title">The Natyashastra</h1>
      <p className="rd-intro">
        The full text in English, in Manomohan Ghosh's translation. Read it chapter by chapter, or search for a
        word, a hasta or a verse.
      </p>

      <form className="rd-find" onSubmit={onSubmit} role="search">
        <input
          type="search"
          aria-label="Search the Natyashastra"
          placeholder="Search the text, or type 9.39 to go to a verse"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" className="rd-pill">Search</button>
      </form>
      <p className="rd-try">
        <span>Try</span>
        {TRY.map((t) => (
          <Link key={t} to={`/natyashastra/search?q=${encodeURIComponent(t)}`}>{t}</Link>
        ))}
        <Link to="/natyashastra/9?verse=39">9.39</Link>
      </p>
      <p className="rd-center rd-ask">
        <Link to="/natyashastra/search" className="btn secondary">Ask the guide a question →</Link>
      </p>

      {chapters === null && <p className="rd-status">Loading the chapters…</p>}
      {chapters === "error" && <p className="rd-status">Couldn't load the chapter list. Check your connection and reload.</p>}

      {picks.length > 0 && (
        <section className="rd-sec">
          <header className="rd-sec-head">
            <h2>For dancers</h2>
            <p>Movement and expression</p>
          </header>
          <div className="rd-picks">
            {picks.map((c) => (
              <Link key={c.n} to={`/natyashastra/${c.n}`} className="rd-pick">
                <span className="rd-pick-n">{c.n}</span>
                <span className="rd-pick-t">{c.title}</span>
                <span className="rd-pick-s">{ABOUT[c.n]}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {list.length > 0 && (
        <section className="rd-sec">
          <header className="rd-sec-head">
            <h2>All chapters</h2>
            <p>In the order of the text</p>
          </header>
          <div className="rd-all">
            {list.map((c) => (
              <div key={c.n} className="rd-row-wrap">
                <Link to={`/natyashastra/${c.n}`} className="rd-row">
                  <span className="rd-row-n">{c.n}</span>
                  <span>
                    <span className="rd-row-t">{c.title}</span>
                    <span className="rd-row-s">{ABOUT[c.n]}</span>
                  </span>
                </Link>
                {c.n === MISSING.after && (
                  <div className="rd-row rd-row-gap">
                    <span className="rd-row-n">28</span>
                    <span>
                      <span className="rd-row-t">{MISSING.label}</span>
                      <span className="rd-row-s">{MISSING.note}</span>
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      <p className="rd-credit">
        The Natyashastra ascribed to Bharata Muni, translated into English by Manomohan Ghosh, 1951. The text here
        was transcribed from a scan and has not been fully proofread.
      </p>
    </div>
  );
}
