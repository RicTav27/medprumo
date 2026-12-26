"""Acessibilidade automática (axe-core, regras WCAG 2.0 a 2.2 nível A e AA + boas práticas) em todas as telas, nos dois temas.
  python3 axe.py            390 px de largura; toda violação vira linha FALHA (Erro no checar.py)
Precisa de testes/node_modules/axe-core (./preparar.sh instala). Não cobre leitor de tela nem zoom: só o que o axe acha sozinho.
"""
from playwright.sync_api import sync_playwright
import os, sys
T = os.path.dirname(os.path.abspath(__file__))
URL = 'file://' + os.path.join(T, 'medcalc.html')
AXE = os.path.join(T, 'node_modules', 'axe-core', 'axe.min.js')
if not os.path.exists(AXE):
    print('FALHA axe-core não instalado: rodar ./preparar.sh (npm i)')
    sys.exit(0)
src = open(AXE, encoding='utf-8').read()
TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']
RODA = "async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:%s}});return r.violations.map(v=>({id:v.id,n:v.nodes.length,t:(v.nodes[0].target||[]).join(' ').slice(0,70)}))}" % TAGS
EXTRA = ['', 'esp', 'dosagem', 'cron', 'sobre', 'fav', 'cid10', 'med', 'instalar']
ach, paginas = {}, 0
with sync_playwright() as p:
    b = p.chromium.launch()
    for tema in ('light', 'dark'):
        ctx = b.new_context(viewport={'width': 390, 'height': 844}, color_scheme=tema, bypass_csp=True, reduced_motion='reduce')
        pg = ctx.new_page()
        pg.goto(URL)
        pg.wait_for_timeout(800)
        pg.add_script_tag(content=src)
        for h in EXTRA + pg.evaluate('TOOLS.map(t=>t.id)'):
            pg.evaluate('h=>{location.hash="#"+h}', h)
            pg.wait_for_timeout(100)
            paginas += 1
            for v in pg.evaluate(RODA):
                ach.setdefault((tema, v['id']), []).append((h, v['n'], v['t']))
        ctx.close()
    b.close()
for (tema, regra), v in sorted(ach.items()):
    print(f'FALHA axe {regra} ({tema}) em {len(v)} página(s); ex.: #{v[0][0]} {v[0][2]}')
print(f'páginas conferidas {paginas}, regras com violação {len(ach)}')
print(f'falhas: {len(ach)}')
