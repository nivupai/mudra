# Natya Archive

An interactive archive, flashcard, and quiz app for learning the hand gestures
(mudras) of Bharatanatyam.

Live at **https://nivupai.github.io/mudra/**

## Features

- **Landing page**: a karana stone carving that opens the learning pages,
  followed by a short introduction to Bharatanatyam (karanas, hastas, the
  margam). The carving photo is `public/landing/karana.jpg`; its
  caption and credit are in the `HERO` constant in `src/pages/Home.jsx`.
- **Learn**: one page linking every study tool.
- **Archive**: all 50 hastas, split into Single-Hand (Asamyukta) and
  Double-Hand (Samyukta) sections. Each mudra page has reference photos, its
  meaning, how to form it, its uses (viniyoga), look-alike mudras, and the
  passage where the Natyashastra defines it (chapter 9), when it does.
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
- **Natyashastra**: ask questions about Manomohan Ghosh's English
  translation (Vol. I). Everything runs in the browser, with no backend and
  no API key. `/natyashastra?q=<words>` opens with a search filled in.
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
    `node scripts/build_natyashastra_embeddings.mjs`, and check the chunk ids
    listed under `natyashastra` in `src/data/mudraInfo.js`.

Sanskrit names are shown in plain English letters, without diacritics
(`src/data/plainText.js` strips them from the Natyashastra text too).
Mudra definitions and uses follow the Abhinaya Darpana.

## Data

Sample images are drawn from the [Bharatanatyam Mudra
Dataset](https://github.com/jisharajr/Bharatanatyam-Mudra-Dataset) (Jisha Raj
R., College of Engineering Attingal), released under CC BY-SA 4.0.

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
