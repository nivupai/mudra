import { Link } from "react-router-dom";
import { MUDRAS } from "../data/mudras";
import "./Learn.css";

const FEATURES = [
  {
    to: "/archive",
    title: "Archive",
    numeral: "I",
    desc: `All ${MUDRAS.length} hastas with photos, how to form each one, its uses, and what the Natyashastra says about it.`,
  },
  {
    to: "/flashcards",
    title: "Flashcards",
    numeral: "II",
    desc: "Flip, shuffle, and sort mudras into \"know it\" and \"still learning\" piles.",
  },
  {
    to: "/quiz",
    title: "Quiz",
    numeral: "III",
    desc: "Timed multiple-choice rounds: name a mudra from its photo, and back again.",
  },
  {
    to: "/recognize",
    title: "Practice",
    numeral: "IV",
    desc: "Make each mudra for your camera and hold it until the ring fills. A round of eight at a time.",
  },
  {
    to: "/natyashastra",
    title: "Natyashastra",
    numeral: "V",
    desc: "Search Ghosh's English translation of the Natyashastra, or ask the optional AI guide.",
  },
];

export default function Learn() {
  return (
    <div className="container learn-page">
      <p className="learn-kicker">Natya Archive</p>
      <h1 className="section-title">Where would you like to begin?</h1>
      <p className="section-sub">
        New to the hastas? Start in the archive, then drill with flashcards and
        practice with your camera.
      </p>
      <div className="learn-grid">
        {FEATURES.map((f) => (
          <Link key={f.to} to={f.to} className="learn-card">
            <span className="learn-numeral">{f.numeral}</span>
            <h2>{f.title}</h2>
            <p>{f.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
