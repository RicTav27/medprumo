"""Regras da base de medicamentos, usadas pelo cmed.py depois de ler a planilha e também sozinhas:

    python3 tools/cmed_regras.py        arruma a base atual (assets/data/medicamentos.js); rodar 2 vezes dá o mesmo resultado

A ordem das doses nas associações (cmed_doses.py) só é feita uma vez, a partir da planilha: a base gravada traz "ord" e não é reordenada.

- nome_final(): tira hidrato, solvato, micronização e nota da Portaria do nome; corrige grafia da planilha; troca listas
  longas (nutrição parenteral, diálise, vacinas) por um nome que o médico reconhece.
- lab(): nome curto do fabricante.
- RX: receita conferida em RDC 1.036/2026 (listas da Portaria 344), IN 360/2025 (antimicrobianos e GLP-1)
  e IN 285/2024 (isentos de prescrição, LMIP). Vence sobre o que está na base.
Nada é apagado, fora registro de teste da própria planilha.
"""
import re, json, os, unicodedata

import cmed_doses

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DST = os.path.join(ROOT, 'assets', 'data', 'medicamentos.js')
HEAD = '/* Medicamentos: lista CMED/ANVISA completa, com tipo de receita e classe farmacológica (ATC/OMS) */\n'


def sa(s):
    return ''.join(c for c in unicodedata.normalize('NFD', s) if unicodedata.category(c) != 'Mn').lower()


# ---------- nome ----------
FORMA = re.compile(r'\s*\b(micronizad[oa]|(mono|di|tri|tetra|penta|hexa|hepta|sesqui|hemi(-?h?epta|-?penta)?)?-?h?idratad[oa]|anidr[oa]|propanodiol|butanodiol|2h2o)\b')
# grafia da planilha → grafia certa (componente inteiro, sem hidrato)
GRAFIA = {
    'acetil cisteína': 'acetilcisteína', 'n-acetil cisteína': 'acetilcisteína', 'fenilalamina': 'fenilalanina',
    'oxido de zinco': 'óxido de zinco', 'peroxido de benzoila': 'peróxido de benzoíla',
    'hidroxido de alumínio': 'hidróxido de alumínio', 'hidroxido de magnesio': 'hidróxido de magnésio',
    'acido acetilsalicilico': 'ácido acetilsalicílico', 'acido citrico': 'ácido cítrico',
    'pantotenato de calcio': 'pantotenato de cálcio', 'cefalotina sodica': 'cefalotina sódica',
    'cloridrato de lidocaina': 'cloridrato de lidocaína', 'vasopressina sintetica': 'vasopressina',
    'polissacarideo de haemophilus influenzae tipo b': 'polissacarídeo de haemophilus influenzae tipo b',
    'fungos de ar': 'fungos do ar', 'aspartato de l-arginina': 'aspartato de arginina',
    'fumarato de fomoterol': 'fumarato de formoterol', 'glicazida': 'gliclazida', 'gefitinib': 'gefitinibe',
    'gonadotrofina coriônica': 'gonadotropina coriônica', 'lauril sulfato de sódio': 'laurilsulfato de sódio',
    'messalazina': 'mesalazina', 'nifedipina': 'nifedipino', 'esomeprazol magnésio': 'esomeprazol magnésico',
    'carbonato cálcio': 'carbonato de cálcio', 'alendronato sódico': 'alendronato de sódio',
    'diclofenaco de potássio': 'diclofenaco potássico', 'diclofenaco de sódio': 'diclofenaco sódico',
    'micofenolato de sódio': 'micofenolato sódico', 'maleato de clorfenamina': 'maleato de clorfeniramina',
    'fator de von willebrand': 'fator von willebrand', 'condroitina sulfato de sódio': 'sulfato de condroitina',
    'cânfora (2-bornanona)': 'cânfora', 'cassia fistula l.': 'cassia fistula', 'passiflora incarnata l.': 'passiflora incarnata',
    'dextrana 70 (99m tc)': 'dextrana 70', 'policresuleno a 36%': 'policresuleno',
    'extrato seco de aesculus hippocastanum l.': 'aesculus hippocastanum l.',
    'extrato seco de valeriana officinalis l.': 'valeriana officinalis l.',
    'extrato seco de hypericum perforatum l': 'hypericum perforatum l.', 'hypericum perforatum': 'hypericum perforatum l.',
    'extrato de ginkgo biloba': 'ginkgo biloba l.', 'extrato de hedera helix (hera)': 'hedera helix l.',
    'hedera helix (hera)': 'hedera helix l.', 'fosfato de riboflavina': 'fosfato sódico de riboflavina',
    # 26/12/2026: mesma substância escrita de outro jeito dentro de associação, acento e letra trocada
    'mononitrato de tiamina': 'nitrato de tiamina', 'monofosfato de riboflavina sódica': 'fosfato sódico de riboflavina',
    'riboflavina fosfato de sódio': 'fosfato sódico de riboflavina', 'niacinamida': 'nicotinamida', 'fator x': 'fator x de coagulação',
    'fator xiii': 'fator xiii de coagulação', 'metronidazol benzoil': 'benzoilmetronidazol', 'hidroxicobalamina': 'hidroxocobalamina',
    'carboximaltose ferrica': 'carboximaltose férrica', 'cromoglicato de sodio': 'cromoglicato de sódio', 'nitrato de cerio': 'nitrato de cério',
    'saccharomyces cerevisae': 'saccharomyces cerevisiae', 'triglicerídeos cadeia média': 'triglicerídeos de cadeia média',
    'triglicerídios c10-18': 'triglicerídeos c10-18', 'antígenos bacterianas sob a forma de lisado': 'antígenos bacterianos sob a forma de lisado',
    'ácido ascórbico 90%': 'ácido ascórbico', 'cianocobalamina 0,1%': 'cianocobalamina', 'carbonato de cálcio 90%': 'carbonato de cálcio',
    'sorbitol 70 %': 'sorbitol', 'iodo povidona pvpi': 'iodopovidona', 'basiliximab': 'basiliximabe', 'eucaliptus globulus labill': 'eucalyptus globulus labill.',
    'silybum marianum (l.) gaertn': 'silybum marianum (l.) gaertn.', 'silimarina': 'silybum marianum (l.) gaertn.',
    'uncaria tomentosa (willd. ex roem. & schult.) dc. .': 'uncaria tomentosa (willd. ex roem. & schult.) dc.', 'cássia senna': 'senna alexandrina mill.',
    'cassia senna l.': 'senna alexandrina mill.', 'cassia angustifolia, vahl': 'senna alexandrina mill.',
    'maytenus ilicifolia mart.ex.reiss': 'maytenus ilicifolia mart. ex reiss.', 'verbena officinalis l': 'verbena officinalis l.',
    'extrato de aesculus hippocastanum (castanha-da-índia)': 'aesculus hippocastanum l.', 'extrato seco de passiflora': 'passiflora incarnata',
    'extrato da semente de glycine soja (soja)': 'glycine max (l.) merr.', 'plantago ovata phil.': 'plantago ovata forssk.',
    'harpagophytum procumbens (burch.) dc. ex meissn.': 'harpagophytum procumbens dc. ex meissn.',
    'rhamnus purshiana dc.': 'frangula purshiana (dc.) a. gray', 'sulfato ferroso dessecado': 'sulfato ferroso',
}
AGUA = {'água estéril para injeção', 'água para injetáveis', 'água para injetáveis qsp', 'água para injeção', 'água para injeção q.s.p.'}


def componentes(n):
    out = []
    for c in n.split(' + '):
        c = re.sub(r'\s*\(port[^)]*\)', '', c)
        c = re.sub(r'\s+', ' ', FORMA.sub('', c)).strip()
        c = GRAFIA.get(c, c)
        if c and c not in out:
            out.append(c)
    return out


def ordem(cs):
    return ' + '.join(sorted(cs, key=lambda c: (sa(c), c)))


VACINAS = [  # (marca, nome); só para nomes que são lista de antígenos
    ('PNEUMOVAX', 'vacina pneumocócica 23-valente (polissacarídica)'), ('PREVENAR 13', 'vacina pneumocócica 13-valente (conjugada)'),
    ('VAXNEUVANCE', 'vacina pneumocócica 15-valente (conjugada)'), ('PREVENAR® 20', 'vacina pneumocócica 20-valente (conjugada)'),
    ('SYNFLORIX', 'vacina pneumocócica 10-valente (conjugada)'), ('GARDASIL 9', 'vacina papilomavírus humano 9-valente (HPV)'),
    ('INFANRIX HEXA', 'vacina hexavalente acelular (DTPa, hepatite B, poliomielite e Hib)'),
    ('HEXAXIM', 'vacina hexavalente acelular (DTPa, hepatite B, poliomielite e Hib)'),
    ('INFANRIX PENTA', None), ('PENTAXIM', 'vacina pentavalente acelular (DTPa, poliomielite e Hib)'),
]


def nome_final(n, prods=(), cls=()):
    """Nome de exibição. prods: marcas; cls: classes (decidem os grupos de nutrição e diálise)."""
    cs = componentes(n)
    marcas = [sa(p[0]) for p in prods]
    c = sa(' / '.join(cls))
    if n in AGUA:
        return 'água para injeção'
    if n == 'arginina + ibuprofeno':  # mesmo Spidufen em 2 linhas da planilha
        return 'ibuprofeno arginina'
    if n == 'benzeno + mentol':  # erro da planilha: Otalgia/similares são fenol + mentol, 18,6 + 1,3 mg/mL (LMIP)
        return 'fenol + mentol'
    if n == 'citrato de orfenadrina' and prods and all('+' in a for p in prods for a in p[4]):  # planilha sem os outros 2 componentes
        return 'cafeína + citrato de orfenadrina + dipirona'
    if len(cs) > 1:
        cs = ['metionina' if x == 'metionina (11 c)' else x for x in cs]
    for m, v in VACINAS:
        if v and len(cs) > 5 and any(sa(m) in x for x in marcas):
            return v
    if len(cs) >= 9:
        if 'nefropatas' in c:
            return 'aminoácidos para nefropatas (nutrição parenteral)'
        if 'hepatopatas' in c:
            return 'aminoácidos para hepatopatas (nutrição parenteral)'
        if any('infant' in x or 'primene' in x for x in marcas):
            return 'aminoácidos pediátricos (nutrição parenteral)'
        if any('ketosteril' in x for x in marcas):
            return ordem(cs)
        if 'emulsoes lipidicas' in c or 'multilitro' in c:
            return 'nutrição parenteral (aminoácidos, glicose, eletrólitos, com ou sem lipídios)'
        if 'solucoes de aminoacidos' in c or 'solucoes aminoacidas' in c:
            return 'aminoácidos (nutrição parenteral)'
    if marcas and all('ringer' in x for x in marcas):
        return 'ringer com lactato' if any('lactat' in x for x in marcas) or any('lactato' in y for y in cs) else 'ringer simples'
    if len(cs) >= 3 and 'dialise peritoneal' in c:
        return 'solução para diálise peritoneal'
    if len(cs) >= 3 and ('hemodialise' in c or 'hemofiltracao' in c):
        return 'solução para hemodiálise ou hemofiltração'
    return ordem(cs)


# ---------- fabricante ----------
LAB = {
    'BLANVER FARMOQUIMICA E FARMACEUTICA S.A.': 'Blanver', 'EMS S/A': 'EMS', 'MERCK S/A': 'Merck',
    'MERCK SHARP & DOHME FARMACEUTICA LTDA.': 'MSD (Merck Sharp & Dohme)', 'LABORATORIOS PFIZER LTDA': 'Pfizer',
    'FUNDACAO OSWALDO CRUZ': 'Fiocruz', 'FUNDACAO ATAULPHO DE PAIVA': 'Fundação Ataulpho de Paiva',
    'FUNDAÇÃO EZEQUIEL DIAS - FUNED': 'Funed', 'FUNDAÇÃO PARA O REMÉDIO POPULAR - FURP': 'Furp',
    'FUNDAÇÃO BAIANA DE PESQ. CIENTIFICA E DESENV. TECNOLOGICO, FORNECIMENTO E DISTRIBUIÇÃO DE MEDICAMENTOS-BAHIAFARMA': 'Bahiafarma',
    'LABORATORIO FARMACEUTICO DO ESTADO DE PERNAMBUCO GOVERNADOR MIGUEL ARRAES S/A - LAFEPE': 'Lafepe',
    'INDÚSTRIA QUÍMICA DO ESTADO DE GOIÁS S/A - IQUEGO': 'Iquego', 'EMPRESA BRASILEIRA DE HEMODERIVADOS E BIOTECNOLOGIA': 'Hemobrás',
    'INSTITUTO BUTANTAN': 'Instituto Butantan', 'INSTITUTO DE TECNOLOGIA DO PARANA': 'Tecpar', 'COMANDO DO EXÉRCITO': 'Laboratório do Exército',
    'LABORATORIO QUIMICO FARMACEUTICO DA AERONAUTICA': 'Laboratório da Aeronáutica', 'LABORATÓRIO FARMACÊUTICO DA MARINHA': 'Laboratório da Marinha',
    'UNIVERSIDADE FEDERAL DO RIO GRANDE DO NORTE': 'UFRN (Nuplam)', 'INDÚSTRIA FARMACÊUTICA MELCON DO BRASIL S.A.': 'Melcon',
    'INSTITUTO BIOCHIMICO INDÚSTRIA FARMACÊUTICA LTDA': 'Instituto Biochimico', 'NOVA QUIMICA FARMACÊUTICA S/A': 'Nova Química',
    'UNIÃO QUÍMICA FARMACÊUTICA NACIONAL S/A': 'União Química', 'HYPOFARMA - INSTITUTO DE HYPODERMIA E FARMÁCIA LTDA': 'Hypofarma',
    'IMEC - INDÚSTRIA DE MEDICAMENTOS CUSTÓDIA LTDA': 'Imec', 'PRODUTOS ROCHE QUÍMICOS E FARMACÊUTICOS S.A.': 'Roche',
    'INNOVATIVE MEDICINES BRASIL SP DISTRIBUICAO DE MEDICAMENTOS LTDA': 'Innovative Medicines', 'JOHNSON & JOHNSON INDUSTRIAL LTDA.': 'Johnson & Johnson',
    'PROCTER & GAMBLE DO BRASIL LTDA': 'Procter & Gamble', 'MINÂNCORA & CIA LTDA': 'Minâncora', 'PRATI DONADUZZI & CIA LTDA': 'Prati-Donaduzzi',
    'LABORATORIOS B. BRAUN S/A': 'B. Braun', 'BRISTOL-MYERS SQUIBB FARMACÊUTICA LTDA': 'Bristol-Myers Squibb', 'AS ERVAS CURAM INDUSTRIA FARMACEUTICA LTDA': 'As Ervas Curam',
    'GE HEALTHCARE DO BRASIL COMERCIO E SERVICOS PARA EQUIPAMENTOS MEDICO-HOSPITALARES LTDA': 'GE Healthcare', 'CASA GRANADO LABORATÓRIOS, FARMÁCIAS E DROGARIAS S/A': 'Granado',
    'INFAN INDUSTRIA QUIMICA FARMACEUTICA NACIONAL S/A': 'Infan', 'BL INDÚSTRIA OTICA LTDA': 'Bausch + Lomb (BL)', 'S S WHITE ARTIGOS DENTARIOS S/A': 'SS White',
    'LABORATÓRIO DE EXTRATOS ALERGÊNICOS LTDA': 'Laboratório de Extratos Alergênicos', 'GERAIS, COMÉRCIO E IMPORTAÇÃO DE MATERIAIS E EQUIPAMENTOS MEDICOS LTDA': 'Gerais',
    'GRÜNENTHAL DO BRASIL FARMACÊUTICA LTDA.': 'Grünenthal', 'ACHÉ LABORATÓRIOS FARMACÊUTICOS S.A': 'Aché', 'PF CONSUMER HEALTHCARE BRAZIL IMPORTADORA E DISTRIBUIDORA DE MEDICAMENTOS LTDA': 'PF Consumer Healthcare',
    'LABORATÓRIO FARMACÊUTICO ELOFAR LTDA': 'Elofar', 'ABBVIE FARMACÊUTICA LTDA.': 'AbbVie', 'ASTRAZENECA DO BRASIL LTDA': 'AstraZeneca',
    'GMP-ORPHAN FARMACEUTICA DO BRASIL LTDA.': 'GMP-Orphan', 'BEONE MEDICINES BRASIL LTDA': 'BeOne Medicines', '1FARMA INDUSTRIA FARMACEUTICA LTDA': '1Farma',
    'LABORATÓRIOS OSÓRIO DE MORAES LTDA': 'Osório de Moraes', 'SPECIALTY PHARMA GOIAS LTDA': 'Specialty Pharma Goiás', 'TAKEDA PHARMA LTDA.': 'Takeda',
    'CIFARMA CIENTÍFICA FARMACÊUTICA LTDA': 'Cifarma', 'ASTELLAS FARMA BRASIL IMPORTAÇÃO E DISTRIBUIÇÃO DE MEDICAMENTOS LTDA.': 'Astellas',
    'BIOMARIN BRASIL FARMACÊUTICA LTDA': 'BioMarin', 'SUN FARMACÊUTICA DO BRASIL LTDA': 'Sun Farmacêutica', 'LABORATORIO TEUTO BRASILEIRO S/A': 'Teuto',
    'DR. REDDYS FARMACÊUTICA DO BRASIL LTDA': "Dr. Reddy's",
    'DKT DO BRASIL PRODUTOS DE USO PESSOAL LTDA': 'DKT', 'LABORATORIO QUIMICO FARMACEUTICO BERGAMO LTDA': 'Bergamo', 'GLAXOSMITHKLINE BRASIL LTDA': 'GSK (GlaxoSmithKline)',
    'BIOTEC BIOLOGICA INDÚSTRIA FARMACÊUTICA LTDA.': 'Biotec Biológica', 'OPEM REPRESENTAÇÃO IMPORTADORA EXPORTADORA E DISTRIBUIDORA LTDA': 'Opem', 'MASTERS SPECIALITY PHARMA LTDA': 'Masters Speciality',
    'CELLTRION HEALTHCARE DISTRIBUICAO DE PRODUTOS FARMACEUTICOS DOS BRASIL LTDA': 'Celltrion Healthcare', 'LABORATORIO SAUDE LTDA': 'Laboratório Saúde', 'LABORATORIO GLOBO SA': 'Globo',
    'PANAMERICAN MEDICAL SUPPLY SUPRIMENTOS MEDICOS LTDA': 'Panamerican Medical Supply', 'SANOFI MEDLEY FARMACÊUTICA LTDA.': 'Sanofi Medley', 'BIOLAB FARMA GENERICOS LTDA': 'Biolab Genéricos',
    'EQUILIBRIO COMERCIO DE PRODUTOS FARMACEUTICOS LTDA': 'Equilíbrio', 'ANTIBIÓTICOS DO BRASIL LTDA': 'Antibióticos do Brasil (ABL)', 'MAPPEL INDÚSTRIA DE EMBALAGENS S.A.': 'Mappel',
}
CORTE = (r'\s*[,(]|\s+-\s|\b(INDUSTRIAL?|IND|COM|COMERCI[OA]L?|PRODUTOS?|LTDA|LIMITADA|S\.?\s?A\.?|S/A|EPP|DO BRASIL|DA BRASIL|DOS BRASIL|BRASIL|BRAZIL|BR|FARMACEUTIC[OA]S?|QUIMIC[OA]S?|'
         r'FARMOQUIMICA E|LABORATORIOS?|IMPORTA\w*|DISTRIBU\w*|SERVICOS|BIOCIENCIAS|HOSPITALAR|PESQUISA|MEDICAMENTOS|IMAGING|IMAGEM|BIOTECNOLOGIA|BOTANICO|ALIMENTOS|COMPANHIA|PHARMACEUTICALS?|PHARMACEUTICA)(?=\W|$)')
