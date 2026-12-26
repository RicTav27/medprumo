"""Põe as doses das associações na ordem do nome da página (26/12/2026).

A página leva os princípios ativos em ordem alfabética e a planilha traz as doses na ordem do rótulo: em metade das apresentações
as duas não batiam. Ex.: em "besilato de anlodipino + ramipril", o Naprix A "10 mg + 5 mg" é ramipril 10 e anlodipino 5.

De onde sai a ordem, da fonte mais segura para a menos:
1. ORDEM com posição ('12', '213'), abaixo: a composição conhecida da associação. Vence o nome porque a planilha às vezes troca
   (genérico de dipirona + orfenadrina + cafeína com "300 + 50 + 35", quando a orfenadrina é 35 e a cafeína é 50);
2. nome do produto que lista os princípios ativos (genérico): as doses seguem a ordem do nome;
3. a mesma combinação de doses já conhecida por um genérico da página;
4. só existe um jeito de encaixar cada dose nas que aquele princípio ativo tem sozinho (ou nas já resolvidas);
5. ORDEM com a ordem do rótulo, por marca ou por doses possíveis.
O que sobra fica na ordem da embalagem, e a página avisa: o nome entra em MED.ord.

Conferido em 26/12/2026: onde o passo 4 tem um encaixe só, usando apenas os remédios isolados, ele repete a ordem do nome do genérico em 54 de 54.
"""
import collections
import itertools
import re
import unicodedata


def sa(s):
    return ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if unicodedata.category(c) != 'Mn')


