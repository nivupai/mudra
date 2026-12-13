import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { MUDRAS } from "../data/mudras";
import { blockForVerse, loadChapter, loadReaderIndex } from "../data/natyashastraReader";
import "./NatyaReader.css";

const SUPERSCRIPT = "¹²³⁴⁵⁶⁷⁸⁹⁰";
const DIGIT = Object.fromEntries([...SUPERSCRIPT].map((c, i) => [c, String((i + 1) % 10)]));
const NOTE_MARK = new RegExp(`([${SUPERSCRIPT}]+)`);
const TAG = /^\[(?:Uses|Skt)\] /;

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// The hastas of the archive that Bharata describes in chapter 9, by the name
// the translation uses. A few archive entries share one name; keep the first.
const HASTAS = (() => {
  const byName = new Map();
  for (const m of MUDRAS) {
    const name = m.natyashastra?.name;
    if (name && !byName.has(name)) byName.set(name, m);
  }
  return byName;
})();

/** For chapter 9: which verse defines which hasta ("Pataka (flag)—..."). */
function findPlates(chapter) {
  const plates = new Map(); // verse id -> [mudra]
  if (chapter.n !== 9) return plates;
  const verses = chapter.blocks.filter((b) => b.t === "v");
  for (const [name, mudra] of HASTAS) {
    const def = new RegExp(`\\b${escapeRegex(name)}\\b[^.—]{0,60}—`);
    const hit = verses.find((b) => def.test(b.text.join(" ")));
    if (!hit) continue;
    if (!plates.has(hit.id)) plates.set(hit.id, []);
    plates.get(hit.id).push({ name, mudra });
  }
  return plates;
}