SIGLAS = {'CSL', 'UCB', 'TRB', 'PTC', 'DLA', 'DFL', 'JP', 'MJM', 'MR', 'FBM', 'GMP', 'EMS', 'LEO', 'II'}

PRONTOS = set(LAB.values()) | SIGLAS


def lab(s):
    s = re.sub(r'\s+', ' ', s).strip()
    if s in LAB:
        return LAB[s]
    if s != s.upper() or s in PRONTOS:
        return s  # já arrumado
    u = sa(s).upper()
    t = re.sub(r'^LABORATORIOS?\s+', '', u)
    ini = len(u) - len(t)
    m = re.search(CORTE, t)
    fim = m.start() if m and m.start() > 2 else len(t)
    r = s[ini:ini + fim].strip(' .,-&')
    r = re.sub(r'\s+(DO|DA|DE|E)$', '', r)
    return ' '.join(w if w in SIGLAS else w.capitalize() if '-' not in w else '-'.join(x.capitalize() for x in w.split('-')) for w in r.split())


# ---------- receita ----------
S, ISM = 'Receita simples (sem retenção)', 'Isento ou receita simples'
L344, L360, LMIP = 'RDC 1.036/2026', 'IN 360/2025', 'IN 285/2024'
RCE = 'Receita de controle especial (2 vias)'
TERMO_C2 = 'Exige Termo de Consentimento Pós-Informação. Validade: 30 dias, para até 30 dias de tratamento (Portaria 344, art. 50).'
CID = 'A receita precisa trazer o CID (Lei 9.965/2000).'
RET = ['RET', 'Receita de antimicrobiano (2 vias, com retenção)', 'Validade: 10 dias.', L360]
MIP = ['MIP', 'Isento de prescrição', '', '']


def ism(isento, resto='Demais apresentações: receita simples.'):
    return ['ISM', ISM, 'Isento: ' + isento + '. ' + resto, LMIP]


RX = {
    # Portaria 344 (RDC 1.036/2026)
    'cloridrato de sibutramina': ['B2', 'Notificação de Receita B2 (azul)', 'Exige termo de responsabilidade do prescritor (RDC 50/2014).', 'B2'],
    'pomalidomida': ['C3', 'Notificação de Receita (mesma regra da lenalidomida)', 'Exige Termo de Responsabilidade e Esclarecimento. Validade: 20 dias, ou 7 dias em mulher com potencial de engravidar, para até 30 dias de tratamento (RDC 735/2022).', 'C3'],
    'cloridrato de proximetacaína': ['RCE', RCE, '', 'C1'],
    'valproato de sódio': ['RCE', RCE, '', 'C1'],
    'somapacitana': ['RCE', RCE, CID, 'C5'],
    'cloridrato de loperamida': ['S', S, 'Exceção da lista C1 (adendo 2): venda sob prescrição, sem retenção.', 'C1'],
    'cloridrato de tetracaína + isetionato de hexamidina': ['S', S, 'Exceção da lista C1 (adendo 5): uso otorrinolaringológico, sem retenção.', 'C1'],
    'papaver somniferum l.': ['RCE', RCE, 'Exceção da lista A1 (adendo 3): preparação com até 5 mg/mL de morfina.', 'A1'],
    'misoprostol': ['RCE', RCE, 'Compra e uso só em hospital cadastrado na vigilância sanitária.', 'C1'],
    'cloridrato de escetamina': ['B', 'Notificação de Receita B (azul)', 'Uso só em estabelecimento de saúde.', 'B1'],
    'testosterona': ['RCE', RCE, CID, 'C5'],
    'cloridrato de dextrobupivacaína + cloridrato de levobupivacaína': ['S', S, '', ''],
    # IN 360/2025
    'fusidato de sódio': RET,
    'ácido fusídico + furoato de mometasona': RET,
    'sulfato de neomicina + valerato de betametasona': RET,
    'clorfenesina + cloridrato de tetracaína + valerato de betametasona': RET,
    'colistimetato de sódio': ['S', S, 'Não está na lista da IN 360/2025: conferir a tarja da embalagem.', ''], 'rifaximina': ['S', S, 'Não está na lista da IN 360/2025: conferir a tarja da embalagem.', ''],
    'secnidazol': ['S', S, 'Não está na lista da IN 360/2025: conferir a tarja da embalagem.', ''], 'tinidazol': ['S', S, 'Não está na lista da IN 360/2025: conferir a tarja da embalagem.', ''],
    'cefdinir': ['S', S, 'Não está na lista da IN 360/2025, mas a CMED registra tarja vermelha com retenção: conferir a embalagem.', ''],
    'delafloxacino meglumina': ['S', S, 'Não está na lista da IN 360/2025, mas a CMED registra tarja vermelha com retenção: conferir a embalagem.', ''],
    'metronidazol': ['RET', RET[1], 'Validade: 10 dias. Isento: creme ou gel dermatológico até 7,5 mg/g (IN 285/2024).', L360],
    # tarja errada na planilha ou produto fora da LMIP com marca de tarja vermelha
    'zidovudina': ['S', S, '', ''], 'nitrato de isoconazol': ['S', S, '', ''],
    'hialuronato de sódio': ism('colírio até 2 mg/mL', 'Injeção intra-articular: receita simples.'),
    'benzocaína + borato de sódio + cloreto de cetilpiridínio': ['MIP', MIP[1], '', LMIP],
    # fitoterápicos da LMIP (Anexo II): a isenção depende da forma e da indicação
    **{k: ['ISM', ISM, 'Na lista de fitoterápicos isentos, conforme a parte da planta e a indicação. Conferir a tarja da embalagem.', LMIP] for k in (
        'hedera helix l.', 'glycine max (l.) merr.', 'pelargonium sidoides dc.', 'peumus boldus', 'polygala senega l.', 'matricaria recutita l.',
        'harpagophytum procumbens dc. ex meissn.', 'frangula purshiana (dc.) a. gray')},
    # xaropes de ciproeptadina com vitaminas: a tarja muda de uma marca para outra na planilha
    'ácido ascórbico + cloridrato de ciproeptadina + cloridrato de piridoxina + cloridrato de tiamina + fosfato sódico de riboflavina + nicotinamida':
        ['S', S, 'Fora da lista de isentos. Algumas marcas estão sem tarja na lista CMED: conferir a embalagem.', ''],
    # LMIP inteira na forma vendida
    'bacitracina zíncica + sulfato de neomicina': ['MIP', MIP[1], 'Pomada dermatológica na lista de isentos.', LMIP],
    'cloridrato de procaína + mentol + sulfato de neomicina + tartarato de bismuto e sódio': ['MIP', MIP[1], '', LMIP],
    'cloridrato de procaína + sulfato de neomicina + tartarato de bismuto e sódio': ['MIP', MIP[1], '', LMIP],
    'cafeína + paracetamol': ism('comprimido efervescente 500 + 65 mg', 'Comprimido revestido não tem item próprio na lista: conferir a tarja.'),
    'cafeína + dipirona + maleato de clorfeniramina': ['MIP', MIP[1], '', LMIP],
    'cafeína + citrato de orfenadrina + dipirona': ['MIP', MIP[1], '', LMIP],
    'cloreto de cetilpiridínio': ['MIP', MIP[1], '', LMIP], 'cloridrato de azelastina': ['MIP', MIP[1], '', LMIP],
    'cloridrato de fenilefrina + maleato de bronfeniramina': ['MIP', MIP[1], '', LMIP],
    'menaeptenona': ism('comprimido 180 mcg', 'Cápsula mole não tem item próprio na lista: conferir a tarja.'), 'nitrato de oxiconazol': ['MIP', MIP[1], '', LMIP],
    'sulfeto de selênio': ['MIP', MIP[1], '', LMIP], 'colagenase': ['MIP', MIP[1], '', LMIP],
    'polissulfato de mucopolissacarídeo': ['MIP', MIP[1], '', LMIP],
    'cloridrato de lidocaína + sulfato de hidroxiquinolina + tirotricina': ['RET', RET[1], 'Validade: 10 dias. Isento até 0,1 + 2 + 4 mg/mL (IN 285/2024): conferir a tarja.', L360],
    **{k: ['MIP', MIP[1], '', LMIP] for k in (
        'acetato de racealfatocoferol + alantoína + colecalciferol + palmitato de retinol', 'fenol + mentol', 'bisacodil + docusato de sódio',
        'bromidrato de dextrometorfano + guaifenesina', 'carbonato de cálcio + hidróxido de alumínio + hidróxido de magnésio', 'carbômer + sorbitol',
        'cloreto de benzetônio + cloridrato de lidocaína', 'cânfora + cloreto de benzalcônio + óxido de zinco', 'cânfora + levomentol',
        'cânfora + cloridrato de procaína + mentol + timol', 'dextrana + glicerol + hipromelose', 'hidroxiquinolina + trolamina',
        'hidróxido de alumínio + hidróxido de magnésio + oxetacaína', 'sulfato de hidroxiquinolina + tirotricina',
        'ácido acetilsalicílico + cafeína + hidróxido de alumínio + maleato de mepiramina', 'ácido bórico + ácido salicílico + enxofre + óxido de zinco')},
    # LMIP só em parte das formas
    'sulfato de neomicina': ['RET', 'Isento ou receita de antimicrobiano', 'Isento: pomada dermatológica 5 mg/g (IN 285/2024). Creme: receita de antimicrobiano, com retenção e validade de 10 dias.', L360],
    'dipirona': ism('comprimido até 1.000 mg, solução oral até 500 mg/mL e supositório 300 mg', 'Injetável: receita simples.'),
    'paracetamol': ism('comprimido até 750 mg e pó 100 mg/g', 'Injetável: receita simples. Gotas e suspensão não têm item próprio na lista: conferir a tarja.'),
    'ibuprofeno': ism('comprimido ou cápsula até 400 mg, suspensão até 200 mg/mL e liberação prolongada 600 mg'),
    'ácido acetilsalicílico': ism('comprimido até 500 mg para dor ou febre'),
    'omeprazol': ism('cápsula 20 mg'),
    'naproxeno': ism('comprimido até 500 mg'), 'naproxeno sódico': ism('comprimido até 550 mg'),
    'nimesulida': ism('gel 20 mg/g'), 'aceclofenaco': ism('creme 15 mg/g'),
    'acetilcisteína': ism('comprimido efervescente ou granulado até 600 mg, solução oral até 40 mg/mL e solução nasal 11,5 mg/mL'),
    'butilbrometo de escopolamina': ism('comprimido 10 mg e solução oral 10 mg/mL', 'Injetável: receita simples.'),
    'butilbrometo de escopolamina + dipirona': ism('comprimido 10 + 250 mg e solução oral 6,667 + 333,4 mg/mL', 'Injetável: receita simples.'),
    'cetoconazol': ism('creme 20 mg/g e xampu 20 mg/mL'),
    'ciclopirox': ism('esmalte 80 mg/g'), 'ciclopirox olamina': ism('creme e solução spray a 1%'),
    'cloridrato de epinastina': ism('comprimido até 20 mg e solução oral 2 mg/mL', 'Colírio: receita simples.'),
    'cloridrato de fexofenadina': ['MIP', MIP[1], '', LMIP],
    'cloridrato de terbinafina': ism('creme ou solução dermatológica 10 mg/g', 'Comprimido: receita simples.'),
    'clotrimazol': ['MIP', MIP[1], '', LMIP],
    'desloratadina': ism('comprimido revestido 5 mg e solução oral até 1,25 mg/mL', 'Comprimido orodispersível não tem item próprio na lista: conferir a tarja.'),
    'dicloridrato de levocetirizina': ism('comprimido revestido 5 mg e solução oral 5 mg/mL', 'Comprimido orodispersível não tem item próprio na lista: conferir a tarja.'),
    'dexpantenol': ism('pomada dermatológica 50 mg/g', 'Gel oftálmico: receita simples.'),
    'diclofenaco dietilamônio': ['MIP', MIP[1], '', LMIP],
    'diclofenaco sódico': ism('gel dermatológico 10 mg/g'),
    'maleato de dexclorfeniramina': ism('comprimido 2 mg ou liberação prolongada 6 mg, solução oral até 2,8 mg/mL e creme 10 mg/g'),
    'cloridrato de prometazina': ism('creme 20 mg/g', 'Comprimido e injetável: receita simples.'),
    'heparina sódica suína': ism('gel 200 U/g'),
    'dicloridrato de meclozina': ism('comprimido simples até 50 mg', 'Algumas marcas têm tarja vermelha: conferir a embalagem.'),
    'picossulfato de sódio': ['MIP', MIP[1], '', LMIP],
    'ácido cítrico + óxido de magnésio + picossulfato de sódio': ['S', S, '', ''],
    'cloreto de benzalcônio + cloridrato de lidocaína': ['S', S, 'Não está na lista de isentos (IN 285/2024): conferir a tarja da embalagem.', ''],
    'loxoprofeno sódico': ism('adesivo 100 mg', 'Comprimido: receita simples.'),
    'cloreto de sódio': ism('gel nasal 6 mg/g e solução nasal até 30 mg/mL', 'Injetável: receita simples.'),
    'cloridrato de benzidamina': ism('colutório 1,5 mg/mL, creme 5 mg/g e pastilha até 3,15 mg', 'Pó e solução ginecológica: receita simples. Estas formas são exceção da lista C1 (adendo 7), sem retenção.'),
}
# ---------- apresentação: abreviação fora do padrão da planilha ----------
APR = [(r'P[OÓ] P/ SUSP? ORAL\b', 'PO SUS OR'), (r'\bSUSP\b', 'SUS'), (r'UI\.I\.', 'UI'), (r'MG\.ML\b', 'MG/ML'), (r'(?<=\d)\.(?=\d{1,2}(?!\d))', ','), (r'(\d),0+(?=\s|$)', r'\1'), (r'(?<=\d)(MG|MCG|ML|G|UI)(?=[ /])', r' \1'),
       (r'\bP/ ?INALA[CÇ][AÃ]O\b', 'INAL'), (r'\bEFERV\b', 'EFEV'), (r'\bINFU\b', 'INFUS'), (r'\bP[ÓO] LI[ÓO]F\b', 'PO LIOF'),
       (r'\bIVI T\b', 'IVIT'), (r'\bESMALTE\b', 'ESM'), (r'\bRETAL\b', 'RET'),
       (r' ?PCC\b', '%'), (r'(MG/G)(CREM)', r'\1 \2'), (r'\bELIXIR\b', 'ELX'), (r'\bSHAMPOO\b', 'SHAMP'), (r'\bCREME\b', 'CREM'), (r'\bLO[CÇ](ÃO)?(?!\w)', 'LOC'),
       (r'\bSOL\. INJ\.', 'SOL INJ'), (r'\bINJET[AÁ]VEL\b', 'INJ'), (r'\bLI[OÓ]FIL(IZAD)?O\b', 'LIOF'), (r'\bP[OÓ] LIOF\b', 'PO LIOF'), (r'\bBUCAL\b', 'BUC'),
       (r'\bCAPS? GEL (MOLE|DURA?)\b', lambda m: 'CAP ' + ('MOLE' if m[1] == 'MOLE' else 'DURA')), (r'\bCAP DUR\b', 'CAP DURA'), (r'\bSOL OF$', 'SOL OFT'), (r'\bINJFUS\b', 'INFUS'),
       (r'\bTRANSD TRANS\b', 'TRANSD'), (r'\bADES TRANS\b', 'ADES TRANSD'), (r'\bMCG/DOS\b', 'MCG/DOSE'), (r'\bMCG PUFF\b', 'MCG/DOSE'), (r'\bP/ ?NEBUL\b', 'INAL'),
       (r'(\s(DISPLAY|EST( PLAST)?|PACK|SPY|DUPLA CAM|RETARDCT|\(MONODOSE\)|PT PLAS( OPC)? X [\d ]+G|(50 )?CARPULES .*|X (TUBO .*|1 DOSE)|SEM A[CÇ]UCAR))+$', ''), (r'\bDOSIF\b', ''),
       (r'\b(SOL|PO) HD\b.*$', r'\1 HD'), (r'\bBOLSA PL[AÁ]STICA\b.*$|\bBOMBO\b.*$|\bPLAS TRANSL?\b.*$', ''), (r'\bEMUL\b', 'EMU'), (r'\bSOL GIN\b', 'SOL GINEC'), (r'\bOTOL\b', 'OTO'), (r'\bGL TOP\b', 'GEL TOP'), (r'\bSTT\b', 'ADES TRANSD'), (r' SBR .*$', ''), (r'\bINJ CARP\b[ +]*$', 'INJ'),
       (r'\bAP C/ ?MICROG\b', 'MICROGRAN LIB PROL'), (r'\b(C/ ?)?(MCGRAN|MGRAN|MICROG)( LIB)? (RETARD|RET)\b', 'MICROGRAN LIB RETARD'), (r'\bC/ ?(MCGRAN|MGRAN|MICROG) AP\b', 'MICROGRAN LIB PROL'),
       (r'\b(C/ ?)?(MCGRAN|MGRAN|MICROG)\b', 'MICROGRAN'), (r'\bDESINT GRAD\b', 'DESGRAD'), (r'\bSOL IRRIG UROLOG\b', 'SOL IRR UROL'), (r'\bSOL DIA PER\b', 'SOL DP'), (r' {2,}', ' '),
       # 26/12/2026: "LIB RET" no fim é retard (saía "retal"), erro de digitação, sobra de embalagem e espaço faltando
       (r'\bLIB RET$', 'LIB RETARD'), (r'\bCOM VER$|\bCOMREV\b', 'COM REV'), (r'\bGELE\b', 'GEL'), (r'\b(SUS|SOL|EMU) (OC|OCU)\b', r'\1 OFT'), (r'\)(?=(MG|MCG|G|ML|UI|MEQ)\b)', ') '), (r'\s+\)', ')'),
       (r'(?<=\d) (?=\d{3}(?!\d)[\d ]*UI)', '.'), (r'\b(\d+) KUI\b', r'\1.000 UI'), (r'(?<=\d)MCL\b', ' MCL'), (r'(?<=\d)\*', ''), (r'/JATO DOSE\b', '/DOSE'), (r'\bDOSE IMU\b', 'DOSE'),
       # INF depois de solução é infusão ("solução infantil" no AmBisome); INF de xarope é infantil
       (r'\b(SOL|DIL) INF\b', r'\1 INFUS'), (r'\bCOM RV\b', 'COM REV'), (r'\bCOM (GT|CL)$', 'COM'), (r'\bCAP AP$', 'CAP LIB PROL'), (r'\b(COM(?: REV| MAST| EFEV)?|CAP(?: DURA| MOLE)?|DRG) OR$', r'\1'), (r'\bCOM REV CAP DURA\b', 'CAP DURA'), (r'(?<=MG )CM$', 'COM'), (r' CT\d+$', ''), (r'\bREV\.$', 'REV'),
       (r'\b(COM REV|COM|CAP) RETARD$', r'\1 LIB RETARD'), (r'\bINJ/IM IV\b', 'INJ IM/IV'), (r'\bSOL DERM AER\b', 'SOL AER DERM'), (r'\s+FILME PLAS\b.*$', ''), (r'\bIV ENVOL\b', 'IV'), (r'\bPAS CART\b', 'PAS'), (r'\bMG ML EMU OR( BCO)?\b', 'MG/ML EMU OR'), (r'\bPO ENCAP P/ ?INAL\b|\bPO ENCAP INAL\b', 'CAP PO INAL'), (r'\(REPETABS\)', 'REPETABS'),
       (r'\bMCG CM2 CUR\b', 'MCG/CM2 CUR'), (r'\bLIOF ORODISP\b', 'LIOFI ORODISP'), (r'^\(([\d ,+]+)\) COM\b', r'(\1) MG COM'), (r'\b(COM(?: REV)?) X \d+(?= ?\+)', r'\1'), (r'^\((\d[^()]*\b(?:COM|CAP|DRG)\b[^()]*)\)$', r'\1'),
       (r'(?<=\d), (?=\d)', ','), (r'(?<=\d) ,(?=\d)', ','), (r'(?<=[A-Z]) ?/ ?(?=(ML|G|MG|DOSE|INAL|CM2|\d+(,\d+)? ?(ML|MCL|G))\b)', '/'), (r'(?<=\d)M/G\b', ' MG/G'),
       (r'^(\d[\d,. ]*(?: ?\+ ?\d[\d,. ]*)+) (?=(COM|CAP|DRG)\b)', r'(\1) MG '), (r'^\(([\d,. ]+ (?:MG|MCG|UI|U)(?: ?\+ ?[\d,. ]+ (?:MG|MCG|UI|U))+)\) ?/ ?(ML|G)\b', lambda m: ' + '.join(x.strip() + '/' + m[2] for x in m[1].split('+'))),
       (r'(?<=\d) UL\b', ' UI'), (r'(?<=MG/ML) MG\b', ''), (r'(?<=\d MCG) DOSE\b', '/DOSE'), (r'\bPO P (?=SOL)', 'PO '), (r'(\+ \d+) (?=COM REV$)', r'\1 MG '),
       (r'^([\d,]+ MG) DEPOT$', r'\1 IMPL DEPOT'), (r'\) MG/COM (?=COM)', ') MG '),
       (r'\b0\.(?=\d{3}(?!\d))', '0,'), (r'(?<=\d)\.(?=\d{3} ?G\b)', ',')]  # 17.602 G é 17,602 g: grama não chega a milhar
