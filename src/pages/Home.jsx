import { useState } from "react";
import { Link } from "react-router-dom";
import { MUDRAS, SINGLE_HAND, DOUBLE_HAND } from "../data/mudras";
import "./Home.css";

const BASE = import.meta.env.BASE_URL;

// The hero carving. Put the photo at public/landing/karana.jpg and fill in
// its credit here (most free photos, e.g. on Wikimedia Commons, require one).
const HERO = {
  src: `${BASE}landing/karana.jpg`,
  alt: "Stone relief of a dancer in the Karihasta karana, one arm swung across the body like an elephant's trunk, between two attendants",
  caption: "The Karihasta karana, carved in stone",
  credit: "", // e.g. "Photo: Jean-Pierre Dalbera, CC BY 2.0"
};

const MARGAM = [
  { name: "Alarippu", text: "An opening invocation of pure dance that \"blossoms\" the body, from the eyes and neck out to the arms and feet." },
  { name: "Jatiswaram", text: "Pure dance set to a melody of musical syllables, where the dancer weaves rhythmic patterns (korvais)." },
  { name: "Shabdam", text: "The first piece with words. Short episodes in praise of a deity or patron introduce abhinaya." },
  { name: "Varnam", text: "The centrepiece of the recital, alternating demanding footwork with long passages of expression." },
  { name: "Padam", text: "A slow, lyrical song where the dancer explores a single emotion, often a heroine's love or longing." },
  { name: "Tillana", text: "A fast, joyful finale of pure dance with sculpturesque poses and intricate rhythm." },
  { name: "Mangalam", text: "A short closing prayer of thanks to the gods, the teacher and the audience." },
];

export default function Home() {
  return (
    <div className="landing">
      <section className="landing-hero">
        <div className="container landing-hero-inner">
          <div className="landing-hero-copy">
            <p className="hero-kicker">An interactive hasta kosha</p>
            <h1>Natya Archive</h1>
            <p className="landing-hero-text">
              Learn the {MUDRAS.length} hastas of Bharatanatyam: study them, test
              yourself, and practice with your camera.
            </p>
            <p className="landing-hero-cta">
              Touch the dancer to begin <span aria-hidden="true">→</span>
            </p>
          </div>

          <Link to="/learn" className="karana-portal" aria-label="Begin: go to the learning pages">
            <KaranaImage />
            <span className="karana-portal-label">Enter</span>
          </Link>
        </div>
        <a href="#intro" className="landing-scroll">
          Scroll to read about the dance
          <span aria-hidden="true">↓</span>
        </a>
      </section>

      <section id="intro" className="landing-section">
        <div className="container landing-prose">
          <p className="landing-eyebrow">The dance</p>
          <h2>What is Bharatanatyam?</h2>
          <p>
            Bharatanatyam is a classical dance of Tamil Nadu, in South India.
            It grew out of the dance of temples and royal courts, where it was
            long known as sadir, and took its present name and stage form in
            the 1930s through revivalists such as Rukmini Devi Arundale.
          </p>
          <p>
            Three threads run through every performance. <strong>Nritta</strong> is
            pure dance: rhythm, line and footwork with no story. <strong>Nritya</strong> joins
            movement to meaning, using the hands, face and eyes to show
            emotion. <strong>Natya</strong> is drama, where the dancer becomes the
            characters of a story.
          </p>
        </div>
      </section>

      <section className="landing-section landing-stone">
        <div className="container landing-prose">
          <p className="landing-eyebrow">Dance carved in stone</p>
          <h2>The 108 karanas</h2>
          <p>
            Bharata's Natyashastra, the oldest Indian text on the performing
            arts, names and defines 108 karanas: units of dance that join a
            position of the body, the hands and the feet.
          </p>
          <p>
            Medieval South Indian temples carved them into stone. The
            Brihadeeswarar temple in Thanjavur, built by Rajaraja Chola around
            1000 CE, shows Shiva dancing 81 of them. At the Nataraja temple in
            Chidambaram, the great towers (gopurams) are lined with karana
            panels, and the east tower shows all 108, so dancers today can
            still read them panel by panel.
          </p>
        </div>
      </section>

      <section className="landing-section">
        <div className="container landing-prose">
          <p className="landing-eyebrow">The language of the hands</p>
          <h2>Hastas</h2>
          <p>
            A hasta (or mudra) is a hand gesture with meaning. The Abhinaya
            Darpana, the text most Bharatanatyam schools learn from, divides
            them into single-hand gestures (asamyukta) and double-hand
            gestures (samyukta). One hasta can show many things: Pathaka, a
            flat open hand, can be a cloud, a forest, a river, a blessing or an
            oath, depending on how it moves and where it is held. Its uses are
            called viniyoga.
          </p>
          <p>
            This archive has {SINGLE_HAND.length} single-hand and{" "}
            {DOUBLE_HAND.length} double-hand hastas, each with photos, how to
            form it, its uses, and what Bharata wrote about it.
          </p>
          <Link to="/archive" className="btn">Browse the hastas</Link>
        </div>
      </section>

      <section className="landing-section landing-margam">
        <div className="container">
          <div className="landing-prose">
            <p className="landing-eyebrow">The recital</p>
            <h2>The margam</h2>
            <p>
              A traditional Bharatanatyam recital follows a path, or margam,
              that moves from pure dance into expression and back again.
            </p>
          </div>
          <ol className="margam-list">
            {MARGAM.map((m) => (
              <li key={m.name}>
                <h3>{m.name}</h3>
                <p>{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="landing-section landing-end">
        <div className="container landing-prose landing-center">
          <h2>Ready to begin?</h2>
          <Link to="/learn" className="btn gold">Start learning</Link>
          <p className="landing-credit">
            Mudra photos from the Bharatanatyam Mudra Dataset (Jisha Raj R.,
            College of Engineering Attingal), CC BY-SA 4.0.
            {HERO.credit && <> Hero carving: {HERO.credit}.</>}
          </p>
        </div>
      </section>
    </div>
  );
}

function KaranaImage() {
  const [missing, setMissing] = useState(false);
  if (missing) {
    // Shown until public/landing/karana.jpg is added.
    return (
      <span className="karana-frame karana-placeholder">
        <span>Add a karana photo at public/landing/karana.jpg</span>
      </span>
    );
  }
  return (
    <span className="karana-frame">
      <img src={HERO.src} alt={HERO.alt} onError={() => setMissing(true)} />
      <span className="karana-caption">{HERO.caption}</span>
    </span>
  );
}
