#!/usr/bin/env python3
"""Gera dist/FERRAMENTAS.md (lista de ferramentas por especialidade) a partir do app.js.
Rodar na raiz: python3 tools/gen_ferramentas.py. Depois gravar em claude/FERRAMENTAS.md no Project."""
import os, re, subprocess, unicodedata
from collections import Counter, defaultdict
from datetime import date

src = open('assets/js/app.js', encoding='utf-8').read()
tools = []
for m in re.finditer(r"^\{id:'([a-z0-9_]+)',cat:'([^']+)',name:'((?:[^'\\]|\\.)*)',sub:'((?:[^'\\]|\\.)*)'", src, re.M):
    tools.append(tuple(x.replace("\\'", "'") for x in m.groups()))
score = set(re.findall(r"'([a-z0-9_]+)'", re.search(r"const SCORE_IDS=\[(.*?)\];", src, re.S).group(1)))
tipo = dict(re.findall(r"([a-z0-9_]+):'([^']+)'", re.search(r"const TIPO_ESP=\{(.*?)\};", src, re.S).group(1)))
cats = re.findall(r"'([^']+)'", re.search(r"const CATS=\[(.*?)\];", src, re.S).group(1))
ids = {t[0] for t in tools}
tp = lambda i: tipo.get(i) or ('Escore' if i in score else 'Calculadora')
key = lambda s: unicodedata.normalize('NFD', s).encode('ascii', 'ignore').decode().lower()
cnt = Counter(tp(t[0]) for t in tools)
by = defaultdict(list)
for t in tools:
    by[t[1]].append(t)
ver = re.search(r"APP_VERSION='([^']+)'", src).group(1)
commit = subprocess.run(['git', 'rev-parse', '--short', 'HEAD'], capture_output=True, text=True).stdout.strip()
out = [f"# Ferramentas do MedPrumo ({len(tools)})\n",
       f"Atualizado em {date.today():%d/%m/%Y} (versão {ver}, base {commit}). Gerado do app.js por tools/gen_ferramentas.py: regerar, não editar à mão.\n",
       "Tipos (mapa `TIPO_ESP` no app.js; padrão Escore se está em `SCORE_IDS`, senão Calculadora): "
       + ", ".join(f"{k} {cnt[k]}" for k in ['Calculadora', 'Escore', 'Regra de decisão', 'Conduta', 'Classificação'])
       + f". Especialidades: {len([c for c in cats if by.get(c)])}."]
for k, rot in [('Conduta', 'Condutas'), ('Regra de decisão', 'Regras de decisão'), ('Classificação', 'Classificações')]:
    out.append(f"- {rot}: " + ", ".join(sorted(t[0] for t in tools if tp(t[0]) == k)))
out += ["", "Tela **Dosagem** (rota `#dosagem`, `DOSES`): dosekg, gotas, dil, meq, got, infusao (atalhos; cada ferramenta continua na sua especialidade).\n",
        "Queimaduras (`queim`) tem dois métodos de área: Regra dos 9 e Lund-Browder, com escolha automática pela idade (o endereço antigo `#lund` abre `#queim` com Lund-Browder).\n"]
for c in cats:
    if c in by:
        out.append(f"### {c} ({len(by[c])})")
        out += [f"- {t[2]}: {t[3]} (`{t[0]}`, {tp(t[0])})" for t in sorted(by[c], key=lambda t: key(t[2]))]
os.makedirs('dist', exist_ok=True)
open('dist/FERRAMENTAS.md', 'w', encoding='utf-8').write("\n".join(out) + "\n")
print(len(tools), dict(cnt), 'especialidade sem entrada em CATS:', [c for c in by if c not in cats], 'tipo sem ferramenta:', [i for i in tipo if i not in ids])
