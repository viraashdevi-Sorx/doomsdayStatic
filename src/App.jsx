import { useMemo, useState } from "react";
import { characters, imageFor } from "./data/characters";
import GraphView from "./components/GraphView";
import "./App.css";

const byName = Object.fromEntries(characters.map((c) => [c.name, c]));

function CharacterCard({ character, onSelect }) {
  const img = imageFor(character.name);
  return (
    <button className="card" onClick={() => onSelect(character)}>
      <div className="card-image">
        {img ? (
          <img src={img} alt={character.name} loading="lazy" />
        ) : (
          <div className="card-fallback">{character.name[0]}</div>
        )}
      </div>
      <div className="card-body">
        <h3>{character.name}</h3>
        <p className="alter-ego">{character.alterEgo}</p>
        <p className="actor">{character.actor}</p>
      </div>
    </button>
  );
}

function CharacterModal({ character, onClose, onSelect }) {
  if (!character) return null;
  const img = imageFor(character.name);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <div className="modal-hero">
          {img ? (
            <img src={img} alt={character.name} />
          ) : (
            <div className="modal-fallback">{character.name[0]}</div>
          )}
          <div className="modal-hero-info">
            <h2>{character.name}</h2>
            <p className="alter-ego">{character.alterEgo}</p>
            <p>
              <strong>Portrayed by:</strong> {character.actor}
            </p>
            <p>
              <strong>Affiliation:</strong> {character.team}
            </p>
          </div>
        </div>
        <p className="modal-desc">{character.description}</p>
        <h4>Relations</h4>
        <ul className="relations">
          {character.relations.map((r) => (
            <li key={r.name}>
              {byName[r.name] ? (
                <button className="relation-link" onClick={() => onSelect(byName[r.name])}>
                  {r.name}
                </button>
              ) : (
                <span>{r.name}</span>
              )}
              <span className="relation-type">{r.relation}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function App() {
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState("");
  const [team, setTeam] = useState("All");
  const [view, setView] = useState("grid");

  const teams = useMemo(
    () => ["All", ...new Set(characters.map((c) => c.team))],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return characters.filter(
      (c) =>
        (team === "All" || c.team === team) &&
        (!q ||
          c.name.toLowerCase().includes(q) ||
          c.alterEgo.toLowerCase().includes(q) ||
          c.actor.toLowerCase().includes(q))
    );
  }, [query, team]);

  return (
    <div className="page">
      <header className="site-header">
        <img src="/logo.jpg" alt="Viraash" className="site-logo" />
        <span className="site-caption">madness of MCU</span>
      </header>

      <header className="hero">
        <p className="hero-kicker">Marvel Cinematic Universe</p>
        <h1>
          Avengers: <span>Doomsday</span>
        </h1>
        <p className="hero-sub">
          Meet the heroes and villains assembling for the MCU's biggest event.
          Select a character to see their story and connections.
        </p>
      </header>

      <section className="trailers">
        <div className="trailers-grid">
          <div className="trailer-card">
            <iframe
              src="https://www.youtube.com/embed/Wb8Tq_HD4E8"
              title="Avengers: Doomsday - Official Trailer"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            <h3>Avengers: Doomsday — Official Trailer</h3>
          </div>
        </div>
      </section>

      <div className="view-toggle">
        <button className={view === "grid" ? "chip active" : "chip"} onClick={() => setView("grid")}>
          Grid
        </button>
        <button className={view === "graph" ? "chip active" : "chip"} onClick={() => setView("graph")}>
          Relationship Graph
        </button>
      </div>

      {view === "grid" ? (
        <>
          <div className="controls">
        <input
          type="search"
          placeholder="Search characters, actors…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="team-filters">
          {teams.map((t) => (
            <button
              key={t}
              className={team === t ? "chip active" : "chip"}
              onClick={() => setTeam(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

          <main className="grid">
            {filtered.map((c) => (
              <CharacterCard key={c.name} character={c} onSelect={setSelected} />
            ))}
            {filtered.length === 0 && <p className="empty">No characters found.</p>}
          </main>
        </>
      ) : (
        <GraphView onSelect={setSelected} />
      )}

      <section className="faq">
        <h2>Avengers: Doomsday — FAQ</h2>
        <details>
          <summary>When does Avengers: Doomsday release?</summary>
          <p>Avengers: Doomsday releases in theaters on December 18, 2026.</p>
        </details>
        <details>
          <summary>Who plays Doctor Doom?</summary>
          <p>
            Robert Downey Jr. plays Victor von Doom / Doctor Doom — the film's
            central antagonist and one of Marvel's most iconic villains.
          </p>
        </details>
        <details>
          <summary>Who is in the Avengers: Doomsday cast?</summary>
          <p>
            The confirmed and reported cast spans the Avengers (Chris Evans,
            Chris Hemsworth, Scarlett Johansson, Paul Rudd and more), the
            Fantastic Four, the X-Men, Wakanda's heroes, and a new generation
            of MCU characters.
          </p>
        </details>
        <details>
          <summary>Is Avengers: Doomsday the next Avengers movie?</summary>
          <p>
            Yes — it is the sequel to Avengers: Endgame (2019) and directed by
            Anthony and Joe Russo, following Avengers: Infinity War and
            Endgame.
          </p>
        </details>
      </section>

      <footer className="footer">
        Unofficial fan site. Marvel and MCU characters are property of Marvel
        Studios / Disney. Images via Wikipedia.
      </footer>

      <CharacterModal
        character={selected}
        onClose={() => setSelected(null)}
        onSelect={setSelected}
      />
    </div>
  );
}