# '21' = posição de cada dose, da menor (1) para a maior, na ordem do nome da página; só onde uma dose é sempre menor que a outra.
# (1, 0) = para cada princípio ativo da página, qual dose do rótulo é a dele (0 = a primeira).
R2 = {  # princípio ativo de dose menor primeiro no nome: '12'; dose maior primeiro: '21'
    '12': '''acetato de dexametasona + clotrimazol|acetato de dexametasona + fumarato de clemastina|dexametasona + fumarato de clemastina|adapaleno + fosfato de clindamicina
anfotericina b + cloridrato de tetraciclina|artesunato + cloridrato de mefloquina|benzilpenicilina potassica + benzilpenicilina procaina|besilato de anlodipino + cloridrato de benazepril
besilato de anlodipino + perindopril arginina|acetato de betametasona + fosfato dissodico de betametasona|nitrato de cerio + sulfadiazina de prata|betametasona + maleato de dexclorfeniramina|bisacodil + docusato de sodio|bromazepam + sulpirida|brometo de glicopirronio + maleato de indacaterol
brometo de ipratropio + bromidrato de fenoterol|bromidrato de dextrometorfano + guaifenesina|butilbrometo de escopolamina + dipirona|cafeina + dipirona|canabidiol + tetraidrocanabinol
carbomer + sorbitol|carmelose sodica + glicerol|citrato de fentanila + droperidol|clatrato de etinilestradiol betaciclodextrina + drospirenona|clavulanato de potassio + ticarcilina dissodica
clindamicina + peroxido de benzoila|clordiazepoxido + cloridrato de amitriptilina|cloreto de benzalconio + cloridrato de lidocaina|cloreto de benzetonio + cloridrato de lidocaina
cloreto de colina + racemetionina|cloreto de metiltioninio + metenamina|cloridrato de cinchocaina + policresuleno|cloridrato de ciprofloxacino + hidrocortisona|cloridrato de fenilefrina + cloridrato de lidocaina
cloridrato de fenilefrina + cloridrato de tetracaina|cloridrato de fenilefrina + paracetamol|cloridrato de lidocaina + glicose|cloridrato de nafazolina + maleato de feniramina|cloridrato de nafazolina + sulfato de zinco
cloridrato de naloxona + cloridrato de oxicodona|cloridrato de palonosetrona + netupitanto|cloridrato de piridoxina + dimenidrinato|cloridrato de piridoxina + glicinato de magnesio
cloridrato de tansulosina + succinato de solifenacina|cloridrato de tetracaina + isetionato de hexamidina|colecalciferol + palmitato de retinol|cumarina + troxerrutina|desoximetasona + sulfato de neomicina
dextrana + hipromelose|etinilestradiol + gestodeno|hidroclorotiazida + losartana potassica|hidroclorotiazida + valsartana|hidroclorotiazida + irbesartana|hidroclorotiazida + telmisartana|dimeticona + magaldrato|dipropionato de beclometasona + sulfato de salbutamol|drospirenona + estetrol|enxofre + peroxido de benzoila|escina + salicilato de dietilamonio
etinilestradiol + etonogestrel|etinilestradiol + levonorgestrel|etinilestradiol + norelgestromina|fator viii de coagulacao + fator von willebrand|felodipino + succinato de metoprolol
fludroxicortida + sulfato de neomicina|foscarbidopa + foslevodopa|fosfato de codeina + paracetamol|fosfato de sodio dibasico + fosfato de sodio monobasico|fosfato dissodico de betametasona + sulfato de gentamicina
fosfato dissodico de dexametasona + sulfato de neomicina|hidroxiquinolina + trolamina|humulus lupulus l. + valeriana officinalis l.
indapamida + perindopril|indapamida + perindopril arginina|isoniazida + rifampicina|lamivudina + zidovudina|laurilsulfato de sodio + sorbitol|ledipasvir + sofosbuvir|levomentol + salicilato de metila
lidocaina + sulfato de polimixina b|loratadina + sulfato de pseudoefedrina|maleato de dexbronfeniramina + sulfato de pseudoefedrina|manitol + sorbitol|mentol + salicilato de metila
sulfato de condroitina + sulfato de glicosamina|sulfato de efedrina + teofilina|tipiracila + trifluridina|acido folico + ferripolimaltose|nitrato de nafazolina + sulfato de zinco''',
    '21': '''propionato de fluticasona + xinafoato de salmeterol|acetato de bazedoxifeno + estrogenios conjugados|acetato de medroxiprogesterona + cipionato de estradiol|acetato de nomegestrol + estradiol|acetato de noretisterona + etinilestradiol
acetato de racealfatocoferol + acido folico|acetato de retinol + colecalciferol|alginato de sodio + bicarbonato de potassio|amoxicilina + clavulanato de potassio|amoxicilina + sulbactam pivoxila
amoxicilina sodica + sulbactam sodico|benzocaina + cloreto de cetilpiridinio|budesonida + fumarato de formoterol|cafeina + cloridrato de ciclobenzaprina|citrato de sodio + cloreto de sodio
clioquinol + hidrocortisona|cloreto de potassio + furosemida|cloreto de sodio + sulfato de magnesio|cloridrato de articaina + epinefrina|cloridrato de articaina + hemitartarato de epinefrina
cloridrato de azelastina + propionato de fluticasona|cloridrato de bupivacaina + hemitartarato de epinefrina|cloridrato de bupropiona + cloridrato de naltrexona|cloridrato de ciproeptadina + cobamamida
cloridrato de clobutinol + succinato de doxilamina|cloridrato de levobupivacaina + hemitartarato de epinefrina|cloridrato de lidocaina + epinefrina|cloridrato de lidocaina + hemitartarato de epinefrina
cloridrato de lidocaina + hemitartarato de norepinefrina|cloridrato de lidocaina + pivalato de fluocortolona|cloridrato de mepivacaina + epinefrina|cloridrato de metformina + empagliflozina
cloridrato de metformina + fosfato de sitagliptina|cloridrato de metformina + cloridrato de sitagliptina|cloridrato de metformina + glibenclamida|cloridrato de olopatadina + furoato de mometasona
cloridrato de pseudoefedrina + cloridrato de triprolidina|dicloridrato de flunarizina + mesilato de diidroergocristina|didrogesterona + estradiol|diosmina + flavonoides expressos em hesperidina
desogestrel + etinilestradiol|dipropionato de betametasona + fosfato dissodico de betametasona|acido salicilico + dipropionato de betametasona|dipropionato de beclometasona + fumarato de formoterol|fenol + mentol|fosfato de clindamicina + tretinoina|furoato de fluticasona + trifenatato de vilanterol|glecaprevir + pibrentasvir
guaifenesina + sulfato de terbutalina|ivacaftor + tezacaftor|lopinavir + ritonavir|metronidazol + nitrato de miconazol|naproxeno sodico + succinato de sumatriptana|nitrato de isoconazol + valerato de diflucortolona
nivolumabe + relatlimabe|pertuzumabe + trastuzumabe|sofosbuvir + velpatasvir|sulfametoxazol + trimetoprima|sulfato de ceftolozana + tazobactam sodico|tinidazol + tioconazol|acido acetilsalicilico + cafeina
acido acetilsalicilico + acido ascorbico|acido ascorbico + citrato de zinco|acido ascorbico + gliconato de zinco|acido bempedoico + ezetimiba|acido borico + cloreto de benzalconio|acido glicolico + hidroquinona
alfafolitropina + alfalutropina|cloridrato de fenilefrina + maleato de bronfeniramina|glycine max (l.) merr. + persea americana mill.''',
}
ORDEM = {n: k for k, v in R2.items() for n in re.split(r'[|\n]', v)}
ORDEM.update({
    'acetato de hidrocortisona + lidocaina + oxido de zinco + subacetato de aluminio': '1342',
    'acetato de hidroxocobalamina + fosfato dissodico de citidina + trifosfato trissodico de uridina': '132',
    'alginato de sodio + bicarbonato de sodio + carbonato de calcio': '312', 'atropa belladonna + cloreto de metiltioninio + cloridrato de acriflavina + metenamina': '1324',
    'benzocaina + mentol + triclosana': '312', 'bicarbonato de sodio + cloreto de potassio + cloreto de sodio + macrogol': '2134',
    'bictegravir sodico + entricitabina + hemifumarato de tenofovir alafenamida': '231', 'bimatoprosta + maleato acido de timolol + tartarato de brimonidina': '132',
    'brometo de glicopirronio + budesonida + fumarato de formoterol': '231', 'brometo de glicopirronio + dipropionato de beclometasona + fumarato de formoterol': '231',
    'bromidrato de hiosciamina + butilbrometo de escopolamina + dipirona + metilbrometo de homatropina': '2143', 'cafeina + citrato de orfenadrina + dipirona': '213',
    'cafeina + citrato de orfenadrina + paracetamol': '213', 'cafeina + cloridrato de isometepteno + dipirona': '123', 'cafeina + dipirona + maleato de clorfeniramina': '231',
    'cafeina + dipirona + mesilato de di-hidroergotamina': '231', 'cafeina + dipirona + mucato de isometepteno': '132', 'calamina + canfora + cloridrato de difenidramina': '312',
    'carbidopa + entacapona + levodopa': '132', 'cianocobalamina + cloridrato de piridoxina + diclofenaco sodico + nitrato de tiamina': '1234',
    'cianocobalamina + cloridrato de piridoxina + fosfato de dexametasona + nitrato de tiamina': '2314', 'cianocobalamina + fluoreto de sodio + fosfato de calcio tribasico': '123',
    'cilastatina sodica + imipenem + relebactam': '231', 'citrato de sodio + cloreto de amonio + cloridrato de difenidramina': '231',
    'cloreto cromico + sulfato cuprico + sulfato de manganes + sulfato de zinco': '1324', 'cloreto de potassio + cloreto de sodio + glicose': '123',
    'clorfenesina + cloridrato de tetracaina + valerato de betametasona': '321', 'cloridrato de adifenina + cloridrato de prometazina + dipirona': '213',
    'cloridrato de etambutol + isoniazida + pirazinamida + rifampicina': '3142', 'cloridrato de fenazopiridina + sulfametoxazol + trimetoprima': '132',
    'cloridrato de fenilefrina + fosfato dissodico de dexametasona + sulfato de neomicina': '312', 'cloridrato de fenilefrina + maleato de carbinoxamina + paracetamol': '213',
    'cloridrato de fenilefrina + maleato de clorfeniramina + paracetamol': '123', 'cloridrato de lidocaina + matricaria chamomilla l. + polidocanol': '231',
    'cloridrato de metoclopramida + dimeticona + pepsina': '123', 'cloridrato de nafazolina + dexpantenol + maleato de mepiramina': '231',
    'cloridrato de nafazolina + fosfato dissodico de dexametasona + sulfato de neomicina': '213', 'cloridrato de piridoxina + cloridrato de tiamina + fosfato sodico de riboflavina + nicotinamida': '2314',
    'cloridrato de piridoxina + dimenidrinato + frutose + glicose': '2134', 'cloridrato de piridoxina + mecobalamina + nitrato de tiamina': '213',
    'colecalciferol + oxido de zinco + palmitato de retinol': '213', 'crataegus rhipidophylla gand. + passiflora incarnata + salix alba l.': '123', 'canfora + levomentol + oleo de eucalipto': '321',
    'dextrana + glicerol + hipromelose': '123', 'dimeticona + hidroxido de aluminio + hidroxido de magnesio': '132', 'dolutegravir sodico + lamivudina + sulfato de abacavir': '123',
    'elexacaftor + ivacaftor + tezacaftor': '321', 'fluclorolona acetonida + hidroquinona + tretinoina': '132', 'hidroxipropil guar + macrogol + propilenoglicol': '132',
    'hidroxido de aluminio + hidroxido de magnesio + oxetacaina': '321', 'lecitina de ovo + oleo de soja + triglicerideos de cadeia media': '123', 'sofosbuvir + velpatasvir + voxilaprevir': '312',
    'acido acetilsalicilico + cafeina + hidroxido de aluminio + maleato de mepiramina': '3241', 'acido acetilsalicilico + cafeina + paracetamol': '213',
    'acido acetilsalicilico + carbonato de magnesio + glicinato de aluminio': '321', 'acido ascorbico + cloridrato de piperidolato + hesperidina': '132',
    'acido ascorbico + dipirona + maleato de clorfeniramina': '231', 'acido citrico + oxido de magnesio + picossulfato de sodio': '321', 'acido folico + cianocobalamina + ferro quelato': '213',
    'canfora + cloreto de benzalconio + oxido de zinco': '213', 'canfora + mentol + salicilato de metila': '213', 'acido aminobenzoico + cistina + levedura + nitrato de tiamina + pantotenato de calcio + queratina': '126453',
    'decanoato de testosterona + fempropionato de testosterona + isocaproato de testosterona + propionato de testosterona': '4231',
    'gentiana lutea l. + primula veris l. e/ou primula elatior (l.) hill + rumex crispus l. + sambucus nigra l. + verbena officinalis l.': '12345',
    'oleo de oliva + oleo de peixe + oleo de soja + triglicerideos de cadeia media': '2134', 'oleo de soja + triglicerideos c10-18 + triglicerideos de cadeia media': '213',
    # a dose de um pode ser maior ou menor que a do outro: vale a ordem do rótulo (bulas lidas em 26/12/2026: Naprix A e Concor Anlo)
    'besilato de anlodipino + ramipril': (1, 0), 'besilato de anlodipino + hemifumarato de bisoprolol': (1, 0), 'besilato de anlodipino + indapamida + perindopril arginina': (2, 1, 0),
    'hemifumarato de bisoprolol + hidroclorotiazida': (0, 1), 'ivacaftor + lumacaftor': [{94, 125, 188}, {75, 100, 150, 200}],
    # extrato de Silybum 127,27 mg = silimarina 70 mg
    'racemetionina + silybum marianum (l.) gaertn.': [{100}, {70, 127.27, 140}],
    # unidades diferentes (mg e UI)
    'ascorbato de sodio + citrato de zinco + colecalciferol': (0, 2, 1), 'cloridrato de lidocaina + fluocinolona acetonida + sulfato de neomicina + sulfato de polimixina b': (3, 0, 1, 2),
    'colecalciferol + fosfato de calcio tribasico': (1, 0), 'cloranfenicol + colagenase': (1, 0), 'alendronato de sodio + colecalciferol': (0, 1), 'hialuronidase + valerato de betametasona': (1, 0),
    # soro de reidratação: conta em mEq (cloreto de sódio 2,05 g/L = 35; citrato de potássio 2,16 = 20 de K; citrato de sódio 0,98 = 10 de Na)
    'citrato de potassio + citrato de sodio + cloreto de sodio + glicose': {'FLORALYTE': (1, 2, 0, 3), 'HIDRALYTE': (3, 1, 0, 2)},
    'acetato de noretisterona + estradiol': {'ESTALIS': (1, 0), 'NATIFA PRO UBD': (1, 0), 'SYSTEN CONTI': (1, 0)},
    'cianocobalamina + cloridrato de piridoxina + nitrato de tiamina': {'': '123', 'CITONEURIN': None},  # o Citoneurin de 1 mg tem 100 e 50 mg: não se sabe qual é qual
    'cianocobalamina + cloridrato de piridoxina + cloridrato de tiamina': {'': '123', 'TIPICI': None},
    'insulina degludeca + liraglutida': (0, 1), 'insulina glargina + lixisenatida': (0, 1), 'cloranfenicol + desoxirribonuclease + fibrinolisina': (2, 0, 1), 'dexametasona + sulfato de neomicina + sulfato de polimixina b': (0, 1, 2),
    'hidrocortisona + sulfato de neomicina + sulfato de polimixina b': (0, 1, 2), 'nistatina + oxido de zinco': {'': None},
    'carbonato de calcio + colecalciferol': (0, 1), 'benzoilmetronidazol + nistatina': (0, 1), 'colecalciferol + menaeptenona': (0, 1), 'fibrinogenio + trombina': (0, 1), 'cloridrato de prilocaina + felipressina': (0, 1),
})
SAL = (r'\b(cloridrato|dicloridrato|sulfato|bissulfato|acetato|maleato|fumarato|hemifumarato|citrato|tartarato|hemitartarato|bitartarato|bromidrato|brometo|besilato|mesilato|tosilato|succinato|fosfato|nitrato|benzoato|'
       r'cipionato|dipropionato|propionato|valerato|furoato|palmitato|decanoato|enantato|embonato|pamoato|lactato|gliconato|butilbrometo|metilbrometo|mucato|clonixinato|xinafoato|trifenatato|hidroxinaftoato|resinato|'
       r'estolato|pivalato|sodic[oa]|dissodic[oa]|potassic[oa]|calcic[oa]|magnesic[oa]|medoxomila|cilexetila|arginina|erbumina|desoproxila|alafenamida|meglumina|trometamina|trometamol|de|di|do|da|mono|\w*idratad[oa]|'
       r'anidr[oa]|micronizad[oa]|acido)\b')
