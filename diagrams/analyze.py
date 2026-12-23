#!/usr/bin/env python3
"""Verification harness for the diagram GIFs.

The render pipeline has no eyes: this script is the eye. Every visual
quality of the design system (diagrams/src/theme.tsx) is asserted against
numbers measured from the reference GIF:

  reference: 60% opaque panel coverage, 1.59% motion energy, 32.5% white
             + 26.5% pastel blue as dominant surfaces

Assertions per GIF (all must pass, else exit 1):
  1. transparent fraction in 20-50%   (gutters blend into dark mode, alpha survived)
  2. opaque (alpha=255) fraction >= 40%  (shapes carry the frame, not specks)
  3. motion energy avg >= 1.2%   (reference measured 1.59% downscaled;
                                 full-res it is at least that — the bar is
                                 the spec's 1.2% of pixels moving per frame,
                                 measured at full resolution)
  4. navy text/ink fraction >= 0.15% (text actually rendered, not fallback-empty)
  5. top opaque colors match the intended pastel palette within tolerance

Usage: python3 diagrams/analyze.py [gif ...]  (default: all five)
"""
import sys
from pathlib import Path
from collections import Counter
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

# Intended palette (diagrams/src/theme.tsx). Top opaque colors must land
# within DIST of one of these.
PALETTE = [
    (220, 230, 250),  # blue
    (197, 214, 240),  # blueDeep
    (253, 233, 226),  # peach
    (248, 211, 196),  # peachDeep
    (221, 243, 230),  # mint
    (196, 231, 209),  # mintDeep
    (255, 255, 255),  # white
    (22, 33, 58),     # navy
    (233, 88, 47),    # orange
    (229, 169, 23),   # amber
    (58, 160, 106),   # green
    (214, 69, 51),    # red
]
DIST = 40  # per-channel tolerance

MIN_TRANSPARENT, MAX_TRANSPARENT = 0.20, 0.50
MIN_OPAQUE = 0.40
MIN_MOTION = 0.012
MIN_NAVY = 0.0015
MIN_TOP_IN_PALETTE = 0.85  # of top-10 opaque colors, fraction within palette


def dist(a, b):
    return sum(abs(x - y) for x, y in zip(a, b))


def analyze(path):
    im = Image.open(path)
    n = 0
    transparent = 0
    opaque = 0
    navy = 0
    motion = []
    prev = None
    colors = Counter()
    try:
        while True:
            fr = im.convert('RGBA')
            w, h = fr.size
            px = list(fr.getdata())
            n += 1
            transparent += sum(1 for p in px if p[3] == 0)
            opaque += sum(1 for p in px if p[3] == 255)
            navy += sum(1 for p in px if p[3] == 255 and dist(p[:3], (22, 33, 58)) < 60)
            # Motion is measured at full resolution: "fraction of pixels
            # moving per frame" as stated. (An earlier revision downscaled to
            # 110x68 first, which averaged away thin-line motion and
            # undercounted genuinely animated scenes.)
            if prev is not None:
                diff = sum(
                    1 for a, b in zip(px, prev)
                    if a[3] != b[3] or abs(a[0] - b[0]) + abs(a[1] - b[1]) + abs(a[2] - b[2]) > 45
                )
                motion.append(diff / len(px))
            prev = px
            for p in fr.resize((160, 100)).getdata():
                if p[3] == 255:
                    colors[p[:3]] += 1
            im.seek(im.tell() + 1)
    except EOFError:
        pass

    total = n * w * h
    t_frac = transparent / total
    o_frac = opaque / total
    navy_frac = navy / total
    motion_avg = sum(motion) / len(motion) if motion else 0

    top = [c for c, _ in colors.most_common(10)]
    in_palette = sum(1 for c in top if any(dist(c, p) <= DIST for p in PALETTE)) / len(top)

    checks = [
        ('transparent fraction', t_frac, f'{MIN_TRANSPARENT:.0%} <= x <= {MAX_TRANSPARENT:.0%}',
         MIN_TRANSPARENT <= t_frac <= MAX_TRANSPARENT),
        ('opaque coverage', o_frac, f'>= {MIN_OPAQUE:.0%}', o_frac >= MIN_OPAQUE),
        ('motion energy avg', motion_avg, f'>= {MIN_MOTION:.2%}', motion_avg >= MIN_MOTION),
        ('navy ink fraction', navy_frac, f'>= {MIN_NAVY:.2%}', navy_frac >= MIN_NAVY),
        ('palette fidelity', in_palette, f'>= {MIN_TOP_IN_PALETTE:.0%} of top colors in palette', in_palette >= MIN_TOP_IN_PALETTE),
    ]

    ok = all(c[3] for c in checks)
    print(f"\n{path.name}: {'PASS' if ok else 'FAIL'}  ({n} frames, {w}x{h})")
    for name, val, want, passed in checks:
        print(f"  {'ok ' if passed else 'FAIL'} {name}: {val:.2%}  (want {want})")
    if not ok:
        print(f"  top colors: {[f'#{r:02x}{g:02x}{b:02x}' for (r, g, b), c in colors.most_common(6)]}")
    return ok


def main():
    args = sys.argv[1:] or GIFS
    results = []
    for name in args:
        p = OUT / name
        if not p.exists():
            print(f"MISSING: {p}")
            results.append(False)
            continue
        results.append(analyze(p))
    if not all(results):
        print(f"\n{sum(not r for r in results)} of {len(results)} GIFs FAILED analysis")
        sys.exit(1)
    print("\nAll GIFs passed analysis.")


if __name__ == '__main__':
    main()
