#!/usr/bin/env python3
"""Ferramenta de uso único: converte as fontes do portfólio em curvas (scripts/glyphs.json).

O build do README NÃO depende disto (continua sem dependências). Só rode de novo se trocar
fonte ou ampliar os caracteres. Precisa de: pip install fonttools brotli

  python3 scripts/tools/glyphs.py ../meu-portfolio/assets/fonts
"""
import json, sys, pathlib
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

FONTS = {  # id usado em kit.mjs → arquivo
    'I4': 'inter-400.woff2', 'I6': 'inter-600.woff2',
    'M4': 'jetbrains-mono-400.woff2', 'M7': 'jetbrains-mono-700.woff2',
}
CHARS = (''.join(chr(c) for c in range(32, 127)) +
         'áàâãäéèêíìîóòôõöúùûüçñÁÀÂÃÉÊÍÓÔÕÚÜÇ' + '·–—−©↗→•“”‘’…×≈')

def r(v): return str(int(round(v)))

def build(path):
    f = TTFont(path); gs = f.getGlyphSet(); cmap = f.getBestCmap()
    upm = f['head'].unitsPerEm
    cap = getattr(f['OS/2'], 'sCapHeight', 0) or int(upm * 0.7)
    g = {}
    for ch in CHARS:
        name = cmap.get(ord(ch))
        if not name: continue
        pen = SVGPathPen(gs, ntos=r)
        gs[name].draw(pen)
        g[ch] = [gs[name].width, pen.getCommands()]
    return {'upm': upm, 'cap': cap, 'g': g, 'k': {}}

src = pathlib.Path(sys.argv[1])
out = {k: build(src / v) for k, v in FONTS.items()}
dest = pathlib.Path(__file__).resolve().parents[1] / 'glyphs.json'
dest.write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':')))
print(dest, dest.stat().st_size // 1024, 'KB')
