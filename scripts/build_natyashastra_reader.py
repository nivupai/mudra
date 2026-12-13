"""
Turn the search passages (public/data/natyashastra_chunks.json) into the
files the Natyashastra reader shows, one per chapter:

    public/data/natyashastra/index.json     chapter list with section titles
    public/data/natyashastra/<n>.json       the verses and notes of chapter n
    public/data/natyashastra/locs.json      for every search passage, the
                                            chapter and verse it belongs to

The passages are a page-by-page transcription of Manomohan Ghosh's
translation, so this script has to undo the page layout: it drops the
contents pages and the translator's introduction, removes the running page
headers, separates the footnotes from the text, and splits the text into
numbered verses with their section headings. Accents are removed, as
everywhere else on the site.

Section headings come from scripts/natyashastra_headings.json when it is
there: the centred lines of the scanned book, found by
scripts/scan_natyashastra_layout.py. The transcription ran every heading
into the sentence before it, so without that file the headings are guessed
from the wording alone, which is much less reliable.

Run from the mudra-app/ directory:
    python3 scripts/build_natyashastra_reader.py            # write the files
    python3 scripts/build_natyashastra_reader.py --report   # only print a summary
"""
import json
import re
import sys
import unicodedata
from difflib import SequenceMatcher
from pathlib import Path

SRC = Path("public/data/natyashastra_chunks.json")
OUT = Path("public/data/natyashastra")
SCAN_HEADINGS = Path("scripts/natyashastra_headings.json")
# A passage's "page" is its page in the scanned PDF, except for a stretch in
# chapter 9 that is one page out; each page is tried in this order.
PDF_PAGE_OFFSETS = (0, -1, 1)

# Places where the transcription dropped words that the scan clearly shows.
# (chapter, text as transcribed, text as printed), accents already removed.
CORRECTIONS = [
    # IX.10-17: four of the thirty dance-hands were skipped
    (9, "Aviddhavaktra, Pallava", "Aviddhavaktra, Sucyasya, Recita, Ardharecita, Uttanavancita, Pallava"),
]

# (number, title shown on the site, index of the first passage of the chapter).
# The passage numbers were read off the transcription: each is the passage
# that opens with the chapter's title in capitals.
CHAPTERS = [
    (1, "The origin of drama", 192),
    (2, "Description of the playhouse", 226),
    (3, "Puja to the gods of the stage", 258),
    (4, "The class dance", 283),
    (5, "The preliminaries of a play", 344),
    (6, "The sentiments", 390),
    (7, "The emotional and other states", 423),
    (8, "The gestures of minor limbs", 483),
    (9, "The gestures of hands", 525),
    (10, "The gestures of other limbs", 565),
    (11, "The chari movements", 576),
    (12, "The mandala movements", 596),
    (13, "The different gaits", 608),
    (14, "The zones and the local usages", 658),
    (15, "Rules of prosody", 677),
    (16, "Metrical patterns", 700),
    (17, "Diction of a play", 771),
    (18, "Rules on the use of languages", 812),
    (19, "Modes of address and intonation", 836),
    (20, "Ten kinds of play", 875),
    (21, "The limbs of the junctures", 922),
    (22, "The styles", 955),
    (23, "The costumes and make-up", 973),
    (24, "The basic representation", 1027),
    (25, "Dealings with courtezans", 1116),
    (26, "Special representation", 1135),
    (27, "Success in dramatic production", 1170),
    (34, "Types of characters", 1204),
    (35, "Distribution of roles", 1226),
    (36, "The descent of drama on the earth", 1256),
]

SUP = "¹²³⁴⁵⁶⁷⁸⁹⁰"
SUP_DIGIT = {c: str(d) for c, d in zip(SUP, [1, 2, 3, 4, 5, 6, 7, 8, 9, 0])}


def plain(text):
    """The same accent stripping as src/data/plainText.js."""
    out = unicodedata.normalize("NFD", text)
    out = "".join(ch for ch in out if not ("̀" <= ch <= "ͯ"))
    return unicodedata.normalize("NFC", out)


