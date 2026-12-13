# Natya Archive

An interactive archive, flashcard, and quiz app for learning the hand gestures
(mudras) of Bharatanatyam.

Live at **https://nivupai.github.io/mudra/**

## Features

- **Landing page**: a bronze Nataraja under a jasmine garland, then the
  "Yatho hasta" shlokam, an introduction to Bharatanatyam, Nataraja, the
  karanas and the margam. Clicking the Nataraja opens the Learn page.
- **Learn**: one page linking every study tool.
- **Archive**: all 50 hastas, split into Single-Hand (Asamyukta) and
  Double-Hand (Samyukta) sections. Each mudra page has reference photos, its
  meaning, how to form it, its uses (viniyoga), look-alike mudras, and the
  passage where the Natyashastra defines it (chapter 9), when it does.
  After the hastas the archive has three text sections: feet and stances,
  adavus, and the movements of the eyes, head and neck
  (`/archive/s/feet`, `/archive/s/adavus`, `/archive/s/face`). Their content
  is in `src/data/technique.js`; add an entry or a whole section there and
  the page follows. The classical lists follow the Abhinaya Darpana. The
  adavu families are a general outline: correct them there to the list you
  teach.
- **Flashcards**: flip cards with shuffle and "know it" / "still learning"
  sorting.
- **Quiz**: mixed-direction multiple choice (name to photo and photo to name).
- **Practice**: live webcam practice. A round of eight mudras: hold each one
  until the ring fills, with hints and feedback when the camera sees a
  different mudra. "Free recognition" mode shows the top guesses for any pose.
  Runs entirely client-side: MediaPipe HandLandmarker tracks hand joints, a
  small MLP (trained on landmarks extracted from the dataset, see `ml/`)
  classifies the pose. Nothing leaves the browser. A mudra page can link
  straight into a round with `/recognize?mudra=<slug>`.
- **Natyashastra reader**: the translation as a book. `/natyashastra` is the
  contents page, `/natyashastra/<chapter>` a chapter with its verses, section
  list, footnotes, find-in-chapter and go-to-verse. In chapter 9 each hasta
  shows its photo and links to its archive page. `?verse=39`, `?find=<word>`
  and `?hasta=<name>` open a chapter at a place.
  - The chapter files in `public/data/natyashastra/` are built from
    `natyashastra_chunks.json` by
    `python3 scripts/build_natyashastra_reader.py` (`--report` prints a
    per-chapter summary without writing). It drops the contents pages and the
    translator's introduction, removes page headers, separates footnotes and
    splits the text into verses and sections.
  - Section headings are placed from the scanned book itself:
    `scripts/scan_natyashastra_layout.py <the PDF>` reads the page layout
    (needs poppler and tesseract) and notes the centred lines in
    `scripts/natyashastra_headings.json`, which the build script matches to
    the transcription. The PDF is not in the repository; the headings file
    is, so the build runs without it.
  - The text was transcribed from a scan and split by rule, so expect slips:
    a missed verse number, a footnote under the wrong verse, a misread word.
    Corrections checked against the scan go in `CORRECTIONS` at the top of
    the build script. Chapters 28 to 33 (music) are in the second volume of
    the translation and are not included.
- **Natyashastra**: ask questions about Manomohan Ghosh's English
  translation (Vol. I). Everything runs in the browser, with no backend and
  no API key. It lives at `/natyashastra/search`; `?q=<words>` opens with a search
  filled in, and each result opens its chapter at the verse.
  - *Retrieval*: keyword search (MiniSearch) fused with meaning-based search
    over precomputed `bge-small-en-v1.5` embeddings
    (`public/data/natyashastra_embeddings.bin`); only the question is
    embedded in the browser, via transformers.js.
  - *Optional AI guide*: a small open model (Llama 3.2 3B, or Qwen2.5 1.5B
    as a lighter option) runs on the visitor's GPU via WebLLM/WebGPU and
    answers from the top 5 passages with numbered citations. The weights
    download once (1–2 GB) and are cached. Browsers without WebGPU get the
    passages only.
  - If `natyashastra_chunks.json` changes, rebuild the embeddings with
    `node scripts/build_natyashastra_embeddings.mjs`, check the chunk ids
    listed under `natyashastra` in `src/data/mudraInfo.js`, and rebuild the
    reader files (the chapter start numbers at the top of
    `scripts/build_natyashastra_reader.py` are chunk ids too).

Sanskrit names are shown in plain English letters, without diacritics
(`src/data/plainText.js` strips them from the Natyashastra text too).
Mudra definitions and uses follow the Abhinaya Darpana.

## Design

Lamplight, stone and jasmine: a dark olive-to-umber ground, carved granite
niches and tablets, warm amber light. Shared colours, the stone surfaces, the
`.niche` hand tile (a hand in lamplight with a palm-leaf name label) and the buttons are in `src/index.css`; each page's own
layout is in its CSS file under `src/pages`. Headings are Fraunces in capitals,
body text is Newsreader, and the shlokams are Instrument Serif italic (all
from Google Fonts, linked in `index.html`).

- `public/theme/`: the Nataraja cut-outs, jasmine garland, and the rendered
  stone wall, niche, ledge and tablet textures.
- `public/mudras-cut/`: every mudra photo with its green screen removed,
  which is what the pages show (`images` in `src/data/mudras.js`). The
  original photos stay in `public/mudras/` (`photos`). To regenerate the
  cut-outs after adding photos: `python3 scripts/cut_hands.py` (needs
  `opencv-python`, `numpy` and `Pillow`).

## Data

Sample images are drawn from the [Bharatanatyam Mudra
Dataset](https://github.com/jisharajr/Bharatanatyam-Mudra-Dataset) (Jisha Raj
R., College of Engineering Attingal), released under CC BY-SA 4.0. The cut-outs in
`public/mudras-cut/` are adapted from them (background removed, edges
softened, slightly warmed) and are shared under the same licence.

## Development

```bash
npm install --legacy-peer-deps
npm run dev
```

`--legacy-peer-deps` works around a known npm/arborist bug with this Vite
template's peer dependencies.

## Deployment

Pushes to `main` build and deploy automatically via the GitHub Actions
workflow in `.github/workflows/deploy.yml`, publishing to GitHub Pages at
`/mudra/`.
