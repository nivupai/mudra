import images from "./mudra-images.json";
import { MUDRA_INFO } from "./mudraInfo";

// Image paths in mudra-images.json are root-relative (e.g. "/mudras/foo/0.jpg").
// Prefix with Vite's base URL so they resolve correctly when the site is
// deployed under a subpath (e.g. GitHub Pages' /mudra/).
function withBase(path) {
  return import.meta.env.BASE_URL.replace(/\/$/, "") + path;
}

function toMudra(slug, info, entry) {
  return {
    slug,
    name: info.name,
    category: info.category, // "single" | "double"
    meaning: info.meaning || "",
    formation: info.formation || "",
    uses: info.uses || [],
    ns: info.ns || "",
    // One-line summary for pages that show a single sentence (flashcards).
    description:
      (info.meaning ? info.meaning + ". " : "") + (info.formation || "Description coming soon."),
    images: entry ? entry.images.map(withBase) : [],
    totalImages: entry ? entry.totalImages : 0,
  };
}

// Hastas that have reference photos. Flashcards, quiz and the recognizer use
// this list, since every item needs at least one image.
export const MUDRAS = images.map((entry) => {
  const info = MUDRA_INFO[entry.slug] || {
    name: entry.displayName,
    category: "single",
  };
  return toMudra(entry.slug, info, entry);
});

// Every hasta in the archive, including ones with no photos yet
// (e.g. Samdamsha, Dola, Utsanga, Avahittha). Add photos with
// scripts/process_mudra_photos.py and they move into MUDRAS automatically.
const withImages = new Set(images.map((e) => e.slug));
export const ALL_HASTAS = [
  ...MUDRAS,
  ...Object.entries(MUDRA_INFO)
    .filter(([slug]) => !withImages.has(slug))
    .map(([slug, info]) => toMudra(slug, info, null)),
];

// Traditional Abhinaya Darpana order of the 28 Asamyukta Hastas. Katakamukha
// has three recorded variants in this dataset, kept together in its slot.
const SINGLE_HAND_ORDER = [
  "pathaka",
  "tripathaka",
  "ardhapathaka",
  "katrimukha",
  "mayura",
  "ardhachandran",
  "aralam",
  "shukatundam",
  "mushti",
  "sikharam",
  "kapith",
  "katakamukha-1",
  "katakamukha-2",
  "katakamukha-3",
  "suchi",
  "chandrakala",
  "padmakosha",
  "sarpasirsha",
  "mrigasirsha",
  "simhamukham",
  "kangulam",
  "alapadmam",
  "chaturam",
  "bramaram",
  "hamsasyam",
  "hamsapaksha",
  "samdamsha",
  "mukulam",
  "tamarachudam",
  "trishulam",
];

// Traditional Abhinaya Darpana order of the 24 Samyukta Hastas.
const DOUBLE_HAND_ORDER = [
  "anjali",
  "kapotham",
  "karkatta",
  "swastikam",
  "dola",
  "pushpaputa",
  "utsanga",
  "shivalinga",
  "katakavardhana",
  "kartariswastika",
  "sakata",
  "shanka",
  "chakra",
  "samputa",
  "pasha",
  "kilaka",
  "matsya",
  "kurma",
  "varaha",
  "garuda",
  "nagabandha",
  "khatva",
  "berunda",
  "avahittha",
];

function byOrder(order) {
  return (a, b) => {
    const ai = order.indexOf(a.slug);
    const bi = order.indexOf(b.slug);
    if (ai === -1 && bi === -1) return 0;
    if (ai === -1) return 1;
    if (bi === -1) return -1;
    return ai - bi;
  };
}

// Photo-backed lists (flashcards, quiz).
export const SINGLE_HAND = MUDRAS.filter((m) => m.category === "single").sort(
  byOrder(SINGLE_HAND_ORDER)
);
export const DOUBLE_HAND = MUDRAS.filter((m) => m.category === "double").sort(
  byOrder(DOUBLE_HAND_ORDER)
);

// Complete lists for the archive.
export const ARCHIVE_SINGLE = ALL_HASTAS.filter((m) => m.category === "single").sort(
  byOrder(SINGLE_HAND_ORDER)
);
export const ARCHIVE_DOUBLE = ALL_HASTAS.filter((m) => m.category === "double").sort(
  byOrder(DOUBLE_HAND_ORDER)
);

export function getMudra(slug) {
  return ALL_HASTAS.find((m) => m.slug === slug);
}