# Running headers at the top of a page, e.g.
#   ".IX 17 ] THE GESTURES OF HANDS 171"   (right-hand pages)
#   "172 THE NATYASASTRA [ IX. 26."        (left-hand pages)
HEADER_RIGHT = re.compile(r"^[^A-Za-z0-9\[]{0,4}[IVXL][IVXL.]*\s*\.?\s*\d*[a-z]?\s*[-.]*\s*\]\s*[A-Z][A-Z &,.'-]{5,70}?\s+\d{1,3}(?=\s|$)\s*")
HEADER_LEFT = re.compile(r"^\d{1,3}\s*['’]?\s+(?:THE )?NATYASASTRA\s*\.?\s*\[?[^\]A-Za-z0-9]{0,3}[IVXL][IVXL.]*\s*\.?\s*\d*[a-z]?\s*[-.]*\s*")
# the same headers where a page break fell inside a passage
HEADER_INSIDE = [
    re.compile(r"(?<=\s)\d{1,3}\s*['’]?\s+(?:THE )?NATYASASTRA\s*\.?\s*\[[^\]A-Za-z0-9]{0,3}[IVXL][IVXL.]*\s*\.?\s*\d*[a-z]?\s*[-.]*(?=\s)"),
    re.compile(r"(?<=\s)[.\-]?\s*[IVXL][IVXL.]*\s*\.?\s*\d+[a-z]?\s*[-.]*\s*\]\s*[A-Z]{3,}[A-Z &,.'·-]{3,60}?\s+\d{1,3}(?=\s)"),
]

# What separates the text of a page from its footnotes in the transcription.
SEPARATOR = re.compile(r"Footnotes:|(?:^|\s)-{3,}(?=\s|$)|[─—_]{4,}")

# A footnote group opens with the verse it belongs to and where the verse is
# found in other editions: "17-26 (B.18-25, 26a, G.18-25. 26a)."
NOTE_LABEL = re.compile(r"(?<![\w.(])(\d{1,3})[a-z]?(?:-(\d{1,3})[a-z]?)?\.? ?\((?:B\.\s?G\.|[BCGK]\s?\.)[^)]{0,70}\)\.?")
NOTE_START = re.compile(r"(?:^|\s)([" + SUP + r"]+)\s*(?=\S)")

# A verse number in the running text: "1-3. So much about ..."
VERSE = re.compile(
    r"(?:(?<=\s)|^)(\d{1,3})[a-z]?(?:-(\d{1,3})[a-z]?)?\.(?=\s+[\[\"'“‘(" + SUP + r"A-Z])"
    # a quoted Sanskrit verse starts in lower case: "Example: 74. sarais tatha ..."
    r"|(?<=[:.॥] )(\d{1,3})[a-z]?(?:-(\d{1,3})[a-z]?)?\.(?=\s+[a-z" + SUP + r"])"
)

END_OF_CHAPTER = re.compile(r"Here (?:the )?ends? (?:the )?[Cc]hapter\b[^.]*(?:\.|$)")
# The translation stops here; what follows in the book is a list of corrections.
END_OF_TEXT = 1274


def strip_header(text):
    for pattern in (HEADER_LEFT, HEADER_RIGHT):
        m = pattern.match(text)
        if m:
            text = text[m.end():]
            break
    for pattern in HEADER_INSIDE:
        text = pattern.sub(" ", text)
    return text


def split_page(text, prev_was_notes_on_page):
    """Returns (body, notes) for one passage."""
    m = SEPARATOR.search(text)
    if m:
        return text[: m.start()].strip(), text[m.end():].strip()
    label = NOTE_LABEL.search(text)
    starts_with_note = text[:1] in SUP and re.match(r"[" + SUP + r"]+\s", text)
    if label and label.start() <= 3 or starts_with_note:
        return "", text.strip()
    if label:
        # Footnotes with no rule above them: either this passage is the
        # footnote paragraph of the page (it follows the text of the same
        # page), or the notes simply run on from the text.
        before = text[: label.start()]
        if prev_was_notes_on_page or NOTE_START.search(before[:12] or " "):
            return "", text.strip()
        return before.strip(), text[label.start():].strip()
    if prev_was_notes_on_page:
        return "", text.strip()
    return text.strip(), ""


