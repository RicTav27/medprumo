#!/usr/bin/env python3
"""Atualiza a versão e o changelog do app (a partir do CHANGELOG.md) e a versão do cache do service worker.

Rodar depois de qualquer mudança, antes do commit: python3 tools/version.py
Assim quem já instalou o app recebe a atualização.
"""
import hashlib, json, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent

# Changelog dentro do app (Sobre > toque na versão): copiado do CHANGELOG.md
log = []
for line in (ROOT / 'CHANGELOG.md').read_text(encoding='utf-8').splitlines():
    # Título: "## X.Y.Z Beta (DD/MM/AAAA)". Guardado no app como AAAA-MM-DD (a tela Novidades mostra DD/MM/AAAA).
    m = re.match(r'^## (\S+)(?: Beta)? \((\d{2})/(\d{2})/(\d{4})\)', line)
    if m:
        log.append([m.group(1), f'{m.group(4)}-{m.group(3)}-{m.group(2)}', []])
    elif re.match(r'^## \S+.*\(\d{4}-\d{2}-\d{2}\)', line):
        raise SystemExit(f'CHANGELOG.md: data em formato antigo, usar DD/MM/AAAA: {line}')
    elif line.startswith('### '):
        raise SystemExit(f'CHANGELOG.md: sem subtítulos, usar lista única por versão: {line}')
    elif line.startswith('- ') and log:
        log[-1][2].append(line[2:].strip())
# Regras de escrita do CHANGELOG, conferidas em todas as versões
# Nome de ferramenta do app pode ter ano ou parêntese, ex.: Icterícia (SBP 2021)
NOMES = sorted(set(re.findall(r"name:'([^']*)'", (ROOT / 'assets/js/app.js').read_text(encoding='utf-8'))), key=len, reverse=True)
def checar_notas(v, itens):
    erro = lambda msg: SystemExit(f'CHANGELOG.md {v}: {msg}')
    if not itens:
        raise erro('versão sem itens')
    if len(itens) > 8:
        raise erro(f'{len(itens)} itens, máximo 8 (agrupar a mesma ideia)')
    ordem = []
    for x in itens:
        y = x
        for n in NOMES:
            y = y.replace(n, 'FERRAMENTA')
        if re.search(r'\betc\.|\bincluindo\b|\be outros\b|—', x):
            raise erro(f'"etc.", "incluindo", "e outros" ou travessão: {x}')
        if x.endswith('.'):
            raise erro(f'item com ponto final: {x}')
        if re.search(r'\((?![A-ZÁÉÍÓÚÂÊÔÃÕÇ]{2,}\))', y):
            raise erro(f'parêntese só para sigla de ferramenta, ex.: (ASG): {x}')
        if re.search(r'\b(19|20)\d\d\b|\d+ª edição', y):
            raise erro(f'sem ano nem edição de fonte (fica no rodapé da ferramenta): {x}')
        if re.match(r'Corrigid[oa]s?:', x):
            raise erro(f'correção sem dois-pontos ("Corrigido o X"): {x}')
        # Correção que mudou um resultado clínico vem primeiro e diz o que estava errado
        clin = re.match(r'Corrigidos? os? resultados? d', x)
        if clin and ', que ' not in x:
            raise erro(f'correção de resultado diz o que estava errado ("Corrigido o resultado do X, que ..."): {x}')
        ordem.append(-1 if clin else 0 if x.startswith('Novas ferramentas: ') else 3 if re.match(r'Corrigid[oa]s?\b', x)
                     else 2 if x.startswith('Fontes atualizadas: ') else 1)
    if sum(o == 0 for o in ordem) > 1 or sum(o == 2 for o in ordem) > 1:
        raise erro('uma linha só de "Novas ferramentas: " e de "Fontes atualizadas: "')
    if ordem != sorted(ordem):
        raise erro('ordem: Corrigido o resultado, Novas ferramentas, novidades e melhorias, Fontes atualizadas, Corrigido')
for v, _, itens in log:
    checar_notas(v, itens)
app = ROOT / 'assets/js/app.js'
js = app.read_text(encoding='utf-8')
js = re.sub(r"^const APP_VERSION='[^']*';$", f"const APP_VERSION='{log[0][0]}';", js, count=1, flags=re.M)
js = re.sub(r"^const CHANGES=.*;$", 'const CHANGES=' + json.dumps(log, ensure_ascii=False, separators=(',', ':')) + ';', js, count=1, flags=re.M)
files = ['index.html', 'manifest.webmanifest'] + sorted(p.relative_to(ROOT).as_posix() for p in (ROOT / 'assets').rglob('*') if p.is_file())
# Tamanho do app instalado (página Instalar), em MB decimais como mostram os celulares
for _ in range(2):
    mb = sum((ROOT / f).stat().st_size for f in files) / 1e6
    js = re.sub(r'ocupa cerca de [\d,]+ MB', 'ocupa cerca de ' + f'{mb:.1f}'.replace('.', ',') + ' MB', js)
    app.write_text(js, encoding='utf-8', newline='\n')
h = hashlib.sha1()
for f in files:
    h.update((ROOT / f).read_bytes())
ver = h.hexdigest()[:8]
sw = ROOT / 'sw.js'
txt = sw.read_text(encoding='utf-8')
txt = re.sub(r"const V='medprumo-[^']*';", f"const V='medprumo-{ver}';", txt)
core = ',\n  '.join(["'./'"] + [f"'{f}'" for f in files])
txt = re.sub(r"const CORE=\[.*?\];", f"const CORE=[\n  {core}\n];", txt, flags=re.S)
sw.write_text(txt, encoding='utf-8', newline='\n')
print('cache', ver, '|', len(files), 'arquivos')
