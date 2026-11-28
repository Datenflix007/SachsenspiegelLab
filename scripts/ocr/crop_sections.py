#!/usr/bin/env python3
"""
crop_sections.py – schneidet für jeden Paragraphen genau seine Zeilen aus dem Druckbild der Edition Lübben (1879)
aus, zur OCR-Prüfung am Druck (Vertiefung, siehe docs/PLAN.md).

  python scripts/ocr/crop_sections.py lr-i-4 lr-i-5 …      → .cache/ocr/<sectionId>-<n>.jpg

Grundlage: data/articles/<id>.jsonld (luebben.blatt/zeile), das hOCR des Digitalisats (.cache/luebben/hocr.html,
von scripts/locate-luebben.mjs geladen) und die Seitenbilder von archive.org (werden nach .cache/luebben/ geladen).
Die Zeilenzählung entspricht locate-luebben.mjs (ohne Kolumnentitel, ohne Fußnoten).
"""
import json, os, re, sys, html, urllib.request
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
CACHE = os.path.join(ROOT, ".cache", "luebben")
OUT = os.path.join(ROOT, ".cache", "ocr")
ITEM = "dersachsenspiege00lbbe"


def parse_hocr():
    h = open(os.path.join(CACHE, "hocr.html"), encoding="utf8").read()
    pages = {}
    for index, p in enumerate(re.split(r"<div class=.ocr_page", h)[1:]):
        lines = []
        for l in re.split(r"class=.ocr_line", p)[1:]:
            bb = list(map(int, re.search(r"bbox (\d+) (\d+) (\d+) (\d+)", l).groups()))
            words = [html.unescape(w).strip() for w in re.findall(r">([^<]*)</span>", l)]
            lines.append({"bbox": bb, "text": " ".join(w for w in words if w)})
        # gleiche Logik wie locate-luebben.mjs: Kopfzeilen überspringen, Fußnoten nicht zählen
        out, n, in_header = [], 0, True
        for l in lines:
            if in_header and len(re.sub(r"[^A-Za-zÄÖÜäöü0-9]", "", l["text"])) <= 6:
                continue
            in_header = False
            foot = re.match(r"^\s*(?:[0-9]{1,2}|[liIx*])\s?\)", l["text"]) is not None
            if not foot:
                n += 1
            out.append({**l, "zeile": None if foot else n, "foot": foot})
        pages[index] = out  # hOCR-Seite k = Blatt k
    return pages


def _complete(f):
    try:
        im = Image.open(f)
        im.load()
        return True
    except Exception:
        return False


def image(leaf):
    """Seitenbild für Blatt `leaf` (hOCR-Seite = Blatt; Bild n<leaf-1>). Quelle: Cache, sonst PDF, sonst archive.org."""
    f = os.path.join(CACHE, f"n{leaf - 1}.jpg")
    if os.path.exists(f) and _complete(f):
        return Image.open(f)
    pdf = os.path.join(CACHE, "lubben.pdf")
    if os.path.exists(pdf):
        try:
            import pymupdf  # PyMuPDF
            doc = pymupdf.open(pdf)
            page = doc[leaf - 1]
            zoom = 2797 / page.rect.width  # gleiche Pixelgröße wie das hOCR
            page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom)).save(f)
            return Image.open(f)
        except Exception as e:
            print("PDF nicht nutzbar:", e, flush=True)
    url = f"https://archive.org/download/{ITEM}/page/n{leaf - 1}_w1400.jpg"
    print("lade", url, flush=True)
    urllib.request.urlretrieve(url, f)
    return Image.open(f)


def main(ids):
    os.makedirs(OUT, exist_ok=True)
    pages = parse_hocr()
    # alle §§ in Lesereihenfolge (für das Ende eines § = Anfang des nächsten)
    order = json.load(open(os.path.join(ROOT, "data", "source", "luebben-hocr-index.json"), encoding="utf8"))["abschnitte"]
    starts = sorted(((v["blatt"], v["zeile"] or 0, k) for k, v in order.items() if v.get("zeile")), key=lambda x: (x[0], x[1]))
    for aid in ids:
        doc = json.load(open(os.path.join(ROOT, "data", "articles", f"{aid}.jsonld"), encoding="utf8"))
        for par in doc["paragraphen"]:
            l = par.get("luebben")
            if not l:
                print("ohne Fundstelle:", par["id"])
                continue
            key = f"{aid}#{par['nr']}"
            i = next((k for k, s in enumerate(starts) if s[2] == key), None)
            nxt = starts[i + 1] if i is not None and i + 1 < len(starts) else None
            leaf, z0 = l["blatt"], l["zeile"]
            end_leaf, z1 = (nxt[0], nxt[1]) if nxt else (leaf, 999)
            k = 0
            for lf in range(leaf, end_leaf + 1):
                rows = [r for r in pages.get(lf, []) if r["zeile"]]
                if not rows:
                    continue
                a = z0 if lf == leaf else 1
                b = z1 if lf == end_leaf else 999
                sel = [r for r in rows if a <= r["zeile"] <= b]
                if not sel:
                    continue
                im = image(lf)
                W, H = im.size
                sx, sy = W / 2797, H / 4135  # hOCR-Koordinaten beziehen sich auf die Originalgröße
                x0 = min(r["bbox"][0] for r in sel) - 60
                x1 = max(r["bbox"][2] for r in sel) + 20
                y0 = min(r["bbox"][1] for r in sel) - 25
                y1 = max(r["bbox"][3] for r in sel) + 25
                crop = im.crop((max(0, int(x0 * sx)), max(0, int(y0 * sy)), min(W, int(x1 * sx)), min(H, int(y1 * sy))))
                if crop.width > 1900:
                    crop = crop.resize((1900, int(crop.height * 1900 / crop.width)))
                k += 1
                f = os.path.join(OUT, f"{par['id']}-{k}.jpg")
                crop.save(f, quality=82)
                print(f"{par['id']}: Blatt {lf} Z. {a}–{min(b, max(r['zeile'] for r in rows))} -> {f}")


def footnotes(leaves):
    """Fußnotenblock (Lesarten der Hs.) je Blatt: alles unter der letzten Textzeile → .cache/ocr/fn-<blatt>.jpg"""
    os.makedirs(OUT, exist_ok=True)
    pages = parse_hocr()
    for lf in leaves:
        rows = pages.get(lf, [])
        text = [r for r in rows if r["zeile"]]
        if not text:
            print("Blatt", lf, "ohne Text")
            continue
        im = image(lf)
        W, H = im.size
        sx, sy = W / 2797, H / 4135
        # Fußnoten werden nicht immer als solche erkannt → spätestens ab 72 % der Seitenhöhe ausschneiden
        y0 = min(max(r["bbox"][3] for r in text) + 10, int(4135 * 0.72))
        x0 = min(r["bbox"][0] for r in text) - 60
        x1 = max(r["bbox"][2] for r in text) + 20
        crop = im.crop((max(0, int(x0 * sx)), int(y0 * sy), min(W, int(x1 * sx)), H))
        if crop.width > 1900:
            crop = crop.resize((1900, int(crop.height * 1900 / crop.width)))
        f = os.path.join(OUT, f"fn-{lf}.jpg")
        crop.save(f, quality=85)
        print(f"Fußnoten Blatt {lf} -> {f}")


if __name__ == "__main__":
    # python scripts/ocr/crop_sections.py --fn 43 44   → Fußnoten der Blätter 43 und 44
    if sys.argv[1:2] == ["--fn"]:
        footnotes([int(x) for x in sys.argv[2:]])
    else:
        main(sys.argv[1:])