def tidy(text):
    text = re.sub(r"([a-z])- ([a-z])", r"\1\2", text)  # words broken at a line end
    text = text.replace(" ,", ",").replace(" ;", ";").replace(" :", ":")
    return re.sub(r"\s+", " ", text).strip()


def parse_notes(stream):
    """Splits a chapter's footnote text into {verse number: [note, ...]}."""
    groups = []  # (from, to, text)
    last = 0
    current = None
    for m in NOTE_LABEL.finditer(stream):
        chunk = stream[last: m.start()]
        if current is not None:
            current[2] += chunk
        elif chunk.strip():
            groups.append([0, 0, chunk])
        current = [int(m.group(1)), int(m.group(2) or m.group(1)), ""]
        groups.append(current)
        last = m.end()
    tail = stream[last:]
    if current is not None:
        current[2] += tail
    elif tail.strip():
        groups.append([0, 0, tail])
    out = []
    for start, end, text in groups:
        notes = []
        parts = NOTE_START.split(" " + text)
        # parts: [before, marker, text, marker, text, ...]
        lead = tidy(parts[0])
        for i in range(1, len(parts) - 1, 2):
            number = "".join(SUP_DIGIT[c] for c in parts[i])
            body = tidy(parts[i + 1])
            if body:
                notes.append([number, body])
        if lead and not notes and len(lead) > 3:
            notes.append(["", lead])
        elif lead and len(lead) > 3:
            notes.insert(0, ["", lead])
        if notes:
            out.append((start, end, notes))
    return out


SENTENCE_END = re.compile(r"[.!?\"”" + SUP + r"॥|]\s+(?=\S)")
ENDS_SENTENCE = re.compile(r"[.!?:;\"”’)\]" + SUP + r"॥|—]$")


def norm(title):
    return re.sub(r"[^a-z]+", " ", title.lower()).strip()


def split_heading(before, known=()):
    """The text before a verse number ends with the section heading, which the
    transcription ran into the previous sentence. Returns (text, heading).
    `known` holds the headings listed for this chapter in the book's contents."""
    before = before.rstrip()
    if not before:
        return before, ""
    if not ENDS_SENTENCE.search(before):
        cut = 0
        for m in SENTENCE_END.finditer(before):
            cut = m.end()
        tail = before[cut:].strip()
        # a heading is short, starts with a capital and is not a sentence
        if tail and len(tail) <= 110 and tail[0].isupper() and len(tail.split()) <= 16:
            return before[:cut].rstrip(), tail
        return before, ""
    # headings that end in a full stop ("The sages question.") are only
    # trusted when the contents pages list them
    m = re.search(r"(?:^|(?<=[.!?" + SUP + r"\"”]\s))([A-Z][^.!?]{2,90})\.$", before)
    if m and norm(m.group(1)) in known:
        return before[: m.start()].rstrip(), m.group(1)
    return before, ""


# In the prose chapters a heading is followed by a sentence that opens with
# the same words: "... Joy Joy (harsa) is caused by ...".
ECHO_HEADING = re.compile(r"(?<=[.!?\"”" + SUP + r"] )([A-Z][a-z'-]+(?: (?:[a-z'-]+|[A-Z][a-z'-]+)){0,3}) (?=\1 \()")


def split_inline(pattern, text, known=()):
    """[text, heading, text, heading, text ...] for headings found inside a
    verse. An echoed heading must really be repeated by what follows it."""
    out = []
    last = 0
    for m in pattern.finditer(text):
        heading = m.group(0).rstrip(".")
        rest = text[m.end():].lstrip()
        echoed = rest.startswith(heading + " (")
        if not echoed and norm(heading) not in known:
            continue
        out += [text[last: m.start()], heading]
        last = m.end()
    out.append(text[last:])
    return out


