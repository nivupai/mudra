// Pulls the passage that defines one hasta (its form and uses) out of the
// chapter 9 chunks of Ghosh's Natyashastra translation.
import { plain } from "./plainText.js";

// Running page headers that the PDF transcription left inside the text,
// e.g. ".IX 17 ] THE GESTURES OF HANDS 171" or "172 THE NATYASASTRA [ IX. 26.".
const HEADERS = [
  /\.?\s*\[?\s*[IVX]+\.?\s*\d+\s*\]\s*THE GESTURES OF HANDS\s*\d+/g,
  /\d+\s+THE NATYASASTRA\s*\.?\s*\[\s*[IVX]+\.?\s*[\d-]*\.?/g,
];

function cleanChunk(text) {
  let t = plain(text);
  const footnotes = t.indexOf("Footnotes:");
  if (footnotes !== -1) t = t.slice(0, footnotes);
  for (const h of HEADERS) t = t.replace(h, " ");
  // Footnote markers (superscript digits) carry no meaning without the notes.
  t = t.replace(/[¹²³⁰-⁹]/g, "");
  return t.replace(/\s+/g, " ").trim();
}

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * @param {Array<{text: string}>} chunks  the chunks listed for this hasta, in order
 * @param {string} nsName                 its name in the Natyashastra, no diacritics
 * @returns {string} the definition and uses, or "" if the name isn't found
 */
export function extractHastaPassage(chunks, nsName) {
  const text = chunks.map((c) => cleanChunk(c.text)).join(" ");
  const name = escapeRegex(nsName);
  // Prefer the definition ("Pataka (flag)—" / "Svastika—"), else the first mention.
  const def = new RegExp(`\\b${name}\\b[^.—]{0,60}—`).exec(text);
  const start = def ? def.index : text.search(new RegExp(`\\b${name}\\b`));
  if (start === -1) return "";
  // Stop where the next hasta's definition begins: "46-52. Arala (bent)—".
  const rest = text.slice(start + nsName.length);
  const next = /\s\d+(?:-\d+)?\.\s+[A-Z][A-Za-z]+[^.—]{0,60}—/.exec(rest);
  const end = next ? start + nsName.length + next.index : text.length;
  // Drop verse numbers ("85.", "106-108.") left between sentences.
  return text
    .slice(start, end)
    .replace(/(^|\s)\d+(?:-\d+)?\.(?=\s)/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
