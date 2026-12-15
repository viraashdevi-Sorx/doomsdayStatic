import { useParams } from "react-router-dom";
import { characters, imageFor } from "../data/characters";
import Hero from "./Hero";
import TrailerContainer from "./TrailerContainer";
import Countdown from "./Countdown";
import "./CharacterPage.css";

export default function CharacterPage() {
  const { slug } = useParams();
  const character = characters.find((c) => slugify(c.name) === slug);

  if (!character) {
    return (
      <div className="character-page not-found">
        <h1>Character not found</h1>
        <a href="/">Return to guide</a>
      </div>
    );
  }

  const img = imageFor(character.name);
  const byName = Object.fromEntries(characters.map((c) => [c.name, c]));

  return (
    <div className="character-page">
      <Hero />
      <div className="cp-hero-content">
        <TrailerContainer />
        <Countdown />
      </div>
      <div className="cp-header">
        <div className="cp-hero">
          {img ? (
            <img src={img} alt={character.name} />
          ) : (
            <div className="cp-fallback">{character.name[0]}</div>
          )}
          <div className="cp-hero-info">
            <h1>{character.name}</h1>
            <p className="cp-alter-ego">{character.alterEgo}</p>
            <p>
              <strong>Portrayed by:</strong> {character.actor}
            </p>
            <p>
              <strong>Affiliation:</strong> {character.team}
            </p>
          </div>
        </div>
      </div>

      <div className="cp-content">
        <section className="cp-section">
          <h2>About</h2>
          <p>{character.description}</p>
        </section>

        <section className="cp-section">
          <h2>Relations</h2>
          <ul className="cp-relations">
            {character.relations.map((r) => (
              <li key={r.name}>
                {byName[r.name] ? (
                  <a href={`/character/${slugify(r.name)}`}>{r.name}</a>
                ) : (
                  <span>{r.name}</span>
                )}
                <span className="cp-relation-type">{r.relation}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="cp-section">
          <h2>Related Characters</h2>
          <div className="cp-related">
            {characters
              .filter((c) => c.team === character.team && c.name !== character.name)
              .slice(0, 6)
              .map((c) => (
                <a key={c.name} href={`/character/${slugify(c.name)}`} className="cp-related-card">
                  <div className="cp-related-img">
                    {imageFor(c.name) ? (
                      <img src={imageFor(c.name)} alt={c.name} loading="lazy" />
                    ) : (
                      <div className="cp-related-fallback">{c.name[0]}</div>
                    )}
                  </div>
                  <span>{c.name}</span>
                </a>
              ))}
          </div>
        </section>
      </div>

      <div className="cp-footer">
        <a href="/">← Back to Character Guide</a>
      </div>
    </div>
  );
}

function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
