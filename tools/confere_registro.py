#!/usr/bin/env python3
"""Cruza a base de medicamentos com o cadastro oficial da Anvisa, pelo número de registro.

Uso: python3 tools/confere_registro.py PASTA [--aceitar]

PASTA tem os arquivos originais da Anvisa:
  DADOS_ABERTOS_MEDICAMENTOS.csv     registro, princípio ativo, situação
  TA_PRECO_MEDICAMENTO.csv           tabela CMED com o número de registro (e a _GOV, se houver)
Onde baixar: docs/fontes.md, seção 2, "Medicamentos (cadastro e bula)".

Mostra só o que NÃO bate e ainda não foi conferido: princípio ativo do cadastro diferente do nome da página.
O que já foi lido e está certo (grafia, excipiente no cadastro, linha com várias fórmulas) fica em tools/registro_ok.json;
--aceitar grava ali tudo o que apareceu, então só usar depois de conferir um por um na bula.
"""
import csv, difflib, json, os, re, sys, unicodedata
AQUI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, AQUI)
import cmed_doses as C, cmed_regras as R
csv.field_size_limit(10 ** 9)
OK = os.path.join(AQUI, 'registro_ok.json')
sa = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if unicodedata.category(c) != 'Mn')
nz = lambda s: re.sub('[^a-z0-9]', '', sa(s))


def ler(p, enc):
    with open(p, encoding=enc, newline='') as h: yield from csv.DictReader(h, delimiter=';')


def partes(t):
    """princípios ativos de um texto, sem sal, água nem acento"""
    t = re.sub(r'\([^)]*\)', ' ', sa(t)); out = set()
    for x in re.split(r'\s*[,;+|]\s*', t):
        x = re.sub(r'\b(mono|di|tri|tetra|penta|hexa|hepta|hemi|sesqui|deca|octa|dodeca|hemipenta|ses)?-?h?idratad[oa]s?\b|\banidr[oa]\b|\bagua\b', '', x).strip()
        if x: out.add(re.sub('[^a-z]', '', C.raiz(x))[:9])
    return out


def bate(a, x):
    b = partes(x)
    return a == b or len(a) == len(b) and all(any(difflib.SequenceMatcher(None, u, v).ratio() > .75 for v in b) for u in a)


def main():
    arg = [a for a in sys.argv[1:] if not a.startswith('--')]
    if not arg: sys.exit(__doc__)
    pasta, aceitar = arg[0], '--aceitar' in sys.argv
    reg = {}
    for r in ler(os.path.join(pasta, 'DADOS_ABERTOS_MEDICAMENTOS.csv'), 'latin1'):
        k = re.sub(r'\D', '', r['NUMERO_REGISTRO_PRODUTO'] or '')
        if k and (k not in reg or r['SITUACAO_REGISTRO'] == 'Ativo'): reg[k] = r
    cmed = {}
    for f in ('TA_PRECO_MEDICAMENTO.csv', 'TA_PRECO_MEDICAMENTO_GOV.csv'):
        p = os.path.join(pasta, f)
        if not os.path.exists(p): continue
        for r in ler(p, 'utf-8-sig'):
            cmed.setdefault((r['PRODUTO'].strip(), r['LABORATÓRIO'].strip(), re.sub(r'\D', '', r['REGISTRO'])[:9]), set()).add(r['APRESENTAÇÃO'].strip())
    s = open(os.path.join(AQUI, '../assets/data/medicamentos.js'), encoding='utf8').read()
    pag = {}
    for e in json.loads(s[s.index('{'):s.rindex('}') + 1])['d']:
        for p in e[2]: pag.setdefault((nz(p[0]), nz(p[2])), []).append(e[0])
    ok = json.load(open(OK, encoding='utf8')) if os.path.exists(OK) else {}
    n = igual = fora = inativo = lido = 0; novo = {}
    for (nome, lab, rg), aps in sorted(cmed.items()):
        r = reg.get(rg); g = pag.get((nz(R.limpa(nome.upper())), nz(R.lab(lab))))
        if not r or not g: fora += 1; continue
        n += 1; inativo += r['SITUACAO_REGISTRO'] != 'Ativo'
        a = partes(r['PRINCIPIO_ATIVO'] or '')
        if any(bate(a, x) for x in g): igual += 1; continue
        if ok.get(rg) == sorted(g): lido += 1; continue
        novo[rg] = sorted(g); print('%s (%s) %s\n  Anvisa: %s\n  app:    %s\n  %s' % (nome, R.lab(lab), rg, r['PRINCIPIO_ATIVO'], ' | '.join(g), sorted(aps)[0]))
    print('Registros comparados: %d | iguais: %d | já conferidos: %d | a conferir: %d | sem par: %d | registro inativo: %d' % (n, igual, lido, len(novo), fora, inativo))
    if aceitar:
        ok.update(novo)
        with open(OK, 'w', encoding='utf8') as f: f.write('{\n' + ',\n'.join('%s:%s' % (json.dumps(k), json.dumps(v, ensure_ascii=False)) for k, v in sorted(ok.items())) + '\n}\n')
        print('gravado', OK, len(ok))
    sys.exit(1 if novo and not aceitar else 0)


if __name__ == '__main__': main()
