import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { SECTIONS } from "../data/abhinaya";
import "./Abhinaya.css";

function sourceLabel(source) {
  if (source === "AD") return "Abhinaya Darpana";
  return source.replace(/^NS/, "Nāṭyaśāstra");
}

function ItemCard({ item }) {
  return (
    <div className="abh-item">
      <div className="abh-item-head">
        <span className="abh-item-name">{item.name}</span>
        {item.meaning && <span className="abh-item-meaning">{item.meaning}</span>}
      </div>
      {item.how && <p className="abh-item-how">{item.how}</p>}
      {item.uses && (
        <p className="abh-item-uses">
          <span>Uses:</span> {item.uses}
        </p>
      )}
    </div>
  );
}

export default function Abhinaya() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const activeId = params.get("tab") || SECTIONS[0].id;
  const section = SECTIONS.find((s) => s.id === activeId) || SECTIONS[0];

  const q = query.trim().toLowerCase();
  const groups = useMemo(() => {
    if (!q) return section.groups;
    return section.groups
      .map((g) => ({
        ...g,
        items: g.items.filter((it) =>
          [it.name, it.meaning, it.how, it.uses].some((f) => f && f.toLowerCase().includes(q))
        ),
        note: g.note && g.note.toLowerCase().includes(q) ? g.note : null,
      }))
      .filter((g) => g.items.length > 0 || g.note);
  }, [section, q]);

  return (
    <div className="container abh-page">
      <h1 className="section-title">Abhinaya</h1>
      <p className="section-sub">
        Everything beyond the hands: head, eyes, neck, face, body, movement, and the rasa
        and bhava they express. For hand gestures, see the{" "}
        <Link to="/archive">Hasta Archive</Link>. Bharatanatyam classes usually teach the
        Abhinaya Darpana lists; the fuller Nāṭyaśāstra lists are shown alongside.
      </p>

      <div className="abh-tabs" role="tablist">
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            role="tab"
            aria-selected={s.id === section.id}
            className={"abh-tab" + (s.id === section.id ? " active" : "")}
            onClick={() => {
              setParams({ tab: s.id });
              setQuery("");
            }}
          >
            {s.title}
          </button>
        ))}
      </div>

      <div className="abh-section-head">
        <h2>
          {section.title} <span className="abh-sanskrit">{section.sanskrit}</span>
        </h2>
        <p>{section.intro}</p>
        <input
          className="archive-search"
          placeholder={`Search ${section.title.toLowerCase()}…`}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {groups.length === 0 && <p className="archive-empty">Nothing matches "{query}".</p>}

      {groups.map((g) => (
        <section key={g.title} className="abh-group">
          <h3 className="abh-group-title">
            {g.title} <span className="abh-source">{sourceLabel(g.source)}</span>
          </h3>
          {g.note && <p className="abh-note">{g.note}</p>}
          {g.items.length > 0 && (
            <div className="abh-grid">
              {g.items.map((it) => (
                <ItemCard key={it.name} item={it} />
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
