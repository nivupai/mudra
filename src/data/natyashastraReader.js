// The Natyashastra as a book to read: chapter list, chapter text, and the
// chapter and verse of every search passage. The files are made by
// scripts/build_natyashastra_reader.py.
const BASE = import.meta.env.BASE_URL;

function once(url) {
  let promise = null;
  return () => {
    if (!promise) {
      promise = fetch(url).then((res) => {
        if (!res.ok) throw new Error(`${url}: ${res.status}`);
        return res.json();
      });
      promise.catch(() => (promise = null));
    }
    return promise;
  };
}

/** [{ n, title, verses }] in the order of the text. */
export const loadReaderIndex = once(`${BASE}data/natyashastra/index.json`);

/** For search passage i: [chapter number, verse id], or 0 for the front matter. */
export const loadLocs = once(`${BASE}data/natyashastra/locs.json`);

const chapters = new Map();
/** { n, title, verses, sections: [{ title, v }], blocks: [...] } */
export function loadChapter(n) {
  if (!chapters.has(n)) chapters.set(n, once(`${BASE}data/natyashastra/${n}.json`));
  return chapters.get(n)();
}

// The chapters a dancer reaches for first.
export const FOR_DANCERS = [4, 6, 7, 8, 9, 10, 11, 12, 13];

// One line on what each chapter holds. These summaries are the site's own,
// not part of the translation.
export const ABOUT = {
  1: "How Brahma made the Natyaveda and gave it to Bharata",
  2: "Measuring and building the theatre",
  3: "Consecrating the stage before use",
  4: "Tandava, the 108 karanas and the angaharas built from them",
  5: "The purvaranga, performed before the play begins",
  6: "The eight rasas and what gives rise to each",
  7: "The bhavas: lasting, passing and involuntary",
  8: "Head, eyes, eyebrows, nose, cheeks, lips and neck",
  9: "Single hands, combined hands and dance hands, with their uses",
  10: "Chest, sides, belly, waist, thighs, shanks and feet",
  11: "Steps on the ground and in the air, and the standing postures",
  12: "Sequences made by joining charis",
  13: "How each kind of character walks",
  14: "Parts of the stage, regional styles, realistic and stylised practice",
  15: "Syllables, words and metre",
  16: "The metres, with examples",
  17: "Marks of good writing, figures of speech, faults and merits",
  18: "Sanskrit and the Prakrits, and who speaks which",
  19: "How characters address each other; voice and recitation",
  20: "The ten forms of drama",
  21: "How a plot is built",
  22: "The four styles of presentation",
  23: "Ornaments, dress, colour and stage properties",
  24: "Acting through speech, body and feeling together",
  25: "Lovers and their conduct",
  26: "Showing seasons, times of day, animals and the unseen",
  27: "What makes a performance succeed, and who judges it",
  34: "Superior, middling and inferior characters",
  35: "Choosing actors for parts; the members of a troupe",
  36: "How the art came down to the human world",
};

// Chapters 28 to 33, on music, are in the second volume of the translation,
// which the archive does not hold.
export const MISSING = {
  after: 27,
  label: "Chapters 28 to 33: music",
  note: "Instruments, notes, songs and drums. Not in the archive yet.",
};

/** "9.39" or "9:39" -> { chapter: 9, verse: 39 }; anything else -> null. */
export function parseRef(text) {
  const m = /^\s*(\d{1,2})\s*[.:]\s*(\d{1,3})\s*$/.exec(text || "");
  return m ? { chapter: Number(m[1]), verse: Number(m[2]) } : null;
}

/** The verse block that holds verse `n` (or the nearest one before it). */
export function blockForVerse(blocks, n) {
  let best = null;
  for (const b of blocks) {
    if (b.t !== "v") continue;
    if (b.from <= n && n <= b.to) return b;
    if (b.from <= n) best = b;
  }
  return best;
}
