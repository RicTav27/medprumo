#!/usr/bin/env python3
"""Checagens fixas, sem navegador e sem dependências (rodam no checar.py rápido e sozinhas: python3 testes/fixas.py).

1. Foco visível: regra global de :focus-visible com contorno; nenhum :focus/:focus-visible com contorno desligado sem
   substituto (contêiner com :focus-within); anel claro na opção marcada (fundo já é a cor de destaque).
2. Contraste mínimo das cores do tema, nos dois temas: texto ≥ 4,5:1; borda de campo ≥ 3:1.
3. Service worker: só apaga caches do próprio app (nome começa com 'medprumo-'); o GitHub Pages do dono serve os outros
   apps na mesma origem (rictav27.github.io), e Cache Storage é por origem.
4. Estilo preso em @media: classe que só tem regra dentro de @media fica sem estilo nas outras telas (ex.: a lista
   agrupada .glist, que na 0.25.0 só valia em tela larga). Exceções: classes que só existem naquela tela (MQ_SO).
5. Barra de rolagem escondida em todos os navegadores, inclusive a da janela no Samsung Internet.

Saída: 'OK ...' ou 'FALHA ...' (o checar.py transforma FALHA em Erro). Código de saída 1 se houver FALHA.
"""
import os, re, sys

T = os.path.dirname(os.path.abspath(__file__))
R = os.path.dirname(T)
css = open(os.path.join(R, 'assets/css/app.css'), encoding='utf-8').read()
css_nc = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
falhas = []


def ok(msg):
    print('OK ' + msg)


def falha(msg):
    falhas.append(msg)
    print('FALHA ' + msg)


def regras(txt):
    """(seletor, corpo) de cada regra, inclusive dentro de @media."""
    out, pilha, sel, i, ini = [], [], '', 0, 0
    for m in re.finditer(r'[{}]', txt):
        if m.group() == '{':
            pilha.append(txt[ini:m.start()].strip())
            ini = m.end()
        else:
            s = pilha.pop() if pilha else ''
            if not s.startswith('@'):
                out.append((s, txt[ini:m.start()]))
            ini = m.end()
    return out


RG = regras(css_nc)

# ---------------------------------------------------------------- 1. foco visível
glob = [b for s, b in RG if all(x in s for x in ('button:focus-visible', 'input:focus-visible', 'select:focus-visible', 'a:focus-visible'))]
if glob and any(re.search(r'outline:\s*[1-9]\d*px\s+solid', b) for b in glob):
    ok('foco: regra global de :focus-visible com contorno')
else:
    falha('foco: falta a regra global button/input/select/a:focus-visible com contorno visível')
SUBST = {'.search input:focus-visible': '.search:focus-within'}  # contorno desligado no campo, mostrado no contêiner
for s, b in RG:
    if ':focus' in s and re.search(r'outline:\s*(none|0)\b', b):
        for sel in [x.strip() for x in s.split(',')]:
            if ':focus' not in sel:
                continue
            sub = SUBST.get(sel)
            if sub and any(sub in s2 and re.search(r'outline:\s*[1-9]\d*px', b2) for s2, b2 in RG):
                continue
            falha(f'foco: "{sel}" desliga o contorno sem substituto visível')
for sel in ('.po button[aria-checked="true"]:focus-visible', 'fieldset .opt.on:has(input[type=radio]:focus-visible)'):
    if any(sel in s and 'outline-color:var(--surface)' in b.replace(' ', '') for s, b in RG):
        ok(f'foco: anel claro em {sel}')
    else:
        falha(f'foco: opção marcada sem anel de contraste ({sel}); o contorno some no fundo de destaque')

# ---------------------------------------------------------------- 2. contraste do tema


def toks(sel_re):
    d = {}
    for s, b in RG:
        if re.fullmatch(sel_re, s):
            for k, v in re.findall(r'(--[\w-]+)\s*:\s*(#[0-9a-fA-F]{6})\b', b):
                d[k] = v.lower()
    return d


claro = toks(r':root')
escuro = dict(claro)
escuro.update(toks(r':root\[data-theme="dark"\]'))


