"""Traction Properties (/real-estate/): page generator.

Every page under /real-estate/ is built from small data files, so the lists,
the counts, the area pages, the schema, the sitemap lines and llms.txt can
never disagree with each other:

    content/realestate/hub.json            texts and FAQ for the hub page
    content/realestate/areas.json          the areas (slug + name), alphabetical
    content/realestate/properties/*.json   one file per property

To add a property: copy one file in properties/, change it, put its pictures
in static/images/properties/<folder>/, add its code to
content/property-id-registry.json, then add its URL to sitemap.xml and
llms.txt (python3 realestate.py --lines prints the lines). An area with a
first property gets its page automatically once it is listed in areas.json.

Pages built:
    /real-estate/                                    hub
    /real-estate/<area>/                             one per area that has a property
    /real-estate/<area>/rent|buy/land|buy/homes/     list, only when the area has one
    /real-estate/rent/, /buy/land/, /buy/homes/      lists of every area
    /real-estate/<area>/<list>/<slug>/               one page per property
"""
import json
import re
import sys
from datetime import date
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).parent
RE_DIR = ROOT / "content" / "realestate"
SITE_URL = "https://tolnigeria.com"
HUB_OG = "/images/real-estate/og-traction-properties.jpg"

KINDS = {
    # key: path segment, card/pop-up label, label line, noun, list names
    "rent": {"seg": "rent", "label": "House for rent", "upper": "FOR RENT", "noun": "home",
             "list_h": "Houses for Rent", "plural": "houses for rent", "one": "house for rent", "cta_title": "Want a house that is not listed?",
             "cta_text": "Tell us your budget, area and number of bedrooms and a property manager will call you back."},
    "land": {"seg": "buy/land", "label": "Land for sale", "upper": "LAND FOR SALE", "noun": "land",
             "list_h": "Land for Sale", "plural": "plots of land for sale", "one": "plot of land for sale", "cta_title": "Looking for a different plot?",
             "cta_text": "Tell us the area and your budget and a property manager will call you back."},
    "homes": {"seg": "buy/homes", "label": "House for sale", "upper": "FOR SALE", "noun": "home",
              "list_h": "Homes for Sale", "plural": "homes for sale", "one": "home for sale", "cta_title": "Want a home that is not listed?",
              "cta_text": "Tell us your budget, area and number of bedrooms and a property manager will call you back."},
}
KIND_ORDER = ["rent", "land", "homes"]
TILE_LABELS = {"rent": "Houses for rent", "land": "Land for sale", "homes": "Homes for sale"}
TILE_CTA = {"rent": "See houses for rent", "land": "See land for sale", "homes": "See homes for sale"}


def _load(p):
    with open(p, encoding="utf-8") as f:
        return json.load(f)


def _plural(n, one, many):
    return f"{n} {one if n == 1 else many}"


def _beds_text(beds):
    if not beds:
        return ""
    if len(beds) == 1:
        return f"{beds[0]} bedroom" + ("" if beds[0] == 1 else "s")
    return " and ".join(str(b) for b in beds) + " bedrooms"


def _long_date(s):
    y, m, d = (int(x) for x in s.split("-"))
    return f"{d} {date(y, m, d).strftime('%B')} {y}"


def _clip(text, n=155):
    text = re.sub(r"\s+", " ", text).strip()
    if len(text) <= n:
        return text
    stop = text.rfind(". ", 60, n)
    if stop > 0:
        return text[:stop + 1]
    cut = text[:n].rsplit(" ", 1)[0].rstrip(",;:")
    return cut + "..."


def load_all():
    areas = _load(RE_DIR / "areas.json")
    names = {a["slug"]: a["name"] for a in areas}
    props = []
    for f in sorted((RE_DIR / "properties").glob("*.json")):
        p = _load(f)
        p["_file"] = f.stem
        k = KINDS[p["kind"]]
        p["area_slug"] = p["area"]
        p["area_name"] = names[p["area"]]
        p["url"] = f"/real-estate/{p['area']}/{k['seg']}/{p['slug']}/"
        p["kind_label"] = k["label"]
        p["kind_upper"] = k["upper"]
        p["kind_noun"] = k["noun"]
        p["beds"] = [str(b) for b in p.get("bedrooms", [])]
        p["card_image"] = p["images"][0]["src"]
        bits = [b for b in (_beds_text(p.get("bedrooms", [])), p.get("house_type")) if b]
        p["summary"] = " · ".join(bits)
        p["price_text"] = p.get("price_text") or ""
        p["price_note"] = p.get("price_note") or ""
        facts = [list(x) for x in p.get("facts", [])]
        if p.get("listed"):
            facts.append(["Listed", _long_date(p["listed"])])
        facts.append(["Reference", p["code"]])
        p["facts_all"] = facts
        p["fees"] = [tuple(x) for x in p.get("fees", [])]
        p["wa_text"] = quote(f"Hello, I am interested in {p['code']}: {p['title']}")
        props.append(p)
    # newest first, then by code
    props.sort(key=lambda p: ((p.get("listed") or ""), p["code"]), reverse=True)
    return areas, props


