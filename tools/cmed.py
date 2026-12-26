#!/usr/bin/env python3
"""Atualiza assets/data/medicamentos.js com uma lista PMC nova da CMED/Anvisa.

Uso: python3 tools/cmed.py Lista_PMC_AAAAMMDD_*.xlsx [--relatorio arquivo.txt]

Regras:
- Produtos, laboratórios, tipo e apresentações vêm da planilha nova.
- Substância já existente na base (mesmo nome normalizado, ou mesmos pares produto + laboratório):
  mantém o nome, a classe ATC/OMS e a receita já revisados.
- Substância nova: nome da planilha (minúsculas, " + " entre componentes). Se o mesmo princípio ativo já existe
  (diferença só de hidrato, solvato ou micronização), herda classe e receita dele; senão, classe da própria CMED
  (EphMRA, sem o código). Receita: só "Tarja Vermelha" (sem restrição) em todas as apresentações vira receita
  simples (venda sob prescrição, sem retenção); qualquer outra tarja fica sem receita ("Sem informação de receita"
  no app) até revisão manual pela Portaria 344 e pela IN 360/2025.
- Hospitalar (4º campo do produto = 1): alguma apresentação sem PMC na planilha
  (nota iii da CMED: embalagem hospitalar ou de uso restrito não tem PMC).
- Apresentação: texto até a embalagem (CT, CX, FR, BL, ENV...).
- Substância que saiu da planilha sai da base.
- No fim, cmed_regras.py junta nomes repetidos, encurta o fabricante e aplica a receita conferida nas normas.
"""
import sys, re, json, unicodedata, collections, os
import openpyxl
import cmed_regras as regras

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DST = os.path.join(ROOT, 'assets', 'data', 'medicamentos.js')

EMB = re.compile(r'(\s\d+)?\s(CTBL|CT|CX|CXA|FR|BL|ENV|BG|BS|STR|KIT|EMB|AMP|FA|SER|BAN|BIS|TB|POT|DISP|CAR|PCT|FL|LT|SACHE|SACH|BOLS)\b')
AO = [(r'óide', 'oide'), (r'óico', 'oico'), (r'éia', 'eia'), (r'óia', 'oia')]


def sp(s):
    return re.sub(r'\s+', ' ', re.sub(r'&#\d+;', ' ', str(s or '').replace('\xa0', ' '))).strip()


def nome(s):
    """Nome de exibição de substância nova."""
    s = unicodedata.normalize('NFC', sp(s)).lower()
    for a, b in AO:
        s = re.sub(a, b, s)
    s = re.sub(r'\b(di|tri|tetra|penta|hexa|hepta)hidrat', r'\1-hidrat', s)
    return ' + '.join(p.strip() for p in re.split(r';|\s\+\s', s) if p.strip())


def chave(s):
    """Chave de comparação: sem acento, sem grafia antiga, componentes em ordem."""
    s = nome(s)
    s = ''.join(c for c in unicodedata.normalize('NFD', s) if unicodedata.category(c) != 'Mn')
    s = re.sub(r'\b(mono|di|tri|tetra|penta|hexa|hepta|hemi)[\s\-]?h?idrat', r'\1idrat', s)
    s = re.sub(r'[\s\-]+', ' ', s)
    return ' + '.join(sorted(p.strip() for p in s.split(' + ')))


def limpa(n):
    """Chave do nome já sem hidrato e com a grafia corrigida (a mesma da base arrumada)."""
    return chave(regras.ordem(regras.componentes(n)))


FORMA = r'\b(micronizad[oa]|(mono|di|tri|hemi)?-?h?idratad[oa]|anidr[oa]|propanodiol|butanodiol)\b'


def base(s):
    """Mesmo princípio ativo sem forma física, hidrato ou solvato (para herdar classe e receita)."""
    k = chave(s)
    return ' + '.join(sorted(re.sub(r'\s+', ' ', re.sub(FORMA, ' ', p)).strip() for p in k.split(' + ')))


RX_S = ['S', 'Receita simples (sem retenção)', '', '']


def apres(a):
    a = sp(a)
    m = EMB.search(a)
    if not m:
        return a
    f = re.sub(r'\s+X$', '', a[:m.start()].strip())
    return re.sub(r'\b(SOL|SUS|EMU) OR$', r'\1 GOT OR', f) if re.search(r'\bGOT\b', a[m.start():]) else f  # frasco gotejador: "solução oral em gotas"


def classe_cmed(c):
    c = sp(c)
    c = re.sub(r'^[A-Z0-9]+\s*-\s*', '', c)
    c = c[:1].upper() + c[1:].lower() if c else ''
    return re.sub(r'\b(hiv|cgrp|sglt2|dpp-4|glp-1|tnf|aine)\b', lambda m: m.group(1).upper(), c)


