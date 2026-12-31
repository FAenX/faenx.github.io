#!/usr/bin/env python3
"""Gate for static architecture diagrams (public/blog/diagrams/*.svg).

The builder in diagrams/arch/svg.mts enforces what it can structurally; this
script re-checks the written file on its own, so a hand edit or a builder
bug cannot ship unnoticed. Rules come from the site contract and from the
Microsoft Well-Architected / C4 guidance recorded in
docs/portfolio_contract.md section Diagrams.

Checked, per file:
  structure   one canvas width (880), sane height, <title> and <desc>,
              no scripts, images, external references or non-palette colors
  legibility   every text is 14px or larger, sits on an opaque shape, fits
              inside it, has 4.5:1 contrast against that shape, and does not
              overlap another text
  lines       arrows and boundaries are visible on every page background the
              site uses (3:1 against the light and dark page and card colors)
  arrows      one-way, labeled, orthogonal, and no arrow runs through a box
  boundaries  labeled, and every box is either inside or outside one
  legend      present, with at least two entries
  text        no two label boxes overlap; every box stays inside the canvas

Usage: python3 diagrams/check_arch.py [<svg> ...]   (default: every *.svg in
public/blog/diagrams/). Exit status 1 when any file fails.
"""
import glob
import json
import math
import os
import re
import sys
import xml.etree.ElementTree as ET

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "public", "blog", "diagrams")
PALETTE = json.load(open(os.path.join(ROOT, "diagrams", "arch", "palette.json"), encoding="utf-8"))
CANVAS_W = 880
MARGIN = 24
MIN_TEXT = 14
MIN_HEIGHT, MAX_HEIGHT = 360, 1200
MAX_BYTES = 60_000
CHARS_PER_EM = 0.62  # wider than the builder's estimate, on purpose
ALLOWED = {"svg", "title", "desc", "defs", "marker", "path", "rect", "g", "text"}


def parse_color(value):
    """'#rrggbb' or 'rgba(r, g, b, a)' -> (r, g, b, alpha)."""
    value = value.strip()
    if re.fullmatch(r"#[0-9a-fA-F]{6}", value):
        return tuple(int(value[i:i + 2], 16) for i in (1, 3, 5)) + (1.0,)
    m = re.fullmatch(r"rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*([0-9.]+)\s*\)", value)
    if m:
        return tuple(int(m.group(i)) for i in (1, 2, 3)) + (float(m.group(4)),)
    return None


def luminance(rgb):
    channels = []
    for v in rgb[:3]:
        c = v / 255
        channels.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]