# texto final do que não tem forma farmacêutica escrita do jeito comum (10E6 na planilha = 10^6)
APRES_FIXA = {
    '1 A 2 X 10E6 CELS T': '1 a 2 milhões de células T', 'MAX 1 X 10E8 CELS T CART SUS INJ IV CASSETE ALU I': 'até 100 milhões de células T, suspensão injetável IV',
    'MÁX DE 2 X 10E8 CEL': 'até 200 milhões de células T', 'MÁX DE 1 X 10E8 CEL': 'até 100 milhões de células T', '1,2 X 10E6 A 6 X 10E8 CEL EM': '1,2 a 600 milhões de células T',
    '1,3 X 10E13 GV/ML SOL INFUS': '13 trilhões de genomas vetoriais/mL, solução para infusão',
    **{x: '20 trilhões de genomas vetoriais/mL, suspensão injetável' for x in ('2 X 10E13 GV/ML SUS INJ', '2,0X10E13 GV/ML SUS INJ', '2X10E13 GV/ML SUS INJ')}, '(4 X 10E 2,5 - 4,1 UFP) PO LIOF SOL INJ SC': 'PO LIOF SOL INJ SC',
    '1 X 10^6 END/ML SUS OR': '1 milhão de endósporos/mL, suspensão oral', '5X10E12GV/ML SOL': '5 trilhões de genomas vetoriais/mL, solução', '10E3 TCID50 PO LIOF SOL INJ': '1.000 TCID50, pó liofilizado para solução injetável',
    '(1 G PO SOL INFUS + 9 MG/ML SOL INFUS) IV': '1 g, pó para solução para infusão IV, com diluente (cloreto de sódio 9 mg/mL)',
    '(500 MG PO SOL INFUS + 9 MG/ML SOL INFUS) IV': '500 mg, pó para solução para infusão IV, com diluente (cloreto de sódio 9 mg/mL)',
    '(400 MG PO LIOF SOL INFUS + 9 MG/ML SOL INFUS) IV': '400 mg, pó liofilizado para solução para infusão IV, com diluente (cloreto de sódio 9 mg/mL)',
    'SOL AA + SOL GLIC + EMU LIP INFUS IV': 'Solução de aminoácidos, solução de glicose e emulsão lipídica para infusão IV', 'SOL AA + SOL GLIC + EMU LIP INFUS': 'Solução de aminoácidos, solução de glicose e emulsão lipídica para infusão IV',
    'SOL AA + SOL GLIC INFUS IV': 'Solução de aminoácidos e solução de glicose para infusão IV', '200 MG PO PREP EXTEMP': '200 mg, pó para preparação extemporânea', '(PO SOL + SOL) OR': 'Pó para solução e solução oral',
    'KIT': 'Kit', 'KIT C/ PO LIOF': 'Kit com pó liofilizado', '25 MG PO LIOF INJ C GAS 8µL / ML': '25 mg, pó liofilizado injetável com gás (8 mcL/mL)',
    **{f'400000 {x} INJ': '400.000 UI, injetável' for x in ('U', 'UI')}, '400 + 50 MG/COM': '400 MG + 50 MG COM',
    **{f'(9.532 + 1.049 + 3.039 + 12,5){x} COM REV': '(9,532 + 1,049 + 3,039 + 12,5) MG COM REV' for x in (' MG/COM', 'MG/COM', ' MG')},  # Comple B: ponto no lugar da vírgula (bula)
}


def em_mg(m):
    """0,2 G/ML → 200 MG/ML: dose menor que 1 g fica em mg, como nas outras marcas."""
    v = round(float('0.' + m[1]) * 1000, 4)
    return ('%g' % v).replace('.', ',') + ' MG'


def apres(a):
    if a in APRES_FIXA:
        return APRES_FIXA[a]
    a = re.sub(r'(?<=\d) %', '%', a)
    if not re.search(r'(?<![\d,])[1-9]\d*(,\d+)? ?G(?![A-Z])', a):  # 4 G + 0,5 G fica como está
        a = re.sub(r'(?<![\d,])0,(\d+) ?G(?![A-Z])', em_mg, a)
    for x, y in APR * 2:  # 2 voltas: separar a unidade pode liberar outra troca
        a = re.sub(x, y, a)
    a = re.sub(r'\(([\d +]+)\)(?= ?UI)', lambda m: '(' + re.sub(r'\d{4,}', lambda n: f'{int(n[0]):,}'.replace(',', '.'), m[1]) + ')', a)
    a = a.strip(' +') or a
    return APRES_FIXA.get(a, a)


# ---------- isentos: fonte da isenção ----------
SEMTARJA = 'Sem tarja na lista CMED e sem item próprio na lista de isentos. Conferir a embalagem.'


def chave_mip(s):
    cs = []
    for c in sa(s).split(' + '):
        c = re.sub(r' (l\.|mart\.|mill\.|dc\.|spreng\.|phil\.|forssk\.|roscoe|aiton|c\. a\. mey\.|gand\.|ex meissn\.|ex reiss)( .*)?$', '', c)
        c = re.sub(r'( mart\.ex\.reiss|, vahl)$|\((l\.|dc\.|lam\.)\).*$', '', c)
        cs.append(c.strip())
    return '+'.join(sorted(cs))


def isentos():
    j = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'testes', 'receita_listas.json'), encoding='utf8'))
    return {chave_mip(x) for k in ('LMIP1', 'LMIP2') for x in j[k].split('; ')}


# Validade de 30 dias e quantidade por receita (dias de tratamento), lidas no texto em vigor em 25/12/2026:
# A: 30 (Portaria 344, arts. 41 e 43); B: 60 (arts. 45 e 46); C1, C5 e adendos: 60 (arts. 52, 59 e 60; Portaria 6/1999, arts. 84 e 87);
# antiparkinsoniano e anticonvulsivante em controle especial: 6 meses (art. 59, parágrafo único); sibutramina: 60 (RDC 50/2014, art. 5º);
# fenfluramina: 6 meses (RDC 1.017/2026). 'M': parte das apresentações é controle especial (60) e parte é Notificação A (30).
SEIS = re.compile(r'antiepil|anticonvuls|antiparkinson', re.I)
SEIS_N = {'gabapentina', 'pregabalina'}  # a classe é "Gabapentinoides", mas têm ação anticonvulsivante


def limite(n, cls, prods, rx):
    """0 = sem limite na tela: só hospital (receita própria do estabelecimento, arts. 51 e 56) ou regra própria no texto."""
    if rx[0] not in ('A', 'B', 'B2', 'RCE', 'RCE/A') or 'só em' in rx[2]:
        return 0
    ap = [a for p in prods for a in p[4]]
    if all(p[3] for p in prods) and (all(re.search(r'INJ|INFUS', a) for a in ap) or 'Anestésicos gerais' in cls[0]):
        return 0
    if n == 'cloridrato de fenfluramina':
        return 180
    if rx[0] == 'RCE/A' or 'ou controle especial' in rx[1]:
        return 'M'
    if rx[0] == 'A':
        return 30
    return 180 if rx[0] == 'RCE' and (n in SEIS_N or any(SEIS.search(c) for c in cls)) else 60


def receita(n, rx, lm):
    rx = RX.get(n, rx)
    if not rx:
        return rx
    rx = list(rx)
    if rx[0] == 'MIP' and not rx[3]:
        if chave_mip(n) in lm:
            rx[2], rx[3] = '', LMIP
        elif not rx[2]:
            rx[2] = SEMTARJA
    if n == 'talidomida':
        rx[2] = 'Exige termo de responsabilidade. Validade: 20 dias, para até 30 dias de tratamento (RDC 11/2011).'
    if n == 'cloridrato de fenfluramina':
        rx[2] = rx[2].replace(' Tratamento de até 180 dias por prescrição.', '')
    if n == 'lenalidomida':
        rx[2] = rx[2].replace('engravidar (RDC 735', 'engravidar, para até 30 dias de tratamento (RDC 735')
    if rx[0] == 'RCE' and rx[3] == 'C5' and not rx[2]:
        rx[2] = CID
    if rx[0] == 'C2' and 'Especial' in rx[1]:
        rx[2] = TERMO_C2 if n != 'tretinoína' else 'Cápsula: ' + TERMO_C2[0].lower() + TERMO_C2[1:] + ' Uso tópico: receita simples.'
    if rx[0] == 'C2' and rx[1] == 'Receita simples':
        rx[1] = S
    return rx


# ---------- marca: sem ® e com um jeito só de escrever o hífen ("FURP- DIPIRONA" e "FURP-DIPIRONA" → "FURP - DIPIRONA") ----------
LAB_ANTES = r'^(FURP|LQFEX|IQUEGO|FARMANGUINHOS|LAFEPE|LAQFA|LFM|FUNED|ISOFARMA|FARMACE(?: CPHD)?|CPHD|INSTITUTO BUTANTAN)\s*-\s*(?=[A-ZÀ-Ú])'
LAB_DEPOIS = r'\s+-\s+(HALEX ISTAR|BAXTER|FARMACE)$'
ACENTO = dict(x.split(':') for x in ('AGUA:ÁGUA ANTIBOTULINICO:ANTIBOTULÍNICO ANTIDIFTERICO:ANTIDIFTÉRICO CALCIO:CÁLCIO CRONOBE:CRONOBÊ FENITOINA:FENITOÍNA FISIOLOGICA:FISIOLÓGICA INDIA:ÍNDIA '
         'INJETAVÉIS:INJETÁVEIS MAGNESIO:MAGNÉSIO NEOCAINA:NEOCAÍNA PAPILOMAVIRUS:PAPILOMAVÍRUS PERTUSIS:PERTUSSIS PILULAS:PÍLULAS POTASSICA:POTÁSSICA POTASSIO:POTÁSSIO PROCAINA:PROCAÍNA SODICA:SÓDICA '
         'SODIO:SÓDIO SOLUCAO:SOLUÇÃO SOLUCÃO:SOLUÇÃO TETANO:TÉTANO ZINCICA:ZÍNCICA HEPTAHIDRATADO:HEPTAIDRATADO').split())


def limpa(b):
    b = re.sub(r'\s+', ' ', b.replace('®', ' ').replace('’', "'").replace('–', '-')).strip()
    b = re.sub(r'[A-ZÀ-Ú]+', lambda m: ACENTO.get(m[0], m[0]), re.sub(r'(?<=[A-Z]{3})\(', ' (', b))
    b = re.sub(r'\(\s+', '(', re.sub(r'\s+\)', ')', re.sub(r'\s+(?=\+\+)', '', b)))
    if re.search(LAB_ANTES, b):
        return re.sub(LAB_ANTES, r'\1 - ', b)
    return b if re.search(LAB_DEPOIS, b) else re.sub(r'\s+-\s*|\s*-\s+', '-', b)


# ---------- referência: Lista de Medicamentos de Referência da Anvisa, não o tipo "Novo" da CMED ----------
def referencias():
    j = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'referencia.json'), encoding='utf8'))
    return {' | '.join(map(limpa, x.split(' | '))) for x in j['marcas'] + j['nomes']}


# classe da planilha que só repete o nome do remédio: sai se houver outra, ou vira o grupo
CLASSE_REPETE = {'Metildopa', 'Lítio', 'Glucagon', 'Estreptomicinas', 'Sulfato protamina', 'Fibrinogênio', 'Fator VIII', 'Fator XIII', 'Imunoglobulina tetânica', 'Imunoglobulina hepatite'}
CLASSE_GRUPO = {'Fator VIII': 'Fatores de coagulação', 'Fator XIII': 'Fatores de coagulação', 'Fibrinogênio': 'Fatores de coagulação',
                'Imunoglobulina tetânica': 'Imunoglobulinas específicas', 'Imunoglobulina hepatite': 'Imunoglobulinas específicas'}


def classes(cls):
    r = [c for c in cls if c not in CLASSE_REPETE]
    for c in cls:
        if c in CLASSE_GRUPO and not r:
            r.append(CLASSE_GRUPO[c])
    return r or cls