def paragraphs(text):
    """Breaks a long verse into paragraphs at sentence ends."""
    text = re.sub(r"\(Uses\)\s*[:;]?\s*", "\n[Uses] ", text)
    # a quoted Sanskrit verse runs up to its closing double bar
    text = re.sub(r"^([^॥|]{12,260}(?:[।|][^॥|]{8,260})?(?:॥|\|\|))\s*", r"[Skt] \1\n", text)
    out = []
    for piece in text.split("\n"):
        piece = piece.strip()
        if not piece:
            continue
        if len(piece) <= 760:
            out.append(piece)
            continue
        sentences = re.findall(r"[^.!?॥]+[.!?॥]+[\"”')\]" + SUP + r"]*\s*|[^.!?॥]+$", piece)
        cur = ""
        for s in sentences:
            if cur and len(cur) + len(s) > 560 and not re.match(r"[a-z(\[]", s.strip()):
                out.append(cur.strip())
                cur = s
            else:
                cur += s
        if cur.strip():
            out.append(cur.strip())
    return out


def contents_titles(passages):
    """Section headings per chapter, from the book's own contents pages
    (passages 21 to 68, one run per chapter, in order)."""
    runs = []
    last = None
    for p in passages[21:69]:
        if p["chapter"] != last:
            runs.append("")
            last = p["chapter"]
        runs[-1] += " " + plain(p["text"])
    out = {}
    for (number, _, _), text in zip(CHAPTERS, runs):
        titles = {}
        for m in re.finditer(r"\d+[a-z]?(?:-\d+[a-z]?)?\.?\s+([^;]+?),?\s+pp?\.", text):
            for part in re.split(r",\s+(?=[A-Z])", m.group(1)):
                part = tidy(part)
                if len(part) > 3:
                    titles[norm(part)] = part
        out[number] = titles
    return out


def letters(text):
    return re.sub(r"[^a-z]+", "", text.lower())


AFTER_HEADING = re.compile(r"\s*[\d\[\"'“‘(" + SUP + r"A-Z]")
BEFORE_HEADING = re.compile(r"(?:^|[.!?:\"”’)\]" + SUP + r"॥|—])[\s·•*–-]*$")


def locate_heading(heading, text, start):
    """Finds a heading read off the scan inside the transcribed text of the
    same page. Returns (from, to) or None. The scan reading is rough, so the
    match is approximate; a heading must start with a capital, follow the end
    of a sentence and be followed by a new sentence or a verse number."""
    want = letters(heading)
    if len(want) < 3:
        return None
    words = [(m.start(), m.end()) for m in re.finditer(r"\S+", text) if m.start() >= start]
    count = max(1, len(heading.split()))
    need = 1.0 if len(want) <= 4 else 0.84 if len(want) <= 10 else 0.74
    best, span = 0.0, None
    for size in sorted({max(1, count - 1), count, count + 1, count + 2}):
        for i in range(len(words) - size + 1):
            a, b = words[i][0], words[i + size - 1][1]
            if not text[a].isupper() and text[a] not in "\"'“‘([":
                continue
            got = letters(text[a:b])
            if abs(len(got) - len(want)) > max(2, 0.3 * len(want)):
                continue
            if b < len(text) and not AFTER_HEADING.match(text, b):
                continue
            if not BEFORE_HEADING.search(text[max(0, a - 12): a]):
                continue
            matcher = SequenceMatcher(None, want, got, autojunk=False)
            if matcher.real_quick_ratio() < need or matcher.quick_ratio() < need:
                continue
            score = matcher.ratio()
            if score >= need and score > best + 1e-9:
                best, span = score, (a, b)
    return span


