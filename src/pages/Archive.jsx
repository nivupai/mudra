import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ARCHIVE_SINGLE, ARCHIVE_DOUBLE, ALL_HASTAS } from "../data/mudras";
import "./Archive.css";

function MudraGrid({ mudras }) {
  return (
    <div className="archive-grid">
      {mudras.map((m) => (
        <Link key={m.slug} to={`/archive/${m.slug}`} className="archive-card">
          <div className="archive-card-img">
            {m.images.length > 0 ? (
              <img src={m.images[0]} alt={m.name} loading="lazy" />
            ) : (
              <div className="archive-card-placeholder">Photo coming soon</div>
            )}
          </div>
          <div className="archive-card-caption">
            {m.name}
            {m.meaning && <span className="archive-card-meaning">{m.meaning}</span>}
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function Archive() {
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const matches = (m) =>
    !q ||
    m.name.toLowerCase().includes(q) ||
    m.meaning.toLowerCase().includes(q) ||
    m.uses.some((u) => u.toLowerCase().includes(q));

  const singles = useMemo(() => ARCHIVE_SINGLE.filter(matches), [q]);
  const doubles = useMemo(() => ARCHIVE_DOUBLE.filter(matches), [q]);
  const noResults = query && singles.length === 0 && doubles.length === 0;

  return (
    <div className="container archive-page">
      <h1 className="section-title">Hasta Archive</h1>
      <p className="section-sub">
        Hastas come in two kinds: single-hand gestures (<em>Asamyuta Hasta</em>) and
        two-hand gestures (<em>Samyuta Hasta</em>). This archive covers the 28 Asamyuta
        and 24 Samyuta hastas of the Abhinaya Darpana, with Katakamukha's three variants
        shown separately ({ALL_HASTAS.length} cards). Click any card for how to hold it
        and what it shows. For head, eye and neck movements, see{" "}
        <Link to="/abhinaya">Abhinaya</Link>.
      </p>

      <input
        className="archive-search"
        placeholder="Search by name, meaning or use (e.g. lotus, moon)…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {noResults && <p className="archive-empty">No hastas match "{query}".</p>}

      {singles.length > 0 && (
        <section className="archive-section">
          <h2 className="archive-section-title">
            Single-Hand <span className="archive-section-sub-label">Asamyuta Hasta</span>
          </h2>
          <MudraGrid mudras={singles} />
        </section>
      )}

      {doubles.length > 0 && (
        <section className="archive-section">
          <h2 className="archive-section-title">
            Double-Hand <span className="archive-section-sub-label">Samyuta Hasta</span>
          </h2>
          <MudraGrid mudras={doubles} />
        </section>
      )}
    </div>
  );
}
