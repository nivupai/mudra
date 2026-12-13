"""
Read the page layout of the scanned Natyashastra (Ghosh's translation, the
PDF the search passages were transcribed from) and note which lines are
section headings. The transcription lost the line breaks, so a heading reads
as part of the sentence before it; in the scan a heading is a short line set
in the centre of the page.

Writes scripts/natyashastra_headings.json:  { "<pdf page>": ["heading", ...] }
which scripts/build_natyashastra_reader.py uses to place the headings. The
wording kept here is the machine reading of the scan and is rough; the reader
takes the final wording from the transcription.

Needs poppler (pdftoppm) and tesseract. The PDF is not part of the site.

    python3 scripts/scan_natyashastra_layout.py /path/to/natyashastra.pdf [cache-dir]
"""
import csv
import json
import statistics
import subprocess
import sys
import tempfile
from collections import OrderedDict
from pathlib import Path

OUT = Path("scripts/natyashastra_headings.json")
FIRST_PAGE, LAST_PAGE = 90, 656   # the pages that hold the thirty chapters


def read_page(pdf, n, cache):
    """Word boxes of one page, as tesseract's tab-separated output."""
    tsv = cache / f"{n}.tsv"
    if not tsv.exists() or tsv.stat().st_size == 0:
        png = cache / f"{n}"
        subprocess.run(["pdftoppm", "-f", str(n), "-l", str(n), "-r", "200", "-gray", "-png", "-singlefile", str(pdf), str(png)], check=True)
        subprocess.run(["tesseract", f"{png}.png", str(cache / str(n)), "--psm", "4", "tsv"], check=True, capture_output=True)
        Path(f"{png}.png").unlink(missing_ok=True)
    return tsv


def page_lines(tsv):
    """[(x0, x1, y, text)] for each printed line, top to bottom."""
    rows = list(csv.reader(open(tsv, encoding="utf-8"), delimiter="\t", quoting=csv.QUOTE_NONE))[1:]
    lines = OrderedDict()
    for r in rows:
        if len(r) < 12 or r[0] != "5" or not r[11].strip():
            continue
        if float(r[10]) < 20 and len(r[11].strip()) <= 1:
            continue  # specks
        lines.setdefault((r[2], r[3], r[4]), []).append((int(r[6]), int(r[7]), int(r[8]), r[11]))
    out = []
    for words in lines.values():
        x0 = min(w[0] for w in words)
        x1 = max(w[0] + w[2] for w in words)
        y = min(w[1] for w in words)
        out.append((x0, x1, y, " ".join(w[3] for w in words)))
    out.sort(key=lambda line: line[2])
    return out


def headings(lines):
    """The centred short lines of a page."""
    if len(lines) < 6:
        return []
    lefts = sorted(l[0] for l in lines)
    rights = sorted(l[1] for l in lines)
    left = lefts[len(lefts) // 5]              # the text block's edges, ignoring
    right = rights[-(len(rights) // 5) - 1]    # indents and short last lines
    width = right - left
    centre = (left + right) / 2
    pitch = statistics.median(b[2] - a[2] for a, b in zip(lines, lines[1:])) or 35
    found = []
    last_y = None
    for i, (x0, x1, y, text) in enumerate(lines):
        if i == 0:
            continue  # the running header
        letters = [c for c in text if c.isalpha()]
        centred = abs((x0 + x1) / 2 - centre) <= 0.04 * width and x0 >= left + 0.1 * width and x1 <= right - 0.1 * width
        if not centred or len(letters) < 3 or text.isupper() or not text.lstrip("\"'“‘([")[:1].isupper():
            last_y = None
            continue
        if "|" in text or text.rstrip().endswith(("||", "॥")):
            last_y = None
            continue  # a quoted verse set in the centre, not a heading
        if text.lstrip().lower().startswith(("here ends", "here the ends", "here end ")):
            last_y = None
            continue  # the closing line of a chapter is centred too
        if last_y is not None and y - last_y <= 1.4 * pitch:
            found[-1] += " " + text  # a heading that runs over two lines
        else:
            found.append(text)
        last_y = y
    return found


def main():
    pdf = Path(sys.argv[1])
    cache = Path(sys.argv[2]) if len(sys.argv) > 2 else Path(tempfile.mkdtemp(prefix="natya-scan-"))
    cache.mkdir(parents=True, exist_ok=True)
    out = {}
    for n in range(FIRST_PAGE, LAST_PAGE + 1):
        found = headings(page_lines(read_page(pdf, n, cache)))
        if found:
            out[str(n)] = found
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=0), encoding="utf-8")
    print(sum(len(v) for v in out.values()), "headings on", len(out), "pages ->", OUT)


if __name__ == "__main__":
    main()
