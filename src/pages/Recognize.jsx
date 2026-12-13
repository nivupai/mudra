import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FilesetResolver, HandLandmarker } from "@mediapipe/tasks-vision";
import {
  loadModel,
  predict,
  landmarksToVec,
  orderHands,
} from "../data/mudraClassifier";
import { getMudra, SINGLE_HAND, DOUBLE_HAND, MUDRAS } from "../data/mudras";
import "./Recognize.css";

const BASE = import.meta.env.BASE_URL;

// How long the target mudra must be held, and how sure the model must be.
const HOLD_MS = 1500;
const MIN_CONFIDENCE = 0.55;
const ROUND_LENGTH = 8;

const SETS = {
  single: { label: "Single hand", mudras: SINGLE_HAND },
  double: { label: "Double hand", mudras: DOUBLE_HAND },
  all: { label: "All", mudras: MUDRAS },
};

// The three Katakamukha forms are one hasta: any of them counts.
const family = (slug) => (slug.startsWith("katakamukha") ? "katakamukha" : slug);
const sameHasta = (a, b) => family(a) === family(b);

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// One Katakamukha per round, so it can't come up three times.
function buildRound(setKey, firstSlug) {
  const seen = new Set();
  const pool = shuffle(SETS[setKey].mudras).filter((m) => {
    const f = family(m.slug);
    if (seen.has(f) || (firstSlug && sameHasta(m.slug, firstSlug))) return false;
    seen.add(f);
    return true;
  });
  const first = firstSlug ? [getMudra(firstSlug)].filter(Boolean) : [];
  return [...first, ...pool].slice(0, ROUND_LENGTH).map((m) => ({ slug: m.slug, result: null }));
}

// A short temple-bell tone for a correct hold.
function playBell() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    const now = ctx.currentTime;
    [880, 1320, 1760].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.18 / (i + 1), now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.5);
    });
    setTimeout(() => ctx.close(), 1700);
  } catch {
    /* no audio: the visual cue is enough */
  }
}

