#!/usr/bin/env python3
"""
Import content from the crawl of the legacy WordPress site (stationoneautos.com)
into clean JSON files used by the Next.js app.

Usage:
  python3 scripts/import_content.py [snapshot.json(.gz)] [image_dir ...]

The snapshot is produced by the crawler (see docs/MIGRATION.md) and a copy is
kept in docs/audit/source-snapshot.json.gz so the import is reproducible.

What the importer does:
  * keeps every page's original title, meta description, H1 and body copy
  * removes repeated boilerplate blocks (service-card grids, logo walls,
    area lists, duplicate price tables, sidebars)
  * removes unfinished draft placeholders such as "AED [INSERT]"
  * collects FAQs, merges one-item lists, maps images to local optimised files
  * only keeps authentic Station One Autos photographs in the body copy
"""
import gzip, json, os, re, sys, hashlib
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SNAP = sys.argv[1] if len(sys.argv) > 1 else str(ROOT / "docs/audit/source-snapshot.json.gz")
IMG_DIRS = sys.argv[2:] or ["/tmp/crawl/orig", "/tmp/crawl/img"]
OUT = ROOT / "content"
MEDIA = ROOT / "public/media"

EMAIL = "info@stationoneautos.com"

# --------------------------------------------------------------------------- text cleaning
def fix_text(t: str) -> str:
    t = t.replace("[email\u00a0protected]", EMAIL).replace("[email protected]", EMAIL)
    t = re.sub(r"\bSevice\b", "Service", t)
    t = t.replace("[Workshop Name]", "Station One Autos")
    t = t.replace("[genuine/OE-quality parts policy]", "genuine or OE-quality parts policy")
    t = re.sub(r"\s*\[CONFIRM[^\]]*\]", "", t)
    t = re.sub(r"\[(Contact us[^\]]*)\]", r"\1", t)
    t = re.sub(r"\s*—\s*confirm[^.]*before publishing\.?", ".", t, flags=re.I)
    t = re.sub(r"(manufacturer-approved|specification)\]", r"\1", t)
    # drop any sentence that still holds an unfinished placeholder
    if "[" in t or "]" in t:
        parts = re.split(r"(?<=[.!?])\s+", t)
        parts = [p for p in parts if "[" not in p and "]" not in p]
        t = " ".join(parts)
    t = re.sub(r"\s+([,.;:!?])", r"\1", t)
    t = re.sub(r"\s{2,}", " ", t).strip()
    return t

DROP_HEADINGS = [
    r"^precision in every repair", r"^more services you may need", r"^we serve all major",
    r"in one place", r"^car brands we work with", r"^areas we provide", r"^we provide services in all locations",
    r"^request a call", r"^read latest blogs", r"^questions mostly asked", r"^ask us anything", r"^faqs?$",
    r"^contact station one autos$", r"^recent posts$", r"^categories$", r"^premium car services",
    r"^\d+ cylinders$", r"^station one autos$", r"^automotive specialists for multiple vehicle brands",
    r"repair and maintenance services in dubai$", r"^feel free to ask", r"^quick answers",
    r"^frequently asked", r"^send us a message$", r"^call us now$", r"^visit our workshop$",
]
DROP_PARAS = [r"^contact us now", r"^view on google maps$", r"^contact our workshop$", r"^faq$",
              r"^\d+% off", r"limited time offer", r"^by [\w ]+$", r"^\d+ comments?$"]

FAQ_HEAD = re.compile(r"faq|quick answers|frequently asked|ask us anything|questions mostly asked|common questions", re.I)
LEVEL = {"h1": 1, "h2": 2, "h3": 3, "h4": 4, "h5": 5, "h6": 6}

def is_drop_heading(t):
    tl = t.lower().strip()
    return any(re.search(p, tl) for p in DROP_HEADINGS)

# --------------------------------------------------------------------------- images
AUTHENTIC_INCLUDE = re.compile(r"station-?one|stationone|-(19|20)\d{2}[-.]|repair-dubai-station|whatsapp-image", re.I)
AUTHENTIC_EXCLUDE = re.compile(r"2025_11_|garage-front|homepage-02|logo|symbol|wheel-alignment-of-car|bg-scoll|removebg", re.I)

def local_name(url):
    base = url.split("/wp-content/uploads/")[-1]
    return base.replace("/", "_")

def find_source(url):
    """Prefer the full-size original over a resized WordPress variant."""
    name = local_name(url)
    candidates = []
    if "elementor/thumbs" not in url:
        orig = re.sub(r"-\d+x\d+(\.\w+)$", r"\1", name)
        candidates.append(orig)
    candidates.append(name)
    for c in candidates:
        for d in IMG_DIRS:
            p = Path(d) / c
            if p.exists() and p.stat().st_size > 0:
                return p
    return None