def com_limite(n, cls, prods, rx):
    if not rx:
        return rx
    v = limite(n, cls, prods, rx)
    return rx[:4] + ([v] if v else [])


PRIOR = ['A', 'RCE/A', 'B', 'B2', 'C2', 'C3', 'RCE', 'RET', 'S', 'ISM', 'MIP']


# Associação que a planilha registra com um princípio ativo só (25/12/2026): (nome na planilha, marca) -> nome certo.
# Destino = mesma marca ou mesma dose em outra linha da própria planilha; Daivobet, Dermotil Fusid e Betnovate N, pela bula.
MOVER = {
    ('paracetamol', 'PARACETAMOL + FOSFATO DE CODEINA'): 'fosfato de codeína + paracetamol',
    ('amoxicilina', 'CLAVULIN'): 'amoxicilina + clavulanato de potássio',
    ('acido clavulanico + amoxicilina + clavulanato de potassio', 'CLAVULIN'): 'amoxicilina + clavulanato de potássio',
    ('butilbrometo de escopolamina', 'ESPASLIT DUO'): 'butilbrometo de escopolamina + paracetamol',
    ('butilbrometo de escopolamina', 'HIOARISTON'): 'butilbrometo de escopolamina + dipirona',
    ('carbonato de calcio', 'GASTROL'): 'carbonato de cálcio + hidróxido de alumínio + hidróxido de magnésio',
    ('cetoconazol', 'TRICORTID'): 'cetoconazol + dipropionato de betametasona + sulfato de neomicina',
    ('citrato de cafeina', 'DORIL'): 'ácido acetilsalicílico + cafeína',
    ('citrato de potassio', 'HIDRALYTE'): 'citrato de potássio + citrato de sódio + cloreto de sódio + glicose',
    ('cloreto de benzalconio', 'BIO - VAGIN'): 'benzoilmetronidazol + cloreto de benzalcônio + nistatina',
    ('cloridrato de bupivacaina', 'CLORIDRATO DE BUPIVACAINA HIPERBARICA'): 'cloridrato de bupivacaína + glicose',
    ('cloridrato de bupivacaina', 'HYPOBUP H'): 'cloridrato de bupivacaína + glicose',
    ('cloridrato de fenilefrina', 'GRIPALCE'): 'cloridrato de fenilefrina + maleato de clorfeniramina + paracetamol',
    ('cloridrato de fenilefrina', 'RESFRILIV'): 'cloridrato de fenilefrina + maleato de clorfeniramina + paracetamol',
    ('cloridrato de fenilefrina', 'NEOLEFRIN'): 'cloridrato de fenilefrina + maleato de carbinoxamina + paracetamol',
    ('cloridrato de prometazina', 'LISADOR'): 'cloridrato de adifenina + cloridrato de prometazina + dipirona',
    ('dexametasona', 'DEXAMETASONA + SULFATO DE NEOMICINA + SULFATO DE POLIMIXINA B'): 'dexametasona + sulfato de neomicina + sulfato de polimixina b',
    ('dipirona', 'CAFILISADOR'): 'cafeína + dipirona',
    ('dipropionato de betametasona', 'DAIVOBET'): 'calcipotriol + dipropionato de betametasona',
    ('etinilestradiol', 'DALYNE'): 'drospirenona + etinilestradiol',
    ('etinilestradiol', 'DROSPIRENONA + ETINILESTRADIOL'): 'drospirenona + etinilestradiol',
    ('etinilestradiol', 'LYDIAN'): 'acetato de ciproterona + etinilestradiol',
    ('fator von willebrand', 'HAEMATE P'): 'fator viii de coagulação + fator von willebrand',
    ('furoato de mometasona', 'DERMOTIL FUSID'): 'ácido fusídico + furoato de mometasona',
    ('glicose', 'GLICOFISIOLOGICO'): 'cloreto de sódio + glicose',
    ('ion citrato', 'STOMALIV'): 'ácido cítrico + bicarbonato de sódio + carbonato de sódio',
    # bulas lidas em 26/12/2026: Topcoid, Kuramed e Neonazol; Gelo-Bio tem a mesma dose do Aliviol
    ('salicilato de metila', 'GELO-BIO'): 'cânfora + mentol + salicilato de metila',
    ('cloreto de benzalconio', 'KURAMED'): 'cloreto de benzalcônio + cloridrato de lidocaína',
    ('cloreto de benzalconio', 'NEONAZOL'): 'cloridrato de nafazolina',
    ('picossulfato de sodio', 'PICOPREP'): 'ácido cítrico + óxido de magnésio + picossulfato de sódio',
    ('oleo de soja', 'LIPOFUNDIN'): 'óleo de soja + triglicerídeos de cadeia média',
    ('fosfato sodico de riboflavina', 'BERITIN BC'): 'ácido ascórbico + cloridrato de ciproeptadina + cloridrato de piridoxina + cloridrato de tiamina + fosfato sódico de riboflavina + nicotinamida',
    ('maleato de dexclorfeniramina', 'POLARATUSS'): 'guaifenesina + maleato de dexclorfeniramina + sulfato de pseudoefedrina',
    ('maleato de feniramina', 'OCUTIL'): 'cloridrato de nafazolina + maleato de feniramina',
    ('maleato acido de timolol', 'LATANOPROSTA + MALEATO DE TIMOLOL'): 'latanoprosta + maleato de timolol',
    ('maleato acido de timolol', 'XALANOFT'): 'latanoprosta + maleato de timolol',
    ('montelucaste de sodio', 'LEVOLUKAST'): 'dicloridrato de levocetirizina + montelucaste de sódio',
    ('sulfato de glicosamina cloreto de sodio', 'CONDROFLEX'): 'sulfato de condroitina + sulfato de glicosamina',
    ('sulfato de zinco', 'COLIRIO NEO BRASIL'): 'cloridrato de nafazolina + sulfato de zinco',
    ('sulfato de zinco', 'COLIRIO GEOLAB'): 'cloridrato de nafazolina + sulfato de zinco',
    ('valerato de betametasona', 'BETNOVATE N'): 'sulfato de neomicina + valerato de betametasona',
    ('valsartana', 'BRASART BCC'): 'besilato de anlodipino + valsartana',
    ('acido folico', 'NEUTROFER FOLICO'): 'ácido fólico + bisglicinato ferroso',
    ('oleo de soja', 'LIPOVENOS MCT'): 'lecitina de ovo + óleo de soja + triglicerídeos de cadeia média',
    ('sulbactam sodico', 'AMPICILINA SODICA + SULBACTAM SODICO'): 'ampicilina sódica + sulbactam sódico',
    ('piperacilina sodica', 'PIPERACILINA SODICA+TAZOBACTAM SODICO'): 'piperacilina sódica + tazobactam sódico',
}