def _crumb_schema(items):
    return {"@context": "https://schema.org", "@type": "BreadcrumbList",
            "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": SITE_URL + u}
                                for i, (n, u) in enumerate(items)]}


def _listing_schema(p):
    k = p["kind"]
    acc = {"@type": "House", "name": p["title"],
           "address": {"@type": "PostalAddress", "addressLocality": p["area_name"], "addressRegion": "FCT", "addressCountry": "NG"}}
    if k == "land":
        acc = {"@type": "Place", "name": p["title"],
               "address": {"@type": "PostalAddress", "addressLocality": p["area_name"], "addressRegion": "FCT", "addressCountry": "NG"}}
    elif len(p.get("bedrooms", [])) == 1:
        acc["numberOfBedrooms"] = p["bedrooms"][0]
    if k != "land" and p.get("house_type"):
        acc["accommodationCategory"] = p["house_type"]
    photos = [SITE_URL + im["src"] for im in p["images"]]
    out = {
        "@context": "https://schema.org", "@type": "RealEstateListing",
        "@id": SITE_URL + p["url"] + "#" + p["code"], "url": SITE_URL + p["url"],
        "identifier": p["code"], "name": p["title"],
        "description": " ".join(p["about"]),
        "image": photos[0], "mainEntity": acc,
    }
    if p.get("listed"):
        out["datePosted"] = p["listed"]
    if photos and k != "land":
        acc["photo"] = [{"@type": "ImageObject", "url": u} for u in photos]
    if p.get("price_value"):
        offer = {"@type": "Offer", "price": p["price_value"], "priceCurrency": "NGN",
                 "businessFunction": "http://purl.org/goodrelations/v1#" + ("LeaseOut" if k == "rent" else "Sell"),
                 "url": SITE_URL + p["url"] + "?enquire=" + p["code"]}
        if p.get("price_period"):
            offer["priceSpecification"] = {"@type": "UnitPriceSpecification", "price": p["price_value"],
                                           "priceCurrency": "NGN", "unitText": p["price_period"]}
        out["offers"] = offer
    return out


def _lead(title, sub, product_page, area=""):
    d = {"title": title, "sub": sub, "button": "Send request", "product_page": product_page}
    if area:
        d["area"] = area
    return d


def _page(url, output, meta, re_data, schema, lead, extra=None):
    d = {"_route": {"template": "realestate.html", "output": output, "url": url},
         "brand": "properties", "hide_nav": True, "meta": meta, "schema": schema,
         "lead_popup": lead, "re": re_data}
    if extra:
        d.update(extra)
    return d