def lum(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    c = [x / 12.92 if x <= .03928 else ((x + .055) / 1.055) ** 2.4 for x in c]
    return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]


def cr(a, b):
    x, y = sorted([lum(a), lum(b)])
    return (y + .05) / (x + .05)


# (frente, fundo, mínimo, onde aparece). '#fff' e '#b3261e' são cores fixas do CSS.
PARES = [('--fg', '--bg', 4.5, 'texto'), ('--fg', '--surface', 4.5, 'texto nos cartões'), ('--muted', '--surface', 4.5, 'texto secundário'),
         ('--muted', '--bg', 4.5, 'texto secundário no fundo'), ('--lab', '--surface', 4.5, 'rótulos'), ('--accent', '--surface', 4.5, 'links e setas'),
         ('--accent', '--accent-soft', 4.5, 'destaque sobre fundo suave'), ('--surface', '--accent', 4.5, 'texto do botão principal e opção marcada'),
         ('--pts', '--surface', 4.5, 'número de pontos'), ('--warn-t', '--surface', 4.5, 'texto de aviso'), ('--bar-fg', '--bar', 4.5, 'barra do topo'),
         ('#ffffff', '--r-ok', 4.5, 'etiqueta de resultado'), ('#ffffff', '--r-warn', 4.5, 'etiqueta de resultado'), ('#ffffff', '--r-bad', 4.5, 'etiqueta de resultado'),
         ('#ffffff', '#b3261e', 4.5, 'botão Zerar'), ('--field', '--surface', 3.0, 'borda dos campos')]
for nome, tk in (('claro', claro), ('escuro', escuro)):
    n = 0
    for f, g, mn, onde in PARES:
        if f == '--pts' and f not in tk:
            f = '--accent'  # sem --pts, o número usa o --accent
        a, b = (tk.get(x) if x.startswith('--') else x for x in (f, g))
        if not a or not b:
            falha(f'contraste ({nome}): token {f if not a else g} não achado no app.css')
            continue
        r = cr(a, b)
        n += 1
        if r < mn:
            falha(f'contraste ({nome}): {f} {a} sobre {g} {b} = {r:.2f}:1, mínimo {mn}:1 ({onde})')
    ok(f'contraste ({nome}): {n} pares conferidos')

# ---------------------------------------------------------------- 3. service worker só apaga o próprio cache
sw = open(os.path.join(R, 'sw.js'), encoding='utf-8').read()
m = re.search(r"const V='([^']*)'", sw)
if not m or not m.group(1).startswith('medprumo-'):
    falha("sw: nome do cache (const V) não começa com 'medprumo-'")
achou = 0
for f in ['sw.js', 'assets/js/app.js', 'assets/js/pwa.js', 'assets/js/viewport.js', 'index.html']:
    txt = open(os.path.join(R, f), encoding='utf-8').read()
    for mm in re.finditer(r'caches\.delete\(', txt):
        achou += 1
        trecho = txt[max(0, mm.start() - 200):mm.start()]
        if "startsWith('medprumo-')" not in trecho:
            ln = txt.count('\n', 0, mm.start()) + 1
            falha(f"sw: {f}:{ln} apaga cache sem filtrar por startsWith('medprumo-'); apagaria a cópia offline dos outros apps do mesmo site")
ok(f'sw: {achou} chamada(s) de caches.delete conferida(s)')

# ---------------------------------------------------------------- 4. classe estilizada só dentro de @media
# Classes que o JS só põe na tela em que a regra vale (tela larga, tabela de 7 colunas em tela estreita)
MQ_SO = {'wide', 'split', 'w7'}


def regras_ctx(txt, ctx=()):
    """(seletor, @media/@supports em volta) de cada regra."""
    out, j = [], 0
    while True:
        k = txt.find('{', j)
        if k < 0:
            return out
        sel = txt[j:k].strip()
        d, m = 1, k + 1
        while d and m < len(txt):
            d += {'{': 1, '}': -1}.get(txt[m], 0)
            m += 1
        if sel.startswith('@'):
            out += regras_ctx(txt[k + 1:m - 1], ctx + (sel,))
        else:
            out.append((sel, ctx))
        j = m