NUM = r'\d[\d.]*(?:,\d+)?'
UN = r'(?:(?:MG|MCG|G|UI|UTR|U)\b(?:/(?:[\d,]+\s?)?\w+)?|%)'
FORMA = r'(?=\s+[A-ZÓ]|$)'


def raiz(c):
    c = re.sub(r'[^a-z0-9 ]', ' ', re.sub(SAL, ' ', sa(c)))
    return re.sub(r'\s+', ' ', c).strip()


def ler(a):
    """(doses em ordem [(número, unidade)], resto do texto, tinha parênteses) ou (None, a, False). Lê "(10 + 5) MG", "10 MG + 5 MG", "10 + 5 MG" e a mistura."""
    pos, v, par = 0, [], a.startswith('(')
    while True:
        m = re.compile(r'\(\s*(' + NUM + r'(?:\s*\+\s*' + NUM + r')+)\s*\)\s*(' + UN + ')').match(a, pos) or re.compile('(' + NUM + r'(?:\s*\+\s*' + NUM + r')*)\s*(' + UN + ')').match(a, pos)
        if not m:
            return None, a, False
        v += [(x.strip(), m[2]) for x in m[1].split('+')]
        pos = m.end()
        m = re.compile(r'\s*\+\s*(?=[\d(])').match(a, pos)
        if not m:
            break
        pos = m.end()
    if len(v) < 2 or not re.compile(FORMA).match(a, pos):
        return None, a, False
    if '/' in v[-1][1] and not any('/' in u for _, u in v[:-1]):  # "20 MG + 0,5 MG/G": as duas são por grama
        v = [(x, u + v[-1][1][v[-1][1].index('/'):]) for x, u in v[:-1]] + v[-1:]
    return v, a[pos:], par


