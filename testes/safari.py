"""Safari (motor WebKit) em tamanho de iPhone: todas as rotas nos dois temas.
Roda no GitHub Actions em Linux (workflow safari.yml, job webkit); aqui no ambiente o WebKit não baixa.
Acusa: erro de JavaScript, vazamento lateral, campo com fonte < 16 px (zoom ao tocar no iPhone).
Uso: python3 testes/safari.py [pasta_de_fotos]"""
import functools, http.server, json, os, sys, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FOTOS = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'testes', 'safari_shots')
QUERO = ['iPhone SE (3rd gen)', 'iPhone SE', 'iPhone 15', 'iPhone 15 Pro Max', 'iPhone 14 Pro Max']
FOTO_ROTAS = ['', 'esp', 'dosagem', 'cron', 'heart', 'gcs', 'ig']

srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = f'http://127.0.0.1:{srv.server_port}/index.html'
os.makedirs(FOTOS, exist_ok=True)
erros = []

with sync_playwright() as p:
    devs = [d for d in QUERO if d in p.devices]
    devs = [devs[0], devs[-1]] if len(devs) > 1 else devs
    print('WebKit', p.webkit.name, 'aparelhos:', devs)
    b = p.webkit.launch()
    for dev in devs:
        for tema in ('light', 'dark'):
            ctx = b.new_context(**p.devices[dev], bypass_csp=True, service_workers='block', color_scheme=tema)
            ctx.add_init_script(f"try{{localStorage.setItem('theme','{tema}')}}catch(e){{}}")
            pg = ctx.new_page()
            E = []
            pg.on('pageerror', lambda e: E.append(str(e)))
            pg.goto(BASE); pg.wait_for_timeout(800)
            ids = pg.evaluate('() => TOOLS.map(t => t.id)')
            rotas = [''] + ['esp', 'dosagem', 'cron', 'cid10', 'med', 'fav', 'sobre', 'instalar'] + ids
            for r in rotas:
                n = len(E)
                pg.evaluate('h => { location.hash = h }', r); pg.wait_for_timeout(120)
                info = pg.evaluate('''() => {
                  const W = document.documentElement.clientWidth, larg = document.documentElement.scrollWidth > W + 1;
                  const peq = [...document.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=hidden]),select,textarea')]
                    .filter(i => i.offsetParent && parseFloat(getComputedStyle(i).fontSize) < 16).map(i => i.id || i.name || i.type);
                  return {larg, peq} }''')
                tag = f'{dev} {tema} #{r}'
                if len(E) > n: erros.append(f'{tag}: erro de JavaScript: {E[n]}')
                if info['larg']: erros.append(f'{tag}: vazamento lateral')
                if info['peq']: erros.append(f'{tag}: fonte < 16 px em {", ".join(info["peq"][:5])}')
                if r in FOTO_ROTAS:
                    nome = f'{dev}_{tema}_{r or "home"}'.replace(' ', '_').replace('(', '').replace(')', '')
                    pg.screenshot(path=os.path.join(FOTOS, nome + '.png'))
            ctx.close()
    b.close()
srv.shutdown()
print(json.dumps({'erros': len(erros)}))
for e in erros[:200]: print('ERRO', e)
sys.exit(1 if erros else 0)
