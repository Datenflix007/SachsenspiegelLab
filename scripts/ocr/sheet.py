#!/usr/bin/env python3
"""
sheet.py – setzt die Ausschnitte aus .cache/ocr/ zu beschrifteten Tafeln zusammen (für die Prüfung am Druck).

  python scripts/ocr/sheet.py <ausgabe-präfix> <max_höhe> lr-i-6-s2-2 lr-i-6-s3-1 …   → .cache/ocr/<präfix>-1.jpg …
"""
import os, sys
from PIL import Image, ImageDraw

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
OCR = os.path.join(ROOT, ".cache", "ocr")


def main(prefix, max_h, names):
    tiles = []
    for n in names:
        im = Image.open(os.path.join(OCR, f"{n}.jpg")).convert("RGB")
        lab = Image.new("RGB", (im.width, 34), (40, 40, 60))
        ImageDraw.Draw(lab).text((10, 8), n, fill=(255, 220, 120))
        tiles.append((lab, im))
    sheets, cur, h = [], [], 0
    for lab, im in tiles:
        th = lab.height + im.height
        if cur and h + th > max_h:
            sheets.append(cur)
            cur, h = [], 0
        cur.append((lab, im))
        h += th
    if cur:
        sheets.append(cur)
    for i, s in enumerate(sheets, 1):
        w = max(im.width for _, im in s)
        out = Image.new("RGB", (w, sum(l.height + im.height for l, im in s)), (255, 255, 255))
        y = 0
        for lab, im in s:
            out.paste(lab, (0, y)); y += lab.height
            out.paste(im, (0, y)); y += im.height
        f = os.path.join(OCR, f"{prefix}-{i}.jpg")
        out.save(f, quality=80)
        print(f)


if __name__ == "__main__":
    main(sys.argv[1], int(sys.argv[2]), sys.argv[3:])
