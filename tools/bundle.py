#!/usr/bin/env python3
"""Gera um único HTML com CSS, JS e dados embutidos (usado no artefato do Claude).

Uso: python3 tools/bundle.py [saida.html]
Padrão: dist/medprumo.html
"""
import base64, re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
out = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'dist' / 'medprumo.html'
html = (ROOT / 'index.html').read_text(encoding='utf-8')

def font(m):
    # fontes embutidas em base64 (o arquivo único não tem a pasta assets/fonts)
    data = base64.b64encode((ROOT / 'assets' / 'fonts' / m.group(1)).read_bytes()).decode()
    return 'url("data:font/woff2;base64,' + data + '")'

def css(m):
    txt = (ROOT / m.group(1)).read_text(encoding='utf-8')
    txt = re.sub(r'url\("\.\./fonts/([^"]+)"\)', font, txt)
    return '<style>\n' + txt + '</style>'

def js(m):
    if m.group(1).endswith('pwa.js'):
        return ''  # service worker não funciona fora do site
    txt = (ROOT / m.group(1)).read_text(encoding='utf-8')
    # "</script" dentro de um texto dos dados fecharia a tag e viraria código no arquivo único
    txt = re.sub(r'</(script)', r'<\\/\1', txt, flags=re.I)
    return '<script>\n' + txt + '</script>'

# A CSP do site bloqueia script e estilo embutidos: o arquivo único (artefato de teste) fica sem ela
html = re.sub(r'<meta http-equiv="Content-Security-Policy"[^>]*>\n?', '', html)
html = re.sub(r'<link rel="stylesheet" href="(assets/[^"]+)">', css, html)
# Dados grandes: no site carregam depois da primeira tela (loadData no app.js); no arquivo único vão embutidos antes do app.js
DATA = ''.join(f'<script src="assets/data/{n}.js"></script>\n' for n in ('growth', 'cid10', 'medicamentos'))
html = html.replace('<script src="assets/js/app.js"></script>', DATA + '<script src="assets/js/app.js"></script>', 1)
html = re.sub(r'<script src="(assets/[^"]+)"></script>', js, html)
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(html, encoding='utf-8')
print(f'{out} ({out.stat().st_size // 1024} KB)')
