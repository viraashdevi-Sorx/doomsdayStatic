import "./Hero.css";

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero-logo">
        <img src="/logo.jpg" alt="Viraash" />
      </div>
      <p className="hero-madness">MADNESS OF MCU</p>
      <p className="hero-kicker">MARVEL CINEMATIC UNIVERSE</p>
      <h1>
        Avengers: <span>Doomsday</span>
      </h1>
      <p className="hero-sub">
        Meet the heroes and villains assembling for the MCU's biggest event.
        Select a character to see their story and connections.
      </p>
    </header>
  );
}
