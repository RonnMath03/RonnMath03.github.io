"""Regenerate the self-hosted Literata files in src/assets/fonts/ (SPEC §4, Phase 6).

Static cuts beat the variable files on weight (latin: 400 + 400 italic + 600 = 63 kB, against 106 kB for the
wght-axis variable pair and 223 kB for the opsz pair), so the site ships three static latin files from
@fontsource/literata plus a tiny "₹ only" subset per weight. Fontsource keeps ₹ (U+20B9) in its latin-ext file,
which is ~18 kB per weight; one glyph cut out of it is about 1 kB.

Usage (fonttools + brotli are not project dependencies; use any Python with them installed):
  npm i --no-save @fontsource/literata@5.3.0
  python3 -m pip install fonttools brotli
  python3 scripts/make-fonts.py
"""
import shutil
from pathlib import Path

from fontTools import subset

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'node_modules/@fontsource/literata/files'
OUT = ROOT / 'src/assets/fonts'
OUT.mkdir(parents=True, exist_ok=True)

# Latin files, copied as-is.
for name in ['400-normal', '400-italic', '600-normal']:
    shutil.copy(SRC / f'literata-latin-{name}.woff2', OUT / f'literata-latin-{name}.woff2')

# ₹-only subsets (unicode-range U+20B9, so they're only fetched on pages that show ₹).
for name in ['400-normal', '600-normal']:
    opts = subset.Options()
    opts.flavor = 'woff2'
    opts.layout_features = ['kern']
    opts.name_IDs = [1, 2]
    opts.notdef_outline = False
    font = subset.load_font(str(SRC / f'literata-latin-ext-{name}.woff2'), opts)
    s = subset.Subsetter(opts)
    s.populate(unicodes=[0x20B9])
    s.subset(font)
    subset.save_font(font, str(OUT / f'literata-rupee-{name}.woff2'), opts)

for f in sorted(OUT.glob('*.woff2')):
    print(f'{f.name:36} {f.stat().st_size:>7,} bytes')

# Fallback metrics for 'Literata Fallback' in src/styles/fonts.css: Georgia scaled to Literata's width on a
# sample of real copy, with Literata's ascent/descent. Needs Georgia locally (macOS path below).
from fontTools.ttLib import TTFont

SAMPLE = 'I work where technology meets business: tech consulting, data, AI and automation. Ronn Mathew Sino'
GEORGIA = Path('/System/Library/Fonts/Supplemental')


def width(font):
    cmap, hmtx = font.getBestCmap(), font['hmtx']
    return sum(hmtx[cmap[ord(c)]][0] for c in SAMPLE if ord(c) in cmap) / font['head'].unitsPerEm


for lit, geo in [('400-normal', 'Georgia.ttf'), ('600-normal', 'Georgia Bold.ttf')]:
    if not (GEORGIA / geo).exists():
        break
    fl, fg = TTFont(OUT / f'literata-latin-{lit}.woff2'), TTFont(GEORGIA / geo)
    sa = width(fl) / width(fg)
    upm, hhea = fl['head'].unitsPerEm, fl['hhea']
    print(f'{lit}: size-adjust {sa:.2%}; ascent-override {hhea.ascent / upm / sa:.2%}; '
          f'descent-override {-hhea.descent / upm / sa:.2%}; line-gap-override {hhea.lineGap / upm / sa:.2%}')