def place_on_page(parts, headings):
    """Places one scanned page's headings in the passages of one transcribed
    page. parts: [(index, text)]. Returns ([(index, [text, title, text, ...])],
    how many headings could not be placed)."""
    queue = list(headings)
    missed = 0
    out = []
    for index, text in parts:
        pos = 0
        pieces = []
        while queue:
            # the next heading of the page that can be found in this passage;
            # ones above it that cannot be found are given up
            found = None
            for k, heading in enumerate(queue):
                span = locate_heading(heading, text, pos)
                if span is not None:
                    found = (k, span)
                    break
            if found is None:
                break
            k, (a, b) = found
            missed += k
            del queue[: k + 1]
            pieces += [text[pos:a], tidy(text[a:b]).rstrip(".:")]
            pos = b
        pieces.append(text[pos:])
        out.append((index, pieces))
    return out, missed + len(queue)


def place_headings(body_parts, scan):
    """Marks the scan's headings inside the transcribed text. body_parts:
    [(index, page, text)]. Returns (parts with \x01n\x02 markers, the heading
    wordings, how many scan headings could not be placed).

    The transcription's page numbers mostly equal the scan's, but one stretch
    is a page out, so each page is tried against its neighbours too and the
    one whose headings fit is used."""
    pages = {}
    for index, page, text in body_parts:
        pages.setdefault(page, []).append((index, text))
    titles = []
    missed = 0
    marked = {}
    for page, parts in pages.items():
        best = None
        for offset in PDF_PAGE_OFFSETS:
            headings = scan.get(str(page + offset), [])
            placed, lost = place_on_page(parts, headings)
            score = len(headings) - lost
            if best is None or score > best[0]:
                best = (score, placed, lost)
        _, placed, lost = best
        missed += lost
        for index, pieces in placed:
            text = pieces[0]
            for k in range(1, len(pieces), 2):
                text += f" \x01{len(titles)}\x02 " + pieces[k + 1]
                titles.append(pieces[k])
            marked[index] = text
    return [(index, marked[index]) for index, _, _ in body_parts], titles, missed


HEADING_MARK = re.compile(r"\x01(\d+)\x02")


