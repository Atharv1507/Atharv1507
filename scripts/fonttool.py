"""Helper for build-svgs.mjs.
  python3 fonttool.py metrics <out.json>          -> advance widths per char for each font
  python3 fonttool.py subset <font> <textfile> <out.woff2>
"""
import json, sys, os
from fontTools.ttLib import TTFont

HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = {
    'sans400': 'geist-sans-latin-400-normal.woff2',
    'sans600': 'geist-sans-latin-600-normal.woff2',
    'mono400': 'geist-mono-latin-400-normal.woff2',
    'mono500': 'geist-mono-latin-500-normal.woff2',
}

if sys.argv[1] == 'metrics':
    out = {}
    for key, file in FONTS.items():
        f = TTFont(os.path.join(HERE, 'fonts', file))
        upm = f['head'].unitsPerEm
        cmap, hmtx = f.getBestCmap(), f['hmtx']
        out[key] = {chr(cp): round(hmtx[g][0] / upm, 4) for cp, g in cmap.items()}
    json.dump(out, open(sys.argv[2], 'w'))
elif sys.argv[1] == 'subset':
    from fontTools import subset
    font, textfile, dest = sys.argv[2:5]
    subset.main([font, f'--text-file={textfile}', '--flavor=woff2', f'--output-file={dest}',
                 '--layout-features=*', '--no-hinting', '--desubroutinize'])