def pages():
    """All /real-estate/ pages as page-data dicts, ready for build.render_page."""
    areas, props = load_all()
    hub = _load(RE_DIR / "hub.json")
    by_area, by_kind = {}, {k: [] for k in KIND_ORDER}
    for p in props:
        by_area.setdefault(p["area"], []).append(p)
        by_kind[p["kind"]].append(p)
    live = [a for a in areas if a["slug"] in by_area]
    for a in live:
        a["url"] = f"/real-estate/{a['slug']}/"
        a["kinds"] = [k for k in KIND_ORDER if any(p["kind"] == k for p in by_area[a["slug"]])]
    og_meta = {"image": HUB_OG, "image_height": 630}
    out = []
    home_crumb = [("Home", "/"), ("Real Estate", "/real-estate/")]

    # ---------------- hub ----------------
    area_cards = []
    for a in live:
        ps = by_area[a["slug"]]
        best = next((p for p in ps if p.get("og_image")), ps[0])
        area_cards.append({"name": a["name"], "url": a["url"], "count": len(ps), "image": best["card_image"]})
    by_stem = {p["_file"]: p for p in props}
    featured = [by_stem[s] for s in hub["featured"] if s in by_stem]
    finder = {"areas": [{"slug": a["slug"], "name": a["name"], "kinds": a["kinds"]} for a in live]}
    schema = [hub["agent"], _crumb_schema(home_crumb),
              {"@context": "https://schema.org", "@type": "FAQPage",
               "mainEntity": [{"@type": "Question", "name": f["q"], "acceptedAnswer": {"@type": "Answer", "text": f["a"]}} for f in hub["faq"]]}]
    meta = dict(hub["meta"]); meta.update(og_meta)
    out.append(_page("/real-estate/", "real-estate/index.html", meta,
                     {"kind": "hub", "nav_areas": live, "hero_line": hub["hero_line"], "hero_sub": hub["hero_sub"],
                      "area_cards": area_cards, "featured": featured, "about": hub["about"], "faq": hub["faq"],
                      "finder_json": json.dumps(finder)},
                     schema, _lead("Request A Call", "Leave your details and a property manager will call you back.", "Real estate overview")))

    # ---------------- area pages and their lists ----------------
    for a in live:
        ps = by_area[a["slug"]]
        counts = {k: sum(1 for p in ps if p["kind"] == k) for k in KIND_ORDER}
        parts = [_plural(counts["homes"], "home for sale", "homes for sale") if counts["homes"] else "",
                 _plural(counts["land"], "plot of land for sale", "plots of land for sale") if counts["land"] else "",
                 _plural(counts["rent"], "house for rent", "houses for rent") if counts["rent"] else ""]
        parts = [x for x in parts if x]
        listing = parts[0] if len(parts) == 1 else ", ".join(parts[:-1]) + " and " + parts[-1]
        intro = f"Traction Properties currently lists {len(ps)} {'property' if len(ps) == 1 else 'properties'} in {a['name']}: {listing}."
        tiles = [{"label": TILE_LABELS[k], "count": counts[k], "cta": TILE_CTA[k],
                  "url": f"/real-estate/{a['slug']}/{KINDS[k]['seg']}/"} for k in KIND_ORDER]
        nearby = [b for b in live if b["slug"] != a["slug"]]
        meta = {"title": f"Properties in {a['name']}, Abuja: Homes, Land and Rentals | Traction Properties",
                "description": _clip(f"{intro} See prices and photos, or call Traction Properties on 0805 203 3145."),
                "image_alt": f"Traction Properties listings in {a['name']}, Abuja"}
        meta.update(og_meta)
        out.append(_page(a["url"], f"real-estate/{a['slug']}/index.html", meta,
                         {"kind": "area", "nav_areas": live, "area": {"name": a["name"], "intro": intro}, "tiles": tiles,
                          "latest": ps[:3], "nearby": nearby},
                         [_crumb_schema(home_crumb + [(a["name"], a["url"])])],
                         _lead("Request A Call", f"Leave your details and a property manager will call you back about {a['name']}.",
                               "Real estate overview", a["name"])))
        for k in a["kinds"]:
            items = [p for p in ps if p["kind"] == k]
            h1 = f"{KINDS[k]['list_h']} in {a['name']}, Abuja"
            url = f"/real-estate/{a['slug']}/{KINDS[k]['seg']}/"
            noun = KINDS[k]["one"] if len(items) == 1 else KINDS[k]["plural"]
            lede = f"Browse the {len(items)} {noun} in {a['name']} that Traction Properties lists. Where a price is not shown, contact us for the current price."
            other_kinds = [{"name": f"{KINDS[o]['list_h']} in {a['name']}", "url": f"/real-estate/{a['slug']}/{KINDS[o]['seg']}/"} for o in a["kinds"] if o != k]
            others = [{"name": b["name"], "url": f"/real-estate/{b['slug']}/{KINDS[k]['seg']}/"} for b in live if b["slug"] != a["slug"] and k in b["kinds"]]
            chips = other_kinds + others
            meta = {"title": f"{h1} | Traction Properties", "description": _clip(lede), "image_alt": h1}
            meta.update(og_meta)
            out.append(_page(url, f"real-estate/{a['slug']}/{KINDS[k]['seg']}/index.html", meta,
                             _list_ctx(live, k, items, h1, lede, url, [("Home", "/"), ("Real Estate", "/real-estate/"), (a["name"], a["url"]), (KINDS[k]["list_h"], None)],
                                       chips, f"More in {a['name']} and nearby", f"{a['name']}"),
                             [_crumb_schema(home_crumb + [(a["name"], a["url"]), (KINDS[k]["list_h"], url)])],
                             _lead("Request A Call", f"Leave your details and a property manager will call you back about {a['name']}.",
                                   KINDS[k]["label"], a["name"])))

    # ---------------- lists of every area ----------------
    for k in KIND_ORDER:
        items = by_kind[k]
        if not items:
            continue
        h1 = f"{KINDS[k]['list_h']} in Abuja"
        url = f"/real-estate/{KINDS[k]['seg']}/"
        n_areas = len({p["area"] for p in items})
        lede = f"Browse {len(items)} {KINDS[k]['plural'] if len(items) != 1 else KINDS[k]['one']} across {n_areas} {'area' if n_areas == 1 else 'areas'} of Abuja from Traction Properties and Managers. Where a price is not shown, contact us for the current price."
        chips = [{"name": b["name"], "url": f"/real-estate/{b['slug']}/{KINDS[k]['seg']}/"} for b in live if k in b["kinds"]]
        meta = {"title": f"{h1} | Traction Properties", "description": _clip(lede), "image_alt": h1}
        meta.update(og_meta)
        out.append(_page(url, f"real-estate/{KINDS[k]['seg']}/index.html", meta,
                         _list_ctx(live, k, items, h1, lede, url, [("Home", "/"), ("Real Estate", "/real-estate/"), (KINDS[k]["list_h"], None)],
                                   chips, "Browse by area", ""),
                         [_crumb_schema(home_crumb + [(KINDS[k]["list_h"], url)])],
                         _lead("Request A Call", "Leave your details and a property manager will call you back.", KINDS[k]["label"])))

    # ---------------- property pages ----------------
    for p in props:
        k = p["kind"]
        area_url = f"/real-estate/{p['area']}/"
        list_url = f"/real-estate/{p['area']}/{KINDS[k]['seg']}/"
        crumbs = [{"name": "Home", "url": "/"}, {"name": "Real Estate", "url": "/real-estate/"}, {"name": p["area_name"], "url": area_url},
                  {"name": KINDS[k]["list_h"], "url": list_url}, {"name": p["title"], "url": None}]
        more = [q for q in props if q["area"] == p["area"] and q["kind"] == k and q["code"] != p["code"]][:3]
        title = f"{p['title']} | Traction Properties"
        meta = {"title": title, "description": _clip(" ".join(p["about"][:1]) + " Contact Traction Properties for the price and a viewing.", 160)
                if len(p["about"][0]) < 110 else _clip(p["about"][0], 160),
                "image_alt": p["images"][0]["alt"]}
        if p.get("og_image"):
            meta.update({"image": p["og_image"], "image_height": 630})
        else:
            meta.update(og_meta)
        schema = [_crumb_schema(home_crumb + [(p["area_name"], area_url), (KINDS[k]["list_h"], list_url), (p["title"], p["url"])]),
                  _listing_schema(p)]
        out.append(_page(p["url"], p["url"].strip("/") + "/index.html", meta,
                         {"kind": "property", "nav_areas": live, "p": p, "crumbs": crumbs, "more": more,
                          "more_heading": f"More {KINDS[k]['plural']} in {p['area_name']}"},
                         schema, _lead("Request A Call", f"Leave your details and a property manager will call you back about {p['code']}.",
                                       KINDS[k]["label"], p["area_name"])))
    return out