# Produto na linha errada da planilha, qualquer que seja a dose (25/12/2026). Destino: nome do próprio genérico, mesma marca
# e dose em outra linha, ou a bula (Olig-Trat e Cystex, que têm 4 componentes e a planilha só lista 3).
TROCAR = {
    # princípio ativo do cadastro da Anvisa (DADOS_ABERTOS_MEDICAMENTOS, cruzado pelo número de registro em 26/12/2026); Vitacid Plus, Colpatrin e Cobapetit também lidos na bula
    ('taurina', 'SMOFKABIVEN LIVRE DE ELETRÓLITOS'): 'nutrição parenteral (aminoácidos, glicose, eletrólitos, com ou sem lipídios)',
    ('fluclorolona acetonida + hidroquinona + tretinoina', 'VITACID PLUS'): 'fluocinolona acetonida + hidroquinona + tretinoína',
    ('fator von willebrand', 'ALPHANATE'): 'fator VIII de coagulação + fator von Willebrand', ('benzoilmetronidazol + nistatina', 'COLPATRIN'): 'metronidazol + nistatina',
    ('cloridrato de ciproeptadina', 'COBAPETIT'): 'cloridrato de ciproeptadina + cobamamida',
    ('cloridrato de ciproeptadina', 'APETIVAN BC'): 'ácido ascórbico + cloridrato de ciproeptadina + cloridrato de piridoxina + cloridrato de tiamina + fosfato sódico de riboflavina + nicotinamida',
    **{(x, 'REHIDRAZOL'): 'citrato de sódio + cloreto de potássio + cloreto de sódio + glicose' for x in ('citrato de potassio + cloreto de sodio + glicose', 'cloreto de potassio + cloreto de sodio + glicose')},
    ('mentol cristal + poliacrilamidometil benzilideno canfora + salicilato de metila', 'MASSAGEOL'): 'cânfora + mentol + salicilato de metila',
    ('salicilato de metila', 'GELOL'): 'cânfora + mentol + salicilato de metila',  # os dois lidos na bula: 52,5 + 44,4 + 20 mg/g na pomada
    # pela bula (26/12/2026): Lide e Lidextrin são o complexo com betaciclodextrina (400 mg = 100 mg de nimesulida); Silglós é sulfadiazina de prata
    **{('nimesulida', x): 'nimesulida betaciclodextrina' for x in ('LIDE', 'LIDEXTRIN')}, ('sulfadiazina', 'SILGLÓS'): 'sulfadiazina de prata',
    ('metildigoxina', 'DIGOXINA'): 'digoxina',
    ('diclofenaco', 'DICLOFENACO RESINATO'): 'resinato de diclofenaco',
    ('diclofenaco potassico', 'DICLOFENACO RESINATO'): 'resinato de diclofenaco',
    ('nimesulida', 'NIMESULIDA BETACICLODEXTRINA'): 'nimesulida betaciclodextrina',
    ('ciclopirox', 'CICLOPIROX OLAMINA'): 'ciclopirox olamina',
    ('acido acetilsalicilico + dipropionato de betametasona', 'DIPROPIONATO DE BETAMETASONA + ACIDO SALICILICO'): 'ácido salicílico + dipropionato de betametasona',
    ('fluocinolona acetonida + sulfato de neomicina', 'ELOTIN'): 'cloridrato de lidocaína + fluocinolona acetonida + sulfato de neomicina + sulfato de polimixina b',
    ('sulfato de gentamicina + valerato de betametasona', 'QUADRINEO'): 'clioquinol + sulfato de gentamicina + tolnaftato + valerato de betametasona',
    ('carisoprodol + cianocobalamina + cloridrato de piridoxina + cloridrato de tiamina', 'MIONEVRIX'): 'carisoprodol + cianocobalamina + cloridrato de piridoxina + cloridrato de tiamina + dipirona',
    ('cianocobalamina + cloridrato de piridoxina', 'NEVRIX'): 'cianocobalamina + cloridrato de piridoxina + nitrato de tiamina',
    ('acido folico + cianocobalamina', 'VI - FERRIN'): 'ácido fólico + cianocobalamina + ferro quelato',
    ('cloreto cromico + sulfato cuprico + sulfato de zinco', 'OLIG-TRAT'): 'cloreto crômico + sulfato cúprico + sulfato de manganês + sulfato de zinco',
    ('cloreto de metiltioninio + cloridrato de acriflavina + metenamina', 'CYSTEX'): 'atropa belladonna + cloreto de metiltionínio + cloridrato de acriflavina + metenamina',
    ('pantoprazol magnesico + pantoprazol sodico', 'PANTOPRAZOL MAGNESICO DI-HIDRATADO'): 'pantoprazol magnésico',
    ('cloreto de potassio', 'SOLUCAO DE RINGER COM LACTATO DE SODIO'): 'ringer com lactato',
    ('cloreto de magnesio', 'CPHD - CONCENTRADO ACIDO PARA HEMODIALISE SEM GLICOSE'): 'solução para hemodiálise ou hemofiltração',
    ('cloreto de magnesio', 'FARMACE CPHD - FRACAO ACIDA COM CALCIO 2,5 MEQ/L'): 'solução para hemodiálise ou hemofiltração',
    ('glicose', 'PERITOSTERIL'): 'solução para diálise peritoneal',
    ('leucina', 'NUTRIFLEX LIPID'): 'nutrição parenteral (aminoácidos, glicose, eletrólitos, com ou sem lipídios)',
    ('gliconato de zinco', 'PEDIALYTE MAX'): 'citrato de sódio + cloreto de potássio + cloreto de sódio + gliconato de zinco + glicose',
    ('citrato de sodio + cloreto de potassio + gliconato de zinco + glicose', 'PEDIALYTE MAX'): 'citrato de sódio + cloreto de potássio + cloreto de sódio + gliconato de zinco + glicose',
    ('vacina influenza trivalente (inativada, subunitaria)', 'INFLUVAC TETRA'): 'vacina influenza (gripe)',
    ('vacina haemophilus influenzae b (conjugada) e meningococica c (conjugada)', 'VACINA HAEMOPHILUS INFLUENZAE B (CONJUGADA)'): 'vacina haemophilus influenzae b (conjugada)',
    # 26/12/2026
    ('diclofenaco', 'DICLOFENACO SODICO'): 'diclofenaco sódico',
    ('propilparabeno', 'TOPCOID'): 'polissulfato de mucopolissacarídeo',
    ('valproato de sodio', 'TORVAL CR'): 'ácido valproico + valproato de sódio',
    # composição completa pela bula: a planilha traz "benzeno" no lugar do fenol e só a aloína das pílulas, que têm beladona
    ('benzeno + benzocaina + epinefrina + mentol', 'POMADA DE ERVA DE BICHO ADRENALINA E HAMAMÉLIS COMPOSTA IMESCARD'): 'benzocaína + davilla rugosa poir. + epinefrina + fenol + hamamelis virginiana l. + mentol + persicaria hydropiper (l.) delarbre',
    ('aloina', 'PÍLULAS DE ERVA DE BICHO COMPOSTAS IMESCARD'): 'aloe ferox mill. + atropa belladonna l. + cephaelis ipecacuanha (brot.) a. rich. + persicaria hydropiper (l.) delarbre',
    ('virus da varicela -zoster', 'VARILRIX'): 'vacina varicela (atenuada)',
    ('virus da varicela -zoster', 'ZOSTAVAX'): 'vacina herpes-zóster (atenuada)',
    # insulinas: a planilha põe NPH, regular, inalatória e pré-misturas na mesma linha, com a classe de uma só
    **{(n, m): 'insulina humana nph' for m in ('HUMULIN N', 'NOVOLIN N', 'INSUNORM N', 'BAHIAFARMA INSULINA HUMANA NPH') for n in ('insulina humana', 'insulina humana regular')},
    **{(n, 'AFREZZA'): 'insulina humana inalatória' for n in ('insulina humana', 'insulina humana regular')},
    ('insulina asparte', 'NOVOMIX 30'): 'insulina asparte + insulina asparte protamina',
    ('insulina lispro', 'HUMALOG MIX'): 'insulina lispro + insulina lispro protamina',
}
# Mesma substância com dois nomes na planilha: fica um só; o nome antigo continua achando pela busca (MED_SIN)
IGUAIS = {
    'hidroxinaftoato de salmeterol + propionato de fluticasona': 'propionato de fluticasona + xinafoato de salmeterol',  # hidroxinaftoato = xinafoato
    'orlipastat': 'orlistate', 'metimazol': 'tiamazol', 'flurandrenolida': 'fludroxicortida',
    'flurandrenolida + sulfato de neomicina': 'fludroxicortida + sulfato de neomicina',
    'carboximetilcelulose sodica': 'carmelose sódica',
    'eritropoetina humana recombinante': 'alfaepoetina', 'eritropoietina': 'alfaepoetina',
    'saccharomyces boulardii - 17': 'saccharomyces boulardii', 'levedura': 'saccharomyces boulardii',
    'diosmina + hesperidina': 'diosmina + flavonoides expressos em hesperidina',
    'diosmina + flavonoides expressos em hesperidina + hesperidina': 'diosmina + flavonoides expressos em hesperidina',
    'brometo de n-butilescopolamina + dipirona': 'butilbrometo de escopolamina + dipirona',
    'brometo de n-butilescopolamina + bromidrato de hiosciamina + dipirona + metilbrometo de homatropina': 'bromidrato de hiosciamina + butilbrometo de escopolamina + dipirona + metilbrometo de homatropina',
    'colecalciferol + vitamina d': 'colecalciferol',
    'acetonida de triancinolona': 'triancinolona acetonida',
    'besilato de levanlodipino hemipentaidratado': 'besilato de levanlodipino',
    'maleato acido de timolol': 'maleato de timolol',
    'bimatoprosta + maleato acido de timolol': 'bimatoprosta + maleato de timolol',
    'cloridrato de dorzolamida + maleato acido de timolol': 'cloridrato de dorzolamida + maleato de timolol',
    'latanoprosta + maleato acido de timolol': 'latanoprosta + maleato de timolol',
    'maleato acido de timolol + tartarato de brimonidina': 'maleato de timolol + tartarato de brimonidina',
    'hidrobrometo de citalopram': 'bromidrato de citalopram',
    'citalopram': 'bromidrato de citalopram',
    'ceftriaxona': 'ceftriaxona sódica',
    'ceftriaxona dissodica hemieptaidratada': 'ceftriaxona sódica',
    'cefalotina sodica tamponada': 'cefalotina sódica',
    'trometamol cetorolaco': 'cetorolaco trometamina',
    'lisinato de clonixina': 'clonixinato de lisina',
    'cloridrato de ciclobenzaprina + lisinato de clonixina': 'clonixinato de lisina + cloridrato de ciclobenzaprina',
    'hidrogenotartarato de rivastigmina': 'hemitartarato de rivastigmina',
    'cloridrato de betaistina': 'dicloridrato de betaistina',
    'dicloridrato de hidroxizina': 'cloridrato de hidroxizina',
    'hidroxizina': 'cloridrato de hidroxizina',
    'cloridrato de hidroxizina + dicloridrato de hidroxizina + hidroxizina': 'cloridrato de hidroxizina',
    'meclozina': 'dicloridrato de meclozina',
    'etanolato de darunavir': 'darunavir',
    'propilenoglicolato de darunavir': 'darunavir',
    'milrinona': 'lactato de milrinona',
    'pemetrexede': 'pemetrexede dissódico',
    'pemetrexede dissodico hemipentaidratado': 'pemetrexede dissódico',
    'piperacilina sodica + tazobactam': 'piperacilina sódica + tazobactam sódico',
    'amoxicilina + claritromicina + esomeprazol': 'amoxicilina + claritromicina + esomeprazol magnésico',
    'bacitracina + sulfato de neomicina': 'bacitracina zíncica + sulfato de neomicina',
    'cloridrato de tirofiban': 'cloridrato de tirofibana', 'tirofibana': 'cloridrato de tirofibana',
    'edoxabana': 'tosilato de edoxabana',
    'vinorelbina': 'tartarato de vinorelbina',
    'dolutegravir + lamivudina': 'dolutegravir sódico + lamivudina',
    'sulfametoxazol + sulfato de trimetoprima': 'sulfametoxazol + trimetoprima',
    'cepa influenza tipo a (h1n1) + cepa influenza tipo a (h3n2) + cepa influenza tipo b': 'vacina influenza (gripe)',
    'cepa influenza tipo b': 'vacina influenza (gripe)',
    'virus da caxumba + virus da rubeola + virus do sarampo': 'vacina sarampo, caxumba, rubéola (atenuada)',
    'virus da caxumba + virus da rubeola + virus da varicela + virus do sarampo': 'vacina sarampo, caxumba, rubéola e varicela (atenuada)',
    'virus da caxumba + virus da rubeola + virus da varicela -zoster + virus do sarampo': 'vacina sarampo, caxumba, rubéola e varicela (atenuada)',
    # 26/12/2026: mesma marca, mesmo laboratório e mesma dose em duas linhas da planilha
    "acetato de hidroxocobalamina + citidina 5'-monofosfato dissodico + uridina-5'-trifosfato trissodica": 'acetato de hidroxocobalamina + fosfato dissódico de citidina + trifosfato trissódico de uridina',
    'acetato de medroxiprogesterona + betacipionato de estradiol': 'acetato de medroxiprogesterona + cipionato de estradiol',
    'acetato de racealfatocoferol + acido ascorbico + betacaroteno + cobre + selenio + zinco': 'acetato de racealfatocoferol + ácido ascórbico + betacaroteno + óxido cúprico + óxido de zinco + selênio',
    'bicarbonato de sodio + carbonato de sodio + ion citrato': 'ácido cítrico + bicarbonato de sódio + carbonato de sódio',
    'cloridrato de lidocaina + fluocinolona acetonida + neomicina + sulfato de polimixina b': 'cloridrato de lidocaína + fluocinolona acetonida + sulfato de neomicina + sulfato de polimixina b',
    'canfora + eucalipto + mentol': 'cânfora + levomentol + óleo de eucalipto',
    'acetato de alfa tocoferol + canfora + mentol + salicilato de etilenoglicol': 'acetato de racealfatocoferol + cânfora + levomentol + salicilato de etilenoglicol',
    'fator ii de coagulacao + fator ix de coagulacao + fator vii de coagulacao + fator x de coagulacao + proteina c + proteina s + proteinas': 'fator ii de coagulação + fator ix de coagulação + fator vii de coagulação + fator x de coagulação + proteína c + proteína s',
    'hidroxido de aluminio + oxido de magnesio + simeticona': 'hidróxido de alumínio + hidróxido de magnésio + simeticona',
    'glicerina': 'glicerol', 'nitrofurazona': 'nitrofural', 'prometazina': 'cloridrato de prometazina',
    'rifamicina': 'rifamicina sv sódica', 'rifamicina + rifamicina sv sodica': 'rifamicina sv sódica',
    'sulfato de condroitina + sulfato de glicosamina cloreto de sodio': 'sulfato de condroitina + sulfato de glicosamina',
    'sulfato de condroitina + sulfato policristalino de glicosamina': 'sulfato de condroitina + sulfato de glicosamina',
    'sulfato de glicosamina cloreto de sodio + sulfato dissodico de condroitina': 'sulfato de condroitina + sulfato de glicosamina',
    'acido paraminobenzoico + cistina + levedura + nitrato de tiamina + pantotenato de calcio + queratina': 'ácido aminobenzoico + cistina + levedura + nitrato de tiamina + pantotenato de cálcio + queratina',
    'acido ascorbico + cloridrato de ciproeptadina + cloridrato de piridoxina + cloridrato de tiamina + nicotinamida + riboflavina': 'ácido ascórbico + cloridrato de ciproeptadina + cloridrato de piridoxina + cloridrato de tiamina + fosfato sódico de riboflavina + nicotinamida',
    'acido gamaminobutirico + acido glutamico + cianocobalamina + cloridrato de piridoxina + fosfato de calcio dibasico + nitrato de tiamina': 'ácido gamaminobutírico + ácido glutâmico + cianocobalamina + cloridrato de piridoxina + nitrato de tiamina',
    'cianocobalamina + cloridrato de piridoxina + cloridrato de tiamina + fosfato de dexametasona': 'cianocobalamina + cloridrato de piridoxina + fosfato de dexametasona + nitrato de tiamina',
    'amoxicilina sodica + sulbactam pivoxila': 'amoxicilina sódica + sulbactam sódico',
    'betametasona + fosfato dissodico de betametasona': 'fosfato dissódico de betametasona',
    'lisados bacterianos (staphylococcus aureus, streptococcus pyogenes, streptococcus mitis, streptococcus pneumoniae, klebsiella pneumoniae, branhamella catarrhalis, haemophilus influenzae)': 'lisado bacteriano de escherichia coli',
    # mesmo fármaco: a bula e as outras marcas trazem o sal que faltou no nome
    'bendamustina': 'cloridrato de bendamustina', 'metoclopramida': 'cloridrato de metoclopramida', 'pantoprazol': 'pantoprazol sódico',
    'betametasona + cetoconazol': 'cetoconazol + dipropionato de betametasona',
    'betametasona + cetoconazol + sulfato de neomicina': 'cetoconazol + dipropionato de betametasona + sulfato de neomicina',
    'miconazol + tinidazol': 'nitrato de miconazol + tinidazol', 'isoconazol': 'nitrato de isoconazol',
    'loratadina + pseudoefedrina': 'loratadina + sulfato de pseudoefedrina', 'triptorrelina': 'embonato de triptorrelina',
    'diclofenaco acido': 'diclofenaco', 'fenofibratos microgranulos a 75%': 'fenofibrato', 'sacubitril + valsartana': 'sacubitril valsartana sódica',
    'penicilina g benzatina': 'benzilpenicilina benzatina', 'imunoglobulina anti-d': 'imunoglobulina anti-rho(d)', 'imunoglobulina g': 'imunoglobulina humana',
    'insulina humana': 'insulina humana regular', 'insulina isofana': 'insulina humana nph', 'sal sodico': 'azul patente v',
    'ceftriaxona dissodica': 'ceftriaxona sódica',
    'metotrexato de sodio': 'metotrexato', 'amorolfina + cloridrato de amorolfina': 'cloridrato de amorolfina',
    'acetato de dexametasona + dexametasona': 'acetato de dexametasona', '21-acetato de dexametasona + clotrimazol': 'acetato de dexametasona + clotrimazol',
    'cloridrato de lidocaina + lidocaina': 'lidocaína', 'dextrana 70 + hipromelose': 'dextrana + hipromelose',
    'acetato de tocoferol + acido folico': 'acetato de racealfatocoferol + ácido fólico', 'cloridrato de hidroxocobalamina': 'hidroxocobalamina',
    'cetrimida': 'hipromelose',  # Artelac: a cetrimida é o conservante (bula de 02/01/2023)
    'bicarbonato de potassio + undecilenoil alginato de sodio/tea': 'alginato de sódio + bicarbonato de potássio',  # Luftagastro, pela bula
    # vacinas: nome oficial (o da bula ou o do mesmo produto em outra linha da planilha) no lugar da lista de antígenos
    'antigeno de superficie da hepatite b': 'vacina hepatite b (recombinante)', 'proteina antigenica de superficie (hep. b)': 'vacina hepatite b (recombinante)',
    'antigeno de superficie da hepatite b + virus da hepatite a inativado': 'vacina adsorvida hepatite a (inativada) e hepatite b (recombinante)',
    'virus da hepatite a inativado': 'vacina hepatite a (inativada)', 'virus da hepatite a purificado inativado': 'vacina hepatite a (inativada)',
    'anatoxina difterica + anatoxina tetanica': 'vacina adsorvida difteria e tétano',
    'anatoxina difterica + anatoxina tetanica + antigeno pertussis': 'vacina adsorvida difteria, tétano e pertussis',
    'aglutinogenos fimbriais de bordetella pertussis dos sorotipos 2 e 3 + hemaglutinina filamentosa + pertactina + toxoide difterico + toxoide pertussis + toxoide tetanico': 'vacina adsorvida difteria, tétano e pertussis (acelular)',
    'fimbrias + hemaglutinina filamentosa + pertactina + toxoide difterico + toxoide pertussis + toxoide tetanico': 'vacina adsorvida difteria, tétano e pertussis (acelular)',
    'hemaglutinina filamentosa + pertactina + toxoide difterico + toxoide pertussis + toxoide tetanico': 'vacina adsorvida difteria, tétano e pertussis (acelular)',
    'hemaglutinina filamentosa + pertactina + poliovirus inativados tipo 1 + poliovirus inativados tipo 2 + poliovirus inativados tipo 3 + toxoide difterico + toxoide pertussis + toxoide tetanico': 'vacina adsorvida difteria, tétano, pertussis (acelular) e poliomielite, tipo adulto (dtpa-vip)',
    'hemaglutinina filamentosa + poliovirus inativados tipo 1 + poliovirus inativados tipo 2 + poliovirus inativados tipo 3 + toxoide difterico + toxoide pertussis + toxoide tetanico': 'vacina adsorvida difteria, tétano, pertussis (acelular) e poliomielite, tipo infantil (dtpa-vip)',
    'conjugado de polissacarideo capsular de haemophilus influenzae tipo b e toxoide tetanico + pertactina + poliovirus inativados tipo 1 + poliovirus inativados tipo 2 + poliovirus inativados tipo 3': 'vacina pentavalente acelular (dtpa, poliomielite e hib)',
    'polissacarideo de haemophilus influenzae tipo b conjugado com proteina tetanica': 'vacina haemophilus influenzae b (conjugada)',
    'oligossacarideo meningococico a + oligossacarideo meningococico do grupo c + oligossacarideo meningococico w135 + oligossacarideo meningococico y': 'vacina meningocócica acwy (conjugada)',
    'oligossacarideo meningococico a + oligossacarideo meningococico do grupo c + oligossacarideo meningococico w135 + oligossacarideo meningococico y + proteina difterica crm 197': 'vacina meningocócica acwy (conjugada)',
    'polissacarideo de neisseria meningitidis do sorogrupo a conjugado a proteina carreadora toxoide tetanico': 'vacina meningocócica acwy (conjugada)',
    'polissacarideo de neisseria meningitidis do sorogrupo a conjugado a proteina carreadora toxoide tetanico + polissacarideo de neisseria meningitidis do sorogrupo c conjugado a proteina carreadora toxoide tetanico + polissacarideo de neisseria meningitidis do sorogrupo w conjugado a proteina carreadora toxoide tetanico + polissacarideo de neisseria meningitidis do sorogrupo y conjugado a proteina carreadora toxoide tetanico': 'vacina meningocócica acwy (conjugada)',
    'polissacarideo de neisseria meningitidis do sorogrupo a conjugado a proteina carreadora toxoide tetanico + polissacarideo de neisseria meningitidis do sorogrupo c conjugado a proteina carreadora toxoide tetanico + polissacarideo de neisseria meningitidis do sorogrupo w conjugado a proteina carreadora toxoide tetanico + polissacarideo de neisseria meningitidis do sorogrupo y conjugado a proteina carreadora toxoide tetanico + toxoide tetanico': 'vacina meningocócica acwy (conjugada)',
    'oligossacarideo meningococico do grupo c': 'vacina meningocócica c (conjugada)', 'oligossacarideo meningococico do grupo c + proteina carreadora': 'vacina meningocócica c (conjugada)',
    'proteina de fusao fhbp recombinante de neisseria meningitidis grupo b + proteina de fusao nhba recombinante de neisseria meningitidis grupo b + proteina nad a recombinante de neisseria meningitidis grupo b + vesiculas de membrana externa (omv) de neisseria meningitidis grupo b, cepa nz98/254': 'vacina adsorvida meningocócica b (recombinante)',
    'particula semelhante a virus de proteina l1 do hpv do tipo 11 + particula semelhante a virus de proteina l1 do hpv do tipo 16 + particula semelhante a virus de proteina l1 do hpv do tipo 18 + particula semelhante a virus de proteina l1 do hpv do tipo 6': 'vacina papilomavírus humano 6, 11, 16 e 18 (hpv)',
    'poliovirus tipo 1 + poliovirus tipo 2 + poliovirus tipo 3': 'vacina poliomielite 1, 2 e 3 (inativada)', 'poliovirus tipo 1 + poliovirus tipo 3': 'vacina poliomielite 1 e 3 (atenuada)',
    'rearranjo de rotavirus humano/bovino g1 + rearranjo de rotavirus humano/bovino g2 + rearranjo de rotavirus humano/bovino g3 + rearranjo de rotavirus humano/bovino g4': 'vacina rotavírus pentavalente (atenuada)',
    'rotavirus humano atenuado': 'vacina rotavírus humano g1p[8] (atenuada)',
    'virus da varicela': 'vacina varicela (atenuada)', 'virus 17d da febre amarela': 'vacina febre amarela (atenuada)',
    'virus quimerico febre amarela dengue sorotipo 1 + virus quimerico febre amarela dengue sorotipo 2 + virus quimerico febre amarela dengue sorotipo 3 + virus quimerico febre amarela dengue sorotipo 4': 'vacina dengue 1, 2, 3 e 4 (recombinante, atenuada)',
    'polissacarideo': 'vacina febre tifoide (polissacarídica)', 'vacina contra sarampo': 'vacina sarampo, caxumba, rubéola (atenuada)',
    'vacina influenza tetravalente (inativada, subunitaria)': 'vacina influenza (gripe)', 'vacina influenza trivalente (inativada, subunitaria)': 'vacina influenza (gripe)',
}


# mesma classe com outro texto: não entra de novo ao juntar
CLASSE_IGUAL = {'Inibidores da protease', 'Anti-inflamatórios não esteroides oftálmicos', 'Preparações antiobesidade, exceto os dietéticos', 'Vitamina D pura', 'Cefalosporinas injetáveis'}


TROCAR, MOVER = ({(a, sa(limpa(b)).upper()): v for (a, b), v in x.items()} for x in (TROCAR, MOVER))


def mover(d):
    novo, idx = [], {sa(e[0]): e for e in d}
    for n, cls, prods, rx in d:
        fica = []
        for p in prods:
            ch = (sa(n), sa(limpa(p[0])).upper())
            alvo = TROCAR.get(ch) or (MOVER.get(ch) if all('+' in a for a in p[4]) else None)
            junta = not alvo and IGUAIS.get(sa(n))
            alvo = alvo or junta
            if not alvo:
                fica.append(p)
                continue
            e = idx.get(sa(alvo))
            if e is None:
                e = idx[sa(alvo)] = [alvo, ['Corticosteroides associados a antibacterianos'] if 'fusídico' in alvo or 'neomicina + valerato' in alvo else cls, [], rx]
                novo.append(e)
            e[2] = e[2] + [p]
            if junta:  # mesma substância: as classes das duas linhas valem
                e[1] = list(e[1]) + [c for c in cls if c not in e[1] and c not in CLASSE_IGUAL]
        idx[sa(n)][2] = fica + [p for p in idx[sa(n)][2] if p not in prods]
    return [e for e in d + novo if e[2]]


