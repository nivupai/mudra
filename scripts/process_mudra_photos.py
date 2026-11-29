"""
Turn a folder of your own hasta photos into the archive's reference images.

Put raw photos (JPG/PNG straight off a phone is fine) in one folder per hasta,
named with the slug used in src/data/mudraInfo.js:

    my-photos/
      pathaka/      IMG_0412.jpg  IMG_0413.jpg ...
      tripathaka/   ...
      samdamsha/    ...        <- hastas with no photos yet work too

Then run from the repo root:

    python3 scripts/process_mudra_photos.py my-photos            # replace existing photos
    python3 scripts/process_mudra_photos.py my-photos --append   # keep old photos, add new ones

For each hasta folder it:
  - fixes phone rotation (EXIF), crops to a centred square, resizes to 800x800,
  - writes public/mudras/<slug>/0.jpg, 1.jpg, ... (photo order = filename order),
  - updates src/data/mudra-images.json so the app picks them up.

The first photo (alphabetically) becomes the archive card image, so name your
best shot so it sorts first (e.g. 00-front.jpg).

Note: the webcam recognizer's model was trained on the original dataset, not
these images, so replacing photos does not change recognition.

Needs Pillow: pip install pillow
"""
import argparse
import json
import re
import shutil
import sys
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public" / "mudras"
IMAGES_JSON = ROOT / "src" / "data" / "mudra-images.json"
INFO_JS = ROOT / "src" / "data" / "mudraInfo.js"

SIZE = 800
EXTS = {".jpg", ".jpeg", ".png", ".webp"}


def known_slugs():
    # Keys of MUDRA_INFO: lines like `  pathaka: {` or `  "katakamukha-1": {`
    text = INFO_JS.read_text(encoding="utf-8")
    return set(re.findall(r'^\s{2}"?([a-z0-9-]+)"?:\s*\{', text, flags=re.M))


def square(img):
    img = ImageOps.exif_transpose(img).convert("RGB")
    w, h = img.size
    side = min(w, h)
    left, top = (w - side) // 2, (h - side) // 2
    return img.crop((left, top, left + side, top + side)).resize((SIZE, SIZE), Image.LANCZOS)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("raw_dir", help="folder containing one sub-folder of photos per hasta slug")
    ap.add_argument("--append", action="store_true", help="add to existing photos instead of replacing them")
    args = ap.parse_args()

    raw = Path(args.raw_dir)
    if not raw.is_dir():
        sys.exit(f"Not a folder: {raw}")

    slugs = known_slugs()
    entries = json.loads(IMAGES_JSON.read_text(encoding="utf-8"))
    by_slug = {e["slug"]: e for e in entries}

    done = []
    for folder in sorted(p for p in raw.iterdir() if p.is_dir()):
        slug = folder.name
        if slug not in slugs:
            print(f"  skip {slug}/ - not a slug in mudraInfo.js")
            continue
        photos = sorted(p for p in folder.iterdir() if p.suffix.lower() in EXTS)
        if not photos:
            print(f"  skip {slug}/ - no photos")
            continue

        out = PUBLIC / slug
        existing = by_slug.get(slug, {}).get("images", []) if args.append else []
        if not args.append and out.exists():
            shutil.rmtree(out)
        out.mkdir(parents=True, exist_ok=True)

        start = len(existing)
        paths = list(existing)
        for i, src in enumerate(photos, start=start):
            with Image.open(src) as im:
                square(im).save(out / f"{i}.jpg", "JPEG", quality=85, optimize=True)
            paths.append(f"/mudras/{slug}/{i}.jpg")

        by_slug[slug] = {
            "slug": slug,
            "rawFolder": by_slug.get(slug, {}).get("rawFolder", "own-photos"),
            "displayName": by_slug.get(slug, {}).get("displayName", slug.replace("-", " ").title()),
            "totalImages": len(paths),
            "images": paths,
        }
        done.append((slug, len(photos)))
        print(f"  {slug}: {len(photos)} photo(s) -> {len(paths)} total")

    IMAGES_JSON.write_text(
        json.dumps(sorted(by_slug.values(), key=lambda e: e["slug"]), indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )
    print(f"\nUpdated {len(done)} hasta(s). Run `npm run dev` to check them in the archive.")


if __name__ == "__main__":
    main()