def contrast(a, b):
    la, lb = luminance(a), luminance(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


def flatten(color, background):
    """Resulting color of a translucent fill painted over an opaque one."""
    r, g, b, a = color
    br, bg_, bb = background[:3]
    return (r * a + br * (1 - a), g * a + bg_ * (1 - a), b * a + bb * (1 - a))


def overlaps(a, b, tolerance=0.5):
    return (
        a["x"] + a["w"] > b["x"] + tolerance and b["x"] + b["w"] > a["x"] + tolerance
        and a["y"] + a["h"] > b["y"] + tolerance and b["y"] + b["h"] > a["y"] + tolerance
    )


def inside(inner, outer, tolerance=0.5):
    return (
        inner["x"] >= outer["x"] - tolerance and inner["y"] >= outer["y"] - tolerance
        and inner["x"] + inner["w"] <= outer["x"] + outer["w"] + tolerance
        and inner["y"] + inner["h"] <= outer["y"] + outer["h"] + tolerance
    )


def box_of(el):
    return {
        "x": float(el.get("x", 0)), "y": float(el.get("y", 0)),
        "w": float(el.get("width", 0)), "h": float(el.get("height", 0)),
    }


def path_points(d):
    nums = [float(n) for n in re.findall(r"-?\d+(?:\.\d+)?", d)]
    if len(nums) % 2:
        raise ValueError("path data has an odd number of coordinates")
    return [(nums[i], nums[i + 1]) for i in range(0, len(nums), 2)]


def strictly_inside_any(point, boxes, inset=1.0):
    x, y = point
    return any(
        b["x"] + inset < x < b["x"] + b["w"] - inset and b["y"] + inset < y < b["y"] + b["h"] - inset
        for b in boxes
    )


def sample_segment(p1, p2, step=2.0):
    length = math.hypot(p2[0] - p1[0], p2[1] - p1[1])
    n = max(1, int(length // step))
    return [
        (p1[0] + (p2[0] - p1[0]) * i / n, p1[1] + (p2[1] - p1[1]) * i / n)
        for i in range(1, n)  # the endpoints touch the boxes they belong to
    ]


def arrow_crosses(el, pill):
    """True when an arrow's polyline passes through a label box (the label is that arrow's own, on a line that crosses there)."""
    try:
        pts = path_points(el.get("d", ""))
    except ValueError:
        return False
    for p1, p2 in zip(pts, pts[1:]):
        if any(inside({"x": px, "y": py, "w": 0, "h": 0}, pill) for px, py in sample_segment(p1, p2, step=4.0)):
            return True
    return False


def check(path):
    problems = []
    fail = problems.append

    # --- structure -----------------------------------------------------------
    raw = open(path, "rb").read()
    if len(raw) > MAX_BYTES:
        fail(f"file is {len(raw)} bytes; the limit is {MAX_BYTES}")
    try:
        root = ET.fromstring(raw)
    except ET.ParseError as exc:
        return [f"not well-formed XML: {exc}"], {}
    if root.tag.split("}")[-1] != "svg":
        return ["root element is not <svg>"], {}
    ns = lambda tag: tag.split("}")[-1]  # noqa: E731
    vb = re.fullmatch(r"0 0 (\d+) (\d+)", root.get("viewBox", ""))
    if not vb:
        return ["viewBox must be '0 0 <width> <height>'"], {}
    width, height = int(vb.group(1)), int(vb.group(2))
    if width != CANVAS_W:
        fail(f"canvas width is {width}; every architecture diagram is {CANVAS_W} wide")
    if not MIN_HEIGHT <= height <= MAX_HEIGHT:
        fail(f"canvas height {height} is outside {MIN_HEIGHT}-{MAX_HEIGHT}")
    if root.get("width") != str(width) or root.get("height") != str(height):
        fail("width and height attributes must match the viewBox")
    if not any(ns(e.tag) == "title" and (e.text or "").strip() for e in root.iter()):
        fail("missing <title>")
    if not any(ns(e.tag) == "desc" and len((e.text or "").strip()) >= 40 for e in root.iter()):
        fail("missing or too-short <desc> (one sentence describing the diagram)")

    allowed_colors = {"none"}
    flat_palette = {}
    for key, value in PALETTE.items():
        if key == "backgrounds":
            continue
        if key in ("surfaces", "lines"):
            for name, hexv in value.items():
                allowed_colors.add(hexv)
                flat_palette[f"{key}.{name}"] = hexv
        else:
            allowed_colors.add(value)
            flat_palette[key] = value
    palette_colors = {c.lower() for c in allowed_colors}

    elements = [root] + list(root.iter())
    defined_ids = [el.get("id") for el in elements if el.get("id")]
    by_id = {el.get("id"): el for el in elements if el.get("id")}
    if len(defined_ids) != len(set(defined_ids)):
        fail("duplicate ids")
    for el in elements:
        tag = ns(el.tag)
        if tag not in ALLOWED:
            fail(f"<{tag}> is not allowed (no scripts, images, links or foreign content)")
        for attr, value in el.attrib.items():
            local = attr.split("}")[-1]
            if local in ("href", "src", "onclick", "onload", "style", "filter"):
                fail(f"<{tag}> carries a {local} attribute; diagrams load nothing external and carry no inline style")
            if local in ("fill", "stroke") and value != "none" and value.lower() not in palette_colors:
                fail(f"<{tag}> {local} '{value}' is not a palette color")
            if "url(" in value and not re.fullmatch(r"url\(#arrow-(sync|event|dep|flow)\)", value):
                fail(f"<{tag}> references {value}; only the arrow markers may be referenced")
    text_all = " ".join((el.text or "") for el in elements if ns(el.tag) in ("text", "title", "desc"))
    if re.search(r"\b(TODO|TBD|XXX|lorem)\b", text_all, re.I):
        fail("placeholder text left in the diagram")

    # --- collect boxes and texts ---------------------------------------------
    nodes, pills, boundaries, edges = [], [], [], []
    for el in elements:
        cls = el.get("class", "")
        tag = ns(el.tag)
        if tag == "rect" and el.get("data-kind"):
            nodes.append({"el": el, "id": el.get("id"), "kind": el.get("data-kind"), **box_of(el)})
        elif tag == "rect" and cls.startswith("a-pill"):
            pills.append({"el": el, "id": el.get("id"), "class": cls, **box_of(el)})
        elif tag == "rect" and "a-boundary" in cls.split():
            boundaries.append({"el": el, "id": el.get("id"), **box_of(el)})
        elif tag == "path" and "a-edge" in cls.split():
            edges.append(el)

    canvas = {"x": 0, "y": 0, "w": width, "h": height}
    backgrounds = [parse_color(c) for c in PALETTE["backgrounds"]]

    # --- legibility: text on shapes ------------------------------------------
    texts = []
    for el in elements:
        if ns(el.tag) != "text":
            continue
        content = "".join(el.itertext())
        if not content.strip():
            fail("empty <text>")
            continue
        size = float(el.get("font-size", 0))
        if size < MIN_TEXT:
            fail(f"text '{content[:30]}' is {size}px; the minimum is {MIN_TEXT}px")
        on = el.get("data-on")
        shape = by_id.get(on)
        if shape is None or ns(shape.tag) != "rect":
            fail(f"text '{content[:30]}' does not name the shape it sits on")
            continue
        shape_fill = parse_color(shape.get("fill", ""))
        if shape_fill is None or shape_fill[3] < 1:
            fail(f"text '{content[:30]}' sits on a shape that is not opaque")
            continue
        w = len(content) * size * CHARS_PER_EM
        h = size * 1.25
        x = float(el.get("x", 0))
        y = float(el.get("y", 0))
        anchor = el.get("text-anchor", "start")
        box = {"x": x - (w / 2 if anchor == "middle" else 0), "y": y - size, "w": w, "h": h}
        fill = parse_color(el.get("fill", ""))
        if fill is None:
            fail(f"text '{content[:30]}' has no readable fill color")
            continue
        painted = fill if fill[3] >= 1 else flatten(fill, shape_fill)
        ratio = contrast(painted, shape_fill)
        if ratio < 4.5:
            fail(f"text '{content[:30]}' has {ratio:.2f}:1 contrast on its shape; 4.5:1 is required")
        if not inside(box, box_of(shape)):
            fail(f"text '{content[:30]}' does not fit inside its shape (needs about {math.ceil(w)}px)")
        if not inside(box, canvas):
            fail(f"text '{content[:30]}' leaves the canvas")
        texts.append({"content": content, "box": box, "el": el})
    for i in range(len(texts)):
        for j in range(i + 1, len(texts)):
            if overlaps(texts[i]["box"], texts[j]["box"]):
                fail(f"texts '{texts[i]['content'][:24]}' and '{texts[j]['content'][:24]}' overlap")

    # --- lines visible on every background ------------------------------------
    def visible_on_canvas(color, what):
        painted = parse_color(color)
        if painted is None:
            fail(f"{what} has no parseable stroke color")
            return
        if painted[3] < 1:
            fail(f"{what} is translucent; lines on the transparent canvas must be solid")
            return
        for bg in backgrounds:
            ratio = contrast(painted, bg)
            if ratio < 3:
                fail(f"{what} has {ratio:.2f}:1 contrast on a page background; 3:1 is required on light and dark")

    for el in elements:
        tag, cls = ns(el.tag), el.get("class", "")
        if tag == "path" and "a-edge" in cls.split():
            visible_on_canvas(el.get("stroke"), f"arrow {el.get('data-from')} -> {el.get('data-to')}")
        elif tag == "rect" and "a-boundary" in cls.split():
            visible_on_canvas(el.get("stroke"), f"boundary {el.get('id')}")
        elif tag == "rect" and el.get("data-kind"):
            visible_on_canvas(el.get("stroke"), f"border of box {el.get('id')}")

    # --- boxes ----------------------------------------------------------------
    if len(nodes) < 3:
        fail(f"only {len(nodes)} boxes; an architecture diagram shows at least three")
    for n in nodes:
        if n["x"] < MARGIN or n["x"] + n["w"] > width - MARGIN:
            fail(f"box {n['id']} is outside the canvas margins")
        if not inside(n, canvas):
            fail(f"box {n['id']} leaves the canvas")
    for i in range(len(nodes)):
        for j in range(i + 1, len(nodes)):
            if overlaps(nodes[i], nodes[j]):
                fail(f"boxes {nodes[i]['id']} and {nodes[j]['id']} overlap")
    for i in range(len(pills)):
        for j in range(i + 1, len(pills)):
            if overlaps(pills[i], pills[j]):
                fail(f"label '{pills[i]['id']}' and label '{pills[j]['id']}' overlap; move the arrows or boxes")
        if "legend-panel" in pills[i]["class"] or "legend-panel" in pills[j]["class"]:
            continue
        for n in nodes:
            if overlaps(pills[i], n):
                fail(f"a label ({pills[i]['class']}) covers box {n['id']}")

    # --- arrows ---------------------------------------------------------------
    if not edges:
        fail("the diagram has no arrows")
    labeled = [el for el in elements if ns(el.tag) == "text" and "a-edge-label-text" in el.get("class", "")]
    if len(labeled) != len(edges):
        fail(f"{len(edges)} arrows but {len(labeled)} arrow labels; every arrow carries exactly one label")
    node_boxes = [{"x": n["x"], "y": n["y"], "w": n["w"], "h": n["h"]} for n in nodes]
    for el in edges:
        name = f"arrow {el.get('data-from')} -> {el.get('data-to')}"
        if el.get("marker-end") not in ("url(#arrow-sync)", "url(#arrow-event)", "url(#arrow-dep)", "url(#arrow-flow)"):
            fail(f"{name} has no arrowhead; arrows show direction")
        if el.get("marker-start"):
            fail(f"{name} is two-headed; use two arrows")
        try:
            pts = path_points(el.get("d", ""))
        except ValueError as exc:
            fail(f"{name}: {exc}")
            continue
        for p1, p2 in zip(pts, pts[1:]):
            if abs(p1[0] - p2[0]) > 0.6 and abs(p1[1] - p2[1]) > 0.6:
                fail(f"{name} has a diagonal segment")
            for point in sample_segment(p1, p2):
                hit = next((n["id"] for n in nodes if strictly_inside_any(point, [n])), None)
                if hit:
                    fail(f"{name} runs through box {hit} near ({point[0]:.0f}, {point[1]:.0f})")
                    break

    # --- labels clear of boundary lines, arrows clear of labels ---------------
    for p_ in pills:
        if "legend-panel" not in p_["class"] and "a-edge-label" not in p_["class"]:
            continue
        for b in boundaries:
            x, y, w, h = b["x"], b["y"], b["w"], b["h"]
            for edge in ({"x": x, "y": y - 2, "w": w, "h": 4}, {"x": x, "y": y + h - 2, "w": w, "h": 4},
                         {"x": x - 2, "y": y, "w": 4, "h": h}, {"x": x + w - 2, "y": y, "w": 4, "h": h}):
                if overlaps(p_, edge) and not any(arrow_crosses(el, p_) for el in edges):
                    fail(f"an arrow label ({p_['class']}) sits on the edge of boundary {b['id']} without being on an arrow that crosses there; move it off the line")
    label_pills = [p_ for p_ in pills if "title-pill" in p_["class"] or "a-boundary-label" in p_["class"]]
    for el in edges:
        name = f"arrow {el.get('data-from')} -> {el.get('data-to')}"
        try:
            pts = path_points(el.get("d", ""))
        except ValueError:
            continue
        for p1, p2 in zip(pts, pts[1:]):
            for point in sample_segment(p1, p2, step=4.0):
                hit = next((p_["id"] for p_ in label_pills if strictly_inside_any(point, [p_], inset=0)), None)
                if hit:
                    fail(f"{name} runs through a label ({hit})")
                    break

    # --- boundaries -----------------------------------------------------------
    for b in boundaries:
        label_on_top = [
            t for t in texts
            if inside(t["box"], {"x": b["x"] - 40, "y": b["y"] - 12, "w": b["w"] + 80, "h": 24})
            and t["el"].get("class", "").endswith("boundary-label-text")
        ]
        if not label_on_top:
            fail(f"boundary {b['id']} has no label on its top edge")
        inner = 0
        for n in nodes:
            if inside(n, b):
                inner += 1
            elif overlaps(n, b):
                fail(f"box {n['id']} straddles boundary {b['id']}; a box is either inside or outside")
        if inner == 0:
            fail(f"boundary {b['id']} contains no box")
        if not inside(b, canvas):
            fail(f"boundary {b['id']} leaves the canvas")

    # --- legend ----------------------------------------------------------------
    legend_texts = [t for t in texts if t["el"].get("data-on") == "legend"]
    panel = by_id.get("legend")
    if panel is None or not legend_texts:
        fail("missing legend")
    else:
        if len(legend_texts) < 2:
            fail("legend has fewer than two entries")
        for t in legend_texts:
            if not inside(t["box"], box_of(panel)):
                fail(f"legend entry '{t['content']}' leaves the legend panel")
    if by_id.get("title") is None:
        fail("missing title")

    stats = {
        "boxes": len(nodes), "arrows": len(edges), "boundaries": len(boundaries),
        "legend entries": len(legend_texts), "bytes": len(raw), "size": f"{width}x{height}",
    }
    return problems, stats


def main():
    files = sys.argv[1:] or sorted(glob.glob(os.path.join(OUT_DIR, "*.svg")))
    if not files:
        print("no svg files to check")
        return 1
    failed = 0
    for path in files:
        problems, stats = check(path)
        name = os.path.relpath(path, ROOT)
        if problems:
            failed += 1
            print(f"FAIL {name} ({stats.get('size', '?')})")
            for p in problems:
                print(f"     - {p}")
        else:
            print(f"PASS {name}  {stats}")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
