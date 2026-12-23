#!/usr/bin/env python3
"""Measured design review for the diagram GIFs.

Companion to analyze.py: analyze.py is the pass/fail gate wired into the
render; this script produces the deeper, graded report the
diagram-reviewer agent critiques from. Every metric traces to a published
design source (cited in .factory/droids/diagram-reviewer.md):

  composition  - CFPB Design System illustration guidelines (balance,
                 relative sizing, reduce floating)
  color        - CFPB (3-4 colors via midtones/tints) + WCAG 2.2
                 SC 1.4.3 (text >= 4.5:1) and SC 1.4.11 (non-text >= 3:1)
  motion       - Toptal/Willenskomer UX motion principles (easing, offset,
                 continuity; no dead zones, no jarring seams)
  structure    - the portfolio diagram contract (transparent gutters for
                 dark mode, opaque shapes carry the ink)

Usage: python3 diagrams/review.py [--json OUT_PATH] [gif ...]
"""
import json
import sys
from pathlib import Path
from collections import Counter, deque
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'blog' / 'diagrams'

GIFS = [
    'rusha.gif',
    'tierraviva.gif',
    'why-we-deleted-our-metrics-exporter.gif',
    'your-engineering-records-are-a-production-system.gif',
    'your-golden-path-is-only-as-good-as-its-exceptions.gif',
]

# Surfaces (pastel, opaque) and inks from diagrams/src/theme.tsx
PASTELS = {
    'blue': (220, 230, 250), 'blueDeep': (197, 214, 240),
    'peach': (253, 233, 226), 'peachDeep': (248, 211, 196),
    'mint': (221, 243, 230), 'mintDeep': (196, 231, 209),
    'white': (255, 255, 255),
}
INKS = {
    'navy': (22, 33, 58), 'orange': (233, 88, 47), 'amber': (229, 169, 23),
    'green': (58, 160, 106), 'red': (214, 69, 51),
}

DEAD_ZONE = 0.002       # below this motion fraction a frame is "dead"
SEAM_RATIO = 2.0        # last->first diff vs average diff
MIN_COLOR_SHARE = 5e-4  # colors below this share of opaque px are noise
CFPB_COLOR_GUIDANCE = 8  # CFPB: 3-4 + white/black; our palette allows more


def dist(a, b):
    return sum(abs(x - y) for x, y in zip(a, b))


def classify(px):
    for name, c in PASTELS.items():
        if dist(px, c) <= 30:
            return ('surface', name)
    for name, c in INKS.items():
        if dist(px, c) <= 30:
            return ('ink', name)
    return (None, None)


def luminance(rgb):
    def ch(c):
        c = c / 255
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = rgb
    return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b)