# embalagem com comprimidos diferentes: cada um com o nome do que leva
CP, CR = 'comprimidos', 'comprimidos revestidos'
CICLO = {
    'acetato de ciproterona + valerato de estradiol': {'2 MG COM REV + (2 + 1) MG COM REV': 'Estradiol 2 mg; estradiol 2 mg + ciproterona 1 mg, ' + CR},
    'levonorgestrel + valerato de estradiol': {'2 MG COM REV + (2 + 0,25) MG COM REV': 'Estradiol 2 mg; estradiol 2 mg + levonorgestrel 0,25 mg, ' + CR},
    'didrogesterona + estradiol': {'1 MG COM REV BCO + (1+ 10) MG COM REV CINZA': 'Estradiol 1 mg (branco); estradiol 1 mg + didrogesterona 10 mg (cinza), ' + CR},
    'dienogeste + valerato de estradiol': {'3 MG + (2 + 2) MG + (2 + 3) MG + 1 MG COM REV': 'Estradiol 3 mg; estradiol 2 mg + dienogeste 2 mg; estradiol 2 mg + dienogeste 3 mg; estradiol 1 mg, ' + CR},
    'desogestrel + etinilestradiol': {
        '(0,125 MG+0,030 MG) COM + (0,025 MG +0,040 MG) COM': 'Desogestrel 0,125 mg + etinilestradiol 0,03 mg; desogestrel 0,025 mg + etinilestradiol 0,04 mg, ' + CP,
        '150/20 MCG 21 COM REV + 0/0 MCG 2 COM REV + 0/10 MCG 5 COM REV': 'Desogestrel 150 mcg + etinilestradiol 20 mcg (21); sem hormônio (2); etinilestradiol 10 mcg (5), ' + CR},
    'etinilestradiol + levonorgestrel': {'(0,05 MG + 0,03 MG) COM REV + (0,075 MG + 0,04 MG) COM REV + (0,125 MG + 0,03 MG) COM REV':
        'Etinilestradiol 0,03 mg + levonorgestrel 0,05 mg; etinilestradiol 0,04 mg + levonorgestrel 0,075 mg; etinilestradiol 0,03 mg + levonorgestrel 0,125 mg, ' + CR},
    'cafeina + dipirona + maleato de clorfeniramina': {
        **{f'250 MG + 30 MG (VERDE){x}250 MG + 2 MG (AMARELO) COM REV': 'Dipirona 250 mg + cafeína 30 mg (verde); dipirona 250 mg + clorfeniramina 2 mg (amarelo), ' + CR for x in ('/', '/ ', ' /', ' / ')},
        '(250 + 30) MG + (250 + 2) MG COM REV': 'Dipirona 250 mg + cafeína 30 mg; dipirona 250 mg + clorfeniramina 2 mg, ' + CR},
    'cloridrato de fenilefrina + maleato de carbinoxamina + paracetamol': {
        **{x: 'Paracetamol 400 mg + fenilefrina 20 mg (amarelo); paracetamol 400 mg + carbinoxamina 4 mg (laranja), ' + CP
           for x in ('400 MG + 20 MG COM AMARELO/400 MG + 4 MG COM LARANJA', '(400 + 20) MG COM AMARELO / (400 + 4) MG COM LARANJA')},
        '400 MG + (400 MG + 20 MG) + (400 MG + 4 MG) COM': 'Paracetamol 400 mg; paracetamol 400 mg + fenilefrina 20 mg; paracetamol 400 mg + carbinoxamina 4 mg, ' + CP},
    'cloridrato de fenilefrina + paracetamol': {'(400 + 20,0) MG COM + 400 MG COM': 'Paracetamol 400 mg + fenilefrina 20 mg; paracetamol 400 mg, ' + CP},
    'elexacaftor + ivacaftor + tezacaftor': {
        '(100 + 50 + 75) MG COM REV + 150 MG COM REV': 'Elexacaftor 100 mg + tezacaftor 50 mg + ivacaftor 75 mg; ivacaftor 150 mg, ' + CR,
        '(50 + 25 + 37,5) MG COM REV + 75 MG COM REV': 'Elexacaftor 50 mg + tezacaftor 25 mg + ivacaftor 37,5 mg; ivacaftor 75 mg, ' + CR,
        '(100 + 50 + 75) MG GRAN OR + 75 MG GRAN OR': 'Elexacaftor 100 mg + tezacaftor 50 mg + ivacaftor 75 mg; ivacaftor 75 mg, granulado oral',
        '(80 + 40 + 60) MG GRAN OR + 59,5 MG GRAN OR': 'Elexacaftor 80 mg + tezacaftor 40 mg + ivacaftor 60 mg; ivacaftor 59,5 mg, granulado oral'},
    'ivacaftor + tezacaftor': {'(100 + 150) MG COM REV + 150 MG COM REV': 'Tezacaftor 100 mg + ivacaftor 150 mg; ivacaftor 150 mg, ' + CR},
    'cloridrato de donepezila + cloridrato de memantina': {'(10 + 5) MG COM REV + (10 + 10) MG COM REV + (10 + 15) MG COM REV + (10 + 20) MG COM REV':
        'Donepezila 10 mg + memantina 5 mg, 10 mg, 15 mg ou 20 mg, ' + CR},
    'brometo de umeclidinio + furoato de fluticasona + trifenatato de vilanterol': {'100 MCG PO INAL OR': '62,5 MCG + 100 MCG + 25 MCG PO INAL OR'},  # a planilha só traz a fluticasona; doses da bula
    'nirmatrelvir + ritonavir': {'150 MG COM REV + 100 MG COM REV': 'Nirmatrelvir 150 mg; ritonavir 100 mg, ' + CR},
    'plantago ovata forssk. + senna alexandrina mill.': {'(520 MG/G + 22 MG/G) + 99,45 MG/G GRAN': '(520 MG/G + 22 MG/G) + 99,45 MG/G GRAN'},  # as 2 primeiras são do Plantago (semente e casca)
}
# kit em que cada parte é um princípio ativo: ordem das partes no rótulo
KIT = {'amoxicilina + claritromicina + esomeprazol magnesico': (0, 1, 2), 'amoxicilina + claritromicina + lansoprazol': (2, 1, 0), 'amoxicilina + claritromicina + omeprazol': (2, 1, 0),
       'amoxicilina + lansoprazol + levofloxacino': (2, 0, 1), 'brometo de umeclidinio + trifenatato de vilanterol': (0, 1), 'candesartana cilexetila + felodipino': (0, 1)}