export default function Recognize() {
  const [params] = useSearchParams();
  const startSlug = getMudra(params.get("mudra") || "") ? params.get("mudra") : null;
  const startSet = startSlug ? getMudra(startSlug).category : "single";

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const landmarkerRef = useRef(null);
  const modelsRef = useRef(null);
  const rafRef = useRef(null);

  const [status, setStatus] = useState("loading"); // loading | ready | running | error
  const [error, setError] = useState(null);
  const [ranked, setRanked] = useState([]);
  const [handCount, setHandCount] = useState(0);

  // Practice state
  const [mode, setMode] = useState("practice"); // practice | free
  const [setKey, setSetKey] = useState(startSet);
  const [round, setRound] = useState(() => buildRound(startSet, startSlug));
  const [index, setIndex] = useState(0);
  const [hold, setHold] = useState(0); // 0..1
  const [success, setSuccess] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // The animation loop reads these through refs so it never sees stale state.
  const practiceRef = useRef({});
  practiceRef.current = {
    active: mode === "practice" && index < round.length && !success,
    target: round[index]?.slug,
  };
  const holdRef = useRef({ ms: 0, last: 0 });

  const target = round[index] ? getMudra(round[index].slug) : null;
  const finished = mode === "practice" && index >= round.length;

  useEffect(() => {
    let cancelled = false;

    async function init() {
      try {
        const vision = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm"
        );
        const landmarker = await HandLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: `${BASE}models/hand_landmarker.task`,
          },
          runningMode: "VIDEO",
          numHands: 2,
          minHandDetectionConfidence: 0.4,
          minHandPresenceConfidence: 0.4,
        });
        const [single, double] = await Promise.all([
          loadModel("single", BASE),
          loadModel("double", BASE),
        ]);
        if (cancelled) return;
        landmarkerRef.current = landmarker;
        modelsRef.current = { single, double };
        setStatus("ready");
      } catch (e) {
        console.error(e);
        if (!cancelled) {
          setError(e.message || String(e));
          setStatus("error");
        }
      }
    }
    init();

    return () => {
      cancelled = true;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      videoRef.current?.srcObject?.getTracks().forEach((t) => t.stop());
      landmarkerRef.current?.close?.();
    };
  }, []);

  // After a success, pause briefly on the bell, then move to the next mudra.
  useEffect(() => {
    if (!success) return;
    const t = setTimeout(() => {
      setSuccess(false);
      advance("done");
    }, 1300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [success]);

  function resetHold() {
    holdRef.current = { ms: 0, last: 0 };
    setHold(0);
  }

  function advance(result) {
    setRound((r) => r.map((item, i) => (i === index ? { ...item, result } : item)));
    setIndex((i) => i + 1);
    setShowHint(false);
    resetHold();
  }

  function newRound(key = setKey, first = null) {
    setSetKey(key);
    setRound(buildRound(key, first));
    setIndex(0);
    setSuccess(false);
    setShowHint(false);
    resetHold();
  }

  function retryMissed() {
    const missed = round.filter((r) => r.result !== "done").map((r) => ({ slug: r.slug, result: null }));
    setRound(missed);
    setIndex(0);
    setShowHint(false);
    resetHold();
  }

  async function startCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });
      videoRef.current.srcObject = stream;
      await videoRef.current.play();
      setStatus("running");
      loop();
    } catch (e) {
      setError("Couldn't access the camera: " + e.message);
      setStatus("error");
    }
  }

  function stopCamera() {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const stream = videoRef.current?.srcObject;
    stream?.getTracks().forEach((t) => t.stop());
    setStatus("ready");
    setRanked([]);
    setHandCount(0);
    resetHold();
  }

  function updateHold(top, now) {
    const { active, target: goal } = practiceRef.current;
    const h = holdRef.current;
    const dt = h.last ? Math.min(now - h.last, 100) : 0;
    h.last = now;
    if (!active) return;
    const correct = top && sameHasta(top.label, goal) && top.prob >= MIN_CONFIDENCE;
    // Fill while correct; drain more slowly when not, so one shaky frame
    // doesn't throw away the whole hold.
    h.ms = correct ? h.ms + dt : Math.max(0, h.ms - dt * 0.6);
    setHold(Math.min(1, h.ms / HOLD_MS));
    if (h.ms >= HOLD_MS) {
      practiceRef.current.active = false;
      playBell();
      setSuccess(true);
    }
  }

  function loop() {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const landmarker = landmarkerRef.current;
    if (!video || !canvas || !landmarker || video.readyState < 2) {
      rafRef.current = requestAnimationFrame(loop);
      return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const now = performance.now();
    const result = landmarker.detectForVideo(video, now);
    const hands = result.landmarks || [];
    setHandCount(hands.length);

    const glow = holdRef.current.ms / HOLD_MS;
    drawHands(ctx, hands, canvas.width, canvas.height, glow);

    let top3 = [];
    if (hands.length === 1) {
      top3 = predict(modelsRef.current.single, landmarksToVec(hands[0])).slice(0, 3);
    } else if (hands.length === 2) {
      const ordered = orderHands(hands);
      const vec = [...landmarksToVec(ordered[0]), ...landmarksToVec(ordered[1])];
      top3 = predict(modelsRef.current.double, vec).slice(0, 3);
    }
    setRanked(top3);
    updateHold(top3[0], now);

    rafRef.current = requestAnimationFrame(loop);
  }

  const topMatch = ranked[0] ? getMudra(ranked[0].label) : null;

  return (
    <div className="container recognize-page">
      <h1 className="section-title">Practice</h1>
      <p className="section-sub">
        Hold each mudra up to your camera until the ring fills. Your hands are
        tracked on your own device with MediaPipe, and nothing leaves your
        browser.
      </p>

      <div className="practice-modes" role="tablist">
        <button
          role="tab"
          aria-selected={mode === "practice"}
          className={"filter-chip" + (mode === "practice" ? " active" : "")}
          onClick={() => {
            setMode("practice");
            resetHold();
          }}
        >
          Practice round
        </button>
        <button
          role="tab"
          aria-selected={mode === "free"}
          className={"filter-chip" + (mode === "free" ? " active" : "")}
          onClick={() => setMode("free")}
        >
          Free recognition
        </button>
        {mode === "practice" && (
          <span className="practice-sets">
            {Object.entries(SETS).map(([key, s]) => (
              <button
                key={key}
                className={"practice-set" + (setKey === key ? " active" : "")}
                onClick={() => newRound(key)}
              >
                {s.label}
              </button>
            ))}
          </span>
        )}
      </div>

      {status === "error" && (
        <div className="recognize-card">
          <p className="recognize-error">{error}</p>
        </div>
      )}

      {status !== "error" && (
        <div className="recognize-layout">
          <div className={"recognize-video-wrap" + (success ? " success" : "")}>
            <video ref={videoRef} className="recognize-video" playsInline muted />
            <canvas ref={canvasRef} className="recognize-canvas" />
            {status === "loading" && <div className="recognize-overlay">Loading the model…</div>}
            {status === "ready" && (
              <div className="recognize-overlay">
                <button className="btn gold" onClick={startCamera}>
                  Start camera
                </button>
              </div>
            )}
            {mode === "practice" && status === "running" && target && !finished && (
              <div className="practice-hud">
                <HoldRing value={hold} done={success} />
                <span>{success ? "Beautiful!" : target.name}</span>
              </div>
            )}
          </div>

          <div className="recognize-results">
            {mode === "practice" && !finished && target && (
              <PracticeTarget
                target={target}
                position={index + 1}
                total={round.length}
                showHint={showHint}
                onHint={() => setShowHint((s) => !s)}
                onSkip={() => advance("skipped")}
                running={status === "running"}
                handCount={handCount}
                topMatch={topMatch}
                topProb={ranked[0]?.prob || 0}
              />
            )}

            {finished && (
              <RoundSummary
                round={round}
                onAgain={() => newRound()}
                onRetryMissed={retryMissed}
              />
            )}

            {mode === "free" && status === "running" && (
              <>
                <p className="recognize-hand-count">
                  {handCount === 0 && "No hand detected"}
                  {handCount === 1 && "1 hand: matching single-hand mudras"}
                  {handCount === 2 && "2 hands: matching double-hand mudras"}
                </p>
                {ranked.length > 0 ? (
                  <ul className="recognize-ranked">
                    {ranked.map((r, i) => {
                      const m = getMudra(r.label);
                      return (
                        <li key={r.label} className={i === 0 ? "top" : ""}>
                          <span className="recognize-rank-name">{m?.name || r.label}</span>
                          <span className="recognize-rank-pct">{Math.round(r.prob * 100)}%</span>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="recognize-hint">Show one or two hands to the camera.</p>
                )}
                {topMatch && (
                  <Link to={`/archive/${topMatch.slug}`} className="btn secondary recognize-view-link">
                    View {topMatch.name} in the archive
                  </Link>
                )}
              </>
            )}

            {mode === "free" && status !== "running" && (
              <p className="recognize-hint">Start the camera and show any mudra.</p>
            )}

            {status === "running" && (
              <button className="btn secondary" onClick={stopCamera}>
                Stop camera
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function PracticeTarget({ target, position, total, showHint, onHint, onSkip, running, handCount, topMatch, topProb }) {
  const hands = target.category === "double" ? 2 : 1;
  let feedback = null;
  if (running) {
    if (handCount === 0) feedback = "Bring your hand into the frame.";
    else if (handCount !== hands)
      feedback = hands === 2 ? "This one uses both hands." : "This one uses one hand. Lower the other.";
    else if (topMatch && !sameHasta(topMatch.slug, target.slug) && topProb >= MIN_CONFIDENCE)
      feedback = `That looks like ${topMatch.name}.`;
    else if (topMatch && sameHasta(topMatch.slug, target.slug)) feedback = "That's it. Hold steady.";
  }

  return (
    <div className="practice-target">
      <p className="practice-count">
        {position} of {total}
      </p>
      <img className="practice-target-img" src={target.images[0]} alt={target.name} />
      <h2>{target.name}</h2>
      {target.meaning && <p className="practice-meaning">{target.meaning}</p>}
      {!running && <p className="recognize-hint">Start the camera, then make this mudra.</p>}
      {feedback && <p className="practice-feedback">{feedback}</p>}
      {showHint && <p className="practice-hint">{target.formation || target.description}</p>}
      <div className="practice-actions">
        <button className="btn secondary" onClick={onHint}>
          {showHint ? "Hide hint" : "How do I form it?"}
        </button>
        <button className="btn secondary" onClick={onSkip}>
          Skip
        </button>
      </div>
    </div>
  );
}

function RoundSummary({ round, onAgain, onRetryMissed }) {
  const done = round.filter((r) => r.result === "done").length;
  const missed = round.length - done;
  return (
    <div className="practice-summary">
      <h2>
        {done} of {round.length}
      </h2>
      <p className="recognize-hint">
        {missed === 0 ? "Every mudra held. Wonderful work." : "Skipped mudras are marked below."}
      </p>
      <ul className="practice-summary-list">
        {round.map((r) => {
          const m = getMudra(r.slug);
          return (
            <li key={r.slug} className={r.result === "done" ? "done" : "missed"}>
              <Link to={`/archive/${r.slug}`}>{m.name}</Link>
              <span>{r.result === "done" ? "✓" : "skipped"}</span>
            </li>
          );
        })}
      </ul>
      <div className="practice-actions">
        {missed > 0 && (
          <button className="btn gold" onClick={onRetryMissed}>
            Practice the skipped ones
          </button>
        )}
        <button className="btn secondary" onClick={onAgain}>
          New round
        </button>
      </div>
    </div>
  );
}

function HoldRing({ value, done }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <svg className={"hold-ring" + (done ? " done" : "")} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r={r} className="hold-ring-track" />
      <circle
        cx="32"
        cy="32"
        r={r}
        className="hold-ring-fill"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - value)}
      />
    </svg>
  );
}

const CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20],
  [0, 17],
];

// Thin gold lines with small joints; they glow brighter as the hold fills.
function drawHands(ctx, hands, width, height, glow = 0) {
  ctx.save();
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  ctx.strokeStyle = `rgba(236, 215, 164, ${0.75 + 0.25 * glow})`;
  ctx.shadowColor = "#e8c36a";
  ctx.shadowBlur = 4 + 18 * glow;
  for (const hand of hands) {
    for (const [a, b] of CONNECTIONS) {
      ctx.beginPath();
      ctx.moveTo(hand[a].x * width, hand[a].y * height);
      ctx.lineTo(hand[b].x * width, hand[b].y * height);
      ctx.stroke();
    }
    ctx.fillStyle = "#c9a24a";
    for (const p of hand) {
      ctx.beginPath();
      ctx.arc(p.x * width, p.y * height, 3, 0, 2 * Math.PI);
      ctx.fill();
    }
  }
  ctx.restore();
}
