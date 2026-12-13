// Strips accents and diacritics from romanized Sanskrit so the site shows
// plain English letters, e.g. "Nāṭyaśāstra" -> "Natyasastra",
// "Patāka" -> "Pataka". Devanagari is left untouched.
const COMBINING_MARKS = /[̀-ͯ]/g;

export function plain(text) {
  if (!text) return text;
  return text.normalize("NFD").replace(COMBINING_MARKS, "").normalize("NFC");
}
