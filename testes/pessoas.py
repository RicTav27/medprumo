"""Caminhos inteiros, como uma pessoa usa: buscar, abrir, preencher, ler o resultado e voltar. Ideia do web-agent-testers (MIT).
  python3 pessoas.py        4 pessoas, 4 aparelhos, e o teclado do Android nas 4 buscas; cada passo que falha vira linha FALHA (Erro no checar.py)
Cobre o que os outros testes não veem: usar só o teclado, para onde vai o foco na troca de tela e a sequência entre telas.
"""
from playwright.sync_api import sync_playwright
import os
T = os.path.dirname(os.path.abspath(__file__))
URL = 'file://' + os.path.join(T, 'medcalc.html')
falhas = 0


def confere(quem, o_que, ok, veio=''):
    global falhas
    if not ok:
        falhas += 1
        print(f'FALHA {quem}: {o_que}' + (f' (veio: {str(veio)[:120]})' if veio != '' else ''))


FOCO = """()=>{const a=document.activeElement;if(!a||a===document.body)return null;const r=(a.closest('label')||a).getBoundingClientRect(),
 b=document.querySelector('#bar').getBoundingClientRect(),dentro=!!a.closest('#bar');
 return{t:((a.closest('label')||a).innerText||a.getAttribute('aria-label')||a.placeholder||'').replace(/\\s+/g,' ').trim(),tag:a.tagName,
 vis:r.bottom>0&&r.top<innerHeight&&(dentro||r.bottom>b.bottom)}}"""


def tab_ate(pg, quem, texto, maximo=60):
    """Aperta Tab até o foco chegar em `texto`; o foco não pode sair da tela nem ficar atrás da barra."""
    for _ in range(maximo):
        pg.keyboard.press('Tab')
        f = pg.evaluate(FOCO)
        if f:
            confere(quem, 'foco do teclado fora da vista', f['vis'], f['t'])
            if texto in f['t']:
                return True
    confere(quem, f'não chegou com Tab em "{texto}"', False)
    return False


def foco_no_titulo(pg, quem, titulo):
    pg.wait_for_timeout(200)
    f = pg.evaluate(FOCO)
    confere(quem, f'ao abrir "{titulo}" o foco não foi para o título', bool(f) and f['tag'] == 'H1' and titulo in f['t'], f and f['t'])


def out(pg):
    pg.wait_for_timeout(150)
    return pg.evaluate("(document.querySelector('#out')||{innerText:''}).innerText.replace(/\\s+/g,' ')")


def estudante(pg):  # só teclado: Wells TEP do começo ao fim
    q = 'estudante (só teclado)'
    pg.locator('#q').focus()
    pg.keyboard.type('wells')
    pg.wait_for_timeout(300)
    tab_ate(pg, q, 'Wells TEP')
    pg.keyboard.press('Enter')
    foco_no_titulo(pg, q, 'Wells TEP')
    tab_ate(pg, q, 'FC > 100')
    pg.keyboard.press('Space')
    tab_ate(pg, q, 'Hemoptise')
    pg.keyboard.press('Space')
    r = out(pg)
    confere(q, 'FC > 100 + hemoptise = 2,5 pontos, TEP improvável', '2,5' in r and 'improvável' in r.lower(), r)
    tab_ate(pg, q, 'interpretação'.upper() if pg.locator('summary', has_text='PONTUAÇÃO').count() else 'interpretação')
    pg.keyboard.press('Enter')
    confere(q, 'Enter abre a caixa de pontuação', pg.locator('#app details[open]').count() > 0)


def residente(pg):  # pressa, uma mão, tema escuro: do termo do plantão ao resultado
    q = 'residente (Android, escuro)'
    pg.fill('#q', 'avc')
    pg.wait_for_timeout(300)
    pg.locator('a.item', has_text='CHA₂DS₂-VA').tap()
    foco_no_titulo(pg, q, 'CHA₂DS₂-VA')
    pg.locator('label', has_text='Hipertensão').tap()
    pg.locator('label', has_text='65 a 74 anos').tap()
    r = out(pg)
    confere(q, 'hipertensão + 65 a 74 anos = 2 pontos', r.strip().startswith('2'), r)