cls = lambda s: set(re.findall(r'\.([A-Za-z][\w-]*)', s))
RC = regras_ctx(css_nc)
fora = set().union(*[cls(s) for s, c in RC if not c])
presas = {}
for s, c in RC:
    for k in cls(s) - fora - MQ_SO:
        presas.setdefault(k, c[-1][:60])
for k, c in sorted(presas.items()):
    falha(f'css: .{k} só tem estilo dentro de {c}; nas outras telas fica sem estilo')
if not presas:
    ok(f'css: {len(RC)} regras, nenhuma classe presa só em @media')

# foco do teclado não pode ficar escondido atrás da barra fixa do topo (WCAG 2.4.11): html precisa de scroll-padding-top
if re.search(r'(^|\n)html\{[^}]*scroll-padding-top:[^}]*--barh', css_nc):
    ok('foco: html com scroll-padding-top da barra do topo')
else:
    falha('foco: faltou html{scroll-padding-top:calc(var(--barh,...)...)}; o foco do teclado fica atrás da barra fixa')

# link "Pular para o conteúdo" (WCAG 2.4.1): primeiro elemento do body, aponta para #app, que recebe foco por tabindex
html_idx = open(os.path.join(R, 'index.html'), encoding='utf-8').read()
if re.search(r'<body>\s*<a class="skip" href="#app">', html_idx) and 'id="app" tabindex="-1"' in html_idx:
    ok('foco: link Pular para o conteúdo presente')
else:
    falha('foco: faltou o link "Pular para o conteúdo" como primeiro item do body e #app com tabindex=-1')

# barra de rolagem escondida em todos os navegadores (dono, 15/12/2026): largura zero, cor transparente (barra da janela
# no Android, que ignora a troca de largura depois de criada) e ::-webkit-scrollbar (Safari e Chromium antigos)
rol = [b for s, b in RG if re.search(r'(^|,)\s*html\s*(,|$)', s) and '*' in s]
wk = [s for s, b in RG if '::-webkit-scrollbar' in s and re.search(r'display:\s*none', b)]
if rol and any('scrollbar-width:none' in b and re.search(r'scrollbar-color:\s*transparent\s+transparent', b) for b in rol) \
        and any('html::-webkit-scrollbar' in s and '*::-webkit-scrollbar' in s for s in wk):
    ok('rolagem: barra escondida (scrollbar-width, scrollbar-color e ::-webkit-scrollbar em html e em todos)')
else:
    falha('rolagem: faltou html,body,*{scrollbar-width:none;scrollbar-color:transparent transparent} ou '
          'html::-webkit-scrollbar,*::-webkit-scrollbar{display:none}; a barra volta no Samsung Internet')
# exceção (dono, 26/12/2026): barra fina só no computador, dentro de um @media de mouse; fora dele nada pode trazê-la de volta
PC = re.search(r'@media \(hover:hover\) and \(pointer:fine\)\{\s*html\{scrollbar-gutter:stable\}(.*?\})\s*\}', css_nc, re.S)
if PC and 'scrollbar-width:thin' in PC.group(1):
    ok('rolagem: barra fina só com mouse (computador)')
else:
    falha('rolagem: faltou a barra fina do computador dentro de @media (hover:hover) and (pointer:fine)')
for s, b in regras(css_nc.replace(PC.group(0), '') if PC else css_nc):
    if re.search(r'scrollbar-(width|color)', b) and not ('scrollbar-width:none' in b):
        falha(f'rolagem: {s[:60]} muda a barra de rolagem e pode trazê-la de volta')

# ponto no meio separando itens (dono, 25/12/2026: "parece muito IA"): só vale em unidade (mg·h/L)
js = ''.join(open(os.path.join(R, 'assets', 'js', f), encoding='utf-8').read() for f in ('app.js', 'pwa.js'))
meio = re.findall(r'.{0,25}·.{0,25}', re.sub(r'mg·h/L', '', re.sub(r'/\*.*?\*/', '', js, flags=re.S)))
if meio:
    falha(f'texto: ponto no meio (·) separando itens: {meio[:3]}')
else:
    ok('texto: sem ponto no meio (·) entre itens')

print(f'falhas: {len(falhas)}')
sys.exit(1 if falhas else 0)