def build_chapter(number, title, passages, known=(), scan=None):
    """passages: list of (index, page, text). Returns (chapter dict, locs, stats)."""
    body_parts = []   # (passage index, text)
    notes_parts = []  # (passage index, text)
    page_seen = None
    notes_on_page = False
    for index, page, raw in passages:
        text = strip_header(plain(raw))
        for chapter_number, wrong, right in CORRECTIONS:
            if chapter_number == number:
                text = text.replace(wrong, right)
        if page != page_seen:
            page_seen, notes_on_page = page, False
        body, notes = split_page(text, notes_on_page)
        if notes:
            notes_on_page = True
        if body:
            body_parts.append((index, page, tidy(body)))
        if notes:
            notes_parts.append((index, notes))

    # the chapter opens with its title in capitals
    if body_parts:
        first = re.sub(r"^(?:CHAPTER [A-Z]+\.?\s*)?[A-Z][A-Z &,.'-]{4,80}?(?=\s(?:\d|[A-Z][a-z]))", "", body_parts[0][2], count=1).strip()
        body_parts[0] = (body_parts[0][0], body_parts[0][1], first)

    # headings: from the scan when we have it, otherwise guessed (see below)
    scan_titles = None
    missed_headings = 0
    if scan is not None:
        body_parts, scan_titles, missed_headings = place_headings(body_parts, scan)
    else:
        body_parts = [(index, part) for index, _, part in body_parts]

    # join the text, remembering where each passage begins
    text = ""
    starts = []
    for index, part in body_parts:
        starts.append((len(text), index))
        text += part + " "

    # the book ends with errata after the last chapter
    end = END_OF_CHAPTER.search(text)
    colophon = ""
    if end:
        colophon = text[end.start(): end.end()]
        text = text[: end.start()]

    # verse numbers must climb; anything else is a number inside a sentence
    marks = []
    prev_from, prev_to = 0, 0
    for m in VERSE.finditer(text):
        a = int(m.group(1) or m.group(3))
        b = int(m.group(2) or m.group(4) or a)
        if b < a or a < prev_from or a > prev_to + 12:
            continue
        if a == prev_from and b == prev_to and marks:
            continue
        marks.append((m.start(), m.end(), a, b))
        prev_from, prev_to = a, b

    # headings that sit in the middle of a verse's text, before a prose
    # passage: either listed in the contents pages, or echoed by the sentence
    # that follows ("Joy Joy (harsa) is caused by ...")
    listed = sorted((t for t in known.values() if len(t) >= 6), key=len, reverse=True) if known else []
    listed_part = "|".join(re.escape(t) for t in listed)
    inline = re.compile(
        r"(?<=[.!?\"”" + SUP + r"] )(?:"
        + (r"(?:" + listed_part + r")\.?(?= [\"“\[A-Z])|" if listed_part else "")
        + r"[A-Z][a-z'-]+(?: (?:[a-z'-]+|[A-Z][a-z'-]+)){0,3}(?= (?=[A-Z])(?:[A-Z][a-z'-]+(?: (?:[a-z'-]+|[A-Z][a-z'-]+)){0,3}) \())"
    )

    blocks = []
    sections = []
    if scan_titles is not None:
        # headings are marked in the text; walk the marks and verse numbers in order
        events = [(m.start(), m.end(), "h", int(m.group(1))) for m in HEADING_MARK.finditer(text)]
        events += [(start, stop, "v", (a, b)) for start, stop, a, b in marks]
        events.sort()
        lead = text[: events[0][0]].strip() if events else text.strip()
        if lead:
            blocks.append({"t": "p", "text": paragraphs(lead)})
        unplaced = []  # headings waiting to learn which verse follows them
        for i, (start, stop, kind, value) in enumerate(events):
            nxt = events[i + 1][0] if i + 1 < len(events) else len(text)
            segment = text[stop:nxt].strip()
            if kind == "h":
                block = {"t": "h", "text": scan_titles[value], "v": ""}
                blocks.append(block)
                section = {"title": scan_titles[value], "v": ""}
                sections.append(section)
                unplaced += [block, section]
                if segment:
                    blocks.append({"t": "p", "text": paragraphs(segment)})
            else:
                a, b = value
                vid = f"{a}" if a == b else f"{a}-{b}"
                for item in unplaced:
                    item["v"] = vid
                unplaced = []
                blocks.append({"t": "v", "id": vid, "from": a, "to": b, "text": paragraphs(segment), "at": start})
        last_verse = next((blk["id"] for blk in reversed(blocks) if blk["t"] == "v"), "")
        for item in unplaced:
            item["v"] = last_verse
    else:
        opening = text[: marks[0][0]] if marks else text
        pending_text, heading = split_heading(opening, known)
        if pending_text:
            blocks.append({"t": "p", "text": paragraphs(pending_text)})
        for i, (start, stop, a, b) in enumerate(marks):
            nxt = marks[i + 1][0] if i + 1 < len(marks) else len(text)
            chunk = text[stop:nxt]
            body_text, next_heading = split_heading(chunk, known) if i + 1 < len(marks) else (chunk.strip(), "")
            vid = f"{a}" if a == b else f"{a}-{b}"
            if heading:
                sections.append({"title": heading, "v": vid, "from": a})
                blocks.append({"t": "h", "text": heading, "v": vid})
            # prose headings inside the verse's text
            pieces = split_inline(inline, body_text.strip(), known)
            blocks.append({"t": "v", "id": vid, "from": a, "to": b, "text": paragraphs(pieces[0].strip()), "at": start})
            for k in range(1, len(pieces) - 1, 2):
                blocks.append({"t": "h", "text": pieces[k], "v": vid})
                sections.append({"title": pieces[k], "v": vid, "from": a, "sub": True})
                blocks.append({"t": "p", "text": paragraphs(pieces[k + 1].strip()), "v": vid})
            heading = next_heading
    if colophon:
        blocks.append({"t": "end", "text": colophon})

    # two verse groups can share a label in the book; keep ids unique
    seen = {}
    for blk in blocks:
        if blk["t"] != "v":
            continue
        n = seen.get(blk["id"], 0)
        seen[blk["id"]] = n + 1
        if n:
            blk["id"] = f'{blk["id"]}.{n + 1}'

    # footnotes
    verses = [b for b in blocks if b["t"] == "v"]
    attached = 0
    loose = 0
    notes_stream = " ".join(t for _, t in notes_parts)
    for start, end_, notes in parse_notes(notes_stream):
        target = None
        for v in verses:
            if v["from"] <= start <= v["to"]:
                target = v
                if v["from"] == start:
                    break
        if target is None:
            loose += len(notes)
            continue
        target.setdefault("notes", []).extend(notes)
        attached += len(notes)

    # where each search passage lands
    locs = {}
    verse_at = [(v["at"], v["id"]) for v in verses]

    def verse_for(offset):
        found = verse_at[0][1] if verse_at else ""
        for at, vid in verse_at:
            if at <= offset + 40:
                found = vid
            else:
                break
        return found

    for offset, index in starts:
        locs[index] = verse_for(offset)
    for index, notes in notes_parts:
        m = NOTE_LABEL.search(notes)
        if index in locs:
            continue
        if m:
            start = int(m.group(1))
            hit = next((v["id"] for v in verses if v["from"] <= start <= v["to"]), "")
            locs[index] = hit
        else:
            locs[index] = ""
    for v in verses:
        del v["at"]

    stats = {
        "verses": len(verses),
        "last": verses[-1]["to"] if verses else 0,
        "sections": len(sections),
        "notes": attached,
        "loose_notes": loose,
        "chars": len(text),
        "missed_headings": missed_headings,
        "headers_left": len(re.findall(r"NATYASASTRA \[?[IVXL]|[IVXL]\.? ?\d+[a-z]?\.? ?\] ?[A-Z]{3,}", text)),
    }
    chapter = {"n": number, "title": title, "verses": stats["last"], "sections": sections, "blocks": blocks}
    return chapter, locs, stats


