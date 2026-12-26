"""Gera a fonte "MedPrumo Símbolos": os caracteres que Atkinson e Barlow não têm, desenhados para combinar com elas.
  pip install fonttools brotli && python3 tools/simbolos.py
₀ a ₄, ⁺ e ⁻ saem da própria fonte do app (¹²³ rebaixados; 0, 4, + e − reduzidos). Gregas e setas saem da Inter
(tools/fontes/, subconjunto), reduzidas para a altura da letra minúscula da fonte que acompanham. Rodar version.py depois.
"""
import os
from fontTools.ttLib import TTFont
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.recordingPen import DecomposingRecordingPen

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = os.path.join(R, 'assets', 'fonts', '')
INTER = os.path.join(R, 'tools', 'fontes', 'inter-simbolos-%d.woff2')
BASE = -140  # onde assenta o número de baixo


def abre(p):
    t = TTFont(p)
    return t, t.getGlyphSet(), t.getBestCmap()


def limites(f, ch):
    b = BoundsPen(f[1])
    f[1][f[2][ord(ch)]].draw(b)
    return b.bounds


def desenho(f, ch, sx, sy, dx, dy, largura):
    rec = DecomposingRecordingPen(f[1])
    f[1][f[2][ord(ch)]].draw(rec)
    pen = TTGlyphPen(None)
    rec.replay(TransformPen(pen, (sx, 0, 0, sy, dx, dy)))
    return pen.glyph(), round(largura)


def gera(texto, traco, inter, saida, familia, peso, larg_inter):
    """texto: fonte acompanhada; traco: de onde vêm + e − (a negrito, porque reduzir afina o traço)."""
    G = {}
    sup = limites(texto, '²')
    alt = sup[3] - sup[1]
    folga = max(round(sup[0] * .8), 32)
    for ch, orig in zip('₁₂₃', '¹²³'):
        w = texto[1][texto[2][ord(orig)]].width
        G[ch] = desenho(texto, orig, 1, 1, 0, BASE - sup[1], w)
    for ch, orig in (('₀', '0'), ('₄', '4')):
        b = limites(texto, orig)
        k = alt / (b[3] - b[1])
        G[ch] = desenho(texto, orig, k, k, folga - b[0] * k, BASE - b[1] * k, (b[2] - b[0]) * k + 2 * folga)
    b = limites(traco, '+')
    k = alt * .74 / (b[2] - b[0])
    meio = sup[1] + alt * .52  # centro do sinal na altura do ²
    larg = (b[2] - b[0]) * k + 2 * folga
    for ch, orig in (('⁺', '+'), ('⁻', '−')):
        b = limites(traco, orig)
        G[ch] = desenho(traco, orig, k, k, larg / 2 - (b[0] + b[2]) / 2 * k, meio - (b[1] + b[3]) / 2 * k, larg)
    ky = limites(texto, 'x')[3] / limites(inter, 'κ')[3]
    kx = ky * larg_inter
    for ch in 'αβκτΑΒΚΤ→↑':
        G[ch] = desenho(inter, ch, kx, ky, 0, 0, inter[1][inter[2][ord(ch)]].width * kx)

    nomes = {ch: 'u%04X' % ord(ch) for ch in sorted(G)}
    fb = FontBuilder(1000, isTTF=True)
    fb.setupGlyphOrder(['.notdef'] + list(nomes.values()))
    fb.setupCharacterMap({ord(c): n for c, n in nomes.items()})
    glifos = {'.notdef': TTGlyphPen(None).glyph(), **{nomes[c]: g for c, (g, _) in G.items()}}
    fb.setupGlyf(glifos)
    tab = fb.font['glyf']
    fb.setupHorizontalMetrics({'.notdef': (500, 0), **{nomes[c]: (w, getattr(tab[nomes[c]], 'xMin', 0)) for c, (_, w) in G.items()}})
    h = texto[0]['hhea']  # mesma altura de linha da fonte acompanhada: a linha não cresce por causa do símbolo
    fb.setupHorizontalHeader(ascent=h.ascent, descent=h.descent)
    fb.setupOS2(sTypoAscender=h.ascent, sTypoDescender=h.descent, usWinAscent=h.ascent, usWinDescent=-h.descent, usWeightClass=peso)
    estilo = 'Bold' if peso == 700 else 'Regular'
    fb.setupNameTable({'familyName': familia, 'styleName': estilo, 'uniqueFontIdentifier': familia + ' ' + estilo, 'fullName': familia + ' ' + estilo,
                       'psName': familia.replace(' ', '') + '-' + estilo, 'version': 'Version 2.000',
                       'copyright': 'Derivada de Atkinson Hyperlegible (2020 Braille Institute), Barlow (2017) e Inter (2020), SIL OFL 1.1',
                       'licenseDescription': 'SIL Open Font License 1.1', 'licenseInfoURL': 'https://scripts.sil.org/OFL'})
    fb.setupPost(keepGlyphNames=False)
    fb.font.flavor = 'woff2'
    fb.font['head'].created = fb.font['head'].modified = 3849984000  # data fixa: arquivo igual a cada geração
    fb.font.recalcTimestamp = False
    fb.save(A + saida)
    print(saida, os.path.getsize(A + saida), 'bytes')


if __name__ == '__main__':
    a4, a7, b7 = (abre(A + n + '.woff2') for n in ('atkinson-hyperlegible-latin-400', 'atkinson-hyperlegible-latin-700', 'barlow-condensed-latin-700'))
    i4, i7 = abre(INTER % 400), abre(INTER % 700)
    gera(a4, a7, i4, 'simbolos-400.woff2', 'MedPrumo Simbolos', 400, 1)
    gera(a7, a7, i7, 'simbolos-700.woff2', 'MedPrumo Simbolos', 700, 1)
    gera(b7, b7, i7, 'simbolos-titulo-700.woff2', 'MedPrumo Simbolos Titulo', 700, .8)