# ---------- classe: uma linha por remédio, detalhe entre parênteses (pedido do dono, 25/12/2026) ----------
# A planilha dá até 2 classificações por remédio. Fica a mais específica (a 2ª), salvo "Outros...", associação ou par desta lista.
CLASSE_PAR = {
    # os limites da receita (6 meses, só hospital) leem "Antiparkinsonianos" e "Anestésicos gerais": não tirar do nome
    ('Antiparkinsonianos', 'Inibidores da MAO-B'): 'Antiparkinsonianos (inibidores da MAO-B)',
    ('Antiparkinsonianos', 'Agonistas dopaminérgicos'): 'Antiparkinsonianos (agonistas dopaminérgicos)',
    ('Anestésicos gerais injetáveis', 'Hipnóticos benzodiazepínicos'): 'Anestésicos gerais injetáveis (benzodiazepínicos)',
    ('Anestésicos gerais injetáveis', 'Antipsicóticos (butirofenonas)'): 'Anestésicos gerais injetáveis (butirofenonas)',
    ('Preparações para colagem tecidual', '*'): 'Preparações para colagem tecidual',
    ('Anti-hipertensivos de ação central puros', '*'): 'Anti-hipertensivos de ação central',
    ('Anti-hipertensivos de ação periférica puros', 'Derivados da hidrazinoftalazina'): 'Anti-hipertensivos de ação periférica (hidrazinoftalazinas)',
    ('Anti-hipertensivos de ação periférica puros', 'Vasodilatadores derivados da tiazida'): 'Anti-hipertensivos de ação periférica (tiazidas)',
    ('Produtos para esclerose múltipla', 'Interferonas'): 'Produtos para esclerose múltipla (interferonas)',
    ('Produtos para esclerose múltipla', 'Anticorpos monoclonais imunossupressores'): 'Produtos para esclerose múltipla (anticorpos monoclonais)',
    ('Produtos para esclerose múltipla', 'Antimetabólitos (análogos da purina)'): 'Produtos para esclerose múltipla (análogos da purina)',
    ('Produtos para esclerose múltipla', 'Moduladores do receptor S1P'): 'Produtos para esclerose múltipla (moduladores do receptor S1P)',
    ('Produtos para esclerose múltipla', 'Inibidores da DHODH'): 'Produtos para esclerose múltipla (inibidores da DHODH)',
    ('Antipsoriáticos sistêmicos', 'Inibidores de interleucina'): 'Antipsoriáticos sistêmicos (inibidores de interleucina)',
    ('Antipsoriáticos sistêmicos', 'Inibidores de JAK (imunossupressores)'): 'Antipsoriáticos sistêmicos (inibidores de JAK)',
    ('Antipsoriáticos sistêmicos', 'Imunossupressores seletivos'): 'Antipsoriáticos sistêmicos',
    ('Outros anticorpos monoclonais antineoplásicos', 'Anticorpos anti-CD38'): 'Anticorpos monoclonais antineoplásicos (CD38)',
    ('Outros anticorpos monoclonais antineoplásicos', 'Anticorpos anti-CD22'): 'Anticorpos monoclonais antineoplásicos (CD22)',
    ('Preparações alternativas para terapia oncológica', 'Outros anticorpos monoclonais e conjugados anticorpo-fármaco'): 'Outros anticorpos monoclonais antineoplásicos',
    ('Antivirais HIV, produtos de combinação multiclasses', 'Inibidores da integrase'): 'Antivirais HIV (combinação de classes)',
    ('Imunoglobulina contra o vírus sincicial respiratório (RSV)', 'Anticorpos monoclonais antivirais'): 'Anticorpos monoclonais contra o vírus sincicial respiratório',
    ('Hormônios contraceptivos monofásicos com estrogênios < 50 mcg', '*'): 'Hormônios contraceptivos monofásicos com estrogênios < 50 mcg',
    ('Hormônios contraceptivos monofásicos com estrogênios ≥ 50 mcg', '*'): 'Hormônios contraceptivos monofásicos com estrogênios ≥ 50 mcg',
    ('Preparações contraceptivas trifásicas', '*'): 'Preparações contraceptivas trifásicas',
    ('Contraceptivo sistêmico de emergência', '*'): 'Contraceptivo sistêmico de emergência',
    ('Procinéticos', '*'): 'Procinéticos',
    ('Inibidores do parto', '*'): 'Inibidores do parto',
    ('Fibrinolíticos', '*'): 'Fibrinolíticos',
    ('Hormônios do crescimento', '*'): 'Hormônios do crescimento',
    ('Antivirais para hepatite b', '*'): 'Antivirais para hepatite B',
    ('Antifúngicos orais tópicos', '*'): 'Antifúngicos orais tópicos',
    ('Antigripais sem anti-infecciosos', '*'): 'Antigripais sem anti-infecciosos',
    ('Preparações sistêmicas nasais', '*'): 'Preparações sistêmicas nasais',
    ('Corticosteroides nasais com anti-infecciosos', '*'): 'Corticosteroides nasais com anti-infecciosos',
    ('Anestésicos oftalmológicos locais', '*'): 'Anestésicos oftalmológicos locais',
    ('Antidepressivos de origem herbácea', '*'): 'Antidepressivos de origem herbácea',
    ('Esquistossomicidas', '*'): 'Esquistossomicidas',
    ('Estrogênios naturais e semissintéticos', '*'): 'Estrogênios naturais e semissintéticos',
    ('Soluções para hemodiálise', '*'): 'Soluções para hemodiálise',
    ('Água destilada para injeção', '*'): 'Água destilada para injeção',
    ('Soluções eletrolíticas (> 20 mL e < 100 mL)', 'Antiepilépticos'): 'Soluções eletrolíticas',
    ('Associações de emulsões lipídicas', 'Soluções multilitro'): 'Nutrição parenteral',
    ('Antissépticos e desinfetantes, exceto produtos para as mãos', 'Anestésicos tópicos'): 'Antissépticos com anestésico tópico',
    ('Anti-helmínticos exceto esquistossomicidas', '*'): 'Anti-helmínticos (exceto esquistossomicidas)',
    ('Produtos para hipertensão arterial pulmonar, análogos e agonistas da prostaciclina', '*'): 'Produtos para hipertensão arterial pulmonar (análogos da prostaciclina)',
    ('Antagonistas do cálcio com ação cerebral', 'Vasodilatadores periféricos (alcaloides do ergot)'): 'Antagonistas do cálcio com ação cerebral',
    ('Antiácidos com antiflatulentos ou carminativos', '*'): 'Antiácidos com antiflatulentos ou carminativos',
    ('Antiasmáticos/DPOC agonistas B2 sistêmicos', '*'): 'Agonistas beta-2 sistêmicos',
    ('Antiasmáticos/DPOC agonistas B2 longa ação inalante', '*'): 'Agonistas beta-2 inalatórios (longa ação)',
    ('Antiasmáticos/DPOC agonistas B2 curta ação inalante', '*'): 'Agonistas beta-2 inalatórios (curta ação)',
    ('Orexígenos', 'Outros anti-histamínicos sistêmicos'): 'Orexígenos (anti-histamínicos)',
    ('Orexígenos', 'Anti-histamínicos (piperazínicos)'): 'Orexígenos (anti-histamínicos piperazínicos)',
    ('Anti-histamínicos sistêmicos', 'Ansiolíticos (derivados do difenilmetano)'): 'Anti-histamínicos sistêmicos (ação ansiolítica)',
    ('Antiespasmódicos e anticolinérgicos puros', 'Alcaloides da beladona semissintéticos (amônio quaternário)'): 'Antiespasmódicos e anticolinérgicos',
    ('Fluoroquinolonas orais', 'Anti-infecciosos oftalmológicos'): 'Fluoroquinolonas (orais e oftalmológicas)',
    ('Corticosteroides tópicos potentes (grupo III)', 'Corticosteroides nasais sem anti-infecciosos'): 'Corticosteroides (tópicos e nasais)',
    ('Analgésicos e anti-inflamatórios bucais de uso tópico', 'Corticosteroides nasais sem anti-infecciosos'): 'Corticosteroides',
    ('Anti-inflamatórios oftalmológicos não esteroidais', 'Analgésicos não narcóticos e antipiréticos sob prescrição'): 'AINE (sistêmicos e oftalmológicos)',
    ('Outros produtos para distúrbios intestinais', '*'): 'Outros suplementos minerais',
    ('Rifampicinas e rifamicinas', '*'): 'Antituberculosos (rifamicinas)',
    ('Antiacneicos tópicos', 'Anti-infecciosos tópicos para acne'): 'Antiacneicos tópicos (antibiótico com retinoide)',
    ('Bisfosfonatos para osteoporose e alterações relacionadas', '*'): 'Bisfosfonatos',
}
# nome com vírgula ou longo que não cabe na regra "A, b" = "A (b)"
CLASSE_NOME = {
    'Inibidores da agregação plaquetária, antagonistas dos receptores da adenosina difosfato': 'Antiagregantes plaquetários (antagonistas da ADP)',
    'Inibidores da agregação plaquetária, realçadores do AMP cíclico': 'Antiagregantes plaquetários (realçadores do AMP cíclico)',
    'Inibidores da agregação plaquetária, antagonistas da glicoproteína IIb/IIIa': 'Antiagregantes plaquetários (antagonistas da glicoproteína IIb/IIIa)',
    'Inibidores da agregação plaquetária, ciclo-oxigenase inibidores': 'Antiagregantes plaquetários (inibidores da ciclo-oxigenase)',
    'Outros produtos antianêmicos, incluindo ácido fólico, ácido folínico': 'Outros antianêmicos (ácido fólico e ácido folínico)',
    'Outros antiasmáticos e para DPOC, sistêmicos': 'Outros antiasmáticos/DPOC sistêmicos',
    'Antiasmáticos/DPOC anticolinérgicos de longa duração, puros, inalantes': 'Anticolinérgicos inalatórios (longa ação)',
    'Antiasmáticos/DPOC anticolinérgicos de curta duração, puros, inalantes': 'Anticolinérgicos inalatórios (curta ação)',
    'Associações de anticolinérgicos de longa duração com agonistas B2 de longa duração, inalantes': 'Anticolinérgicos com agonistas beta-2 inalatórios (longa ação)',
    'Associações de anticolinérgicos de curta duração com agonistas B2 de curta duração, inalantes': 'Anticolinérgicos com agonistas beta-2 inalatórios (curta ação)',
    'Associações de anticolinérgicos de longa duração, agonistas B2 de longa duração e corticosteroides, inalantes': 'Anticolinérgicos com agonistas beta-2 e corticosteroides inalatórios (longa ação)',
    'Antiasmáticos/DPOC agonistas B2 associados a corticosteroides, inalantes': 'Agonistas beta-2 com corticosteroides inalatórios',
    'Antidiabéticos inibidores de SGLT2, puros': 'Antidiabéticos inibidores de SGLT2',
    'Emulsões de gorduras, puras': 'Emulsões de gorduras',
    'Antimaláricos, 1 ingrediente': 'Antimaláricos',
    'Antituberculosos, dose fixa, com 4 ou mais ingredientes': 'Antituberculosos em dose fixa (4 ou mais fármacos)',
    'Antituberculosos dose fixa, 2 ingredientes': 'Antituberculosos em dose fixa (2 fármacos)',
    'Antivirais HIV, outros': 'Outros antivirais HIV',
    'Antivirais HIV, produtos de combinação multiclasses': 'Antivirais HIV (combinação de classes)',
    'Insulinas humanas e análogos, ação intermediária e longa, combinadas com ação rápida': 'Insulinas humanas e análogos (pré-misturas)',
    'Antiácidos: compostos de alumínio, cálcio e magnésio': 'Antiácidos',
    'Fatores II, VII, IX e X': 'Fatores de coagulação II, VII, IX e X',
    'Antipsicóticos (diazepinas, oxazepinas, tiazepinas e oxepinas)': 'Antipsicóticos (diazepinas e similares)',
}


