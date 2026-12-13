import { Link } from "react-router-dom";
import { asset } from "../data/asset";
import "./Home.css";

const MARGAM = [
  { name: "Alarippu", text: "An invocation that wakes the body, from the eyes outward." },
  { name: "Jatiswaram", text: "Pure dance woven to a melody of musical syllables." },
  { name: "Shabdam", text: "The first words, and the first expression." },
  { name: "Varnam", text: "The centrepiece: footwork and long passages of abhinaya." },
  { name: "Padam", text: "A slow song that explores a single emotion." },
  { name: "Tillana", text: "A fast, joyful finale of rhythm and sculpted poses." },
  { name: "Mangalam", text: "A closing prayer of thanks." },
];

// Karana panels from the Chidambaram gateways. To add one, put the photo in
// public/landing and add a line here with its pixel size.
const KARANAS = [
  {
    src: "landing/karana.jpg",
    w: 934,
    h: 1000,
    caption: "Karihasta karana",
    alt: "Stone relief of a dancer in the Karihasta karana between two attendants",
  },
  {
    src: "landing/karana-2.jpg",
    w: 1400,
    h: 1084,
    caption: "Karana panel, Chidambaram",
    alt: "Stone relief of a dancer in a wide stance with one arm stretched out, between two smaller figures",
  },
];

// The path through the margam rises and dips from one piece to the next, so
// each arch meets its neighbour and the marker sits on the crest or trough.
const ARCH_UP = "M0 30 Q50 -18 100 30";
const ARCH_DOWN = "M0 30 Q50 78 100 30";

