import { useMemo, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { characters, imageFor } from "./data/characters";
import GraphView from "./components/GraphView";
import DrDoomVsAvengers from "./components/DrDoomVsAvengers";
import CharacterPage from "./components/CharacterPage";
import TrailerContainer from "./components/TrailerContainer";
import Hero from "./components/Hero";
import Countdown from "./components/Countdown";
import "./App.css";

function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function CharacterCard({ character }) {
  const img = imageFor(character.name);
  return (
    <Link to={`/character/${slugify(character.name)}`} className="card">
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
    </Link>
  );
}

function Home() {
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
    <>
      <Hero />
      <div className="hero-content">
        <TrailerContainer />
        <Countdown />
      </div>
      <div className="view-toggle">
        <button className={view === "grid" ? "chip active" : "chip"} onClick={() => setView("grid")}>
          Grid
        </button>
        <button className={view === "game" ? "chip active" : "chip"} onClick={() => setView("game")}>
          Play Doom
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
              <CharacterCard key={c.name} character={c} />
            ))}
            {filtered.length === 0 && <p className="empty">No characters found.</p>}
          </main>
        </>
      ) : view === "game" ? (
        <DrDoomVsAvengers />
      ) : (
        <GraphView />
      )}

      <footer className="footer">
        Unofficial fan site. And there is no affiliation with Marvel or Disney.
      </footer>
    </>
  );
}

export default function App() {
  return (
    <div className="page">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/character/:slug" element={<CharacterPage />} />
      </Routes>
    </div>
  );
}