# 26/12/2026: classe da planilha que não serve para o remédio (soro fisiológico como "preparação nasal", insulina NPH como "ação rápida",
# soro antiaracnídico como "antitetânico"). Destino: a classe dos remédios iguais na própria planilha ou o grupo do ATC/OMS
CLASSE_FIXA = {
    **{k: 'Outros fármacos para o sistema musculoesquelético' for k in ('sulfato de glicosamina', 'diacereína')},  # não são AINE
    'flurbiprofeno': 'AINE (pastilha para garganta e adesivo)',
    **{k: 'Insulinas humanas e análogos (pré-misturas)' for k in ('insulina asparte + insulina asparte protamina', 'insulina lispro + insulina lispro protamina')},
    'insulina lispro': 'Insulinas humanas e análogos (ação rápida)',
    'imunoglobulina heteróloga contra veneno de loxosceles gaucho + imunoglobulina heteróloga contra veneno de phoneutria nigriventer + imunoglobulina heteróloga contra veneno de tityus serrulatus': 'Outros soros antitóxicos',
    **{k: 'Soluções eletrolíticas' for k in ('acetato de sódio', 'bicarbonato de sódio', 'cloreto de cálcio', 'cloreto de sódio', 'gliconato de cálcio')},
    **{k: 'Estimulantes cardíacos excluindo agentes dopaminérgicos' for k in ('cloridrato de fenilefrina', 'sulfato de efedrina')},  # ATC C01CA06 e C01CA26
    **{k: 'Outros hormônios contraceptivos sistêmicos' for k in ('acetato de nomegestrol + estradiol', 'drospirenona + estetrol', 'etinilestradiol + etonogestrel')},
    'brometo de umeclidínio + furoato de fluticasona + trifenatato de vilanterol': 'Anticolinérgicos com agonistas beta-2 e corticosteroides inalatórios (longa ação)',
    **{k: 'Agente diagnóstico por imagem (baixa osmolaridade para angio-urografia)' for k in ('ioversol', 'iomeprol')},
    'azul patente v': 'Outros produtos para diagnóstico por imagem',
    'fostamatinibe dissódico': 'Outros hemostáticos sistêmicos',  # ATC B02BX09
    'metilsulfato de neostigmina': 'Anticolinesterásicos (parassimpatomiméticos)',  # ATC N07AA01
    'cloridrato de naloxona': 'Antídotos',  # ATC V03AB15
    'inotersena nonadecassódica': 'Outros fármacos do sistema nervoso', 'tetracloridrato de trientina': 'Outros produtos para doenças metabólicas',
    'cloridrato de prometazina': 'Anti-histamínicos (fenotiazínicos)', 'nitrofural': 'Antissépticos (nitrofuranos)',
    'passiflora incarnata': 'Hipnóticos e sedativos herbáceos', 'sulfato ferroso': 'Ferro bivalente oral',
    'cloreto de benzalcônio + cloridrato de lidocaína': 'Antissépticos com anestésico tópico',
    **{k: 'AINE (derivados do ácido acético)' for k in ('diclofenaco', 'resinato de diclofenaco', 'diclofenaco colestiramina')},
    'lisinato de cetoprofeno': 'AINE (derivados do ácido propiônico)', 'piroxicam betaciclodextrina': 'AINE (oxicams)',
    'nimesulida betaciclodextrina': 'Outros anti-inflamatórios não esteroides', 'fenilbutazona cálcica': 'AINE (butilpirazolidinas)',
    # 26/12/2026, 2ª revisão (as 1.894 lidas por classe). Classe que contradizia o remédio
    'sulfato de ceftolozana + tazobactam sódico': 'Outras cefalosporinas e penemas',  # estava como penicilina; ATC J01DI54
    'avibactam sódico + ceftazidima': 'Cefalosporinas de 3ª geração', 'cilastatina sódica + imipeném + relebactam': 'Carbapenêmicos e penemas',
    'clavulanato de potássio + ticarcilina dissódica': 'Penicilinas injetáveis de amplo espectro', 'benzilpenicilina potássica + benzilpenicilina procaína': 'Penicilinas sensíveis à betalactamase',
    **{k: 'Nitroimidazóis (antiprotozoários e antibacterianos)' for k in ('metronidazol', 'benzoilmetronidazol', 'secnidazol', 'tinidazol')},
    'tobramicina': 'Aminoglicosídeos', 'ofloxacino': 'Fluoroquinolonas', 'nistatina': 'Antifúngicos (uso oral e vaginal)',
    'cetoconazol': 'Antifúngicos imidazólicos (orais e tópicos)', 'cloridrato de terbinafina': 'Antifúngicos alilamínicos (orais e tópicos)', 'nitrato de fenticonazol': 'Antifúngicos tópicos (imidazóis e triazóis)',
    **{k: 'Antifúngicos sistêmicos (equinocandinas)' for k in ('acetato de caspofungina', 'acetato de rezafungina', 'anidulafungina', 'micafungina sódica')},
    'sulfato de isavuconazônio': 'Antifúngicos sistêmicos (triazóis)',
    **{k: 'Antivirais para citomegalovírus' for k in ('cloridrato de valganciclovir', 'ganciclovir', 'ganciclovir sódico', 'letermovir', 'maribavir')},
    'raltegravir potássico': 'Antivirais HIV (inibidores da integrase)', 'lopinavir + ritonavir': 'Antivirais HIV (inibidores da protease)',
    'bictegravir sódico + entricitabina + hemifumarato de tenofovir alafenamida': 'Antivirais HIV (combinação de classes)',
    # contraceptivos: injetável mensal estava como "progestagênio" e o DIU de levonorgestrel como "emergência"
    **{k: 'Contraceptivos hormonais combinados injetáveis' for k in ('acetato de medroxiprogesterona + cipionato de estradiol', 'algestona acetofenida + enantato de estradiol', 'enantato de noretisterona + valerato de estradiol')},
    'etinilestradiol + etonogestrel': 'Contraceptivos hormonais combinados (anel vaginal)', 'etinilestradiol + norelgestromina': 'Contraceptivos hormonais combinados (adesivo)',
    **{k: 'Contraceptivos hormonais combinados orais' for k in ('acetato de nomegestrol + estradiol', 'drospirenona + estetrol')},
    'dienogeste + valerato de estradiol': 'Contraceptivos hormonais combinados orais (sequenciais)',  # ATC G03AB08
    'levonorgestrel': 'Progestagênios (contraceptivos)', 'acetato de noretisterona': 'Progestagênios (derivados do estreno)',  # ATC G03DC02
    # corticosteroides
    **{k: 'Corticosteroides (tópicos, nasais e inalatórios)' for k in ('furoato de mometasona', 'propionato de fluticasona')},
    'budesonida': 'Corticosteroides (nasais, inalatórios e orais)', 'dipropionato de beclometasona': 'Corticosteroides (inalatórios e nasais)',
    'dexametasona': 'Corticosteroides (orais, tópicos e oftalmológicos)', 'cloridrato de azelastina + propionato de fluticasona': 'Corticosteroides nasais sem anti-infecciosos',
    'dexametasona + fumarato de clemastina': 'Associações de corticosteroides sistêmicos',
    **{k: 'Outras associações de corticosteroides' for k in ('acetato de dexametasona + fumarato de clemastina', 'ácido salicílico + dipropionato de betametasona')},
    'calcipotriol + dipropionato de betametasona': 'Antipsoriáticos tópicos',  # ATC D05AX52
    # imunologia e pele
    'tacrolimo': 'Inibidores da calcineurina', 'abrocitinibe': 'Inibidores de JAK (imunossupressores)', 'lebriquizumabe': 'Inibidores de interleucina', 'nemolizumabe': 'Inibidores de interleucina',
    'tretinoína': 'Retinoides (tópicos e oral)', 'extrato de symphytum officinale': 'Antirreumáticos e analgésicos tópicos',
    # oncologia e sangue
    'cloridrato de alectinibe': 'Inibidores da proteína quinase antineoplásicos (ALK)', 'abemaciclibe': 'Inibidores da proteína quinase antineoplásicos (CDK 4/6)',
    'ditosilato de lapatinibe': 'Inibidores da proteína quinase antineoplásicos (HER2)', 'ácido hemicítrico vorasidenibe': 'Inibidores de IDH',
    'metotrexato': 'Antimetabólitos (análogos do ácido fólico)', 'cloridrato de anagrelida': 'Redutores da contagem de plaquetas (trombocitemia)',  # ATC L01XX35
    'defibrotida': 'Outros antitrombóticos', 'alfa-apadantase + alfacinaxadantase': 'Enzimas antitrombóticas', 'alfadarbepoetina': 'Eritropoietinas',
    'complexo protrombínico parcialmente ativado': 'Produtos anti-inibidores da hemofilia',  # ATC B02BD03
    'aprotinina + fator xiii de coagulação + fibrinogênio + trombina': 'Preparações para colagem tecidual',
    'oleato de monoetanolamina': 'Esclerosantes (injeção local)',  # ATC C05BB01
    # hormônios
    'diaspartato de pasireotida': 'Somatostatina e análogos', 'vasopressina': 'Vasopressina e análogos', 'fezolinetanto': 'Antagonistas do receptor NK3 (sintomas vasomotores)',
    'benzoato de alogliptina + cloridrato de pioglitazona': 'Associações de inibidores DPP-4 com tiazolidinedionas', 'actaea racemosa l.': 'Outros ginecológicos',
    **{k: 'Fitoestrogênios (isoflavonas)' for k in ('glycine max (l.) merr.', 'trifolium pratense l.')},
    # sistema nervoso
    'tranilcipromina': 'Antidepressivos inibidores da MAO (não seletivos)', 'cloridrato de metadona': 'Analgésicos narcóticos',
    # "Anestésicos gerais" fica no texto: o limite da receita lê essa palavra na classe
    'cloridrato de escetamina': 'Anestésicos gerais e antidepressivos (antagonista do receptor NMDA)',
    **{k: 'Anestésicos gerais e sedativos (benzodiazepínicos)' for k in ('midazolam', 'cloridrato de midazolam')},
    **{k: 'Anticonvulsivantes (derivados de ácidos graxos)' for k in ('valproato de sódio', 'divalproato de sódio', 'ácido valproico + valproato de sódio')},
    **{k: 'Produtos para esclerose múltipla (anticorpos monoclonais)' for k in ('alentuzumabe', 'ofatumumabe')},
    'ácido fumárico siponimode': 'Produtos para esclerose múltipla (moduladores do receptor S1P)',
    # respiratório e olho
    'ivacaftor': 'Moduladores do regulador transmembrana da fibrose cística (CFTR)', 'sulfato de salbutamol': 'Agonistas beta-2 (curta ação)',
    **{k: 'Anti-histamínicos (orais e oftalmológicos)' for k in ('cloridrato de epinastina', 'fumarato de cetotifeno')},
    'cloridrato de nafazolina': 'Descongestionantes nasais e oftalmológicos (simpatomiméticos)', 'hialuronato de sódio': 'Lágrimas artificiais e viscossuplementação articular',
    'hipromelose': 'Lágrimas artificiais e lubrificantes oftalmológicos',
    # digestivo, nutrição e outros
    **{k: 'Associações para erradicação do Helicobacter pylori' for k in ('amoxicilina + claritromicina + esomeprazol magnésico', 'amoxicilina + claritromicina + lansoprazol', 'amoxicilina + claritromicina + omeprazol', 'amoxicilina + lansoprazol + levofloxacino')},  # ATC A02BD
    **{k: 'Outros fármacos para úlcera péptica e DRGE' for k in ('alginato de sódio + bicarbonato de potássio', 'alginato de sódio + bicarbonato de sódio + carbonato de cálcio')},  # ATC A02BX13
    'papaver somniferum l.': 'Antipropulsivos (antidiarreicos)', 'cloreto de maralixibate': 'Outros fármacos para terapia biliar',
    'aloe ferox mill. + atropa belladonna l. + cephaelis ipecacuanha (brot.) a. rich. + persicaria hydropiper (l.) delarbre': 'Laxantes estimulantes',
    'citrato de potássio': 'Alcalinizantes urinários (litíase renal)', 'cloreto de potássio + cloreto de sódio + glicose': 'Soluções de eletrólitos com glicose',
    **{k: 'Suplementos minerais (zinco)' for k in ('acetato de zinco', 'glicinato de zinco', 'sulfato de zinco')},
    'acetato de lisina + alfaoxofenilpropionato de cálcio + histidina + racealfa-hidroxigamametiltiobutanoato de cálcio + racealfaoxobetametilbutanoato de cálcio + racealfaoxobetametilpentanoato de cálcio + racealfaoxogamametilpentanoato de cálcio + tirosina + treonina + triptofano': 'Cetoanálogos e aminoácidos (doença renal crônica)',
    'iodeto de potássio': 'Antídotos',  # 130 mg, bloqueio da tireoide em acidente radioativo; ATC V03AB21
    'matricaria recutita l.': 'Estomatológicos', 'panax ginseng c. a. mey.': 'Outros tônicos', 'aspartato de arginina': 'Outros tônicos',
    **{k: 'Outras vitaminas' for k in ('colecalciferol + menaeptenona', 'acetato de racealfatocoferol + ácido fólico')},
    **{k: 'Extratos alergênicos' for k in ('extratos alergênicos de insetos sugadores', 'ácaros + antígenos bacterianos sob a forma de lisado + fungos do ar + lã de carneiro')},
}
# a mesma classe escrita de dois jeitos fica com um só
CLASSE_FIM = {
    'Anti-helmínticos exceto esquistossomicidas': 'Anti-helmínticos (exceto esquistossomicidas)', 'Antivirais para hepatite c': 'Antivirais para hepatite C',
    'Complexo b': 'Complexo B', 'Vacinas haemophilus b': 'Vacinas para Haemophilus influenzae b',
    'Soluções de ringer e ringer lactato': 'Soluções de Ringer', 'Estrógenos': 'Estrogênios', 'Andrógenos': 'Androgênios',
    'Associações de estrógenos e progestógenos': 'Associações de estrogênios e progestagênios',
    'Preparações antiateromatas de origem natural': 'Preparações antiateromatosas de origem natural', 'Outros antivirais para HIV': 'Outros antivirais HIV',
    'Antagonistas da CGRP anti-enxaqueca': 'Antagonistas do CGRP antienxaqueca', 'Inibidores da interleucina': 'Inibidores de interleucina',
    'Produtos para angioedema hereditário': 'Fármacos para angioedema hereditário', 'Produtos antitabaco': 'Fármacos para dependência de nicotina',
    'Fármacos para hiperpotassemia e hiperfosfatemia': 'Produtos para hiperfosfatemia', 'Laxantes de contato (estimulantes)': 'Laxantes estimulantes',
    'Laxantes incrementadores do bolo fecal': 'Laxantes formadores de massa', 'Outras drogas para constipação': 'Outros fármacos para constipação',
    'Outros fármacos com ação músculo-esquelética': 'Outros fármacos para o sistema musculoesquelético',
    'Associações contendo inibidores agregação plaquetária': 'Antiagregantes plaquetários (associações)',
    'Associações vitaminas A com D': 'Associações de vitaminas A e D', 'Associações vitamina B1 + B6 e/ou B12': 'Associações de vitamina B1 com B6 e/ou B12',
    'HPB antagonistas alfa-adrenérgicos': 'HPB (antagonistas alfa-adrenérgicos)',
    'HPB combinações de alfa-antagonistas e inibidores da 5-alfa testosterona redutase': 'HPB (alfabloqueador com inibidor da 5-alfarredutase)',
    'HPB inibidores da 5-alfa testosterona redutase (5-ARI)': 'HPB (inibidores da 5-alfarredutase)',
    'HPB: inibidores da 5-alfarredutase e/ou alfa-antagonistas associados': 'HPB (associações com alfabloqueador)',
    'Produtos de fibrose pulmonar idiopática': 'Produtos para fibrose pulmonar idiopática', 'Drogas para tratamento de hanseníase': 'Fármacos para hanseníase',
    'Gomas': 'Expansores plasmáticos', 'Soluções gelatinosas': 'Expansores plasmáticos', 'Soluções eletrolíticas 1/3': 'Soluções eletrolíticas',
    'Soluções de carboidratos < 10%': 'Soluções de carboidratos', 'Insulinas e análogos de ação longa': 'Insulinas de ação longa com agonista de GLP-1',
    'Antagonistas da angiotensina II associados a outras drogas': 'Antagonistas da angiotensina II associados a outros fármacos',
    'Vitamina B12': 'Vitamina B12 e análogos', 'Outras vitaminas isoladas': 'Outras vitaminas',
    'Todos os outros produtos urológicos': 'Outros produtos urológicos', 'Outros urológicos': 'Outros produtos urológicos',
    # 26/12/2026: famílias espalhadas em nomes diferentes, e "isento" ou "sob prescrição" na classe, que já aparece na receita
    'Analgésicos não narcóticos e antipiréticos isentos de prescrição': 'Analgésicos não narcóticos e antipiréticos', 'Analgésicos não narcóticos e antipiréticos sob prescrição': 'Analgésicos não narcóticos e antipiréticos',
    'Fluoroquinolonas orais': 'Fluoroquinolonas', 'Fluoroquinolonas injetáveis': 'Fluoroquinolonas', 'Fluoroquinolonas (orais e oftalmológicas)': 'Fluoroquinolonas', 'Tetraciclinas e associações': 'Tetraciclinas',
    'Inibidores de protease (antivirais)': 'Antivirais HIV (inibidores da protease)', 'Inibidores da transcriptase reversa não análogos de nucleosídeo': 'Antivirais HIV (inibidores da transcriptase reversa não análogos de nucleosídeo)',
    'Antivirais anti-HIV inibidores da transcriptase reversa nucleosídeos e nucleotídeos': 'Antivirais HIV (inibidores da transcriptase reversa análogos de nucleosídeo e nucleotídeo)',
    'Produtos para hepatites virais': 'Antivirais para hepatite C', 'Hipnóticos e sedativos não barbitúricos': 'Hipnóticos benzodiazepínicos',
    'Antineoplásicos inibidores da proteína quinase (BTK)': 'Inibidores da proteína quinase antineoplásicos (BTK)', 'Antineoplásicos inibidores da proteína quinase (JAK)': 'Inibidores da proteína quinase antineoplásicos (JAK)',
    'Inibidores de JAK (antineoplásicos)': 'Inibidores da proteína quinase antineoplásicos (JAK)', 'Inibidores de tirosina quinase do FGFR': 'Inibidores da proteína quinase antineoplásicos (FGFR)',
    'Inibidores de tirosina quinase do HER2': 'Inibidores da proteína quinase antineoplásicos (HER2)', 'Inibidores de tirosina quinase do VEGFR': 'Inibidores da proteína quinase antineoplásicos (VEGFR)',
    'Inibidores de c-MET': 'Inibidores da proteína quinase antineoplásicos (MET)', 'Outros inibidores de proteína quinase': 'Outros inibidores da proteína quinase antineoplásicos',
    'Antipsoriáticos sistêmicos (inibidores de interleucina)': 'Inibidores de interleucina', 'Outros agentes antitrombóticos': 'Outros antitrombóticos',
    'Hormônios contraceptivos monofásicos com estrogênios < 50 mcg': 'Contraceptivos hormonais combinados orais', 'Preparações orais com progestagênios somente': 'Progestagênios (contraceptivos orais)',
    'Vacina contra varicela': 'Vacinas contra varicela e herpes-zóster', 'Outros antiulcerosos': 'Outros fármacos para úlcera péptica e DRGE', 'Outros psicoestimulantes e nootrópicos': 'Nootrópicos',
    'Soluções de irrigação: glicina': 'Soluções de irrigação', 'Outras soluções de irrigação': 'Soluções de irrigação', 'Água destilada para injeção': 'Solventes e diluentes',
    'Outros produtos para disfunção erétil': 'Fármacos para disfunção erétil', 'Produtos para disfunção erétil (inibidores da PDE5)': 'Fármacos para disfunção erétil (inibidores da PDE5)',
}


# ---------- nome: a planilha vem toda em minúscula; siglas, gêneros e autores de planta voltam à grafia certa ----------
GENEROS = ('actaea aesculus aloe alpinia atropa bacillus bacopa borago bordetella bothrops branhamella cassia centaurium cephaelis cordia corynebacterium costus crataegus crotalus '
           'curcuma cynara davilla echinacea escherichia eucalyptus frangula gentiana ginkgo glycine glycyrrhiza haemophilus hamamelis harpagophytum hedera humulus hypericum '
           'jateorhiza klebsiella lachesis levisticum lonomia loxosceles matricaria maytenus melilotus micrurus mikania mycobacterium myroxylon nasturtium '
           'neisseria oryza panax papaver passiflora pelargonium persea persicaria petasites peumus phoneutria pinus piper plantago polygala polygonum polypodium primula rosmarinus '
           'rumex saccharomyces salix sambucus senna serenoa silybum smilax stryphnodendron symphytum tityus tribulus trifolium uncaria vaccinium valeriana verbena vitex zingiber').split()
AUTORES = ['L.', 'DC.', 'Merr.', 'Mill.', 'Moench', 'Gaertn.', 'Willd.', 'Roem.', 'Schult.', 'Wettst.', 'Pers.', 'B.L. Burtt', 'R.M. Sm.', 'Rafn', 'W.D.J.Koch', 'Gand.', 'Meissn.', 'Pall.',
           'Spreng.', 'Harms', 'R.Br.', 'C. A. Mey.', 'B. Mey.', 'P. Gaertn.', 'Scherb.', 'W. Bartram', 'Small', 'A. Gray', 'Hill', 'Elliot', 'Duhamel.', 'H.Lév', 'Forssk.', 'Aiton', 'Labill.',
           'Lam.', 'Miers', 'Mart.', 'Reiss.', 'Roscoe', 'Poir.', 'Delarbre', 'Brot.', 'A. Rich.']
SIGLAS_N = {r'(?<=fator )(ii|vii|viii|ix|x|xiii)\b': None, r'\b(bcg|hpv|nph|gm1|sv|acwy|c1(?= esterase)|c10-18|g1p(?=\[8\]))': None,
            r'(?<=hepatite )[ab]\b': None, r'(?<=polimixina )b\b|(?<=anfotericina )b\b|(?<=meningocócica )[bc]\b|(?<=botulínica )a\b|(?<=patente )v\b|(?<=tipo )[ab]\b': None,
            r'(?<=proteína )[cs]\b|(?<=vitamina )[bd]\d*\b|(?<=respiratório )a e b\b': lambda m: m[0].upper().replace(' E ', ' e '),
            r'\bvon willebrand': 'von Willebrand', r'anti-rho\(d\)': 'anti-Rho(D)', r'\bd-pantenol': 'D-pantenol', r'\bhib\b': 'Hib', r'\bdtpa\b': 'DTPa',
            r'(?<=adulto \()DTPa-vip': 'dTpa-VIP', r'DTPa-vip': 'DTPa-VIP', r'(?<= )(ga|ra|lu)(?=\))': lambda m: m[0].capitalize(), r'^ringer|(?<=\+ )ringer': 'Ringer'}


def caixa(n):
    n = n.lower()
    for x, y in SIGLAS_N.items():
        n = re.sub(x, y or (lambda m: m[0].upper()), n)
    n = re.sub(r'\b(' + '|'.join(GENEROS) + r')\b(?!-)', lambda m: m[0].capitalize(), n)
    if re.search('|'.join(g.capitalize() for g in GENEROS), n):
        for a in AUTORES:
            n = re.sub(r'(?<![\w.])' + re.escape(a.lower()) + (r'(?!\w)' if a[-1] != '.' else ''), a, n, flags=re.I)
    return n


def uma_classe(cls):
    if len(cls) > 1:
        a, b = cls[0], cls[1]
        c = CLASSE_PAR.get((a, b)) or CLASSE_PAR.get((a, '*'))
        if not c:
            c = a if b.startswith(('Outr', 'BRA em')) or 'ssocia' in a else b
        if 'pediátricas' in ' '.join(cls):
            c = 'Soluções de aminoácidos pediátricas'
    else:
        c = cls[0]
    if c in CLASSE_NOME:
        return CLASSE_NOME[c]
    m = re.match(r'^([^,()]+), ([^()]+)$', c)
    if m and c not in CLASSE_NOME.values():
        c = m[1] + ' (' + m[2] + ')'
    # "puros" é jargão da planilha (produto sem associação)
    return re.sub(r'^(\S+ .+) pur[oa]s?$', r'\1', c)