def clinico(pg):  # tela de 320 px: receita e marcas de um remédio, depois voltar
    q = 'clínico (tela pequena)'
    pg.locator('a[href="#med"]').tap()
    foco_no_titulo(pg, q, 'Medicamentos')
    pg.fill('#mq', 'novalgina')
    pg.wait_for_timeout(300)
    pg.locator('a.item', has_text='Dipirona').first.tap()
    foco_no_titulo(pg, q, 'Medicamento')
    t = pg.locator('#app').inner_text()
    confere(q, 'dipirona mostra "Isento ou receita simples"', 'Isento ou receita simples' in t)
    confere(q, 'marca e laboratório à vista, sem abrir nada', pg.get_by_text('Novalgina', exact=False).first.is_visible() and pg.locator('.mgr small').first.is_visible())
    pg.go_back()
    pg.wait_for_timeout(300)
    confere(q, 'voltar mantém a busca', pg.input_value('#mq') == 'novalgina', pg.input_value('#mq'))


def teclado_android(pg):  # palavra em composição (sublinhada): a caixa de busca não pode ser recriada no meio (25/12/2026)
    cd = pg.context.new_cdp_session(pg)
    for tela, cx, w in (('', 'q', 'losartana'), ('med', 'mq', 'losartana'), ('cid10', 'cq', 'insuficiencia'), ('esp', 'fq', 'insuficiencia')):
        pg.evaluate("h=>{location.hash=h}", tela)
        pg.wait_for_timeout(300)
        pg.focus('#' + cx)
        for k in range(1, len(w) + 1):
            cd.send('Input.imeSetComposition', {'text': w[:k], 'selectionStart': k, 'selectionEnd': k})
            pg.wait_for_timeout(140)
        cd.send('Input.insertText', {'text': w})
        pg.wait_for_timeout(300)
        confere('teclado do Android', f'busca em "{tela or "home"}" repetiu letras', pg.input_value('#' + cx) == w, pg.input_value('#' + cx))
        confere('teclado do Android', f'busca em "{tela or "home"}" sem resultado', pg.locator('#app .item').count() > 0)


def plantonista(pg):  # digita errado e corrige: dose por peso
    q = 'plantonista (erra e corrige)'
    pg.evaluate("location.hash='#dosekg'")
    pg.wait_for_timeout(300)
    pg.get_by_role('button', name='mg/kg por dose').tap()
    c = pg.locator('#app input:visible')
    c.nth(0).press_sequentially('1O')
    c.nth(0).fill('')
    c.nth(0).press_sequentially('12,5kg')
    confere(q, 'campo aceita só número', c.nth(0).input_value() == '12,5', c.nth(0).input_value())
    confere(q, 'sem a dose não mostra número', 'Preencha' in out(pg), out(pg))
    c.nth(1).press_sequentially('15')
    r = out(pg)
    confere(q, '15 mg/kg × 12,5 kg = 187,5 mg', '187,5' in r, r)
    c.nth(0).fill('')
    c.nth(0).press_sequentially('10')
    r = out(pg)
    confere(q, 'corrigiu o peso para 10 kg: 150 mg', '150' in r and '187,5' not in r, r)


PESSOAS = [(estudante, dict(viewport={'width': 1280, 'height': 720})),
           (residente, dict(viewport={'width': 412, 'height': 839}, color_scheme='dark', has_touch=True, is_mobile=True)),
           (clinico, dict(viewport={'width': 320, 'height': 568}, has_touch=True, is_mobile=True)),
           (plantonista, dict(viewport={'width': 360, 'height': 780}, has_touch=True, is_mobile=True, reduced_motion='reduce')),
           (teclado_android, dict(viewport={'width': 360, 'height': 780}, has_touch=True, is_mobile=True))]
with sync_playwright() as p:
    b = p.chromium.launch()
    for f, cfg in PESSOAS:
        ctx = b.new_context(locale='pt-BR', **cfg)
        pg = ctx.new_page()
        pg.set_default_timeout(8000)
        erros = []
        pg.on('pageerror', lambda e: erros.append(str(e)))
        pg.goto(URL)
        pg.wait_for_timeout(700)
        try:
            f(pg)
        except Exception as e:
            confere(f.__name__, 'caminho interrompido', False, str(e).split('\n')[0])
        confere(f.__name__, 'erro de JavaScript', not erros, erros)
        ctx.close()
    b.close()
print(f'pessoas {len(PESSOAS)} falhas: {falhas}')