def val(x):
    v, u = float(x[0].replace('.', '').replace(',', '.')), re.sub(r'\s', '', x[1])
    if u.startswith('MCG'):
        v, u = v / 1000, 'MG' + u[3:]
    elif u.startswith('G'):
        v, u = v * 1000, 'MG' + u[1:]
    return round(v, 6), u


def posicao(o, v):
    pos = sorted(range(len(v)), key=lambda j: val(v[j])[0])
    return tuple(pos[int(c) - 1] for c in o)


def ordenar(d, prontas=()):
    """Troca as doses de lugar em d e devolve os nomes das páginas em que sobrou apresentação sem ordem conhecida. prontas: páginas que já estavam em ordem."""
    dose, conhecida, linhas = collections.defaultdict(set), collections.defaultdict(set), []
    for n, _, ps, _ in d:
        if n in prontas:
            continue
        cs = n.split(' + ')
        ks = [raiz(c) for c in cs]
        for p in ps:
            nome = [raiz(x) for x in re.split(r'\s*\+\s*|\s+E\s+', p[0])]
            do_nome = tuple(nome.index(k) for k in ks) if len(cs) > 1 and sorted(nome) == sorted(ks) and len(set(ks)) == len(ks) else None
            for i, a in enumerate(p[4]):
                ordem = do_nome
                if len(cs) == 1:
                    m = re.match('^(' + NUM + r')\s*(' + UN + ')', a)
                    if m:
                        dose[ks[0]].add(val(m.groups()))
                elif a in CICLO.get(sa(n), ''):
                    p[4][i] = CICLO[sa(n)][a]
                elif '+' in a and sa(n) in KIT:
                    x = re.split(r'\s*\+\s*', a)
                    assert len(x) == len(cs), (n, a)
                    p[4][i] = ' + '.join(x[j] for j in KIT[sa(n)])
                elif '+' in a:
                    v, resto, par = ler(a)
                    if v and len(v) == len(cs):
                        if isinstance(ORDEM.get(sa(n)), str):
                            ordem = posicao(ORDEM[sa(n)], v)
                        linhas.append((n, ks, p, i, v, resto, par, ordem))
                        if ordem:
                            t = tuple(val(v[j]) for j in ordem)
                            conhecida[n].add(t)
                    else:
                        linhas.append((n, ks, p, i, None, a, False, None))
    for n, ts in conhecida.items():
        for t in ts:
            for c, x in zip(n.split(' + '), t):
                dose[raiz(c)].add(x)
    grupo = collections.defaultdict(list)
    for x in linhas:
        if x[4]:
            grupo[x[0], x[2][0], x[2][2]].append([val(y) for y in x[4]])

    def acha(n, ks, p, v):
        k, vs = len(ks), grupo[n, p[0], p[2]]
        qs = list(itertools.permutations(range(k))) if k < 6 else []
        if len(set(ks)) < k:  # dois sais do mesmo princípio ativo: só a lista ORDEM resolve
            vs = []
        for serve in (lambda t: t in conhecida[n], lambda t: all(x in dose[c] for c, x in zip(ks, t))):
            ok = [q for q in qs if vs and all(serve(tuple(w[j] for j in q)) for w in vs)]
            if len({tuple(tuple(w[j] for j in q) for w in vs) for q in ok}) == 1:
                return ok[0]
        o = ORDEM.get(sa(n))
        if isinstance(o, dict):
            o = o[p[0]] if p[0] in o else o.get('')
        if isinstance(o, list):  # doses possíveis de cada um
            o = next((q for q in qs if all(val(v[j])[0] in s for j, s in zip(q, o))), None)
        return posicao(o, v) if isinstance(o, str) else o

    sobra = set()
    for n, ks, p, i, v, resto, par, ordem in linhas:
        if not v:
            sobra.add(n)
            continue
        q = ordem or acha(n, ks, p, v)
        if q is None:
            if len({val(x) for x in v}) > 1:
                sobra.add(n)
            q = range(len(v))
        v = [v[j] for j in q]
        if par and (len(v) > 4 or re.search(r'\+\s*[\d(]', resto)):  # kit ou lista longa: fica entre parênteses
            p[4][i] = '(' + ' + '.join(x for x, _ in v) + ') ' + v[0][1] + resto
        else:
            p[4][i] = ' + '.join(x + ' ' + u for x, u in v) + resto
    for _, _, ps, _ in d:
        for p in ps:
            p[4] = sorted(set(p[4]))
    return sorted(sobra)
