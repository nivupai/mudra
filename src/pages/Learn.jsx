import { Link } from "react-router-dom";
import { MUDRAS } from "../data/mudras";
import "./Learn.css";

const FEATURES = [
  {
    to: "/archive",
    title: "Archive",
    desc: `All ${MUDRAS.length} hastas with photos and their uses, then feet and stances, the adavus, and the movements of the eyes, head and neck.`,
  },
  {
    to: "/flashcards",
    title: "Flashcards",
    desc: "Flip, shuffle, and sort mudras into \"know it\" and \"still learning\" piles.",
  },
  {
    to: "/quiz",
    title: "Quiz",
    desc: "Timed multiple-choice rounds: name a mudra from its photo, and back again.",
  },
  {
    to: "/recognize",
    title: "Practice",
    desc: "Make each mudra for your camera and hold it until the ring fills. A round of eight at a time.",
  },
  {
    to: "/natyashastra",
    title: "Natyashastra",
    desc: "Read Ghosh's English translation chapter by chapter, search it, or ask the optional AI guide.",
  },
];

export default function Learn() {
  return (
    <div className="learn-page">
      <header className="learn-head reveal">
        <h1>
          Where would you like <em>to begin?</em>
        </h1>
        <p>
          New to the hastas? Start in the archive, then drill with flashcards and
          practice with your camera.
        </p>
      </header>
      <div className="learn-grid">
        {FEATURES.map((f, i) => (
          <Link key={f.to} to={f.to} className="learn-card slab reveal" style={{ "--reveal-delay": `${i * 0.12}s` }}>
            <div className="learn-card-light" aria-hidden="true" />
            <h2>{f.title}</h2>
            <p>{f.desc}</p>
            <span className="learn-go" aria-hidden="true">Enter →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