def _list_ctx(live, k, items, h1, lede, url, crumbs, chips, chips_heading, area):
    beds = sorted({int(b) for p in items for b in p["beds"]})
    types = sorted({p["house_type"] for p in items if p.get("house_type") and k != "land"})
    return {"kind": "list", "nav_areas": live, "h1": h1, "lede": lede, "rows": items, "self_url": url,
            "crumbs": [{"name": n, "url": u} for n, u in crumbs],
            "show_filters": k != "land" and len(items) >= 4,
            "bed_options": beds, "type_options": types, "chips": chips, "chips_heading": chips_heading,
            "cta_title": KINDS[k]["cta_title"], "cta_text": KINDS[k]["cta_text"]}


def url_list():
    """(url, lastmod-ish description) for sitemap and llms.txt."""
    return [d["_route"]["url"] for d in pages()]


def llms_lines():
    """The page and listing lines of the Traction Properties part of llms.txt."""
    areas, props = load_all()
    live = [a for a in areas if any(p["area"] == a["slug"] for p in props)]
    lines = []
    lines.append("- [Traction Properties: Real Estate in Abuja](https://tolnigeria.com/real-estate/): Property management and real estate brokerage in Abuja. Enquiry form: https://tolnigeria.com/real-estate/?enquire=general")
    for k in KIND_ORDER:
        items = [p for p in props if p["kind"] == k]
        if not items:
            continue
        areas_k = sorted({p["area_name"] for p in items})
        lines.append(f"- [{KINDS[k]['list_h']} in Abuja]({SITE_URL}/real-estate/{KINDS[k]['seg']}/): {len(items)} {KINDS[k]['plural'] if len(items) != 1 else KINDS[k]['one']} in {', '.join(areas_k)}.")
    lines.append("")
    lines.append("### Areas")
    for a in live:
        ps = [p for p in props if p["area"] == a["slug"]]
        lists = []
        for k in KIND_ORDER:
            n = sum(1 for p in ps if p["kind"] == k)
            if n:
                lists.append(f"[{KINDS[k]['list_h']}, {n}]({SITE_URL}/real-estate/{a['slug']}/{KINDS[k]['seg']}/)")
        lines.append(f"- [Properties in {a['name']}, Abuja]({SITE_URL}/real-estate/{a['slug']}/): {len(ps)} {'property' if len(ps) == 1 else 'properties'}. " + "; ".join(lists) + ".")
    lines.append("")
    lines.append("### Current listings")
    for p in sorted(props, key=lambda p: p["code"]):
        if p.get("price_value"):
            if p["kind"] == "rent":
                price = "Price: " + "; ".join(f"{k} {v.replace('₦', 'N')}" for k, v in p["fees"]) + "."
            else:
                price = "Price: " + p["price_text"].replace("₦", "N") + (" (price varies by size)." if p["kind"] == "land" else ".")
        else:
            price = "Price on request."
        kind_phrase = {"rent": "for rent", "homes": "for sale", "land": "for sale"}[p["kind"]]
        lines.append(f"- [{p['code']}: {p['title']}, {p['area_name']}]({SITE_URL}{p['url']}) {kind_phrase}. {p['about'][0]} {price} Enquire: {SITE_URL}{p['url']}?enquire={p['code']}")
    return lines


