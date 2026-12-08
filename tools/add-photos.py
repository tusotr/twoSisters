#!/usr/bin/env python3
"""Add photos to the gallery.

1. Put your photos (.jpg .jpeg .png .webp) in  tools/new-photos/
2. Run:  python3 tools/add-photos.py        (needs:  pip install pillow)

For each photo this makes
  images/gallery/<name>.jpg          full size, max 1400 px (shown in the viewer)
  images/gallery/thumbs/<name>.jpg   640 px wide thumbnail (shown in the grid)
and adds a line for it to js/gallery-data.js. Open that file afterwards and fill
in the tags and captions. The originals are moved to tools/new-photos/done/.
"""
import re
import shutil
import sys
from pathlib import Path

try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("This script needs Pillow. Install it with:  pip install pillow")

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "tools" / "new-photos"
DONE = SRC / "done"
FULL = ROOT / "images" / "gallery"
THUMB = FULL / "thumbs"
DATA = ROOT / "js" / "gallery-data.js"
MARK = "// >>> NEW PHOTOS ARE ADDED ABOVE THIS LINE <<<"
EXTS = {".jpg", ".jpeg", ".png", ".webp"}
FULL_MAX, THUMB_W = 1400, 640


def slugify(stem):
    s = re.sub(r"[^a-z0-9]+", "-", stem.lower()).strip("-")
    return s or "photo"


def js_str(s):
    return '"' + s.replace("\\", "\\\\").replace('"', '\\"') + '"'


def main():
    if not DATA.exists():
        sys.exit("Can't find js/gallery-data.js — run this from the website folder.")
    text = DATA.read_text(encoding="utf-8")
    if MARK not in text:
        sys.exit("The marker line is missing from js/gallery-data.js:\n  " + MARK)

    photos = sorted(p for p in SRC.iterdir() if p.is_file() and p.suffix.lower() in EXTS and not p.name.startswith("."))
    if not photos:
        print("No photos found in tools/new-photos/ — add some and run again.")
        return

    FULL.mkdir(parents=True, exist_ok=True)
    THUMB.mkdir(parents=True, exist_ok=True)
    DONE.mkdir(exist_ok=True)
    taken = set(re.findall(r'file:\s*"([^"]+)"', text))
    entries, added = [], 0

    for src in photos:
        try:
            im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
        except Exception as e:  # unreadable / corrupt file
            print("  skipped %s (%s)" % (src.name, e))
            continue
        slug = base = slugify(src.stem)
        n = 2
        while slug + ".jpg" in taken:
            slug = "%s-%d" % (base, n)
            n += 1
        name = slug + ".jpg"
        taken.add(name)

        full = im.copy()
        full.thumbnail((FULL_MAX, FULL_MAX), Image.LANCZOS)
        full.save(FULL / name, quality=80, optimize=True, progressive=True)

        tw = min(THUMB_W, im.width)
        th = max(1, round(im.height * tw / im.width))
        im.resize((tw, th), Image.LANCZOS).save(THUMB / name, quality=78, optimize=True, progressive=True)

        caption = slug.replace("-", " ").capitalize()
        entries.append("  { file: %s, w: %d, h: %d, tags: [],\n    en: %s,\n    vi: %s },"
                       % (js_str(name), tw, th, js_str(caption), js_str(caption)))
        shutil.move(str(src), str(DONE / src.name))
        added += 1
        print("  added %s  (%dx%d thumb)" % (name, tw, th))

    if entries:
        text = text.replace("  " + MARK, "\n".join(entries) + "\n  " + MARK, 1)
        DATA.write_text(text, encoding="utf-8")
    print("\nDone: %d photo(s) added. Now open js/gallery-data.js and set each new photo's tags and captions." % added)


if __name__ == "__main__":
    main()