def clean_slug(name):
    n = Path(name).stem
    n = re.sub(r"^(\d{4}_\d{2}_|elementor_thumbs_)", "", n)
    n = re.sub(r"-(rw|rk|rb)[a-z0-9]{20,}$", "", n)
    n = re.sub(r"-\d+x\d+$", "", n)
    n = re.sub(r"-e\d{9,}$", "", n)
    n = re.sub(r"-scaled$", "", n)
    n = re.sub(r"[^a-zA-Z0-9]+", "-", n).strip("-").lower()
    return n

_media_cache = {}
def import_image(url, alt=""):
    if url in _media_cache:
        return _media_cache[url]
    src = find_source(url)
    res = None
    if src:
        try:
            from PIL import Image
            im = Image.open(src)
            im = im.convert("RGB")
            im.thumbnail((1800, 1800))
            slug = clean_slug(src.name)
            fname = f"{slug}.webp"
            dest = MEDIA / fname
            if not dest.exists():
                im.save(dest, "WEBP", quality=78, method=4)
            res = {"src": f"/media/{fname}", "w": im.width, "h": im.height, "alt": alt}
        except Exception as e:  # pragma: no cover
            print("image failed", url, e)
    _media_cache[url] = res
    return res

def authentic(url):
    n = local_name(url)
    return bool(AUTHENTIC_INCLUDE.search(n)) and not AUTHENTIC_EXCLUDE.search(n)

# --------------------------------------------------------------------------- page transform
def transform(page):
    blocks = page["blocks"]
    out, faqs, images = [], [], []
    faqs_pending = []
    drop = False
    # merge consecutive one-item lists
    merged = []
    for b in blocks:
        if b["t"] in ("ul", "ol") and merged and merged[-1]["t"] == b["t"] and len(b["items"]) == 1 and merged[-1].get("_single"):
            merged[-1]["items"] += b["items"]
            continue
        nb = dict(b)
        if b["t"] in ("ul", "ol") and len(b["items"]) == 1:
            nb["_single"] = True
            nb["items"] = list(b["items"])
        merged.append(nb)
    blocks = merged

    def next_content(i):
        for j in range(i + 1, len(blocks)):
            if blocks[j]["t"] != "img":
                return blocks[j]
        return None

    faqmode = 0
    pending_q = None
    def add_faq(q, a):
        q = re.sub(r"^Q\d+\.\s*", "", fix_text(q)); a = fix_text(a)
        if q and a and not any(f["q"] == q for f in faqs):
            faqs.append({"q": q, "a": a})
    for i, b in enumerate(blocks):
        t = b["t"]
        if faqmode:
            if t in LEVEL:
                x = fix_text(b["x"])
                if x.endswith("?"):
                    pending_q = {"q": x, "a": []}
                    faqs_pending.append(pending_q)
                    continue
                if LEVEL[t] <= faqmode or not x:
                    faqmode = 0
                    pending_q = None
                else:
                    continue
            elif t == "p":
                x = b["x"]
                if pending_q is not None:
                    pending_q["a"].append(x)
                    continue
                m = re.match(r"^(.{8,200}?\?)\s+(.+)$", x)
                if m:
                    add_faq(m.group(1), m.group(2))
                    continue
                continue
            elif t in ("ul", "ol") and pending_q is not None:
                pending_q["a"].append(" ".join(b["items"]))
                continue
            elif t != "faq":
                continue
        if t in LEVEL and FAQ_HEAD.search(b["x"] or ""):
            faqmode = LEVEL[t]
            pending_q = None
            continue
        if t == "faq":
            q = re.sub(r"^Q\d+\.\s*", "", fix_text(b["q"]))
            a = fix_text(b["a"])
            if q and a and not any(f["q"] == q for f in faqs):
                faqs.append({"q": q, "a": a})
            continue
        if t in ("h1", "h2", "h3", "h4", "h5", "h6"):
            x = fix_text(b["x"])
            if not x:
                continue
            if t in ("h5", "h6"):
                continue
            if is_drop_heading(x):
                drop = True
                continue
            nxt = next_content(i)
            has_body = nxt is not None and nxt["t"] in ("p", "ul", "ol", "table")
            if drop:
                if t in ("h1", "h2") and has_body:
                    drop = False
                elif t == "h3" and has_body and nxt["t"] == "p" and len(nxt.get("x", "")) > 120:
                    drop = False
                else:
                    continue
            out.append({"t": t, "x": x})
            continue
        if drop:
            continue
        if t == "p":
            x = fix_text(b["x"])
            if not x or any(re.search(p, x.lower()) for p in DROP_PARAS):
                continue
            nb = {"t": "p", "x": x}
            if b.get("links"):
                nb["links"] = [l for l in b["links"] if l["text"] in x]
            out.append(nb)
        elif t in ("ul", "ol"):
            items = [fix_text(i) for i in b["items"]]
            items = [i for i in items if i and not any(re.search(p, i.lower()) for p in DROP_PARAS)]
            if items:
                out.append({"t": t, "items": items})
        elif t == "table":
            rows = [[fix_text(c) for c in r] for r in b["rows"]]
            out.append({"t": "table", "rows": rows})
        elif t == "img":
            if authentic(b["src"]):
                im = import_image(b["src"], b.get("alt", ""))
                if im and not any(x["src"] == im["src"] for x in images):
                    images.append(im)
                    out.append({"t": "img", **im})
    for fp in faqs_pending:
        if fp["a"]:
            q = re.sub(r"^Q\d+\.\s*", "", fix_text(fp["q"])); a = fix_text(" ".join(fp["a"]))
            if q and a and not any(f["q"] == q for f in faqs):
                faqs.append({"q": q, "a": a})
    # remove headings left without any body directly after them
    cleaned = []
    for i, b in enumerate(out):
        if b["t"] in ("h2", "h3", "h4"):
            nxt = next((o for o in out[i + 1:]), None)
            if nxt is None or (nxt["t"] in ("h2",) and b["t"] in ("h2", "h3", "h4")) or (nxt["t"] == b["t"] and b["t"] == "h2"):
                continue
        cleaned.append(b)
    out = cleaned

    h1 = next((b["x"] for b in out if b["t"] == "h1"), None)
    body = [b for b in out if b["t"] != "h1"]
    level = "h2" if any(b["t"] == "h2" for b in body) else "h3"
    intro, sections, cur = [], [], None
    for b in body:
        if b["t"] == level:
            cur = {"heading": b["x"], "blocks": []}
            sections.append(cur)
        elif cur is None:
            intro.append(b)
        else:
            cur["blocks"].append(b)
    sections = [s for s in sections if s["blocks"]]
    return {"h1": h1, "intro": intro, "sections": sections, "faqs": faqs, "images": images}