def contrast(a, b):
    la, lb = luminance(a), luminance(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


def load_frames(path):
    im = Image.open(path)
    frames = []
    try:
        while True:
            frames.append(im.convert('RGBA'))
            im.seek(im.tell() + 1)
    except EOFError:
        pass
    return frames


def frame_diff_frac(a, b, region=None):
    w, h = a.size
    pa, pb = list(a.getdata()), list(b.getdata())
    if region:
        xs, ys, xe, ye = region
        idx = [y * w + x for y in range(ys, ye) for x in range(xs, xe)]
        pa = [pa[i] for i in idx]
        pb = [pb[i] for i in idx]
    if not pa:
        return 0.0
    d = sum(1 for x, y in zip(pa, pb) if x[3] != y[3] or
            abs(x[0] - y[0]) + abs(x[1] - y[1]) + abs(x[2] - y[2]) > 45)
    return d / len(pa)


def components(mask):
    """Connected opaque components on a small boolean grid. -> list of sizes."""
    h, w = len(mask), len(mask[0])
    seen = [[False] * w for _ in range(h)]
    sizes = []
    for y in range(h):
        for x in range(w):
            if mask[y][x] and not seen[y][x]:
                size = 0
                q = deque([(y, x)])
                seen[y][x] = True
                while q:
                    cy, cx = q.popleft()
                    size += 1
                    for ny, nx in ((cy-1, cx), (cy+1, cx), (cy, cx-1), (cy, cx+1)):
                        if 0 <= ny < h and 0 <= nx < w and mask[ny][nx] and not seen[ny][nx]:
                            seen[ny][nx] = True
                            q.append((ny, nx))
                sizes.append(size)
    return sorted(sizes, reverse=True)


def review(path):
    frames = load_frames(path)
    n = len(frames)
    w, h = frames[0].size
    total = n * w * h

    # ---- structure (all frames, full res) ----
    transparent = opaque = 0
    for fr in frames:
        px = list(fr.getdata())
        transparent += sum(1 for p in px if p[3] == 0)
        opaque += sum(1 for p in px if p[3] == 255)
    t_frac, o_frac = transparent / total, opaque / total

    # gutter symmetry: transparent share inside the 4 edge bands (5% margins)
    mid = frames[n // 2]
    mpx = list(mid.getdata())
    bands = {}
    m = int(w * 0.05)
    for name, idx in {
        'top': [y * w + x for y in range(0, m) for x in range(w)],
        'bottom': [y * w + x for y in range(h - m, h) for x in range(w)],
        'left': [y * w + x for y in range(h) for x in range(0, m)],
        'right': [y * w + x for y in range(h) for x in range(w - m, w)],
    }.items():
        bp = [mpx[i] for i in idx]
        bands[name] = sum(1 for p in bp if p[3] == 0) / len(bp)
    gutter_spread = max(bands.values()) - min(bands.values())

    # ---- composition (mid frame, downsampled) ----
    small = mid.resize((220, 135))
    spx = list(small.getdata())
    sw, sh = small.size
    smask = [[False] * sw for _ in range(sh)]
    opaque_count = 0
    for i, p in enumerate(spx):
        if p[3] == 255:
            smask[i // sw][i % sw] = True
            opaque_count += 1
    thirds = []
    for ty in range(3):
        for tx in range(3):
            cell = [[smask[y][x] for x in range(tx * sw // 3, (tx + 1) * sw // 3)]
                    for y in range(ty * sh // 3, (ty + 1) * sh // 3)]
            flat = [v for row in cell for v in row]
            thirds.append(sum(flat) / len(flat))
    thirds_spread = max(thirds) - min(thirds)
    left = sum(r.count(True) for r in smask) and sum(
        smask[y][x] for y in range(sh) for x in range(sw // 2))
    right = sum(smask[y][x] for y in range(sh) for x in range(sw // 2, sw))
    lr_balance = min(left, right) / max(left, right) if left and right else 0
    comps = components(smask)
    big = [c for c in comps if c >= 40]
    largest_share = (big[0] / opaque_count) if big and opaque_count else 0

    # ---- color (sample frames, full res) ----
    sample_idx = [n // 5, n // 2, (4 * n) // 5]
    color_shares = Counter()
    adj_pairs = Counter()
    for i in sample_idx:
        fr = frames[i]
        fpx = list(fr.getdata())
        for p in fpx:
            if p[3] == 255:
                color_shares[p[:3]] += 1
        # adjacency: ink pixel -> nearest surface pixel 5px away
        for y in range(10, h - 10, 4):
            for x in range(10, w - 10, 4):
                p = fpx[y * w + x]
                if p[3] != 255:
                    continue
                kind, name = classify(p[:3])
                if kind != 'ink':
                    continue
                for dy, dx in ((0, 5), (0, -5), (5, 0), (-5, 0), (3, 3), (3, -3), (-3, 3), (-3, -3)):
                    q = fpx[(y + dy) * w + (x + dx)]
                    skind, sname = classify(q[:3])
                    if skind == 'surface':
                        adj_pairs[(name, sname)] += 1
                        break
    sampled_opaque = sum(color_shares.values()) or 1
    distinct_colors = sum(1 for c, v in color_shares.items()
                          if v / sampled_opaque >= MIN_COLOR_SHARE)
    total_adj = sum(adj_pairs.values()) or 1
    contrast_findings = []
    for (ink, surf), count in adj_pairs.most_common():
        share = count / total_adj
        if share < 0.01:
            continue
        ratio = contrast(INKS[ink], PASTELS[surf])
        if ratio < 3.0:
            contrast_findings.append(
                f'{ink} on {surf}: {ratio:.2f}:1 (non-text floor 3:1) — {share:.0%} of ink adjacency')
        elif ink == 'navy' and ratio < 4.5:
            contrast_findings.append(
                f'navy on {surf}: {ratio:.2f}:1 (text floor 4.5:1) — {share:.0%} of ink adjacency')

    # ---- motion (full res, full series) ----
    series = [frame_diff_frac(frames[i], frames[i + 1]) for i in range(n - 1)]
    avg_motion = sum(series) / len(series)
    dead_run = run = 0
    for e in series:
        run = 0 if e >= DEAD_ZONE else run + 1
        dead_run = max(dead_run, run)
    seam = frame_diff_frac(frames[-1], frames[0])
    seam_ratio = seam / avg_motion if avg_motion else 0
    col_thirds = []
    for tx in range(3):
        region = (tx * w // 3, 0, (tx + 1) * w // 3, h)
        col_thirds.append(sum(
            frame_diff_frac(frames[i], frames[i + 1], region) for i in range(n - 1)
        ) / (n - 1))
    col_share = [c / sum(col_thirds) for c in col_thirds] if sum(col_thirds) else [0, 0, 0]
    mean = avg_motion or 1e-9
    variance = sum((e - avg_motion) ** 2 for e in series) / len(series)
    spikiness = (variance ** 0.5) / mean

    # ---- scores 0-5 ----
    scores = {
        'composition': 5 if thirds_spread < 0.35 and lr_balance > 0.5 else
                       3 if thirds_spread < 0.5 or lr_balance > 0.3 else 1,
        'color': 5 if not contrast_findings and distinct_colors <= CFPB_COLOR_GUIDANCE else
                 3 if len(contrast_findings) <= 1 or distinct_colors <= 12 else 1,
        'motion': 5 if avg_motion >= 0.012 and dead_run <= 10 and seam_ratio <= SEAM_RATIO else
                  3 if avg_motion >= 0.008 and dead_run <= 30 else 1,
        'structure': 5 if 0.20 <= t_frac <= 0.50 and o_frac >= 0.40 and gutter_spread < 0.5 else
                     3 if 0.15 <= t_frac <= 0.55 and o_frac >= 0.30 else 1,
    }
    overall = round(sum(scores.values()) / len(scores), 1)

    return {
        'file': path.name,
        'frames': n, 'size': f'{w}x{h}',
        'structure': {
            'transparentFraction': round(t_frac, 4),
            'opaqueFraction': round(o_frac, 4),
            'gutterBands': {k: round(v, 3) for k, v in bands.items()},
            'gutterSpread': round(gutter_spread, 3),
        },
        'composition': {
            'thirdsCoverage': [round(t, 3) for t in thirds],
            'thirdsSpread': round(thirds_spread, 3),
            'leftRightBalance': round(lr_balance, 3),
            'significantComponents': len(big),
            'largestComponentShare': round(largest_share, 3),
        },
        'color': {
            'distinctColors': distinct_colors,
            'cfpbGuidance': CFPB_COLOR_GUIDANCE,
            'contrastFindings': contrast_findings,
        },
        'motion': {
            'avgEnergy': round(avg_motion, 4),
            'maxEnergy': round(max(series), 4),
            'longestDeadZoneFrames': dead_run,
            'loopSeamRatio': round(seam_ratio, 2),
            'columnShare': [round(c, 3) for c in col_share],
            'spikiness': round(spikiness, 2),
        },
        'scores': scores,
        'overall': overall,
    }


def main():
    argv = sys.argv[1:]
    json_out = None
    if '--json' in argv:
        i = argv.index('--json')
        json_out = Path(argv[i + 1])
        argv = argv[:i] + argv[i + 2:]
    gifs = argv or GIFS
    reports = []
    for name in gifs:
        p = OUT / name
        if not p.exists():
            print(f'MISSING: {p}')
            continue
        r = review(p)
        reports.append(r)
        print(f"\n=== {r['file']} — overall {r['overall']}/5 ===")
        for dim, s in r['scores'].items():
            print(f'  {dim}: {s}/5')
        print(f"  structure: transparent {r['structure']['transparentFraction']:.0%}, "
              f"opaque {r['structure']['opaqueFraction']:.0%}, gutter spread {r['structure']['gutterSpread']}")
        c = r['composition']
        print(f"  composition: thirds spread {c['thirdsSpread']}, L/R balance {c['leftRightBalance']}, "
              f"{c['significantComponents']} components, largest {c['largestComponentShare']:.0%}")
        col = r['color']
        print(f"  color: {col['distinctColors']} distinct (guidance <= {col['cfpbGuidance']})")
        for f in col['contrastFindings']:
            print(f'    ! {f}')
        m = r['motion']
        print(f"  motion: avg {m['avgEnergy']:.2%}, max {m['maxEnergy']:.2%}, "
              f"dead zone {m['longestDeadZoneFrames']}f, seam {m['loopSeamRatio']}x, "
              f"columns {m['columnShare']}, spikiness {m['spikiness']}")
    if json_out:
        json_out.parent.mkdir(parents=True, exist_ok=True)
        json_out.write_text(json.dumps(reports, indent=2))
        print(f'\nJSON report: {json_out}')


if __name__ == '__main__':
    main()
