#!/usr/bin/env python3
"""Gera og-image.png (1200x630), a imagem que aparece ao compartilhar o link. Rodar na raiz: python3 tools/gen_og.py
Precisa de: pip install fonttools brotli pillow. Fica fora de assets/ de propósito (assets entra no cache offline pelo version.py)."""
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont
for n in ('atkinson-hyperlegible-latin-700', 'barlow-condensed-latin-700'):
    f = TTFont(f'assets/fonts/{n}.woff2'); f.flavor = None; f.save(f'/tmp/{n}.ttf')
im = Image.new('RGB', (1200, 630), '#1f3158'); d = ImageDraw.Draw(im)
ic = Image.open('assets/icons/icon-512.png').convert('RGBA').resize((280, 280), Image.LANCZOS)
im.paste(ic, (90, 175), ic)
t = ImageFont.truetype('/tmp/barlow-condensed-latin-700.ttf', 150)
s = ImageFont.truetype('/tmp/atkinson-hyperlegible-latin-700.ttf', 38)
d.text((420, 170), 'MedPrumo', font=t, fill='#ffffff')
for i, l in enumerate(['Calculadoras, escores, medicamentos', 'e CID-10. Grátis, sem anúncios e offline.']):
    d.text((424, 360 + i * 56), l, font=s, fill='#a8bfe3')
im.save('og-image.png')
