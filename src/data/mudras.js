import images from "./mudra-images.json";
import { MUDRA_INFO } from "./mudraInfo";
import { plain } from "./plainText";

// Image paths in mudra-images.json are root-relative (e.g. "/mudras/foo/0.jpg").
// Prefix with Vite's base URL so they resolve correctly when the site is
// deployed under a subpath (e.g. GitHub Pages' /mudra/).
function withBase(path) {
  return import.meta.env.BASE_URL.replace(/\/$/, "") + path;
}

export const MUDRAS = images.map((entry) => {
  const info = MUDRA_INFO[entry.slug] || {
    name: plain(entry.displayName),
    category: "single",
    description: "Description coming soon.",
  };
  return {
    aka: [],
    uses: [],
    related: [],
    natyashastra: null,
    ...info,
    slug: entry.slug,
    // Cut-outs with the green screen removed (public/mudras-cut), which is what
    // every page shows. The original photos stay in public/mudras.
    images: entry.images.map((src) => withBase(src.replace("/mudras/", "/mudras-cut/").replace(/\.jpg$/, ".webp"))),
    photos: entry.images.map(withBase),
    totalImages: entry.totalImages,
  };
});

// Case- and accent-insensitive match on the name and its other spellings.
export function matchesMudra(mudra, query) {
  const q = plain(query).trim().toLowerCase();
  if (!q) return true;
  return [mudra.name, ...mudra.aka].some((n) => plain(n).toLowerCase().includes(q));
}

// Traditional Abhinaya Darpana order of the 28 Asamyukta Hastas. Katakamukha
// has three recorded variants in this dataset, kept together in its slot;
// Samdamsha has no corresponding folder in the dataset and is omitted.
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
  "mukulam",
  "tamarachudam",
  "trishulam",
];

// Traditional Abhinaya Darpana order of the Samyukta Hastas. Dola, Utsanga
// and Avahittha have no corresponding folder in this dataset and are omitted.
const DOUBLE_HAND_ORDER = [
  "anjali",
  "kapotham",
  "karkatta",
  "swastikam",
  "pushpaputa",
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

export const SINGLE_HAND = MUDRAS.filter((m) => m.category === "single").sort(
  byOrder(SINGLE_HAND_ORDER)
);
export const DOUBLE_HAND = MUDRAS.filter((m) => m.category === "double").sort(
  byOrder(DOUBLE_HAND_ORDER)
);

export function getMudra(slug) {
  return MUDRAS.find((m) => m.slug === slug);
}