def write_index_files(root, lastmod):
    """Rewrite the /real-estate/ entries of sitemap.xml and llms.txt from the
    data files (both files are otherwise hand-maintained). `root` is the repo
    root. Existing lastmod dates are kept for URLs already in the sitemap."""
    root = Path(root)
    sm = (root / "sitemap.xml").read_text(encoding="utf-8")
    pat = re.compile(r"  <url>\n    <loc>(https://tolnigeria\.com/real-estate/[^<]*)</loc>\n    <lastmod>([^<]*)</lastmod>\n    <priority>([^<]*)</priority>\n  </url>\n")
    old = {m.group(1): m.group(2) for m in pat.finditer(sm)}
    first = pat.search(sm)
    if not first:
        raise SystemExit("no /real-estate/ entries found in sitemap.xml")
    blocks = []
    for u in url_list():
        full = SITE_URL + u
        pr = "0.8" if u.count("/") <= 3 or u.endswith("/rent/") or u.endswith("/buy/land/") or u.endswith("/buy/homes/") and u.count("/") <= 4 else "0.7"
        blocks.append(f"  <url>\n    <loc>{full}</loc>\n    <lastmod>{old.get(full, lastmod)}</lastmod>\n    <priority>{pr}</priority>\n  </url>\n")
    sm = sm[:first.start()] + "".join(blocks) + pat.sub("", sm[first.start():], count=0)
    (root / "sitemap.xml").write_text(sm, encoding="utf-8")

    lt = (root / "llms.txt").read_text(encoding="utf-8")
    head = lt.index("## Traction Properties (Real Estate)")
    first_item = lt.index("- [Traction Properties: Real Estate in Abuja]", head)
    end = lt.index("## Partnerships", head)
    lt = lt[:first_item] + "\n".join(llms_lines()) + "\n\n" + lt[end:]
    (root / "llms.txt").write_text(lt, encoding="utf-8")


def sitemap_urls():
    return url_list()


if __name__ == "__main__":
    if "--write-index" in sys.argv:
        import os
        write_index_files(ROOT.parent, os.environ.get("BUILD_TODAY") or date.today().isoformat())
        print("sitemap.xml and llms.txt updated")
    elif "--lines" in sys.argv:
        print("\n".join(llms_lines()))
    else:
        for u in url_list():
            print(u)
