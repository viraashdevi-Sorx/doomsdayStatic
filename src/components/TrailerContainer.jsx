import "./TrailerContainer.css";

// Replace video ID with actual Avengers: Doomsday trailer when available
const TRAILER_ID = "Wb8Tq_HD4E8";

export default function TrailerContainer() {
  return (
    <div className="trailer-container">
      <h3 className="trailer-title">Avengers: Doomsday — Official Trailer</h3>
      <div className="trailer-iframe-wrap">
        <iframe
          src={`https://www.youtube.com/embed/${TRAILER_ID}?autoplay=0&mute=0`}
          title="Avengers: Doomsday Trailer"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}