def ler(xlsx):
    wb = openpyxl.load_workbook(xlsx, read_only=True)
    pub = next(sp(r[0]) for r in wb['Cabeçalho'].iter_rows(values_only=True) if r[0] and str(r[0]).startswith('Publicada'))
    it = wb['Lista PMC'].iter_rows(values_only=True)
    h = [sp(x) for x in next(it)]
    ix = {k: h.index(k) for k in ['SUBSTÂNCIA', 'LABORATÓRIO', 'PRODUTO', 'APRESENTAÇÃO', 'CLASSE TERAPÊUTICA']}
    ix['TIPO'] = next(i for i, x in enumerate(h) if x.startswith('TIPO DE PRODUTO'))
    pmc = [i for i, x in enumerate(h) if x.startswith('PMC')]
    ix['TARJA'] = h.index('TARJA')
    assert pmc, 'colunas de PMC não achadas'
    rows = []
    for r in it:
        if not r[ix['SUBSTÂNCIA']]:
            continue
        rows.append(dict(
            sub=sp(r[ix['SUBSTÂNCIA']]), lab=regras.lab(sp(r[ix['LABORATÓRIO']])), prod=regras.limpa(sp(r[ix['PRODUTO']])),
            apr=apres(r[ix['APRESENTAÇÃO']]), cls=sp(r[ix['CLASSE TERAPÊUTICA']]), tipo=sp(r[ix['TIPO']]),
            tarja=sp(r[ix['TARJA']]),
            hosp=all(r[i] in (None, '') or sp(r[i]) in ('', '0', '0,00') for i in pmc)))
    return pub, rows


def main():
    xlsx = sys.argv[1]
    rel = sys.argv[sys.argv.index('--relatorio') + 1] if '--relatorio' in sys.argv else None
    pub, rows = ler(xlsx)
    base_f = sys.argv[sys.argv.index('--base') + 1] if '--base' in sys.argv else DST
    manter = sys.argv[sys.argv.index('--manter') + 1].split(';') if '--manter' in sys.argv else []
    s = open(base_f, encoding='utf8').read()
    base = json.loads(s[s.index('{'):s.rindex('}') + 1])
    old = base['d']
    okey = {}
    for e in old:
        okey.setdefault(limpa(e[0]), e)
    obase = {}
    for e in old:
        obase.setdefault(base(e[0]), e)
    opair = collections.defaultdict(set)
    for n, e in enumerate(old):
        for p in e[2]:
            opair[(p[0], p[2])].add(n)

    grp = collections.OrderedDict()
    for r in rows:
        grp.setdefault(r['sub'], []).append(r)

    out = {}
    novas, por_par = [], []
    for sub, rs in grp.items():
        e = okey.get(limpa(nome(sub)))
        if e is None:
            cand = collections.Counter()
            for r in {(r['prod'], r['lab']) for r in rs}:
                cand.update(opair.get(r, set()))
            if cand:
                (n1, c1), *rest = cand.most_common(2)
                if not rest or rest[0][1] < c1:
                    e = old[n1]
                    por_par.append((sub, e[0]))
        prods = collections.OrderedDict()
        for r in rs:
            k = (r['prod'], r['tipo'], r['lab'])
            p = prods.setdefault(k, [r['prod'], r['tipo'], r['lab'], 0, set()])
            p[4].add(r['apr'])
            if r['hosp']:
                p[3] = 1
        plist = [[p[0], p[1], p[2], p[3], sorted(p[4])] for p in prods.values()]
        if e is not None:
            pos = {(p[0], p[1], p[2]): i for i, p in enumerate(e[2])}
            plist.sort(key=lambda p: pos.get((p[0], p[1], p[2]), len(pos)))
            name, cls, rx = e[0], e[1], e[3]
        else:
            name = nome(sub)
            gem = obase.get(base(sub))
            if gem is not None:
                cls, rx = gem[1], gem[3]
                novas.append(name + ' (classe e receita de: ' + gem[0] + ')')
            else:
                cls = sorted({classe_cmed(r['cls']) for r in rs if r['cls']})
                tj = {r['tarja'] for r in rs}
                rx = RX_S if tj == {'Tarja Vermelha'} else None
                novas.append(name + (' (receita simples pela tarja vermelha)' if rx else ' (sem receita; tarjas: ' + ', '.join(sorted(tj)) + ')'))
        if name in out:
            out[name][2].extend(plist)
        else:
            out[name] = [name, cls, plist, rx]

    mantidas = [e[0] for e in old if e[0] in manter and e[0] not in out]
    for e in old:
        if e[0] in mantidas:
            out[e[0]] = e
    saiu = sorted({e[0] for e in old} - set(out))
    regras.PRONTAS = {n: n in {old[i][0] for i in base.get('ord', [])} for n in mantidas}
    d = regras.arrumar([out[k] for k in sorted(out)])
    regras.gravar(pub, d)
    txt = [pub, f'substâncias: {len(old)} → {len(d)}', f'novas ({len(novas)}): ' + '; '.join(sorted(novas)),
           f'saíram ({len(saiu)}): ' + '; '.join(saiu),
           f'mantidas fora da CMED ({len(mantidas)}): ' + '; '.join(mantidas),
           f'casadas pelo produto ({len(por_par)}): ' + '; '.join(f'{a} → {b}' for a, b in por_par)]
    print('\n'.join(t[:400] for t in txt))
    if rel:
        open(rel, 'w', encoding='utf8').write('\n'.join(txt) + '\n')


if __name__ == '__main__':
    main()