def main():
    report = "--report" in sys.argv
    passages = json.loads(SRC.read_text(encoding="utf-8"))
    bounds = [c[2] for c in CHAPTERS] + [END_OF_TEXT]
    known = contents_titles(passages)
    scan = json.loads(SCAN_HEADINGS.read_text(encoding="utf-8")) if SCAN_HEADINGS.exists() else None
    if scan is None:
        print("no", SCAN_HEADINGS, "- guessing the headings from the wording")
    index = []
    all_locs = [0] * len(passages)
    print(f"{'ch':>3} {'verses':>6} {'last':>5} {'sect':>5} {'unplaced':>8} {'notes':>6} {'loose':>6} {'hdrs':>5}")
    for (number, title, start), stop in zip(CHAPTERS, bounds[1:]):
        chunk = [(i, passages[i]["page"], passages[i]["text"]) for i in range(start, stop)]
        chapter, locs, stats = build_chapter(number, title, chunk, known.get(number, ()), scan)
        print(f"{number:>3} {stats['verses']:>6} {stats['last']:>5} {stats['sections']:>5} {stats['missed_headings']:>8} {stats['notes']:>6} {stats['loose_notes']:>6} {stats['headers_left']:>5}")
        for i, vid in locs.items():
            all_locs[i] = [number, vid]
        index.append({"n": number, "title": title, "verses": chapter["verses"]})
        if not report:
            OUT.mkdir(parents=True, exist_ok=True)
            (OUT / f"{number}.json").write_text(json.dumps(chapter, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    if not report:
        (OUT / "index.json").write_text(json.dumps(index, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        (OUT / "locs.json").write_text(json.dumps(all_locs, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        print("wrote", len(index), "chapters to", OUT)


if __name__ == "__main__":
    main()