export default function Home() {
  return (
    <div className="home">
      <section className="home-hero">
        <div className="home-hero-inner">
          <Link to="/learn" className="home-idol" aria-label="Enter: archive, study and practice">
            <div className="home-halo" aria-hidden="true" />
            <img
              src={asset("theme/nataraja.webp")}
              alt="Bronze idol of Shiva as Nataraja dancing inside a ring of flames"
              width="926"
              height="1100"
            />
          </Link>
          <img className="home-ledge" src={asset("theme/ledge.jpg")} alt="" aria-hidden="true" />
        </div>
      </section>

      <section className="home-shlokam" aria-label="Shlokam">
        <div className="home-shlokam-glow" aria-hidden="true" />
        <div className="slab lt home-tablet reveal">
          <div className="home-tablet-light" aria-hidden="true" />
          <div className="shlokam">
            <p>Yatho hasta thatho drishti,</p>
            <p>Yatho drishti thatho manah,</p>
            <p>Yatho manah thatho bhaava,</p>
            <p>Yatho bhaava thatho rasa.</p>
          </div>
          <div className="shlokam-rule" aria-hidden="true" />
          <div className="shlokam-meaning">
            <p>Where the hands (hasta) are, go the eyes (drishti);</p>
            <p>where the eyes are, goes the mind (manah);</p>
            <p>where the mind goes, there is an expression of inner feeling (bhaava);</p>
            <p>and where there is bhaava, mood or sentiment (rasa) is evoked.</p>
          </div>
        </div>
      </section>

      <section className="home-what reveal">
        <h2>
          What is <em>Bharatanatyam?</em>
        </h2>
        <div className="home-what-text">
          <p>
            Bharatanatyam is one of the most ancient dance styles of India endowed with a divine origin. It is a
            sacred form of worship in which Lord Nataraja is revered as the Lord of dancers. The word ‘Bharata’ is
            composed of three syllables namely, Bha for bhava, Ra for raga, and Ta for tala, each signifying
            expression, melody, and rhythm respectively. The word ‘Natyam’ means dance. Hence, Bharatanatyam means
            dance that involves the three principal aspects of expression, melody, and rhythm. The dance style
            contains two main components of Nritta and Nritya. Nritta is the purely rhythmic aspect, which
            incorporates exquisite movements and intricate footwork, while Nritya embodies the interpretive abhinaya.
            This art of storytelling enables dancers to portray characters, and narrate the contents of the song or
            poetry.
          </p>
          <p>
            According to the Sanskrit text Natyashastra, Lord Brahma Himself created the art of dance as a medium of
            expression and spirituality that would be accessible to all people. He combined literature from the Rig
            Veda, song from the Sama Veda, expression from the Yajur Veda and Rasa or the aesthetic experience from
            the Atharva Veda to create the fifth Veda known as the ‘Natya Veda’. Lord Brahma passed on this Natya Veda
            to his son, sage Bharata, who passed it on to his 100 sons. Thus this divine art descended from the
            heavens to Earth.
          </p>
        </div>
        <p className="home-credit">nateshadance.com</p>
      </section>

      <section className="home-nataraja">
        <div className="home-cols">
          <div className="home-chola reveal">
            <div className="home-halo" aria-hidden="true" />
            <img
              src={asset("theme/nataraja-chola.webp")}
              alt="Chola bronze of Shiva dancing on the figure of Apasmara"
              width="770"
              height="1000"
              loading="lazy"
            />
          </div>
          <div className="reveal" style={{ "--reveal-delay": "0.25s" }}>
            <p className="eyebrow">Lord of the dance</p>
            <h2>Nataraja</h2>
            <p className="home-body">
              Shiva as Nataraja dances the ananda tandava, the dance of bliss, at Chidambaram. One foot presses down
              Apasmara, the figure of ignorance; the other lifts free.
            </p>
            <p className="home-body">
              A Nataraja stands at the side of the stage in most Bharatanatyam recitals, and a dancer's first gesture
              is a namaskaram to him, to the teacher and to the earth she is about to dance on.
            </p>
            <div className="slab lt home-tablet small">
              <div className="home-tablet-light" aria-hidden="true" />
              <div className="shlokam">
                <p>Angikam bhuvanam yasya</p>
                <p>Vachikam sarva vangmayam</p>
                <p>Aharyam chandra taradi</p>
                <p>Tam namah satvikam sivam.</p>
              </div>
              <div className="shlokam-rule" aria-hidden="true" />
              <div className="shlokam-meaning">
                <p>Whose limbs are the world,</p>
                <p>whose song and poetry are the essence of all language,</p>
                <p>whose costume is the moon and the stars,</p>
                <p>we bow to Him (Lord Shiva), the benevolent One.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-karanas">
        <div className="home-karanas-wall wallbg reveal fade-only" aria-hidden="true" />
        <div className="home-karanas-light reveal fade-only" aria-hidden="true" />
        <div className="home-karanas-inner">
          <div className="home-karanas-text reveal">
            <h2>
              The <em>karanas</em>
            </h2>
            <p className="home-body">
              The Natyashastra defines 108 karanas, units of dance that join a pose of the body, the hands and the
              feet. The gateways of the Chidambaram temple carry them panel by panel, each in its own stone frame, so
              a dancer today can still read them.
            </p>
          </div>
          <div className="home-karana-row">
            {KARANAS.map((k, i) => (
              <figure
                key={k.src}
                className="home-karana reveal"
                style={{ "--ar": k.w / k.h, "--reveal-delay": `${i * 0.25}s` }}
              >
                <div className="home-karana-frame">
                  <img src={asset(k.src)} alt={k.alt} width={k.w} height={k.h} loading="lazy" />
                </div>
                <figcaption>{k.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="home-margam">
        <div className="reveal">
          <p className="eyebrow">The recital</p>
          <h2>
            The <em>margam</em>
          </h2>
        </div>
        {/* When the path scrolls into view the line is drawn slowly from the
            first piece to the last; each marker and its text appear as the
            line reaches them (--i is the piece's place in the order). */}
        <ol className="margam-path reveal">
          {MARGAM.map((m, i) => (
            <li key={m.name} className={"margam-stop " + (i % 2 ? "down" : "up")} style={{ "--i": i }}>
              <svg className="margam-wave" aria-hidden="true" viewBox="0 0 100 60" preserveAspectRatio="none">
                <path d={i % 2 ? ARCH_DOWN : ARCH_UP} vectorEffect="non-scaling-stroke" />
              </svg>
              <span className="margam-dot" aria-hidden="true">
                <span />
              </span>
              <div className="margam-text">
                <h3>{m.name}</h3>
                <p>{m.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <footer className="home-footer">
        {/* the same lotus as the browser tab icon */}
        <img className="home-lotus reveal" src={asset("favicon-180.png")} alt="" aria-hidden="true" width="48" height="48" />
        <p>Mudra photographs: Bharatanatyam Mudra Dataset, CC BY-SA 4.0, backgrounds removed</p>
      </footer>
    </div>
  );
}