def words(p):
    n = 0
    for b in p["intro"] + [x for s in p["sections"] for x in s["blocks"]]:
        n += len((b.get("x") or " ".join(b.get("items", [])) or "").split())
    return n

# --------------------------------------------------------------------------- main
def main():
    opener = gzip.open if SNAP.endswith(".gz") else open
    with opener(SNAP, "rt", encoding="utf8") as f:
        pages = json.load(f)
    MEDIA.mkdir(parents=True, exist_ok=True)
    for sub in ("pages", "blog"):
        (OUT / sub).mkdir(parents=True, exist_ok=True)

    inventory = []
    for url, d in sorted(pages.items()):
        kind = "other"
        if url == "/":
            kind = "home"
        elif re.match(r"^/blog/category/", url):
            kind = "blog-category"
        elif url == "/blog/":
            kind = "blog-index"
        elif url.startswith("/blog/"):
            kind = "blog"
        elif re.match(r"^/brands/[^/]+-garage-dubai/$", url):
            kind = "brand-garage-thin"
        elif re.match(r"^/brands/[^/]+/[^/]+/$", url):
            kind = "brand-service"
        elif re.match(r"^/brands/[^/]+/$", url):
            kind = "brand"
        elif re.match(r"^/services/[^/]+/$", url):
            kind = "service"
        t = transform(d)
        rec = {
            "url": url,
            "kind": kind,
            "title": fix_text(re.sub(r"\s+", " ", d.get("title") or "")),
            "description": fix_text(d.get("description") or ""),
            "published": d.get("published"),
            "modified": d.get("modified"),
            **t,
        }
        if d.get("ogImage") and "wp-content" in (d.get("ogImage") or "") and authentic(d["ogImage"]):
            rec["ogImage"] = import_image(d["ogImage"], rec["title"])
        inventory.append({"url": url, "kind": kind, "title": rec["title"], "words_after_clean": words(t),
                          "raw_text_chars": d.get("textlen", 0), "faqs": len(t["faqs"])})
        if kind in ("brand-garage-thin", "blog-category", "blog-index"):
            continue
        if kind == "blog":
            slug = url.strip("/").split("/")[-1]
            author = None
            for j in d.get("jsonld") or []:
                m = re.search(r'"author":\{"@id":"https://stationoneautos.com/author/([^/]+)/","name":"([^"]+)"', j or "")
                if m:
                    author = {"slug": m.group(1), "name": m.group(2)}
                    break
            rec["slug"] = slug
            rec["author"] = author
            rec["category"] = (d.get("category") or ["uncategorized"])[0]
            img = d.get("image") or d.get("ogImage")
            if img and "wp-content" in img:
                rec["cover"] = import_image(img, rec["h1"] or rec["title"])
            path = OUT / "blog" / f"{slug}.json"
        else:
            key = "home" if url == "/" else url.strip("/").replace("/", "__")
            path = OUT / "pages" / f"{key}.json"
        with open(path, "w", encoding="utf8") as f:
            json.dump(rec, f, ensure_ascii=False, indent=1)

    (ROOT / "docs/audit").mkdir(parents=True, exist_ok=True)
    with open(ROOT / "docs/audit/url-inventory.json", "w") as f:
        json.dump(inventory, f, indent=1)
    print("pages:", len(inventory), "media files:", len(list(MEDIA.glob("*.webp"))))

if __name__ == "__main__":
    main()