export default function NatyaChapter() {
  const { chapter: param } = useParams();
  const [params] = useSearchParams();
  const number = Number(param);
  const [index, setIndex] = useState([]);
  const [chapter, setChapter] = useState(null); // null | object | "error"
  const [find, setFind] = useState(() => params.get("find") || "");
  const [current, setCurrent] = useState(0);
  const [verseInput, setVerseInput] = useState("");
  const [active, setActive] = useState(0); // index of the section on screen
  const [target, setTarget] = useState(null); // verse id to flash
  const articleRef = useRef(null);

  useEffect(() => {
    loadReaderIndex().then(setIndex).catch(() => {});
  }, []);

  useEffect(() => {
    let cancelled = false;
    setChapter(null);
    setActive(0);
    setFind(params.get("find") || "");
    setCurrent(0);
    loadChapter(number)
      .then((c) => !cancelled && setChapter(c))
      .catch(() => !cancelled && setChapter("error"));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [number]);

  const loaded = chapter && chapter !== "error" ? chapter : null;
  const plates = useMemo(() => (loaded ? findPlates(loaded) : new Map()), [loaded]);
  const headings = useMemo(() => (loaded ? loaded.blocks.filter((b) => b.t === "h") : []), [loaded]);

  // ---- find in this chapter
  const needle = find.trim().length >= 2 ? find.trim() : "";
  const finder = useMemo(() => (needle ? new RegExp(`(${escapeRegex(needle)})`, "gi") : null), [needle]);
  const total = useMemo(() => {
    if (!loaded || !finder) return 0;
    let n = 0;
    for (const b of loaded.blocks) {
      if (b.t !== "v" && b.t !== "p") continue;
      for (const para of b.text) {
        // count the way the text is drawn: without the paragraph tag, and
        // never across a footnote number
        for (const part of para.replace(TAG, "").split(NOTE_MARK)) {
          if (!NOTE_MARK.test(part)) n += (part.match(finder) || []).length;
        }
      }
    }
    return n;
  }, [loaded, finder]);

  function scrollToVerse(id) {
    const el = document.getElementById(`v-${id}`);
    if (!el) return false;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setTarget(id);
    return true;
  }

  // where to land when the chapter opens: a verse, a hasta, the first match, or the top
  useEffect(() => {
    if (!loaded) return;
    const verse = params.get("verse");
    const hasta = params.get("hasta");
    let id = null;
    if (verse) {
      const exact = loaded.blocks.find((b) => b.t === "v" && b.id === verse);
      const n = parseInt(verse, 10);
      id = exact ? exact.id : Number.isFinite(n) ? blockForVerse(loaded.blocks, n)?.id : null;
    } else if (hasta) {
      for (const [vid, list] of plates) if (list.some((p) => p.name === hasta)) id = vid;
    }
    const timer = setTimeout(() => {
      const marks = [...document.querySelectorAll(".rd-text mark")];
      const verseEl = id ? document.getElementById(`v-${id}`) : null;
      if (verseEl && marks.length) {
        // a search result: go straight to the match inside its verse
        const at = marks.findIndex((m) => verseEl.contains(m));
        if (at >= 0) {
          setTarget(id);
          setCurrent(at);
          marks[at].scrollIntoView({ block: "center" });
          return;
        }
      }
      if (id && scrollToVerse(id)) return;
      if (marks.length) marks[0].scrollIntoView({ block: "center" });
      else window.scrollTo(0, 0);
    }, 60);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded]);

  // keep the "current" match on screen as the reader steps through them
  const firstFind = useRef(true);
  useEffect(() => {
    if (firstFind.current) {
      firstFind.current = false;
      return;
    }
    document.querySelector("mark.rd-cur")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [current, needle]);

  // which section the reader is in, for the list at the side
  useEffect(() => {
    if (!loaded || headings.length === 0) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const nodes = articleRef.current?.querySelectorAll("h2.rd-h") || [];
      let on = 0;
      nodes.forEach((node, i) => {
        if (node.getBoundingClientRect().top < 160) on = i;
      });
      setActive(on);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [loaded, headings.length]);

  function step(delta) {
    if (!total) return;
    setCurrent((c) => (c + delta + total) % total);
  }

  function goToVerse(e) {
    e.preventDefault();
    const n = parseInt(verseInput, 10);
    if (!loaded || !Number.isFinite(n)) return;
    const block = blockForVerse(loaded.blocks, n);
    if (block) scrollToVerse(block.id);
  }

  function goToSection(i) {
    articleRef.current?.querySelectorAll("h2.rd-h")[i]?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (!Number.isInteger(number) || chapter === "error") {
    return (
      <div className="rd-page">
        <h1 className="rd-title">Chapter not found</h1>
        <p className="rd-center">
          <Link to="/natyashastra" className="btn">All chapters →</Link>
        </p>
      </div>
    );
  }

  const position = index.findIndex((c) => c.n === number);
  const previous = position > 0 ? index[position - 1] : null;
  const next = position >= 0 && position < index.length - 1 ? index[position + 1] : null;
  const title = loaded?.title || index[position]?.title || "";

  // match counter shared by every paragraph, in reading order
  let seen = 0;
  const cur = total ? current % total : -1;

  /** Text with the search word marked and footnote numbers raised. */
  function rich(text, key) {
    return text.split(NOTE_MARK).map((part, i) => {
      if (i % 2) {
        return (
          <sup key={`${key}-${i}`} className="rd-fn">
            {[...part].map((c) => DIGIT[c]).join("")}
          </sup>
        );
      }
      if (!finder) return part;
      return part.split(finder).map((piece, j) => {
        if (j % 2 === 0) return piece;
        const mine = seen++;
        return (
          <mark key={`${key}-${i}-${j}`} className={mine === cur ? "rd-cur" : undefined}>
            {piece}
          </mark>
        );
      });
    });
  }

  /** In the lists that open chapter 9, hasta names link to their archive page. */
  function withHastaLinks(text, key) {
    const parts = text.split(/(\b[A-Z][a-z]+\b)/);
    return parts.map((part, i) => {
      const mudra = i % 2 ? HASTAS.get(part) : null;
      if (!mudra) return rich(part, `${key}-${i}`);
      return (
        <Link key={`${key}-${i}`} to={`/archive/${mudra.slug}`} className="rd-hasta">
          {rich(part, `${key}-${i}`)}
        </Link>
      );
    });
  }

  function paragraph(text, key, linkNames) {
    let label = null;
    let cls = "";
    if (text.startsWith("[Uses] ")) {
      label = "Uses";
      text = text.slice(7);
    } else if (text.startsWith("[Skt] ")) {
      cls = "rd-skt";
      text = text.slice(6);
    }
    return (
      <p key={key} className={cls || undefined}>
        {label && <span className="rd-lab">{label}</span>}
        {linkNames ? withHastaLinks(text, key) : rich(text, key)}
      </p>
    );
  }

  return (
    <div className="rd-page rd-chapter">
      <Link to="/natyashastra" className="rd-back">← All chapters</Link>
      <p className="eyebrow rd-center">Natyashastra · Chapter {number}</p>
      <h1 className="rd-title">{title}</h1>
      {loaded && <p className="rd-meta">{loaded.verses} verses</p>}
      {chapter === null && <p className="rd-status">Loading the chapter…</p>}

      {loaded && (
        <div className="rd-cols">
          <aside className="rd-rail">
            <form className="rd-find rd-find-sm" onSubmit={(e) => { e.preventDefault(); step(1); }} role="search">
              <input
                type="search"
                aria-label="Find in this chapter"
                placeholder="Find in this chapter"
                value={find}
                onChange={(e) => {
                  setFind(e.target.value);
                  setCurrent(0);
                }}
              />
              {needle && (
                <span className="rd-count" aria-live="polite">
                  {total ? `${cur + 1} of ${total}` : "none"}
                </span>
              )}
              <button type="button" className="rd-step" onClick={() => step(-1)} disabled={!total} aria-label="Previous match">‹</button>
              <button type="button" className="rd-step" onClick={() => step(1)} disabled={!total} aria-label="Next match">›</button>
            </form>

            <form className="rd-goto" onSubmit={goToVerse}>
              <label htmlFor="rd-verse">Go to verse</label>
              <input
                id="rd-verse"
                inputMode="numeric"
                placeholder={String(Math.min(39, loaded.verses))}
                value={verseInput}
                onChange={(e) => setVerseInput(e.target.value)}
              />
            </form>

            {headings.length > 1 && (
              <>
                <label className="rd-tocsel">
                  <span>In this chapter</span>
                  <select value={active} onChange={(e) => goToSection(Number(e.target.value))}>
                    {headings.map((h, i) => (
                      <option key={i} value={i}>{h.text}</option>
                    ))}
                  </select>
                </label>
                <p className="rd-rail-head">In this chapter</p>
                <ol className="rd-toc">
                  {headings.map((h, i) => (
                    <li key={i}>
                      <button type="button" className={i === active ? "on" : undefined} onClick={() => goToSection(i)}>
                        <span>{h.text}</span>
                        <span>{h.v}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </>
            )}
          </aside>

          <article className="rd-text" ref={articleRef}>
            {loaded.blocks.map((b, i) => {
              if (b.t === "h") {
                return <h2 key={i} className="rd-h">{b.text}</h2>;
              }
              if (b.t === "end") {
                return <p key={i} className="rd-end">{b.text}</p>;
              }
              if (b.t === "p") {
                return (
                  <div key={i} className="rd-v rd-prose">
                    <span className="rd-vn" aria-hidden="true" />
                    <div className="rd-vt">{b.text.map((t, k) => paragraph(t, `${i}-${k}`, false))}</div>
                  </div>
                );
              }
              const shown = plates.get(b.id) || [];
              const linkNames = loaded.n === 9 && b.from < 17;
              return (
                <div key={i} id={`v-${b.id}`} className={"rd-v" + (target === b.id ? " rd-target" : "")}>
                  <span className="rd-vn">{b.id.replace("-", "–").replace(/\.\d+$/, "")}</span>
                  <div className="rd-vt">
                    {b.text.map((t, k) => paragraph(t, `${i}-${k}`, linkNames))}
                    {b.notes?.length > 0 && (
                      <details className="rd-notes">
                        <summary>{b.notes.length === 1 ? "1 note" : `${b.notes.length} notes`}</summary>
                        <ul>
                          {b.notes.map(([n, text], k) => (
                            <li key={k}>
                              {n && <span className="rd-note-n">{n}</span>}
                              {text}
                            </li>
                          ))}
                        </ul>
                      </details>
                    )}
                  </div>
                  {shown.length > 0 && (
                    <div className="rd-plates">
                      {shown.map(({ mudra }) => (
                        <Link key={mudra.slug} to={`/archive/${mudra.slug}`} className="rd-plate">
                          <span className="niche-pic">
                            <span className="niche-glow" aria-hidden="true" />
                            <img className="niche-hand" src={mudra.images[0]} alt={`A hand in ${mudra.name}`} loading="lazy" />
                          </span>
                          <span>
                            <span className="leaf-label">{mudra.name}</span>
                            <small>Open in the archive →</small>
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </article>
        </div>
      )}

      {loaded && (
        <nav className="rd-prevnext" aria-label="Chapters">
          {previous ? (
            <Link to={`/natyashastra/${previous.n}`} className="btn secondary">← {previous.n} · {previous.title}</Link>
          ) : <span />}
          {next ? (
            <Link to={`/natyashastra/${next.n}`} className="btn">{next.n} · {next.title} →</Link>
          ) : <span />}
        </nav>
      )}
    </div>
  );
}