# mesma marca e mesma dose em duas páginas: fica só na do sal certo
VIA_ERRADA = {
    # via errada na planilha, corrigida pela bula do fabricante (26/12/2026): a hiperbárica da Hipolabor é intratecal, nunca IV; o tramadol da União Química é IV, IM ou SC; o Beclosol é spray nasal
    ('dipropionato de beclometasona', '50 MCG/DOSE SUS TOP'): '50 MCG/DOSE SUS SPR NAS',
    ('cloridrato de bupivacaína + glicose', '(5 + 80) MG/ML SOL INJ IV'): '(5 + 80) MG/ML SOL INJ IT',
    ('cloridrato de tramadol', '50 MG/ML SOL INJ IT/IV/IM/SC'): '50 MG/ML SOL INJ IV/IM/SC',
    # 2ª conferência (26/12/2026). Metotrexato 100 mg/mL é hipertônico: a bula do Fauldmetro (referência, aprovada em 05/09/2024) proíbe a via intratecal; a do MTX (Blau) cita a via.
    # Fica sem ela, e a página avisa (MEDAV no app.js)
    **{('metotrexato', f'100 MG/ML SOL INJ{x} IV/IM/IT'): f'100 MG/ML SOL INJ{x} IV/IM' for x in ('', '/DIL INFUS')},
    # ropivacaína da Hypofarma: a planilha só traz intra-articular; pela bula, 2 mg/mL é peridural e infiltração, 7,5 também intra-articular, 10 só peridural
    ('cloridrato de ropivacaína', '2 MG/ML SOL INJ IA'): '2 MG/ML SOL INJ PERI/INF', ('cloridrato de ropivacaína', '7,5 MG/ML SOL INJ IA'): '7,5 MG/ML SOL INJ IA/PERI/INF',
    ('cloridrato de ropivacaína', '10 MG/ML SOL INJ IA'): '10 MG/ML SOL INJ PERI',
    # Hypocaína: a bula é de infiltração, bloqueio e epidural; não é IM
    **{('cloridrato de lidocaína', f'{x} MG/ML SOL INJ EPI/IM'): f'{x} MG/ML SOL INJ EPI/INF' for x in (10, 20)},
    ('cloridrato de lidocaína + epinefrina', '(20,00+ 0,005) MG/ML SOL INJ EPI/IM'): '20 MG/ML + 0,005 MG/ML SOL INJ EPI/INF',
    # 3ª conferência (26/12/2026), página por página; lidas na bula, menos Vidaza, Benegrip Multi e prilocaína (pelas outras marcas da página)
    **{('cloridrato de venlafaxina', f'{x} MG CAP DURA'): f'{x} MG CAP DURA LIB PROL' for x in ('37,5', '75', '150')},  # Venlift OD
    ('cloridrato de tansulosina', '0,4 MG CAP DURA'): '0,4 MG CAP DURA LIB PROL', ('dicloridrato de trimetazidina', '35 MG COM REV'): '35 MG COM REV LIB PROL',  # Tamsulon; Vastarel MR e Vazidin MR
    ('docetaxel', '80 MG/ML SOL DIL INFUS IV'): '80 MG SOL DIL INFUS IV',  # Glenmark: 80 mg é o frasco (4 mL), não a concentração
    ('cloridrato de bendamustina', '45 MG/ML SOL INJ'): '45 MG/ML SOL DIL INFUS IV', ('fenobarbital sódico', '200 MG/ML SOL INJ'): '200 MG/ML SOL INJ IM',  # Musbeno; Carbital
    ('domperidona', '5 MG/ML SUS OR'): '5 MG/ML SUS GOT OR', ('ácido fólico', '5 MG/ML SOL OR'): '5 MG/ML SOL GOT OR',  # Domped e Acfol
    ('cloridrato de ciproeptadina + cobamamida', '0,8 MG/ML XPE'): '0,8 MG/ML + 0,2 MG/ML XPE', ('carbacol', '0,1 MG/ML SOL IVIT'): '0,1 mg/mL, solução injetável intraocular',  # Cobapetit; Ophtcol
    ('ferripolimaltose', '10 MG/ML SOL GOT'): '10 MG/ML SOL OR', ('fosfato de sódio dibásico + fosfato de sódio monobásico', '(160+60) MG/ML EMU AER RET'): '(160+60) MG/ML SOL RET',  # Dexfer (frasco de 100 mL com copo) e Enema JP: forma do cadastro da Anvisa
    ('cânfora + mentol + salicilato de metila', 'POM DERM'): '52,5 MG/G + 44,4 MG/G + 20 MG/G POM DERM',  # Gelol e Massageol
    ('bromidrato de hiosciamina + butilbrometo de escopolamina + dipirona + metilbrometo de homatropina', '300 MG + 1 MG + 0,0065 MG + 0,104 MG SOL OR'): '300 MG/ML + 1 MG/ML + 0,0065 MG/ML + 0,104 MG/ML SOL GOT OR',  # Tropinal
    ('acetato de racealfatocoferol + colecalciferol + palmitato de retinol', '11,76 + 0,04 + 30 MG/ML SOL OR'): '30 MG/ML + 1.600 UI/ML + 20.000 UI/ML SOL GOT OR', ('acetato de racealfatocoferol + colecalciferol + palmitato de retinol', '10 + 0,02 + 15 MG/ML SOL OR'): '15 mg + 800 UI + 10.000 UI por ampola de 3 mL, solução oral',  # Adeforte: a planilha dá a vitamina A em mg; a 2ª é por ampola de 3 mL
    **{('cefalexina', x + ' G PÓ SUS OR'): '100 MG/ML PO SUS GOT OR' for x in ('1,5', '3')},  # Keflex gotas: 1,5 g em 15 mL e 3 g em 30 mL
    ('acetato de racealfatocoferol + ácido ascórbico + biotina + cloridrato de piridoxina + cloridrato de tiamina + dexpantenol + ergocalciferol + fosfato sódico de riboflavina + nicotinamida + palmitato de retinol', 'SOL OR'): 'SOL GOT OR',  # Protovit Plus
    ('azacitidina', '100 MG/200 MG PO LIOF SUS INJ SC'): '100 MG PO LIOF SUS INJ SC',  # Vidaza: 200 mg é o pó com excipiente
    **{('cloridrato de prilocaína + felipressina', x + ' SOL INJ'): '30 MG/ML + 0,03 UI/ML SOL INJ' for x in ('30 MG/ML + 0,03 UI', '3% + 0,03 UI/ML')},
    ('alfacerliponase', '30 MG/ML SOL INFUS IT'): '30 MG/ML SOL INFUS ICV',  # Brineura: intracerebroventricular na bula
}
# A planilha diz "SOL OR" e põe o "frasco gotejador" na embalagem, que o cmed.py corta: dipirona 500 mg/mL saía como solução oral. Página → dose que só existe em gotas
# (GOT na embalagem da tabela da CMED de 12/2026; clorpromazina, periciazina, levocetirizina, escitalopram, Polaramine, Seki, Tropinal e Vomistop: lidos na bula em 26/12/2026).
# Fora: nistatina, que vem com conta-gotas e se toma em mL
GOTAS = {
    'acetato de retinol + colecalciferol': '50.000 UI/ML + 10.000 UI/ML', 'betametasona + maleato de dexclorfeniramina': '0,25 MG/ML + 2 MG/ML', 'bromazepam': '2,5 MG/ML', 'bromoprida': '4 MG/ML',
    'butilbrometo de escopolamina': '10 MG/ML', 'butilbrometo de escopolamina + dipirona': '6,67 MG/ML + 333,4 MG/ML', 'cafeína + citrato de orfenadrina + dipirona': '50 MG/ML + 35 MG/ML + 300 MG/ML',
    'cetoprofeno': '20 MG/ML', 'cetorolaco trometamina': '20 MG/ML', 'clonazepam': '2,5 MG/ML', 'cloridrato de adifenina + cloridrato de prometazina + dipirona': '6,67 MG/ML + 3,33 MG/ML + 333,33 MG/ML',
    'cloridrato de ambroxol': '7,5 MG/ML', 'cloridrato de amiodarona': '200 MG/ML', 'cloridrato de clobutinol + succinato de doxilamina': '48 MG/ML + 9 MG/ML', 'cloridrato de clorpromazina': '40 MG/ML',
    'cloridrato de fenilefrina + maleato de bronfeniramina': '2,5 MG/ML + 2 MG/ML', 'cloridrato de fenilefrina + maleato de clorfeniramina + paracetamol': '2 MG/ML + 2 MG/ML + 100 MG/ML',
    'cloridrato de fluoxetina': '20 MG/ML', 'cloridrato de levomepromazina': '40 MG/ML', 'cloridrato de memantina': '10 MG/ML', 'cloridrato de metoclopramida': '4 MG/ML', 'cloridrato de piridoxina + dimenidrinato': '5 MG/ML + 25 MG/ML',
    'cloridrato de procaína + mentol + sulfato de neomicina + tartarato de bismuto e sódio': '15 MG/ML + 25 MG/ML + 1 MG/ML + 15 MG/ML', 'cloridrato de procaína + sulfato de neomicina + tartarato de bismuto e sódio': '25 MG/ML + 25 MG/ML + 15 MG/ML',
    'cloridrato de tramadol': '100 MG/ML', 'colecalciferol': '14000 UI/ML', 'desloratadina': '1,25 MG/ML', 'dicloridrato de flunarizina': '5 MG/ML', 'dicloridrato de levocetirizina': '5 MG/ML', 'dipirona': '500 MG/ML',
    'dropropizina': '30 MG/ML', 'fendizoato de cloperastina': '35,4 MG/ML', 'fenobarbital': '40 MG/ML', 'ferripolimaltose': '50 MG/ML|100 MG/ML', 'fosfato sódico de prednisolona': '11 MG/ML', 'fumarato de cetotifeno': '1 MG/ML',
    'ibuprofeno': '50 MG/ML|100 MG/ML', 'levodropropizina': '30 MG/ML', 'maleato de dexclorfeniramina': '2,8 MG/ML', 'metilbrometo de homatropina': '2 MG/ML', 'metilbrometo de homatropina + simeticona': '2,5 MG/ML + 80 MG/ML',
    'nimesulida': '50 MG/ML', 'oxalato de escitalopram': '20 MG/ML', 'Papaver somniferum L.': '0,05 ML/ML', 'paracetamol': '200 MG/ML|140 MG/ML', 'periciazina': '40 MG/ML|10 MG/ML', 'picossulfato de sódio': '7,5 MG/ML',
    'colecalciferol + palmitato de retinol': '800 UI/ML + 3.000 UI/ML', 'glicinato férrico': '263,16 MG/ML', 'sulfato ferroso': '25 MG/ML', 'ácido fólico': '0,2 MG/ML',  # Vitadesan, Novofer Ped, Furp e Afolic infantil: na bula
    'resinato de diclofenaco': '15 MG/ML', 'simeticona': '75 MG/ML', 'ácido ascórbico': '200 MG/ML',
}
# Página em que o líquido sem via na planilha ("40 MG/ML SUS") só pode ser oral: a mesma dose saía em duas linhas
SO_ORAL = {'albendazol', 'amoxicilina + clavulanato de potássio', 'azitromicina', 'hemitartarato de rivastigmina', 'nistatina', 'sulfato de glicosamina', 'secnidazol', 'hidróxido de alumínio + hidróxido de magnésio + simeticona',
           'colecalciferol', 'sulfato de morfina', 'Plantago ovata Forssk.', 'ibuprofeno arginina', 'aspartato de ornitina', 'acetilcisteína', 'diosmina + flavonoides expressos em hesperidina'}
REPETIDA = {('fenobarbital', 'FENOCRIS', '100 MG/ML SOL INJ IM/IV'), ('fosfato sódico de prednisolona', 'PREDSIM', '20 MG COM')}


ORD = None  # páginas em que a ordem das doses é a da embalagem; None = as doses ainda estão na ordem da planilha
PRONTAS = {}  # páginas trazidas da base antiga pelo cmed.py --manter: nome → tem o aviso da ordem das doses


def unidade(n, a):
    """A planilha escreve UI e U para a mesma dose; toxina, enzima e vacina ficam como estão, porque ali U é outra unidade."""
    if ' + ' in n:  # 11,7 MG/2,7 MG e 450/50 MG: a barra separa os princípios ativos
        a = re.sub(r'^(\d[\d.,]*) ?(MG|MCG|UI) ?/ ?(\d[\d.,]*) ?(MG|MCG|UI)(?= [A-Z])', r'\1 \2 + \3 \4', a)
        a = re.sub(r'^(\d+)/(\d+) (MG) (?=COM|CAP|DRG)', r'\1 \3 + \2 \3 ', a)
    if n.startswith('ringer'):  # uma grafia só: (8,6 + 0,3 + 0,33) MG/ML
        v, resto, _ = cmed_doses.ler(a)
        if v:
            a = '(' + ' + '.join(('%g' % cmed_doses.val(x)[0]).replace('.', ',') for x in v) + ') MG/ML' + resto
    if re.search('insulina|nistatina|benzilpenicilina', n):
        return re.sub(r'(?<=\d) ?U(?![A-Z])', ' UI', a)
    return re.sub(r'(?<=\d) ?UI(?=/G)', ' U', a) if 'colagenase' in n or 'fibrinolisina' in n else a


def arrumar(d):
    """Padroniza os nomes, leva cada associação ao nome certo e padroniza de novo (a base crua usa outros nomes)."""
    global ORD
    r = passada(mover(passada([[e[0].lower()] + list(e[1:]) for e in d])))
    for e in r:
        c = CLASSE_FIXA.get(e[0]) or uma_classe(e[1])
        for p in e[2]:
            p[4] = sorted({unidade(e[0], VIA_ERRADA.get((e[0], a), a)) for a in p[4] if (e[0], p[0], a) not in REPETIDA})
        e[1] = [re.sub('^Progestágenos', 'Progestagênios', CLASSE_FIM.get(c, c))]
        e[0] = caixa(e[0])
    if ORD is None:
        ORD = [n for n in cmed_doses.ordenar(r, PRONTAS) if n != 'acetato de racealfatocoferol + colecalciferol + palmitato de retinol'] + [n for n, x in PRONTAS.items() if x]
        for e in r:  # "(160,00 + 12,50) MG" já virou "12,50 MG + 160,00 MG": tira os zeros que ficavam dentro do parêntese
            for p in e[2]:
                p[4] = sorted({apres(a) for a in p[4]})
    for e in r:
        if e[0] in SO_ORAL:
            for p in e[2]:
                p[4] = sorted({re.sub(r'(?<!COM )\b((?:SUS|SOL)(?: GOT)?)$', r'\1 OR', a) for a in p[4]})
        for x in filter(None, GOTAS.get(e[0], '').split('|')):
            for p in e[2]:
                p[4] = sorted({re.sub('^' + re.escape(x) + r' (SOL|SUS|EMU)(?: GOT)?(?: OR)?(?: GOT)?(?: PED)?$', x + r' \1 GOT OR', a) for a in p[4]})
    return r


# produto biológico pela RDC 55/2010 que a planilha chama de "Novo", "Similar" ou deixa sem tipo (a mesma página trazia insulina em 2 grupos)
BIOLOGICO = (r'insulina|vacina|imunoglobulina|fator |alfa(epoetina|interferona|foli|corio)|beta(interferona|foli)|albumina|enoxaparina|colagenase|cloranfenicol \+ colagenase|'
             r'somatropina|toxina botul|lisado bact|sulfato de condroitina \+|\S+mabe\b|\S+cepte\b')


def passada(d):
    out, lm, ref = {}, isentos(), referencias()
    for n, cls, prods, rx in d:
        cls = cls if isinstance(cls, list) else [cls]
        prods = [p for p in prods if 'TESTE' not in p[2].upper().split() and p[0] != 'TESTE VENCIMENTO']
        if not prods:
            continue
        nn = nome_final(n, prods, cls)
        e = out.get(nn)
        if e is None:
            e = out[nn] = [nn, list(cls), collections_od(), rx, len(prods)]
        else:
            if len(prods) > e[4]:
                e[1], e[4] = list(cls) + [c for c in e[1] if c not in cls], len(prods)
            else:
                e[1] += [c for c in cls if c not in e[1]]
            if rx and (not e[3] or PRIOR.index(rx[0]) < PRIOR.index(e[3][0])):
                e[3] = rx
        for p in prods:
            l, b = lab(p[2]), limpa(p[0])
            t = 'Referência' if p[1] not in ('Genérico', 'Biológico') and (b in ref or b + ' | ' + l in ref) else p[1]
            if b == 'SUPRENIQ':  # marca que a planilha chama de genérico (fulvestranto, Teva)
                t = 'Similar'
            if t in ('-', 'Novo', 'Similar') and re.match(BIOLOGICO, nn):
                t = 'Biológico'
            elif t == '-' and sa(b) == sa(nn):
                t = 'Genérico'
            q = e[2].setdefault((re.sub('[ -]', '', sa(b)), t, l), [b, t, l, 0, []])
            q[3] = q[3] or p[3]
            q[4] = sorted(set(q[4]) | {apres(a) for a in p[4]})
    r = []
    for k in sorted(out):
        n, cls, ps, rx, _ = out[k]
        cls = classes(cls)
        r.append([n, cls, list(ps.values()), com_limite(n, cls, list(ps.values()), receita(n, rx, lm))])
    return r


def collections_od():
    from collections import OrderedDict
    return OrderedDict()


def ler():
    s = open(DST, encoding='utf8').read()
    return json.loads(s[s.index('{'):s.rindex('}') + 1])


def gravar(pub, d):
    with open(DST, 'w', encoding='utf8') as f:
        f.write(HEAD + 'const MED=' + json.dumps({'pub': pub, 'ord': [i for i, e in enumerate(d) if e[0] in ORD], 'd': d}, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c') + ';\n')


if __name__ == '__main__':
    m = ler()
    ORD = {m['d'][i][0] for i in m['ord']} if 'ord' in m else None  # base já gravada: as doses já estão na ordem do nome
    assoc = {e[0] for e in m['d'] if ' + ' in e[0]}
    d = arrumar(m['d'])
    if assoc != {e[0] for e in d if ' + ' in e[0]}:
        raise SystemExit('Mudou o nome de uma associação: a ordem das doses vem da planilha. Refazer com cmed.py (ou o script da lista em vigor) a partir da base crua.')
    print('substâncias:', len(m['d']), '→', len(d), '| produtos:', sum(len(e[2]) for e in m['d']), '→', sum(len(e[2]) for e in d))
    nomes = {e[0].lower() for e in d}
    print('regra sem substância na base:', [k for k in {**RX, **CLASSE_FIXA} if k not in nomes])
    gravar(m['pub'], d)
