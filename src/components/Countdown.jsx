import { useState, useEffect } from "react";
import "./Countdown.css";

const RELEASE_DATE = new Date("2026-12-18T00:00:00Z");

const TIME_ZONES = [
  { name: "UTC", offset: 0 },
  { name: "New York (EST)", offset: -5 },
  { name: "Los Angeles (PST)", offset: -8 },
  { name: "London (GMT)", offset: 0 },
  { name: "Paris (CET)", offset: 1 },
  { name: "Tokyo (JST)", offset: 9 },
  { name: "Sydney (AEDT)", offset: 11 },
  { name: "Mumbai (IST)", offset: 5.5 },
];

export default function Countdown() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const diff = RELEASE_DATE - now;
  const isPast = diff <= 0;

  const days = Math.floor(Math.abs(diff) / (1000 * 60 * 60 * 24));
  const hours = Math.floor((Math.abs(diff) % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((Math.abs(diff) % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((Math.abs(diff) % (1000 * 60)) / 1000);

  const formatTime = (date, offset) => {
    const local = new Date(date.getTime() + offset * 60 * 60 * 1000);
    return local.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  };

  return (
    <div className="countdown-container">
      <div className="countdown-header">
        {isPast ? (
          <span className="countdown-status released">NOW IN THEATERS</span>
        ) : (
          <span className="countdown-status">RELEASE IN</span>
        )}
      </div>
      <div className="countdown-timer">
        <div className="time-unit">
          <span className="time-value">{String(days).padStart(2, "0")}</span>
          <span className="time-label">Days</span>
        </div>
        <span className="time-separator">:</span>
        <div className="time-unit">
          <span className="time-value">{String(hours).padStart(2, "0")}</span>
          <span className="time-label">Hours</span>
        </div>
        <span className="time-separator">:</span>
        <div className="time-unit">
          <span className="time-value">{String(minutes).padStart(2, "0")}</span>
          <span className="time-label">Minutes</span>
        </div>
        <span className="time-separator">:</span>
        <div className="time-unit">
          <span className="time-value">{String(seconds).padStart(2, "0")}</span>
          <span className="time-label">Seconds</span>
        </div>
      </div>
      <div className="countdown-zones">
        {TIME_ZONES.map((tz) => (
          <div key={tz.name} className="zone">
            <span className="zone-name">{tz.name}</span>
            <span className="zone-time">{formatTime(now, tz.offset)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
