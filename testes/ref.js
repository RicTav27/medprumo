/* Valores esperados: cada caso preenche a ferramenta e exige trechos no resultado (#out, espaços juntados).
   Valor esperado tirado da fonte ou calculado à mão, nunca copiado do app. Falha → código 1 (Erro no checar.py).
   Ferramenta nova ou revisada: 2 a 3 casos, um de cada lado de cada corte.
   Linha: [id, {campo: valor}, {seletor: opção}, [trechos que o resultado precisa ter]] */
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM('<!doctype html><body>'+fs.readFileSync(__dirname+'/medcalc.html','utf8')+'</body>',{runScripts:'dangerously',url:'https://x.test/'});
const w=dom.window;w.scrollTo=()=>{};w.matchMedia=()=>({matches:false});const errs=[];w.addEventListener('error',e=>errs.push(e.message));
const MEC=(...v)=>['Anticoncepcional oral combinado','Injetável combinado mensal','Progestágeno isolado oral','Injetável trimestral (AMPD)','Implante de etonogestrel','DIU de cobre','SIU-LNG'].map((n,i)=>new RegExp(n.replace(/[()]/g,'\\$&')+'(?:(?!Categoria).)*Categoria '+v[i]+'(?! ou)'));
const C=[
 // Curvas OMS: valores das tabelas oficiais (anthro e anthroplus 1.1.0). 0 a 5 anos até 1826 dias; peso/idade até antes de 121 meses
 ['oms',{odm:'2026-12-21',obd:'2021-12-21',owt:'16',oht:'107'},{osx:'1',opos:'H'},['OMS 2006','z −1,02','z −0,64','z −0,99']],
 ['oms',{odm:'2026-12-21',obd:'2021-12-20',owt:'16',oht:'107'},{osx:'1',opos:'H'},['OMS 2007','z −1,07','z −0,60','z −1,09']],
 ['oms',{odm:'2026-12-21',obd:'2021-11-21',owt:'16',oht:'107'},{osx:'2',opos:'H'},['OMS 2007','z −0,95','z −0,54','z −0,93']],
 ['oms',{odm:'2026-12-21',obd:'2016-11-21',owt:'27',oht:'135'},{osx:'1',opos:'H'},['z −0,92','z −0,50','z −1,10']],
 ['oms',{odm:'2026-12-21',obd:'2016-11-20',owt:'27',oht:'135'},{osx:'1',opos:'H'},['só até 10 anos','z −0,50','z −1,10']],
['gold',{gdv:85,gdr:1,gde:'_0',gds:'_0'},{},['GOLD 1','Grupo A','um LAMA']],            // GOLD 2027: grupo A começa com LAMA
['gold',{gdv:45,gdr:1,gde:'_0',gds:'_1'},{},['GOLD 3','Grupo B','LABA + LAMA']],
['tfg',{cr:1,age:50},{sex:'M'},['92mL/min','KDIGO G1']],            // CKD-EPI 2021
['tfg',{cr:1,age:50},{sex:'F'},['69mL/min','KDIGO G2']],            // κ 0,7, α −0,241, ×1,012
['tfg',{cr:1.33,age:64},{sex:'M'},['59,6mL/min','KDIGO G3a']],   // 59,69: não mostrar 60 com G3a
['pam',{pms:100,pmd:47},{},['64,6mmHg','Abaixo de 65']],           // (100 + 2×47)/3 = 64,67
['pam',{pms:101,pmd:47},{},['65mmHg','≥ 65']],                     // 65,0
['tsat',{tsfe:59,tsct:300},{},['19,6%','Abaixo de 20%']],          // 59/300 = 19,67%
['gasa',{gsa1:3.3,gsa2:2.2},{},['1,1g/dL','GASA ≥ 1,1']],          // 3,3 − 2,2 = 1,1 (sem erro de vírgula flutuante)
['cg',{cga:60,cgw:70,cgc:1.2},{cgs:'M'},['65mL/min']],              // (140−60)×70/(72×1,2) = 64,8
['imc',{wt:82,ht:170},{},['28,4kg/m²','Sobrepeso']],
['imc',{wt:72.25,ht:170},{},['25,0kg/m²','Sobrepeso']],             // OMS: ≥ 25
['imc',{wt:72,ht:170},{},['24,9kg/m²','Eutrofia']],
['imc',{wt:72.2,ht:170},{},['24,98kg/m²','Eutrofia']],            // 24,98: não mostrar 25,0 com Eutrofia
['imc',{wt:53.4,ht:170},{},['18,47kg/m²','Baixo peso']],           // OMS: < 18,5
['imc',{wt:86.7,ht:170},{},['30,0kg/m²','Obesidade grau I']],       // OMS: ≥ 30
['gpg',{gwp:72.2,gwh:170},{},['Eutrofia','24,98 kg/m²']],          // mesmo corte no IMC pré-gestacional
['ag',{na:140,cl:104,hco3:24,alb:2},{},['AG medido12,0','AG corrigido (albumina)17,0']],
['ca',{cat:8,alb2:2},{},['9,6mg/dL']],                              // Ca + 0,8×(4 − alb)
['nac',{na2:130,gli:600},{},['Hillier (fator 2,4)142,0','Katz (fator 1,6)138,0']],
['ldl',{ct:200,hdl:50,tg:150},{},['Friedewald120','Não-HDL-c150']],
['qtc',{qt:400,fc:75},{sex2:'M'},['Bazett447','Fridericia431']],     // RR 0,8 s
['meld',{bil:2,crm:1.5,inr:1.5},{sexm:'M'},['MELD17']],
['osm',{osn:140,osg:90,osu:30},{},['290mOsm/kg']],                  // 2Na + glicose/18 + ureia/6
['sc',{scw:70,sch:170},{},['Mosteller1,82']],
['vm',{vmh:170},{vms:'M'},['66,0kg','VC 6 mL/kg (alvo)396 mL']],    // 50 + 0,91×(170 − 152,4)
['fib4',{fba:50,fbs:40,fbl:25,fbp:200},{},['2,00','Indeterminado']], // entre 1,3 e 2,67
['ttkg',{tku:40,tkp:4,tkuo:600,tkpo:300},{},['5,0']],
// TTKG (Choi 2008: < 6 inadequado; Ethier 1990: esperado >= 10 na hipercalemia, até 3 na hipocalemia; Osm U >= Osm P)
['ttkg',{tku:71,tkp:6,tkuo:600,tkpo:300,tkna:60},{},['5,9','Baixo para hipercalemia']],
['ttkg',{tku:72,tkp:6,tkuo:600,tkpo:300,tkna:60},{},['6,0','Indeterminado']],
['ttkg',{tku:120,tkp:6,tkuo:600,tkpo:300,tkna:60},{},['10,0','Resposta renal adequada']],
['ttkg',{tku:18,tkp:3,tkuo:600,tkpo:300,tkna:60},{},['3,0','extrarrenal']],
['ttkg',{tku:19,tkp:3,tkuo:600,tkpo:300,tkna:60},{},['Perda renal de K']],
['ttkg',{tku:40,tkp:6,tkuo:295,tkpo:300,tkna:60},{},['Inválido']],
['ttkg',{tku:30,tkp:6,tkuo:295,tkpo:290,tkna:60},{},['4,9','Baixo para hipercalemia']],
// Glasgow-Blatchford (Lancet 2000, Tabela 1): ureia >= 10 e < 25 mmol/L = 4, >= 25 = 6. Ureia 150,15 mg/dL = 25,0 mmol/L
['blatch',{bur:150.15,bhb:14,bpa:120},{bsx:'M'},['6pontos','25,0 mmol/L: 6']],
['blatch',{bur:149.5,bhb:14,bpa:120},{bsx:'M'},['4pontos']],
// PECARN lactente febril: cortes de 2019 (4.090 e 1,71) e da AAP 2021 (4.000 e 0,5)
['pecarnfi',{pf1:'0',pf2:3000,pf3:0.5},{},['Infecção bacteriana grave improvável']],
['pecarnfi',{pf1:'0',pf2:3000,pf3:0.6},{},['Baixo risco só pelo PECARN']],
['pecarnfi',{pf1:'0',pf2:3000,pf3:1.72},{},['Não é baixo risco']],
// ASH 2018: intermediaria (4 a 5) x alta (6 a 8)
['quatrots',{ft1:'2',ft2:'2',ft3:'0',ft4:'1'},{},['profilática se alto risco de sangramento']],
['quatrots',{ft1:'2',ft2:'2',ft3:'0',ft4:'2'},{},['em dose terapêutica e pedir imunoensaio']],
['quatrots',{ft1:'2',ft2:'1',ft3:'0',ft4:'0'},{},['alto valor preditivo negativo']],
// NICE NG158: >= 2 provável (ultrassom), <= 1 improvável (D-dímero)
['wellst',{wt1:true,wt2:true,wt3:false,wt4:false,wt5:false,wt6:false,wt7:false,wt8:false,wt9:false,wt10:false},{},['TVP provável','Ultrassom venoso proximal em até 4 h']],
['wellst',{wt1:true,wt2:false,wt3:false,wt4:false,wt5:false,wt6:false,wt7:false,wt8:false,wt9:false,wt10:false},{},['TVP improvável','D-dímero. Se positivo']],
// KASL 2026: GASA >= 1,1 com proteína >= 2,5 g/dL = causa cardíaca; < 2,5 = cirrose
['gasa',{gsa1:3.5,gsa2:1.5,gsa3:2.5},{},['2,0','doença cardíaca']],
['gasa',{gsa1:3.5,gsa2:1.5,gsa3:2.4},{},['2,0','compatível com cirrose']],
// AHA/ACC 2026, Fig. 1 e Tabela 3: Wells < 2 PERC, 2 a 6 D-dímero, > 6 imagem
['wellsp',{wp1:false,wp2:false,wp3:true,wp4:false,wp5:false,wp6:false,wp7:false},{},['1,5','TEP improvável','PERC']],
['wellsp',{wp1:false,wp2:false,wp3:true,wp4:true,wp5:false,wp6:false,wp7:false},{},['3,0','TEP improvável','D-dímero com YEARS']],
['wellsp',{wp1:true,wp2:true,wp3:false,wp4:false,wp5:false,wp6:false,wp7:false},{},['6,0','TEP provável','Faixa moderada']],
['wellsp',{wp1:true,wp2:true,wp3:false,wp4:false,wp5:false,wp6:true,wp7:false},{},['7,0','TEP provável','Probabilidade alta']],
['genebra',{gb0:'3',gb1:false,gb2:false,gb3:false,gb4:false,gb5:false,gb6:false,gb7:false},{},['Probabilidade baixa','PERC']],
['genebra',{gb0:'3',gb1:true,gb2:false,gb3:false,gb4:false,gb5:false,gb6:false,gb7:false},{},['Probabilidade intermediária','D-dímero com YEARS']],
['genebra',{gb0:'5',gb1:false,gb2:true,gb3:false,gb4:false,gb5:true,gb6:false,gb7:false},{},['11','Probabilidade alta','Exame de imagem']],
// EASL 2024, Fig. 2: < 1,3 baixo, 1,3 a 2,67 indeterminado, > 2,67 alto; > 65 anos, corte inferior 2,0. TGP 25: FIB-4 = idade x TGO / (plaquetas x 5)
['fib4',{fba:50,fbs:26,fbl:25,fbp:200},{},['Indeterminado','Elastografia']],
['fib4',{fba:50,fbs:25,fbl:25,fbp:200},{},['Baixo risco','1 a 3 anos']],
['fib4',{fba:50,fbs:53.4,fbl:25,fbp:200},{},['Indeterminado']],
['fib4',{fba:50,fbs:54,fbl:25,fbp:200},{},['Alto risco','hepatologia']],
['fib4',{fba:65,fbs:25,fbl:25,fbp:200},{},['1,63','Indeterminado']],
['fib4',{fba:66,fbs:25,fbl:25,fbp:200},{},['1,65','Baixo risco']],
// AHA/ASA 2026: dupla antiagregação a partir de ABCD2 4
['abcd2',{ab1:'1',ab2:'1',ab3:'2',ab4:'0',ab5:'0'},{},['4/ 7','AAS + clopidogrel']],
['abcd2',{ab1:'1',ab2:'1',ab3:'1',ab4:'0',ab5:'0'},{},['3/ 7','1,0%']],
// Diretriz Brasileira de IC 2026: ferritina < 100, ou 100 a 299 com TSAT < 20%
['tsat',{tsfe:19,tsct:100},{},['Abaixo de 20%','abaixo de 300 µg/L']],
['tsat',{tsfe:20,tsct:100},{},['Entre 20% e 45%']],
// NICE NG249: escore baixo não afasta o risco
['morse',{mo1:'25',mo2:'0',mo3:'0',mo4:'0',mo5:'0',mo6:'0'},{},['Risco médio','não afasta o risco']],
['morse',{mo1:'25',mo2:'0',mo3:'0',mo4:'20',mo5:'0',mo6:'0'},{},['Risco alto']],
// ESGE e ACG 2021: <= 1 é risco muito baixo. PAS 105 = 1, 95 = 2
['blatch',{bur:30,bhb:14,bpa:105},{bsx:'M'},['1ponto','Risco muito baixo']],
['blatch',{bur:30,bhb:14,bpa:95},{bsx:'M'},['2pontos','Risco não baixo']],
['phoenix',{px0:'_3',px1:'_2',px2:'0',px3:'0',pxp:100,pxf:50},{},['Respiratório2']], // Phoenix Tabela 2: P/F 200 com VMI = 2 (100 a 200)
['phoenix',{px0:'_3',px1:'_2',px2:'0',px3:'0',pxp:201,pxf:100},{},['Respiratório1']], // P/F 201 com VMI = 1 (< 400)
['phoenix',{px0:'_3',px1:'_2',px2:'0',px3:'0',pxs:88,pxf:40},{},['Respiratório2']], // S/F 220 com VMI = 2 (148 a 220)
['gaso',{gph:7.36,gpc:36,ghc:20},{},['Acidose metabólica','36,0 a 40,0']], // pH normal, HCO₃⁻ baixo; Winter 1,5×20 + 8 ± 2
['gaso',{gph:7.40,gpc:40,ghc:24},{},['Sem distúrbio evidente']], // tudo na faixa
['gaso',{gph:7.25,gpc:30,ghc:14,gna:140,gcl:115,gal:2},{},['AG corrigido','16,0 (elevado)','0,60']], // AG 11; +2,5×(4−2) = 16; (16−10)/(24−14)
['gaso',{gph:7.25,gpc:30,ghc:14,gna:140,gcl:115},{},['11,0 (normal)','AG urinário']], // sem albumina: AG 11 normal
['gaso',{gph:7.25,gpc:30,ghc:13},{},['Acidose metabólica','25,5 a 29,5']], // Winter 1,5×13 + 8 ± 2
['gaso',{gph:7.36,gpc:60,ghc:33.3},{},['Acidose respiratória (pH ainda normal) crônica','31,0 a 36,0']], // González 2018, Tabela 2: pCO₂ 60 → 33,3; faixa de 24 + 0,35×20 = 31 a 24 + 0,5×20 + 2 = 36
['gaso',{gph:7.34,gpc:60,ghc:33.3},{},['Acidose respiratória crônica']], // mesma linha, pH no limite inferior da Tabela 2 (7,33 a 7,39)
['gaso',{gph:7.32,gpc:60,ghc:31},{},['Acidose respiratória crônica']], // Palmer & Clegg, AJKD 2025, caso 5 (admissão): crônica compensada
['gaso',{gph:7.37,gpc:60,ghc:31},{},['Acidose respiratória (pH ainda normal) crônica']], // idem, caso 4 (basal)
['gaso',{gph:7.30,gpc:60,ghc:30},{},['entre aguda e crônica']], // abaixo de 31 e longe do agudo (26)
['gaso',{gph:7.39,gpc:60,ghc:36},{},['Acidose respiratória (pH ainda normal) crônica']], // limite superior: 34 + 2 = 36
['gaso',{gph:7.40,gpc:60,ghc:36.5},{},['possível alcalose metabólica']], // acima de 36
['gaso',{gph:7.16,gpc:31,ghc:8,gna:136,gcl:118},{},['Acidose metabólica + acidose respiratória','10,0 (normal)']], // Palmer & Clegg, AJKD 2025, caso 1
['gaso',{gph:7.46,gpc:18,ghc:15,gna:138,gcl:102},{},['Alcalose respiratória + AG elevado','possível acidose metabólica de AG elevado']], // Palmer & Clegg, AJKD 2025, caso 2 (salicilato)
['gaso',{gph:7.61,gpc:34,ghc:34,gna:141,gcl:94},{},['Alcalose mista (metabólica + respiratória)','13,0 (elevado)']], // Palmer & Clegg, AJKD 2025, caso 3
['gaso',{gph:7.53,gpc:60,ghc:40,gna:138,gcl:88},{},['Alcalose metabólica + acidose respiratória']], // Palmer & Clegg, AJKD 2025, caso 4 (3 dias)
['gaso',{gph:7.18,gpc:80,ghc:33,gna:135,gcl:88},{},['crônica agudizada','14,0 (elevado)']], // Palmer & Clegg, AJKD 2025, caso 5 (12 h)
['gaso',{gph:7.2,gpc:25,ghc:10,gna:140,gcl:110},{},['Acidose metabólica compensada','acidose de AG elevado + acidose de AG normal']], // Palmer & Clegg, AJKD 2025, caso 6
['gaso',{gph:7.38,gpc:34,ghc:20,gna:136,gcl:84},{},['32,0 (elevado)','acidose de AG elevado + alcalose metabólica']], // Palmer & Clegg, AJKD 2025, caso 7
['gaso',{gph:7.48,gpc:30,ghc:22,gna:138,gcl:102},{},['Alcalose respiratória aguda']], // Palmer & Clegg, AJKD 2025, caso 8; AG 14 no limite, sem alerta
['gaso',{gph:7.4,gpc:40,ghc:24,gna:140,gcl:101},{},['AG elevado com pH']], // AG 15, acima de 14
['gaso',{gph:7.4,gpc:40,ghc:24,gna:140,gcl:102},{},['Sem distúrbio evidente']], // AG 14, no limite
['gaso',{gph:7.44,gpc:47,ghc:32},{},['Alcalose metabólica (pH ainda normal) compensada ou','37,4 a 47,4']], // 0,7×32 + 20 ± 5 (Javaheri 1982)
['gaso',{gph:7.32,gpc:55,ghc:27.1},{},['Acidose respiratória aguda']], // Brackett 1965, Tabela 1: voluntário em hipercapnia aguda
['gaso',{gph:7.31,gpc:53,ghc:26},{},['Acidose respiratória aguda']], // Brackett 1965, Tabela 1: voluntário em hipercapnia aguda
['gaso',{gph:7.32,gpc:52,ghc:25.9},{},['Acidose respiratória aguda']], // Brackett 1965, Tabela 1: voluntário em hipercapnia aguda
['gaso',{gph:7.26,gpc:61,ghc:26.8},{},['Acidose respiratória aguda']], // Brackett 1965, Tabela 1: voluntário em hipercapnia aguda
['gaso',{gph:7.32,gpc:51,ghc:25.4},{},['Acidose respiratória aguda']], // Brackett 1965, Tabela 1: voluntário em hipercapnia aguda
['gaso',{gph:7.33,gpc:49,ghc:25},{},['Acidose respiratória aguda']], // Brackett 1965, Tabela 1: voluntário em hipercapnia aguda
['gaso',{gph:7.33,gpc:50,ghc:25.1},{},['Acidose respiratória aguda']], // Brackett 1965, Tabela 1: voluntário em hipercapnia aguda
['gaso',{gph:7.19,gpc:75,ghc:27.7},{},['Acidose respiratória aguda']], // Brackett 1965, Tabela 1: voluntário em hipercapnia aguda
['gaso',{gph:7.17,gpc:76,ghc:27.2},{},['Acidose respiratória aguda']], // Brackett 1965, Tabela 1: voluntário em hipercapnia aguda
['gaso',{gph:7.17,gpc:76,ghc:26.9},{},['Acidose respiratória aguda']], // Brackett 1965, Tabela 1: voluntário em hipercapnia aguda
['gaso',{gph:7.12,gpc:90,ghc:28.7},{},['Acidose respiratória aguda']], // Brackett 1965, Tabela 1: voluntário em hipercapnia aguda
['gaso',{gph:7.19,gpc:72,ghc:27},{},['Acidose respiratória aguda']], // Brackett 1965, Tabela 1: voluntário em hipercapnia aguda
['gaso',{gph:7.16,gpc:79,ghc:27.2},{},['Acidose respiratória aguda']], // Brackett 1965, Tabela 1: voluntário em hipercapnia aguda
['gaso',{gph:7.16,gpc:77,ghc:26.6},{},['Acidose respiratória aguda']], // Brackett 1965, Tabela 1: voluntário em hipercapnia aguda
['gaso',{gph:7.51,gpc:27,ghc:21.9},{},['Alcalose respiratória aguda']], // Arbus 1969, Tabela 2: hipocapnia aguda, 10 min
['gaso',{gph:7.54,gpc:27,ghc:23.7},{},['Alcalose respiratória aguda']], // Arbus 1969, Tabela 2: hipocapnia aguda, 10 min
['gaso',{gph:7.59,gpc:23,ghc:22.4},{},['Alcalose respiratória aguda']], // Arbus 1969, Tabela 2: hipocapnia aguda, 10 min
['gaso',{gph:7.62,gpc:18,ghc:19.3},{},['Alcalose respiratória aguda']], // Arbus 1969, Tabela 2: hipocapnia aguda, 10 min
['gaso',{gph:7.59,gpc:22,ghc:21.2},{},['Alcalose respiratória aguda']], // Arbus 1969, Tabela 2: hipocapnia aguda, 10 min
['gaso',{gph:7.6,gpc:21,ghc:21.2},{},['Alcalose respiratória aguda']], // Arbus 1969, Tabela 2: hipocapnia aguda, 10 min
['gaso',{gph:7.64,gpc:18,ghc:20.4},{},['Alcalose respiratória aguda']], // Arbus 1969, Tabela 2: hipocapnia aguda, 10 min
['gaso',{gph:7.62,gpc:19,ghc:20.4},{},['Alcalose respiratória aguda']], // Arbus 1969, Tabela 2: hipocapnia aguda, 10 min
['gaso',{gph:7.46,gpc:32,ghc:23},{},['Alcalose respiratória aguda']], // Arbus 1969, Tabela 2: hipocapnia aguda, 10 min
['gaso',{gph:7.46,gpc:33,ghc:23.8},{},['Alcalose respiratória aguda']], // Arbus 1969, Tabela 2: hipocapnia aguda, 10 min
['gaso',{gph:7.52,gpc:30,ghc:24.8},{},['Alcalose respiratória aguda']], // Arbus 1969, Tabela 2: hipocapnia aguda, 10 min
['gaso',{gph:7.55,gpc:22,ghc:20.3},{},['Alcalose respiratória aguda']], // Arbus 1969, Tabela 2: hipocapnia aguda, 10 min
['gaso',{gph:7.24,gpc:60,ghc:25.0},{},['Acidose respiratória + acidose metabólica','25,1 a 27,9']], // Brackett 1965, Tabela 3: abaixo de 25,1
['gaso',{gph:7.55,gpc:30,ghc:25.7},{},['Alcalose respiratória + alcalose metabólica','21,0 a 25,6']], // Arbus 1969, Tabela 1: acima de 25,6
['gaso',{gph:7.38,gpc:34,ghc:20,gna:136,gcl:84},{},['possível alcalose metabólica']], // Palmer & Clegg, AJKD 2025, caso 7
['gaso',{gph:7.20,gpc:40,ghc:24},{},['Conferir os valores','15,2']], // 24×40÷63,1 = 15,2
['gaso',{gph:7.33,gpc:47,ghc:24},{gam:'v'},['Triagem sem alteração evidente','não exclui distúrbio','40 (±6)']], // Batlle 2026, Tabela 1, medianas: arterial 7,37, 39 e 23 (0,9224×47 − 3,642 = 39,7)
['gaso',{gph:7.34,gpc:45,ghc:24},{gam:'v'},['7,39 (±0,05)','38 (±6)','hipercapnia arterial improvável']], // idem, mulheres: arterial 7,39 e 37; pCO₂ venosa 45 no limite
['gaso',{gph:7.32,gpc:47,ghc:25},{gam:'v'},['7,37 (±0,05)','40 (±6)','não confirma nem afasta']], // idem, homens: arterial 7,37 e 40
['gaso',{gph:7.27,gpc:43,ghc:20},{gam:'v'},['18,3 (±2,3)','HCO₃⁻ arterial estimado']], // Batlle 2026, Figura 4C: estimado 18,3, medido 17
['gaso',{gph:7.32,gpc:59,ghc:30},{gam:'v'},['29,1 (±2,3)']], // idem: 29,09, medido 29
['gaso',{gph:7.37,gpc:69,ghc:40},{gam:'v'},['38,7 (±2,3)']], // idem: 38,67, medido 39
['gaso',{gph:7.07,gpc:28,ghc:8},{gam:'v'},['7,11 (±0,05)','22 (±6)']], // Figuras 1D e 2D: pH 7,11 e pCO₂ 22,19
['gaso',{gph:7.53,gpc:67,ghc:55},{gam:'v'},['7,58 (±0,05)','58 (±6)']], // Figuras 1D e 2D: pH 7,58 e pCO₂ 58,16
['gaso',{gph:7.20,gpc:40,ghc:15,gna:138,gcl:98},{gam:'v'},['Sugere acidose metabólica','25,0 (elevado)','Colher gasometria arterial']],
['gaso',{gph:7.20,gpc:55,ghc:20},{gam:'v'},['Sugere acidose metabólica + possível acidose respiratória']],
['gaso',{gph:7.52,gpc:52.5,ghc:41.5},{},['Alcalose metabólica compensada']], // PMC5377013, internação: 7,0 kPa
['gaso',{gph:7.48,gpc:50.3,ghc:36.2},{},['Alcalose metabólica compensada']], // idem, reinternação: 6,7 kPa
['gaso',{gph:7.48,gpc:42,ghc:30.5},{},['Alcalose metabólica compensada']], // idem, após potássio: 5,6 kPa
['gaso',{gph:7.46,gpc:55,ghc:40},{},['Alcalose metabólica compensada','43,0 a 55,0']], // Berend 2014: 40 + 15 = 55
['gaso',{gph:7.45,gpc:56,ghc:40},{},['acidose respiratória']], // acima de 55
['gaso',{gph:7.47,gpc:30.7,ghc:21.7},{},['Alcalose respiratória crônica']], // Krapf 1991, Tabela 1, média dos 4 voluntários sem acidose em hipocapnia crônica
['gaso',{gph:7.47,gpc:29.9,ghc:21},{},['Alcalose respiratória crônica']], // Krapf 1991, Figura 3, voluntário
['gaso',{gph:7.46,gpc:30.5,ghc:21.2},{},['Alcalose respiratória crônica']], // Krapf 1991, Figura 3, voluntário
['gaso',{gph:7.47,gpc:30.8,ghc:21.7},{},['Alcalose respiratória crônica']], // Krapf 1991, Figura 3, voluntário
['gaso',{gph:7.48,gpc:31.7,ghc:22.8},{},['as faixas se sobrepõem: definir pela história']], // Krapf 1991, Figura 3, voluntário: valor também cabe na faixa aguda
['gaso',{gph:7.55,gpc:20,ghc:17.3},{},['Alcalose respiratória crônica','14,0 a 18,4']], // Krapf 1991, 0,41 × 20 + 9,1 = 17,3
['gaso',{gph:7.16,gpc:31,ghc:8},{},['Diferença de até 4 mEq/L']], // Palmer 2025, caso 1: calculado 10,8
['gaso',{gph:7.53,gpc:60,ghc:40},{},['Conferir os valores','erro de digitação']], // Palmer 2025, caso 4: calculado 48,8
['gaso',{gph:7.20,gpc:25,ghc:9.5},{},['Avaliar com urgência: acidemia grave']], // SRLF/SFMU 2019: pH ≤ 7,20
['gaso',{gph:7.55,gpc:47,ghc:40},{},['Avaliar com urgência: alcalemia grave (pH de 7,55 ou mais)']], // Do, AJKD 2022: ≥ 7,55 na alcalose metabólica
['gaso',{gph:7.60,gpc:20,ghc:19},{},['Avaliar com urgência: alcalemia grave (pH de 7,60 ou mais)','respiratório: menor mortalidade']], // Anderson 1987: mortalidade 48,5% acima de 7,60; mecanismo por Gur 2024
['gaso',{gph:7.56,gpc:48,ghc:42},{},['metabólico: maior mortalidade']], // Gur 2024: alcalemia metabólica tem pior desfecho
['gaso',{gph:7.15,gpc:40,ghc:13.5},{gam:'v'},['acidemia grave (pH até 7,20), pelo pH arterial estimado']], // 1,023×7,15 − 0,1224 = 7,192
['lra',{lrb:1,lra:1.9},{},['KDIGO 1']],                             // KDIGO: 1,5 a 1,9×
['lra',{lrb:1,lra:2},{},['KDIGO 2']],                               // 2,0 a 2,9×
['lra',{lrb:1,lra:3},{},['KDIGO 3']],                               // ≥ 3,0×
['ofidico',{of0:'bot',ofb1:'m'},{},['6frascos','SABR, SABL ou SABC']],   // PCDT 2026, Quadro 6: botrópico moderado = 6
['ofidico',{of0:'cro',ofc1:'g'},{},['20frascos','SAC ou SABC']],         // Quadro 8: crotálico grave = 20
['ofidico',{of0:'ela',ofe1:'l'},{},['Elapídico leve','24 horas']],      // Quadro 9: elapídico leve, sem número de frascos,
['raiva',{rv0:'l',rv1:'d'},{},['Vacina + soro']],                          // NT 8/2022, Quadro 3: leve + morcego/silvestre = vacina + soro
['raiva',{rv0:'l',rv1:'a'},{},['Observar o animal por 10 dias']],            // leve + cão observável = só observar
['raiva',{rv0:'g',rv1:'c',rv2:'50'},{},['Para 50','2.000','1.000']],   // Quadro 2: 50 kg = 2000 UI SAR e 1000 UI IGHAR,
['tetano',{tt0:'a',tt1:'i'},{},['Vacina + soro','IGHAT 250 UI']],     // GVS 2024, Quadro 4: alto risco + incerta = vacina e soro
['tetano',{tt0:'m',tt1:'c'},{},['Sem vacina nem soro']],               // risco mínimo, 5 a 10 anos = nada
['tetano',{tt0:'a',tt1:'c'},{},['Reforço da vacina','sem soro']],      // alto risco, 5 a 10 anos = reforço (nota d)
['tetano',{tt0:'a',tt1:'e'},{},['Reforço da vacina','Considerar IGHAT ou SAT']],  // situações especiais, alto risco: reforço, soro a considerar se cuidados posteriores inadequados (nota e)
['espiro',{spa:50,sph:175,spf:4.5,spv:3.6},{spsx:'M'},['VEF₁/CVF e CVF acima do LIN','LIN 72,2%','LIN 3,93 L']], // Pereira 2007 homem: VEF₁/CVF 120,3 − 0,175×175 − 0,197×50 = 79,8, LIN − 7,6; CVF 4,83, LIN − 0,90
['espiro',{spa:50,sph:175,spf:4,spv:2.4},{spsx:'M'},['Distúrbio ventilatório obstrutivo leve','62% do previsto']], // 60% < LIN 72,2; VEF₁ 2,4/3,866 = 62% (SBPT 2024: leve ≥ 60)
['espiro',{spa:50,sph:175,spf:3.95,spv:1.55},{spsx:'M'},['obstrutivo moderado','40,1% do previsto']], // 1,55/3,866 = 40,09%: moderado (grave ≤ 40), não mostrar 40
['espiro',{spa:50,sph:175,spf:3.95,spv:1.5},{spsx:'M'},['obstrutivo grave','39% do previsto']], // 38,8% ≤ 40
['espiro',{spa:50,sph:175,spf:3.95,spv:2,spv2:2.3},{spsx:'M'},['Resposta significativa','7,8% do previsto']], // (2,3 − 2,0)/3,866 = 7,8% ≥ 7 com exame alterado
['espiro',{spa:50,sph:175,spf:3.95,spv:2,spv2:2.2},{spsx:'M'},['Sem resposta significativa','5,2% do previsto']], // 5,2% < 7
['espiro',{spa:40,sph:160,spf:2,spv:1.7},{spsx:'F'},['CVF reduzida com VEF₁/CVF normal','grau moderado','58% do previsto']], // mulher: CVF 3,452, LIN 2,812; 57,9% (moderado 51–65)
['espiro',{spa:9,sph:130,spf:1.6,spv:1.2},{spsx:'F',spc:'0'},['Distúrbio ventilatório obstrutivo','previsto 92,1%','LIN 82,2%']], // Jones 2020 menina branca: 1,437685 − 0,106215×ln 130; LIN 1,313149 − 0,100805×ln 130
['espiro',{spa:15,sph:170,spf:4,spv:3.4},{spsx:'M'},['Sem equação brasileira para a idade']], // 13 a 24 anos (homens): Mallozi 1995, sem equação
['pimax',{rma:40,rmi:60},{rmsx:'M'},['49% do previsto','123 cmH₂O','133 cmH₂O']], // Neder 1999: 155,3 − 0,80×40 = 123,3; 165,3 − 0,81×40 = 132,9; 60/123,3 = 49%
['pimax',{rma:60},{rmsx:'F'},['81cmH₂O','79 cmH₂O']], // 110,4 − 0,49×60 = 81,0; 115,6 − 0,61×60 = 79,0
['lus',{},{ls1d:'1',ls1e:'1',ls2d:'1',ls2e:'1',ls3d:'1',ls3e:'1',ls4d:'1',ls4e:'1',ls5d:'1',ls5e:'1',ls6d:'1',ls6e:'1'},['12/ 36','6 / 18']], // 12 regiões × 1
['lus',{},{ls1d:'0',ls1e:'3',ls2d:'1',ls2e:'3',ls3d:'2',ls3e:'3',ls4d:'3',ls4e:'3',ls5d:'0',ls5e:'3',ls6d:'0',ls6e:'3'},['24/ 36','18 / 18']], // direito 6 + esquerdo 18
['lus',{},{lsm:'t',ls1d:'1',ls1e:'1',ls2d:'1',ls2e:'1',ls3d:'1',ls3e:'1',ls4d:'1',ls4e:'1',ls5d:'1',ls5e:'1',ls6d:'1',ls6e:'1'},['Baixo risco de desconforto pós-extubação','9%']], // Soummer 2012, Tabela 3: fim do TRE < 13 = 9%, RV 0,20
['lus',{},{lsm:'t',ls1d:'2',ls1e:'1',ls2d:'1',ls2e:'1',ls3d:'1',ls3e:'1',ls4d:'1',ls4e:'1',ls5d:'1',ls5e:'1',ls6d:'1',ls6e:'1'},['Faixa inconclusiva','32%']], // 13: faixa 13 a 17 = 32%, RV 0,91
['lus',{},{lsm:'t',ls1d:'0',ls1e:'3',ls2d:'1',ls2e:'3',ls3d:'2',ls3e:'3',ls4d:'3',ls4e:'3',ls5d:'0',ls5e:'3',ls6d:'0',ls6e:'3'},['Alto risco de desconforto pós-extubação','85%']], // 24 > 17 = 85%, RV 11,8
['holl',{hsw:45},{},['2.000mL/dia','Volume de manutenção em 24 h']],   // 1.500 + 20×25 = 2.000: sem aviso
['holl',{hsw:46},{},['2.020mL/dia','raramente é necessária (SBP)']],   // 2.020 > 2.000 (SBP, PRONAP 2025)
['pedem',{pw:28},{},['140 mg; seguintes: 140 mg']],                    // 5 mg/kg = 140, abaixo dos dois tetos
['pedem',{pw:40},{},['200 mg; seguintes: 150 mg']],                    // PALS 2025: seguintes máx. 150 mg
['pedem',{pw:70},{},['300 mg; seguintes: 150 mg']],                    // 350 → máx. 300 mg na primeira
['infusao',{ifm:16,ifv:250,ifr:10},{ifu:'mgh'},['0,640mg/h','Duração da solução25 h']], // 250/10 = 25 h
['infusao',{ifm:16,ifv:250,ifx:1.5},{ifu:'mgh'},['23,4mL/h','Duração da solução10 h 40 min']], // 1,5/0,064 = 23,44 mL/h; 250/23,44 = 10,67 h
// Razão exata no corte: a conta decimal dá 1,4999999999999998 ou 200,00000000000003 (22/12/2026)
['lra',{lrb:0.8,lra:1.2},{},['Estágio 1','1,50×']],                    // KDIGO: ≥ 1,5× basal
['lra',{lrb:0.8,lra:1.19},{},['Sem LRA','1,49×']],
['lra',{lrb:0.8,lra:2.4},{},['Estágio 3','3,00×']],                    // ≥ 3×
['lra',{lrb:1,lra:1.499},{},['Sem LRA','1,499×']],                      // não mostrar 1,50 com Sem LRA
['pf',{pfp:114,pff:57},{},['SDRA moderada (Berlim)','200']],           // 200 < leve; moderada até 200
['phoenix',{px0:'_3',px1:'_2',px2:'0',px3:'0',pxp:55,pxf:55},{},['Respiratório2']], // P/F 100 com VMI = 2
['imc',{wt:44.44625,ht:155},{},['18,5kg/m²','Eutrofia']],              // OMS: baixo peso < 18,5
['mecvent',{mv1:400,mv2:5.1,mv3:20.1},{},['15cmH₂O']],                 // 15 não passa do limite (≤ 15)
['mecvent',{mv1:400,mv2:5,mv3:20.4},{},['15,4cmH₂O','Acima de 15']],
['light',{lpp:3.52,lps:7,llp:100,lls:200},{},['Exsudato','0,503 > 0,5']], // 0,503 > 0,5
['light',{lpp:3.5,lps:7,llp:120,lls:200},{},['Transudato','0,50','0,60']],
['itb',{itbbd:135,itbtd:122},{},['0,90','Doença arterial periférica']], // 0,904 com 2 casas = 0,90 (≤ 0,90)
['itb',{itbbd:135,itbtd:123},{},['0,91','Limítrofe']],
['ila',{il1:0.1,il2:0.7,il3:2.1,il4:2.1},{},['5,0cm','ILA: Normal']],  // FEBRASGO 2025: oligo < 5 cm
['ila',{ilb:1.96},{},['1,96cm','Oligoidrâmnio']],
['pedem',{pw:30},{},['TOT (mm)Informe a idade']],                      // só o peso: sem tubo de menor de 1 ano
['pedem',{pa:0,pm:6},{},['3,0 com cuff']],                             // ILCOR 2010: 3,0 mm em < 1 ano
['pedem',{pa:4,pw:18},{},['5,00 sem cuff, 4,50 com cuff']],            // idade/4 + 4 e + 3,5
['tug',{tugs:11.96},{},['11,96s','Abaixo do corte de quedas']],        // CDC: ≥ 12 s
['gold',{gdv:49.6,gdr:1,gde:'_0',gds:'_0'},{},['GOLD 3','49,6%']],
// STOP-Bang (stopbang.ca, Chung 2016): 2 dos 4 primeiros + homem, IMC ou pescoço = alto risco mesmo com 3 pontos
['stopbang',{sb1:true,sb2:true,sb3:false,sb4:false,sb5:false,sb6:false,sb7:false,sb8:true},{},['3/ 8','Alto risco']],
['stopbang',{sb1:true,sb2:true,sb3:false,sb4:false,sb5:false,sb6:true,sb7:false,sb8:false},{},['3/ 8','Risco intermediário']],
['stopbang',{sb1:true,sb2:false,sb3:false,sb4:false,sb5:true,sb6:false,sb7:true,sb8:true},{},['4/ 8','Risco intermediário']],
// AAP 2022, tabelas suplementares: 40 sem, 48 h = 17,0; com risco e 35 sem, 1 h = 4,9; exsanguineo 38 sem, 24 h = 21,4
// Sepse ILAS: 1 disfunção já é sepse; 2 critérios de SRIS sem disfunção é alerta
['ilas',{il1:true,il2:true,il3:false,il4:false,id1:false,id2:false,id3:false,id4:false,id5:false,id6:false,id7:false,id8:false},{},['Alerta','SIRS 2/4']],
['ilas',{il1:false,il2:false,il3:false,il4:false,id1:false,id2:true,id3:false,id4:false,id5:false,id6:false,id7:false,id8:false},{},['Sepse','1 disfunção']],
// FEureia (Carvounis 2002, texto): <= 35% pré-renal, > 50% NTA. Plasma 100 e Cr 1 e 10: FE = U/10
['fe',{fes:'Ur',feu:350,feuc:10,fep:100,fepc:1},{},['Sugere pré-renal','35']],
['fe',{fes:'Ur',feu:360,feuc:10,fep:100,fepc:1},{},['Indeterminado','36']],
['fe',{fes:'Ur',feu:500,feuc:10,fep:100,fepc:1},{},['Indeterminado','50']],
['fe',{fes:'Ur',feu:510,feuc:10,fep:100,fepc:1},{},['Compatível com NTA','51']],
// AIR: pontos de 2008, faixas da revisão do autor em 2021 (0 a 3 baixo, 4 a 8 intermediário, 9 a 12 alto)
['air',{ai1:false,ai2:false,ai3:false,ai4:'3',ai5:8,ai6:60,ai7:5},{},['3/ 12','Risco Baixo']],
['air',{ai1:false,ai2:true,ai3:false,ai4:'3',ai5:8,ai6:60,ai7:5},{},['4/ 12','Risco Intermediário']],
['air',{ai1:true,ai2:true,ai3:true,ai4:'2',ai5:15,ai6:85,ai7:9},{},['9/ 12','Risco Alto']],
['ictaap',{iag:'_40',iab:16.9,iah:48},{},['Abaixo do limite de fototerapia','17 mg/dL']],
['ictaap',{iag:'_40',iab:17,iah:48},{},['No limite de fototerapia']],
['ictaap',{iag:'_35',iab:4.8,iah:1,iar0:true},{},['Abaixo do limite','4,9 mg/dL','13,1 mg/dL']],
['ictaap',{iag:'_38',iab:21.4,iah:24},{},['No limite de exsanguineotransfusão']],
['qtc',{qt:465,fc:60},{sex2:'F'},['Normal','465']],                     // SBC 2022: normal até 470 na mulher
['qtc',{qt:471,fc:60},{sex2:'F'},['Prolongado']],
['qtc',{qt:450,fc:60},{sex2:'M'},['Normal']],                         // até 450 no homem
['qtc',{qt:451,fc:60},{sex2:'M'},['Prolongado']],
['qtc',{qt:339,fc:60},{sex2:'M'},['Curto']],                          // < 340
['qtc',{qt:360,fc:95},{sex2:'M'},['Framingham ou Hodges']],           // Bazett limitado fora de 60 a 90
// 24/12/2026: ferramentas de dose e emergência que não tinham caso. Valor da fonte ou conta à mão pela fórmula da fonte
['adrogue',{adn:112,adw:46,adf:'0.5',ads:'513',adk:0,adt:6},{},['16,7mEq/L por litro','359 mL']], // caso do NEJM 2000: (513-112)/(23+1) = 16,7
['adrogue',{adn:118,adw:60,adf:'0.6',ads:'130',adk:4,adt:8},{},['0,4mEq/L','Fórmula não considera']], // (130+4-118)/37 = 0,43
['adrogue',{adn:118,adw:60,adf:'0.6',ads:'513',adk:0,adt:9},{},['10,7mEq/L','acima do limite da SBN']], // 395/37 = 10,68; limite 8 em 24 h
['agualivre',{awn:160,awt:150,aww:70,awf:'_0.6'},{},['2,8L','117 mL/h']],     // 42 x (160/150 - 1); queda de 10
['agualivre',{awn:161,awt:150,aww:70,awf:'_0.6'},{},['3,1L','edema cerebral']], // queda de 11
['vanco',{vti:1,vtau:12,vc1:30,vt1:1,vc2:15,vdt:6},{},['463mg','No alvo','Meia-vida6,0 h']], // k = ln2/6; Cmax 33,67; Cmin 9,45; AUC 462,5
['vanco',{vti:1,vtau:12,vc1:25.8,vt1:1,vc2:12.9,vdt:6},{},['Abaixo do alvo']], // 397,7
['vanco',{vti:1,vtau:12,vc1:26.1,vt1:1,vc2:13.05,vdt:6},{},['No alvo']],       // 402,3
['vanco',{vti:1,vtau:12,vc1:38.7,vt1:1,vc2:19.35,vdt:6},{},['No alvo']],       // 596,5
['vanco',{vti:1,vtau:12,vc1:39,vt1:1,vc2:19.5,vdt:6},{},['Acima do alvo']],    // 601,1
['queim',{qw:70,qa:35,qta:'1',qma:'1'},{qtype:'T'},['27','3.780','236']],      // ATLS 11: 2 x 70 x 27; /16
['queim',{qw:70,qa:35,qta:'1',qma:'1'},{qtype:'E'},['27','7.560']],            // elétrica 4 mL
['queim',{qw:40,qa:12,qta:'1',qma:'1'},{qtype:'T'},['27','3.240']],            // menos de 13 anos: 3 x 40 x 27
['queim',{qw:40,qa:13,qta:'1',qma:'1'},{qtype:'T'},['27','2.160']],            // 13 anos: 2 mL
['dil',{dlq:50,dlv:250},{},['200']],                                           // 0,2 mg/mL
['dil',{dlq:100,dlv:50,dld:10},{},['2,00mg/mL','5,00 mL']],
['gotas',{goc:500,gon:20,god:750},{gou:'mg',gob:'c'},['30gotas','1,50 mL']],   // 25 mg por gota
['got',{gtv:1000,gtt:8},{gtu:'h'},['42gotas/min','125 microgotas/min','41,7']],
['got',{gtv:500,gtm:30},{gtu:'m'},['333gotas/min','1.000']],
['meq',{mqe:20},{mqs:'0',mqp0:'2'},['7,81mL','2,56 mEq/mL']],                  // KCl 19,1%: 191/74,55
['meq',{mql:10},{mqs:'3',mqp3:'9'},['40,6mEq']],                               // MgSO4.7H2O 50%: 500 x 2/246,47 x 10
['meq',{mql:10},{mqs:'5'},['4,65mEq']],                                        // rótulo 0,465 mEq/mL
['defbic',{bdw:70,bdh:10,bda:15},{},['231mEq','46,2 L (66% do peso)']],        // (0,4 + 0,26) x 70 x 5
['ganz',{gzw:60,gza:8,gzt:15},{},['1.508mg','500 mg']],                        // 60 x 7 x 2,4 + 500
['ganz',{gzw:34,gza:8,gzt:13},{},['918mg','510 mg']],                          // menos de 35 kg: 15 mg/kg
['ganz',{gzw:35,gza:8,gzt:15},{},['1.088mg','500 mg']],
['smet',{smcc:'_i',smw:90,smt:150,smh:40,smps:129,smpd:84,smg:100},{smsx:'M'},['3/ 5','Síndrome metabólica']],
['smet',{smcc:'_i',smw:89,smt:150,smh:40,smps:129,smpd:84,smg:100},{smsx:'M'},['2/ 5','Sem síndrome']],
['smet',{smcc:'_i',smw:79,smt:149,smh:49,smps:130,smpd:84,smg:99},{smsx:'F'},['2/ 5','Sem síndrome']], // HDL < 50 na mulher + PA
['cort',{cod:'_20',cdd:80},{},['20,0mg','Dexametasona3,00 mg']],               // Liu 2013, Tabela 3
['cort',{cod:'_0.75',cdd:6},{},['40,0mg','Hidrocortisona160,0 mg']],
['manutad',{hvw:70},{},['1,75 a 2,1L/dia']],                                   // 25 a 30 mL/kg
['manutad',{hvw:70,hva:true},{},['1,4 a 1,75L/dia']],                          // 20 a 25 mL/kg
['manutad',{hvw:84},{},['2,1 a 2,52L/dia','hiponatremia']],                    // passa de 2,5 L
['curb',{c1:true},{},['1/ 5','Baixo risco','1,5%']],                           // Lim 2003
['curb',{c1:true,c3:true},{},['2/ 5','Risco intermediário','9,2%']],
['curb',{c1:true,c3:true,c2:true},{},['3/ 5','Alto risco','22%']],
['qsofa',{q1:true},{},['1/ 3','Negativo']],
['qsofa',{q1:true,q3:true},{},['2/ 3','Positivo']],
['abcd2',{ab1:'1',ab2:'1',ab3:'0',ab4:'1',ab5:'0'},{},['3/ 7','Baixo','1,0%']], // Johnston 2007
['abcd2',{ab1:'1',ab2:'1',ab3:'1',ab4:'1',ab5:'0'},{},['4/ 7','Moderado','4,1%']],
['abcd2',{ab1:'1',ab2:'1',ab3:'2',ab4:'1',ab5:'0'},{},['5/ 7','Moderado']],
['abcd2',{ab1:'1',ab2:'1',ab3:'2',ab4:'2',ab5:'0'},{},['6/ 7','Alto','8,1%']],
['news2',{nfr:21,nsp:95,npa:110,nfc:90,nt:38},{nesc:'1',no2:'0',ncon:'A'},['4pontos','Risco Baixo']], // RCP 2017: FR 2, SpO2 1, PAS 1
['news2',{nfr:21,nsp:95,npa:110,nfc:91,nt:38},{nesc:'1',no2:'0',ncon:'A'},['5pontos','Risco Médio']],
['news2',{nfr:21,nsp:95,npa:110,nfc:91,nt:39.1},{nesc:'1',no2:'0',ncon:'A'},['7pontos','Risco Alto']],
['news2',{nfr:16,nsp:98,npa:120,nfc:80,nt:37},{nesc:'1',no2:'0',ncon:'C'},['3pontos','Baixo-médio']],
['news2',{nfr:16,nsp:97,npa:120,nfc:80,nt:37},{nesc:'2',no2:'1',ncon:'A'},['5pontos','Risco Médio']],  // escala 2 com O2: 97% = 3, O2 = 2
['news2',{nfr:16,nsp:92,npa:120,nfc:80,nt:37},{nesc:'2',no2:'1',ncon:'A'},['2pontos','Risco Baixo']],
['maddrey',{mdp:18,mdc:12,mdb:4.4},{},['32','Hepatite alcoólica grave']],      // 4,6 x 6 + 4,4 = 32,0
['maddrey',{mdp:18,mdc:12,mdb:4.3},{},['31,9','Abaixo do corte']],
['sic',{sc1:'2',sc2:'1',sc3:'1'},{},['4/ 6','SIC presente']],                  // Iba 2017
['sic',{sc1:'1',sc2:'1',sc3:'2'},{},['4/ 6','Não preenche']],                  // total 4, INR + plaquetas = 2
['child',{cp1:'1',cp2:'1',cp3:'1',cp4:'1',cp5:'2'},{},['6/ 15','Classe A']],
['child',{cp1:'1',cp2:'1',cp3:'1',cp4:'2',cp5:'2'},{},['7/ 15','Classe B']],
['child',{cp1:'2',cp2:'2',cp3:'1',cp4:'2',cp5:'2'},{},['9/ 15','Classe B']],
['child',{cp1:'2',cp2:'2',cp3:'2',cp4:'2',cp5:'2'},{},['10/ 15','Classe C']],
['perc',{pe1:false},{},['0/ 8','PERC negativo']],
['perc',{pe5:true},{},['1/ 8','PERC positivo']],
['light',{lpp:3,lps:6,llp:120,lls:200,lln:180},{},['Transudato','0 de 3']],    // 0,5, 0,6 e 2/3 exatos não contam
['light',{lpp:3.1,lps:6,llp:120,lls:200,lln:180},{},['Exsudato','1 de 3']],
['light',{lpp:3,lps:6,llp:121,lls:200,lln:180},{},['Exsudato','2 de 3']],
['heart',{h1:'1',h2:'1',h3:'1',h4:'0',h5:'0'},{},['3/ 10','Baixo risco','1,7%']], // Backus 2013
['heart',{h1:'1',h2:'1',h3:'1',h4:'1',h5:'0'},{},['4/ 10','Risco moderado','16,6%']],
['heart',{h1:'2',h2:'1',h3:'1',h4:'1',h5:'1'},{},['6/ 10','Risco moderado']],
['heart',{h1:'2',h2:'2',h3:'1',h4:'1',h5:'1'},{},['7/ 10','Alto risco','50,1%']],
['genebra',{gb0:'3'},{},['3pontos','baixa','8%']],                             // Le Gal 2006
['genebra',{gb0:'3',gb1:true},{},['4pontos','intermediária','28%']],
['genebra',{gb0:'5',gb2:true,gb3:true},{},['10pontos','intermediária']],
['genebra',{gb0:'5',gb2:true,gb3:true,gb1:true},{},['11pontos','alta','74%']],
['mascc',{ma1:'5',ma2:'0',ma3:'4',ma4:'4',ma5:'3',ma6:'3',ma7:'2'},{},['21/ 26','Baixo risco']], // Klastersky 2000
['mascc',{ma1:'3',ma2:'5',ma3:'0',ma4:'4',ma5:'3',ma6:'3',ma7:'2'},{},['20/ 26','Alto risco']],
['candida',{cn4:true},{},['2/ 5','Baixo risco','2,3%']],                       // León 2009
['candida',{cn4:true,cn1:true},{},['3/ 5','Alto risco']],
['aims65',{am1x:false},{},['0/ 5','0,3%']],                                    // Saltzman 2011
['aims65',{am1x:true,am2x:true,am3x:true,am4x:true,am5x:true},{},['5/ 5','31,8%']],
['blatch',{bur:39,bhb:12.5,bpa:110},{bsx:'M'},['1ponto','muito baixo']],      // ureia 6,49 mmol/L = 0; Hb 12 a 13 no homem = 1
['blatch',{bur:39.1,bhb:13,bpa:110},{bsx:'M'},['2pontos','não baixo']],        // 6,51 mmol/L = 2
['blatch',{bur:30,bhb:9.9,bpa:110},{bsx:'F'},['6pontos','Alto risco']],
['rox',{rxs:96,rxf:50,rxr:39,rxt:'12'},{},['4,92','Menor risco']],             // Roca 2019: 4,88; 12 h 3,85; 6 h 3,47; 2 h 2,85
['rox',{rxs:96,rxf:50,rxr:40,rxt:'12'},{},['4,80','intermediária']],
['rox',{rxs:88,rxf:100,rxr:31,rxt:'2'},{},['2,84','Maior risco de falha']],
['rox',{rxs:88,rxf:100,rxr:30,rxt:'2'},{},['2,93','intermediária']],
['apgar',{a1:'2',a2:'2',a3:'1',a4:'1',a5:'1'},{},['7/ 10','Tranquilizador']],
['apgar',{a1:'2',a2:'1',a3:'1',a4:'1',a5:'1'},{},['6/ 10','Moderadamente anormal']],
['apgar',{a1:'1',a2:'1',a3:'1',a4:'0',a5:'0'},{},['3/ 10','Baixo']],
['pitt',{pt1:'1',pt2:'0',pt3:true},{},['3/ 14','Menor risco']],                // Henderson 2020
['pitt',{pt1:'2',pt2:'0',pt3:true},{},['4/ 14','Alto risco']],
['cisne',{cs1:false},{},['0/ 8','Baixo risco','1,1%']],                        // Carmona-Bayonas 2015
['cisne',{cs1:true},{},['2/ 8','Risco intermediário']],
['cisne',{cs1:true,cs3:true},{},['3/ 8','Alto risco']],
['lesacr',{lu1:'0',lu2:'0',lu3:'0',lu4:'0',lu5:'0',lu6:'0',lu7:'10',lu8:'0',lu9:'0',lu10:'0'},{lufan:'s'},['10pontos','Classifica como LES']], // Aringer 2019: classe III ou IV basta
['lesacr',{lu1:'0',lu2:'3',lu3:'0',lu4:'0',lu5:'0',lu6:'6',lu7:'0',lu8:'0',lu9:'0',lu10:'0'},{lufan:'s'},['9pontos','Não classifica']],
['lesacr',{lu1:'0',lu2:'0',lu3:'0',lu4:'0',lu5:'0',lu6:'0',lu7:'0',lu8:'2',lu9:'4',lu10:'6'},{lufan:'s'},['12pontos','Não classifica','ao menos 1 critério clínico']],
['lesacr',{lu1:'0',lu2:'0',lu3:'0',lu4:'0',lu5:'0',lu6:'0',lu7:'10',lu8:'0',lu9:'0',lu10:'0'},{lufan:'n'},['Não classifica']],
// IG e DPP: ACOG 700, Tabela 1, faixa pela IG da DUM (nota *Based on LMP), um caso de cada lado de cada corte
// FEBRASGO 2025: USG de 7s0d a 13s6d sempre data pelo USG; ≥ 14s idem se for o primeiro; < 7s: limite de 5 dias
['ig',{dum:'2026-01-01',dref:'2026-02-17',dus:'2026-02-17',usw:6,usd:0},{},['^6s 5d','Manter DUM','5 dias']],
['ig',{dum:'2026-01-01',dref:'2026-02-17',dus:'2026-02-17',usw:5,usd:6},{},['^5s 6d','Redatar pelo USG','6 dias']],
['ig',{dum:'2026-01-01',dref:'2026-02-19',dus:'2026-02-19',usw:6,usd:6},{},['^7s 0d','Manter DUM','1 dia']],
['ig',{dum:'2026-01-01',dref:'2026-02-18',dus:'2026-02-18',usw:7,usd:0},{},['^7s 0d','Datar pelo USG','1 dia','DPP 07/10/2026']],
['ig',{dum:'2026-01-01',dref:'2026-03-04',dus:'2026-03-04',usw:8,usd:6},{},['^8s 6d','Datar pelo USG','DPP 08/10/2026']],
['ig',{dum:'2026-01-01',dref:'2026-03-05',dus:'2026-03-05',usw:8,usd:1},{},['^8s 1d','Datar pelo USG','6 dias']],
['ig',{dum:'2026-01-01',dref:'2026-04-09',dus:'2026-04-09',usw:13,usd:6},{},['^13s 6d','Datar pelo USG','DPP 09/10/2026']],
['ig',{dum:'2026-01-01',dref:'2026-04-08',dus:'2026-04-08',usw:14,usd:0},{},['^14s 0d', 'Datar pelo USG', 'Só se for o primeiro USG', '1 dia', 'Pelo ACOGmanter DUM (limite 7 dias)']],
['ig',{dum:'2026-01-01',dref:'2026-04-22',dus:'2026-04-22',usw:14,usd:5},{},['^14s 5d', 'Datar pelo USG', 'Só se for o primeiro USG', '8 dias', 'Pelo ACOGusar USG (limite 7 dias)']],
['ig',{dum:'2026-01-01',dref:'2026-04-23',dus:'2026-04-23',usw:14,usd:6},{},['^14s 6d', 'Datar pelo USG', 'Só se for o primeiro USG', '8 dias', 'Pelo ACOGmanter DUM (limite 10 dias)']],
['ig',{dum:'2026-01-01',dref:'2026-04-23',dus:'2026-04-23',usw:14,usd:3},{},['^14s 3d', 'Datar pelo USG', 'Só se for o primeiro USG', '11 dias', 'Pelo ACOGusar USG (limite 10 dias)']],
['ig',{dum:'2026-01-01',dref:'2026-06-03',dus:'2026-06-03',usw:20,usd:2},{},['^20s 2d', 'Datar pelo USG', 'Só se for o primeiro USG', '11 dias', 'Pelo ACOGusar USG (limite 10 dias)']],
['ig',{dum:'2026-01-01',dref:'2026-06-04',dus:'2026-06-04',usw:20,usd:3},{},['^20s 3d', 'Datar pelo USG', 'Só se for o primeiro USG', '11 dias', 'Pelo ACOGmanter DUM (limite 14 dias)']],
['ig',{dum:'2026-01-01',dref:'2026-06-04',dus:'2026-06-04',usw:19,usd:6},{},['^19s 6d', 'Datar pelo USG', 'Só se for o primeiro USG', '15 dias', 'Pelo ACOGusar USG (limite 14 dias)']],
['ig',{dum:'2026-01-01',dref:'2026-07-15',dus:'2026-07-15',usw:25,usd:5},{},['^25s 5d', 'Datar pelo USG', 'Só se for o primeiro USG', '15 dias', 'Pelo ACOGusar USG (limite 14 dias)']],
['ig',{dum:'2026-01-01',dref:'2026-07-16',dus:'2026-07-16',usw:25,usd:6},{},['^25s 6d', 'Datar pelo USG', 'Só se for o primeiro USG', '15 dias', 'Pelo ACOGmanter DUM (limite 21 dias)']],
['ig',{dum:'2026-01-01',dref:'2026-07-16',dus:'2026-07-16',usw:24,usd:6},{},['^24s 6d', 'Datar pelo USG', 'Só se for o primeiro USG', '22 dias', 'Pelo ACOGusar USG (limite 21 dias)', 'restrição de crescimento']],
// GRACE (tabela original, a cada 10 pontos): 60 = <= 0,2%, 70 = 0,3%, 130 = 2,1%, 140 = 2,9%, 150 = 3,9%, 240 = 44%, 250 ou mais = >= 52%
['grace',{gage:25,ghr:45,gsbp:90,gcr:1,gkil:'0'},{grt:'N'},['60pontos','estimada ≤ 0,2%']],
['grace',{gage:25,ghr:45,gsbp:110,gcr:0.6,gkil:'0',gen:true},{grt:'N'},['61pontos','entre 0,2% e 0,3%']],
['grace',{gage:25,ghr:45,gsbp:70,gcr:5,gkil:'0',gca:true,gen:true},{grt:'N'},['139pontos','entre 2,1% e 2,9%','Intermediário']],
['grace',{gage:25,ghr:45,gsbp:70,gcr:0.3,gkil:'0',gca:true,gst:true,gen:true},{grt:'N'},['140pontos','≈ 2,9%','Intermediário']],
['grace',{gage:25,ghr:45,gsbp:70,gcr:1.4,gkil:'20',gca:true,gen:true},{grt:'N'},['141pontos','entre 2,9% e 3,9%','Alto']],
['grace',{gage:25,ghr:170,gsbp:70,gcr:1.8,gkil:'59',gca:true,gst:true,gen:true},{grt:'N'},['249pontos','entre 44% e 52%']],
['grace',{gage:25,ghr:130,gsbp:70,gcr:5,gkil:'59',gca:true,gst:true,gen:true},{grt:'N'},['250pontos','estimada ≥ 52%']],
// Arredondamento em paciente pequeno (conta à mão): dose, volume e vazão nunca saem 0 nem com erro de casa fixa
['pedem',{pw:1.5},{},['0,015 mg = 0,15 mL','Lidocaína (1 mg/kg)1,5 mg','Amiodarona (5 mg/kg)7,5 mg','Choque 1º (2 J/kg)3 J']],
['pedem',{pw:3.5},{},['0,035 mg = 0,35 mL','Lidocaína (1 mg/kg)3,5 mg']],
['pedem',{pw:20},{},['0,2 mg = 2,0 mL','Lidocaína (1 mg/kg)20 mg','Amiodarona (5 mg/kg)100 mg']],
['infusao',{ifm:4,ifv:50,ifw:1,ifx:0.05},{ifu:'ugkgmin'},['0,038mL/h']],      // 0,05×60 = 3 µg/h; 80 µg/mL → 0,0375
['infusao',{ifm:250,ifv:50,ifw:1,ifx:5},{ifu:'ugkgmin'},['0,06mL/h']],        // 0,3 mg/h ÷ 5 mg/mL
['infusao',{ifm:4,ifv:250,ifw:70,ifx:0.1},{ifu:'ugkgmin'},['26,3mL/h']],      // 0,42 mg/h ÷ 0,016
['infusao',{ifm:4,ifv:250,ifw:70,ifr:0.5},{ifu:'ugkgmin'},['0,0019µg/kg/min']], // 8 µg/h ÷ 60 ÷ 70
['dosekg',{dkw:0.85,dkd:0.015,dkq:1,dkv:1},{dkb:'d'},['0,013 mL']],
['dil',{dlq:50,dlv:5,dld:0.05},{},['0,005 mL']],
['got',{gtv:20,gtt:24},{gtu:'h'},['0,28gotas/min','Menos de 1 gota/min']],    // 20×20 ÷ 1440
['got',{gtv:500,gtt:8},{gtu:'h'},['21gotas/min','Macrogotas','62,5 mL/h']],
['raiva',{rv0:'g',rv1:'d',rv2:3.5},{},['SAR 140,0 UI (0,7 mL','IGHAR 70,0 UI (0,47 mL']],
['holl',{hsw:0.9},{},['3,6 mL/h']],
['dosekg',{dkw:0.85,dkd:0.015},{dkb:'d'},['0,0128mg','0,015 mg/kg × 0,85 kg']], // 0,01275
// Casos dos testes antigos (dom14), calculados à mão ou do exemplo do artigo
['ottawat',{ot4:true},{},['Regra positiva: Pé','Tornozelo','negativa']],
['ottawat',{ot5:true},{},['Tornozelo e pé']],
['ottawaj',{oj1:true},{},['Regra positiva']],
['cspine',{cs2:true},{},['Regra positiva','alto risco']],
['cspine',{cs5:true},{},['Avaliar rotação']],
['cspine',{cs5:true,csr1:true},{},['Regra negativa']],
['cspine',{cs5:true,csr0:true},{},['Regra positiva','Não consegue']],
['cspine',{csr1:true},{},['Nenhum fator de baixo risco']],
['rockall',{rk1:1,rk2:1,rk3:2},{rkm:'P'},['^4','24,6%']],
['rockall',{rk1:1,rk2:1,rk3:2},{rkm:'C'},['Faltam itens']],
['rockall',{rk1:1,rk2:1,rk3:2,rk4:1,rk5:2},{rkm:'C'},['^7','27%','43,8%']],
['rockall',{rk1:2,rk2:2,rk3:3,rk4:2,rk5:2},{rkm:'C'},['^11','41,1%']],
['aims65',{am1x:false},{},['^0','0,3%']],
['aims65',{am1x:true,am2x:true,am3x:true,am4x:true,am5x:true},{},['^5','31,8%']],
['maddrey',{mdp:20,mdc:12,mdb:5},{},['^41,8','grave']],
['lille',{lia:50,lial:2.5,lib0:15,lib7:12,lipt:20},{},['^0,31']],
['lille',{lia:50,lial:2.5,lib0:15,lib7:12,lipt:20,lir:true},{},['^0,36']],
['four',{fo1:4,fo2:3,fo3:4,fo4:4},{},['^15','/ 16']],
['aspects',{as1:true,as5:true,as8:true},{},['^7','≤ 7']],
['aspects',{as1:false},{},['^10','TC normal']],
['cpis',{cp1:2,cp2:1,cp3:2,cp4:2,cp5:2,cp6:2},{},['^11','Sugere']],
['cpis',{cp1:1,cp2:1,cp3:1,cp4:0,cp5:1,cp6:1},{},['^5','Não sugere']],
['sic',{sc1:2,sc2:1,sc3:1},{},['^4','SIC presente']],
['sic',{sc1:1,sc2:1,sc3:2},{},['^4','Não preenche']],
['candida',{cn1:true,cn4:true},{},['^3','Alto risco']],
['candida',{cn1:true,cn2:true},{},['^2','Baixo risco','2,3%']],
['rodwell',{rw2:2,rw5:true,rw6:true},{},['^4','possível']],
['rodwell',{rw2:0},{},['^0','improvável']],
['finnegan',{fn1:2,fn2:2,fn3:2,fn4:1,fn5:0,fn11:1,fn17:1,fn10:true,fn22:2},{},['^12','≥ 8']],
['finnegan',{fn1:0,fn2:0,fn3:0,fn4:0,fn5:0,fn11:0,fn17:0,fn22:0},{},['^0','< 8']],
['rnclass',{rcs:40,rcd:0,rcw:3380},{rcsx:'M'},['AIG','Termo completo','2.880 a 3.940']],
['rnclass',{rcs:40,rcd:0,rcw:2800},{rcsx:'M'},['PIG']],
['rnclass',{rcs:40,rcd:0,rcw:4100},{rcsx:'F'},['GIG','Macrossomia']],
['rnclass',{rcs:30,rcd:3,rcw:1200},{rcsx:'F'},['Muito pré-termo','Muito baixo peso']],
['rnclass',{rcs:23,rcd:0,rcw:500},{rcsx:'F'},['fora da faixa']],
['aldrete',{ad1:2,ad2:2,ad3:1,ad4:2,ad5:2},{},['^9','Atinge']],
['aldrete',{ad1:1,ad2:1,ad3:1,ad4:2,ad5:2},{},['^7','Abaixo']],
['prevent',{pva:50,pvtc:200,pvhd:45,pvsb:160,pvim:35,pvtf:90,pvdm:true,pvah:true},{pvsx:'F'},['^9,2','14,7%','8,1%','intermediário']],
['crusade',{crh:35,crc:50,crf:95,crp:110,cr3:true},{crsx:'F'},['^56','19,5%']],
['crusade',{crh:45,crc:130,crf:60,crp:130},{crsx:'M'},['^1','3,1%']],
['peps4',{pp0:'-2',pp2:true},{},['^−3','muito baixa']],
['peps4',{pp0:0,pp4:true,pp6:true,pp9:true,pp11:true},{},['^12','moderada']],
['peps4',{pp0:0,pp3:true,pp4:true,pp6:true,pp9:true,pp11:true},{},['^13','alta']],
['hama',{ha1:2,ha2:2,ha3:2,ha4:2,ha5:2,ha6:2,ha7:2,ha8:2,ha9:2,ha10:2,ha11:2,ha12:2,ha13:2,ha14:2},{},['^28','grave']],
['hama',{ha1:0,ha2:0,ha3:0,ha4:0,ha5:0,ha6:0,ha7:0,ha8:0,ha9:0,ha10:0,ha11:0,ha12:0,ha13:0,ha14:0},{},['^0','Sem ansiedade']],
['hamd',{hd_1:1,hd_2:1,hd_3:1,hd_4:1,hd_5:1,hd_6:1,hd_7:1,hd_8:1,hd_9:1,hd_10:1,hd_11:1,hd_12:1,hd_13:1,hd_14:1,hd_15:1,hd_16:1,hd_17:1},{},['^17','moderada']],
['hamd',{hd_1:0,hd_2:0,hd_3:0,hd_4:0,hd_5:0,hd_6:0,hd_7:0,hd_8:0,hd_9:0,hd_10:0,hd_11:0,hd_12:0,hd_13:0,hd_14:0,hd_15:0,hd_16:0,hd_17:0},{},['^0','Sem depressão']],
['meld',{bil:4,crm:2,inr:2,nam:130},{sexm:'M'},['MELD-Na (OPTN/EUA)29']],
['meld',{bil:1,crm:1,inr:1,nam:130},{sexm:'M'},['MELD-Na (OPTN/EUA)6']],
// Idem (dom15)
['sgarbossa',{sg2:true},{},['^3','positivo']],
['sgarbossa',{sg3:true},{},['^2','negativo']],
['sgarbossa',{sg1:true,sg2:true,sg3:true},{},['^10']],
['quatrots',{ft1:2,ft2:2,ft3:2,ft4:2},{},['^8','alta']],
['quatrots',{ft1:1,ft2:1,ft3:1,ft4:1},{},['^4','intermediária']],
['quatrots',{ft1:0,ft2:0,ft3:0,ft4:1},{},['^1','baixa']],
['genebra',{gb0:5,gb2:true,gb7:true},{},['^12','alta','74%']],
['genebra',{gb0:3,gb1:true},{},['^4','intermediária','28%']],
['genebra',{gb0:0,gb3:true},{},['^2','baixa','8%']],
['ecog',{ec2:true},{},['^2','incapaz de trabalhar']],
['karnofsky',{kps:60},{},['^60','vive em casa']],
['karnofsky',{kps:100},{},['^100','Atividade normal']],
['gds15',{gq1:0,gq2:1,gq3:1,gq4:1,gq5:0,gq6:1,gq7:0,gq8:1,gq9:1,gq10:1,gq11:0,gq12:1,gq13:0,gq14:1,gq15:1},{},['^10','Sugere']],
['gds15',{gq1:1,gq2:0,gq3:0,gq4:0,gq5:1,gq6:0,gq7:1,gq8:0,gq9:0,gq10:0,gq11:1,gq12:0,gq13:1,gq14:0,gq15:0},{},['^5','Abaixo']],
['epds',{ep1:0,ep2:0,ep3:3,ep4:0,ep5:3,ep6:3,ep7:3,ep8:3,ep9:3,ep10:3},{},['^21','positivo','Item 10']],
['epds',{ep1:3,ep2:3,ep3:0,ep4:3,ep5:0,ep6:0,ep7:0,ep8:0,ep9:0,ep10:0},{},['^9','negativo']],
['rox',{rxs:95,rxf:50,rxr:25,rxt:2},{},['^7,60','Menor risco']],
['rox',{rxs:88,rxf:80,rxr:40,rxt:12},{},['^2,75','Maior risco']],
['rox',{rxs:92,rxf:60,rxr:35,rxt:2},{},['^4,38','intermediária']],
['gcsped',{po4:true,pv4:true,pm6:true},{},['^14','leve','O4 V4 M6']],
['gcsped',{po1:true,pv2:true,pm3:true},{},['^6','grave']],
// Icterícia SBP 2021 (Tabelas 9 e 10)
['ictsbp',{icb:12,ich:48},{icgrp:'a'},['Abaixo do limite de fototerapia','Fototerapia, 48 h13 mg/dL','Exsanguineotransfusão, 48 h21 mg/dL']],
['ictsbp',{icb:13,ich:48},{icgrp:'a'},['No limite de fototerapia ou acima']],
['ictsbp',{icb:11,ich:48,icr0:true},{icgrp:'t'},['No limite de fototerapia ou acima','Fototerapia, 48 h9 mg/dL','reduzido']],
['ictsbp',{icb:10.5,ich:30},{icgrp:'a'},['Entre os limites de fototerapia','Entre as linhas de 24 h e 36 h','Fototerapia, 24 h10','Fototerapia, 36 h11,5']],
['ictsbp',{icb:22,ich:80},{icgrp:'a'},['Entre os limites de exsanguineotransfusão']],
['ictsbp',{icb:16,ich:144},{icgrp:'a'},['Linha de 5 a 7 dias','Abaixo']],
['ictsbp',{icb:16,ich:110},{icgrp:'a'},['Entre as linhas de 96 h e 5 a 7 dias','Entre os limites de fototerapia']],
['ictsbp',{icb:10,ich:12},{icgrp:'a'},['Antes de 24 h']],
['ictsbp',{icb:10,ich:200},{icgrp:'a'},['Depois de 7 dias']],
['ictsbp',{icb:7,icc:29},{icgrp:'p'},['Na faixa de fototerapia','28 a 29s6d','6 a 8 mg/dL','12 a 14 mg/dL']],
['ictsbp',{icb:4,icc:27},{icgrp:'p'},['Abaixo da faixa']],
['ictsbp',{icb:16,icc:33.5},{icgrp:'p'},['exsanguineotransfusão ou acima','32 a 33s6d']],
['ictsbp',{icb:10,icc:36},{icgrp:'p'},['35 semanas ou mais']],
// Icterícia AAP 2022
['ictaap',{iag:'_40',iab:16,iah:48},{},['Limite de fototerapia17 mg/dL','Limite de exsanguineotransfusão24 mg/dL','1 mg/dL abaixo','Abaixo']],
['ictaap',{iag:'_40',iab:17,iah:48},{},['No limite de fototerapia ou acima']],
['ictaap',{iag:'_37',iab:10,iah:24,iar1:true},{},['Limite de fototerapia10 mg/dL','exsanguineotransfusão17,2','No limite de fototerapia']],
['ictaap',{iag:'_40',iab:18,iah:96,iar4:true},{},['Limite de fototerapia18,2','exsanguineotransfusão23,5']],
['ictaap',{iag:'_35',iab:23,iah:72},{},['Limite de fototerapia16,8','exsanguineotransfusão22,9','No limite de exsanguineotransfusão ou acima']],
['ictaap',{iag:'_35',iab:21,iah:72},{},['Até 2 mg/dL abaixo']],
['ictaap',{iag:'_39',iab:10,iah:200},{},['fototerapia21,8 mg/dL']],
['ictaap',{iag:'_38',iab:5,iah:0},{},['1ª hora']],
['ictaap',{iag:'_36',iab:10,iah:380},{},['Depois de 14 dias']],
// Suplementação de ferro, SBP 2026
['ferroped',{},{},['Preencha os dados']],
['ferroped',{frs:'_T',fri:4},{},['Ainda não indicado','4 meses']],
['ferroped',{frs:'_T',fri:7},{},['10 a 12,5mg/dia','1º ciclo']],
['ferroped',{frs:'_T',fri:10},{},['Pausa','12 meses']],
['ferroped',{frs:'_T',fri:13},{},['2º ciclo']],
['ferroped',{frs:'_T',fri:18},{},['concluídos']],
['ferroped',{frs:'_T',fri:30},{},['Fora da faixa']],
['ferroped',{frs:'_P',fri:5,frp:4,frn:1200},{},['^12,0','mg/dia','3 mg/kg/dia']],
['ferroped',{frs:'_P',fri:5,frp:4,frn:800},{},['^16,0','4 mg/kg/dia']],
['ferroped',{frs:'_P',fri:5,frp:4,frn:1500},{},['Limite não definido','8,0 mg/dia','12,0 mg/dia']],
['ferroped',{frs:'_P',fri:5,frp:4,frn:1501},{},['^8,0','2 mg/kg/dia']],
['ferroped',{frs:'_P',fri:14,frp:9,frn:1500},{},['^9,0','1 mg/kg/dia']],
['ferroped',{frs:'_P',fri:14,frp:9,frn:1200},{},['^9,0','1 mg/kg/dia']],
['ferroped',{frs:'_P',fri:'0,5',frp:3,frn:2000},{},['30 dias']],
['ferroped',{frs:'_P',fri:5,frp:4,frn:2600},{},['Fora da tabela']],
['ferroped',{frs:'_D',frp:10},{},['30 a 60','3 a 6 mg/kg/dia','30 a 45 dias']],
['ferroped',{frs:'_D',frp:10,frd:true},{},['^30','3 mg/kg/dia','Desnutrição grave']],
['ferroped',{frs:'_D'},{},['Faltam itens']],
// Casos dos testes antigos que só imprimiam (dom10 a dom13, rev, fmt2, meem): agora com valor esperado
['spesi',{sp1:true,sp4:true},{},['^2','Alto risco']],
['westley',{wy1:0,wy2:0,wy3:2,wy4:1,wy5:2},{},['^5','Moderado']],
['ich',{ih1:1,ih2:1,ih5:1,ih3:true},{},['^4','97%']],
['hunt',{hh3:true},{},['Grau III']],
['rankin',{rk2:true},{},['^2','Independente']],
['killip',{kl3:true},{},['Killip III','38%']],
['cage',{cg1:true,cg3:true},{},['^2','Positivo']],
['auditc',{au1:2,au2:1,au3:1},{aus:'F'},['^4','Consumo de risco']],
['idcor',{icg:32,icd:0,icw:20},{},['^12,0','8,0']],
['cfs',{cf6:true},{},['^6','Frágil']],
['tkcole',{tc1:true,tc3:true,tc6:true,tc9:true},{},['Diagnóstico definitivo','Grau II (moderado)']],
['tkcolang',{tg1:true,tg3:true,tg8:true,tg9:true},{},['Suspeita diagnóstica','Grau II (moderado)']],
['tkcolang',{tg1:true,tg5:true,tg14:true},{},['Suspeita diagnóstica','Grau III (grave)']],
['bps',{bp1:3,bp2:2,bp3:3},{},['^8','Dor presente']],
['wfns',{wf1:'_13',wf2:'_1'},{},['WFNS III']],
['wfns',{wf1:'_15',wf2:'_1'},{},['Não classificável']],
['fisher',{fm3:true},{},['Grau 3','33%']],
['pbf',{pb1:2,pb2:2,pb3:0,pb4:2,pb5:2},{},['^8/ 10']],
['pbf',{pb1:2,pb2:2,pb3:2,pb4:2,pb5:'_n'},{},['^8/ 8']],
['hadlock',{hdc:320,hda:330,hdf:70},{},['^2.929']],
['amsel',{am1:true,am2:true,am3:true},{},['^3','Vaginose bacteriana']],
['rotterdam',{ro1:true,ro2:true,ro4:true},{},['^2','Critérios de SOP preenchidos']],
['ferriman',{fg10:1,fg11:1,fg12:1,fg13:1,fg14:1,fg15:1,fg16:1,fg17:1,fg18:1},{},['^9','Hirsutismo']],
['pid',{pih:175,piw:110},{pis:'M'},['^70,6','86,3 kg','156%']],
['cl24',{cuc:100,cuv:1440,cpc:1},{},['^100']],
['rac',{raa:60,rac2:100},{},['^60','A2']],
['homa',{hog:100,hoi:10},{},['^2,47']],
['psi',{psa:40,ps13:true},{pss:'M'},['^60','Classe I','0,1%']],
['psi',{psa:40,ps13:true,ps9:true},{pss:'M'},['^80','Classe III','0,9%']],
['gaso',{gph:7.5,gpc:47,ghc:34},{},['Alcalose metabólica compensada']],
['mrc',{},{mr1d:3},['Faltam itens']],
['gcs',{'>':['input[name="o"][value="4"]','input[name="v"][value="5"]','input[name="m"][value="6"]']},{},['^15','O4 V5 M6.']],
['gcs',{'>':['input[name="o"][value="4"]','input[name="v"][value="5"]','input[name="m"][value="6"]','input[name="p"][value="2"]']},{},['^15','ECG-P 13']],
['mrc',{},{mr1d:5,mr1e:5,mr2d:5,mr2e:5,mr3d:5,mr3e:5,mr4d:5,mr4e:5,mr5d:5,mr5e:5,mr6d:5,mr6e:5},['^60','Sem fraqueza']],
['camicu',{'>':['#cm1 [data-v="1"]','!4']},{},['Faltam itens']],
['camicu',{'>':['#cm1 [data-v="1"]','!4','#cm2 button:nth-of-type(1)','#cm2 button:nth-of-type(2)']},{},['Sem delirium','≤ 2 erros']],
['camicu',{'>':['#cm1 [data-v="1"]','!4','#cm2 button:nth-of-type(1)','#cm2 button:nth-of-type(2)','#cm2 button:nth-of-type(3)']},{},['Faltam itens']],
['camicu',{'>':['#cm1 [data-v="1"]','!4','#cm2 button:nth-of-type(1)','#cm2 button:nth-of-type(2)','#cm2 button:nth-of-type(3)','#cm4 button:nth-of-type(6)']},{},['Sem delirium','≤ 1 erro']],
['camicu',{'>':['#cm1 [data-v="1"]','!4','#cm2 button:nth-of-type(1)','#cm2 button:nth-of-type(2)','#cm2 button:nth-of-type(3)','#cm4 button:nth-of-type(1)','#cm4 button:nth-of-type(5)']},{},['Delirium','Características 1 + 2 + 4']],
['camicu',{'>':['#cm1 [data-v="1"]','!2','#cm2 button:nth-of-type(1)','#cm2 button:nth-of-type(2)','#cm2 button:nth-of-type(3)']},{},['Delirium','Características 1 + 2 + 3']],
['meem',{'>':['*input[type=checkbox]']},{},['Faltam itens']],
['meem',{'>':['*input[type=checkbox]','input[name=mesc]:nth(4)']},{},['^30','Dentro da referência']],
['meem',{mt1:true,ms1:true,mr1:true,mc1:true,mv1:true,ml1:true,'>':['input[name=mesc]:nth(0)']},{},['^6','Abaixo da referência']],
// HAS-BLED pela SBC FA 2025 (Tabela 6): 1 ponto por item, >= 3 alto risco, não contraindica anticoagular
['hasbled',{hb1:true,hb7:true},{},['^2','Moderado']],
['hasbled',{hb1:true,hb2:true,hb7:true},{},['^3','Alto risco','Não contraindica anticoagular']],
['hasbled',{hb1:true,hb2:true,hb3:true,hb4:true,hb5:true,hb6:true,hb7:true,hb8:true,hb9:true},{},['^9','Alto risco']],
// Cortes dos escores: um total de cada lado de cada mudança de classe. Classes e percentuais conferidos com a fonte de cada escore em 24/12/2026
['abcd2',{ab1:0,ab2:1,ab3:0,ab4:1,ab5:1},{},['^3','Risco Baixo']],
['abcd2',{ab1:0,ab2:1,ab3:1,ab4:1,ab5:1},{},['^4','Risco Moderado']],
['abcd2',{ab1:1,ab2:0,ab3:2,ab4:2,ab5:0},{},['^5','Risco Moderado']],
['abcd2',{ab1:1,ab2:1,ab3:2,ab4:1,ab5:1},{},['^6','Risco Alto']],
['aims65',{am1x:false},{},['^0','Mortalidade 0,3%']],
['aims65',{am3x:true},{},['^1','Mortalidade aumenta a cada fator']],
['aims65',{am1x:true,am2x:true,am3x:true,am4x:true},{},['^4','Mortalidade aumenta a cada fator']],
['aims65',{am1x:true,am2x:true,am3x:true,am4x:true,am5x:true},{},['^5','Mortalidade 31,8%']],
['alvarado',{av2:true,av5:true,av7:true},{},['^4','Improvável']],
['alvarado',{av2:true,av3:true,av4:true,av6:true},{},['^5','Compatível']],
['alvarado',{av2:true,av3:true,av5:true,av6:true,av7:true},{},['^6','Compatível']],
['alvarado',{av1:true,av2:true,av4:true,av5:true,av6:true,av8:true},{},['^7','Provável']],
['alvarado',{av1:true,av3:true,av4:true,av5:true,av6:true,av7:true},{},['^8','Provável']],
['alvarado',{av1:true,av3:true,av4:true,av5:true,av6:true,av7:true,av8:true},{},['^9','Muito provável']],
['apfel',{ap1:false},{},['^0','Risco ≈ 10%']],
['apfel',{ap1:true},{},['^1','Risco ≈ 21%']],
['apfel',{ap2:true,ap4:true},{},['^2','Risco ≈ 39%']],
['apfel',{ap2:true,ap3:true,ap4:true},{},['^3','Risco ≈ 61%']],
['apfel',{ap1:true,ap2:true,ap3:true,ap4:true},{},['^4','Risco ≈ 79%']],
['apgar',{a1:0,a2:1,a3:0,a4:1,a5:1},{},['^3','Baixo']],
['apgar',{a1:1,a2:2,a3:0,a4:1,a5:0},{},['^4','Moderadamente anormal']],
['apgar',{a1:1,a2:2,a3:0,a4:1,a5:2},{},['^6','Moderadamente anormal']],
['apgar',{a1:2,a2:2,a3:1,a4:2,a5:0},{},['^7','Tranquilizador']],
['aspects',{as3:true,as8:true,as9:true},{},['^7','ASPECTS ≤ 7']],
['aspects',{as4:true,as6:true},{},['^8','ASPECTS 8']],
['aspects',{as5:true},{},['^9','ASPECTS 9']],
['aspects',{as1:false},{},['^10','TC normal no território da ACM']],
['aub',{au6:true},{},['^1','Risco Baixo']],
['aub',{au2:true,au6:true},{},['^2','Risco Intermediário']],
['aub',{au3:true,au4:true,au5:true},{},['^3','Risco Intermediário']],
['aub',{au1:true,au3:true,au5:true,au6:true},{},['^4','Risco Alto']],
['audit',{ad1:1,ad2:0,ad3:1,ad4:0,ad5:1,ad6:2,ad7:1,ad8:1,ad9:0,ad10:0},{},['^7','Zona I: baixo risco']],
['audit',{ad1:1,ad2:0,ad3:0,ad4:2,ad5:1,ad6:0,ad7:0,ad8:2,ad9:2,ad10:0},{},['^8','Zona II: uso de risco']],
['audit',{ad1:2,ad2:2,ad3:0,ad4:2,ad5:1,ad6:3,ad7:2,ad8:3,ad9:0,ad10:0},{},['^15','Zona II: uso de risco']],
['audit',{ad1:2,ad2:3,ad3:1,ad4:3,ad5:2,ad6:1,ad7:1,ad8:1,ad9:2,ad10:0},{},['^16','Zona III: uso nocivo']],
['audit',{ad1:1,ad2:3,ad3:2,ad4:3,ad5:0,ad6:3,ad7:2,ad8:3,ad9:0,ad10:2},{},['^19','Zona III: uso nocivo']],
['audit',{ad1:1,ad2:2,ad3:2,ad4:3,ad5:3,ad6:1,ad7:3,ad8:3,ad9:2,ad10:0},{},['^20','Zona IV: provável dependência']],
['barthel',{bt1:0,bt2:0,bt3:5,bt4:5,bt5:5,bt6:5,bt7:0,bt8:0,bt9:0,bt10:0},{},['^20','Dependência total']],
['barthel',{bt1:5,bt2:0,bt3:0,bt4:0,bt5:0,bt6:5,bt7:5,bt8:5,bt9:5,bt10:0},{},['^25','Dependência grave']],
['barthel',{bt1:5,bt2:5,bt3:5,bt4:0,bt5:10,bt6:5,bt7:10,bt8:5,bt9:10,bt10:5},{},['^60','Dependência grave']],
['barthel',{bt1:0,bt2:5,bt3:5,bt4:5,bt5:5,bt6:10,bt7:10,bt8:10,bt9:10,bt10:5},{},['^65','Dependência moderada']],
['barthel',{bt1:10,bt2:5,bt3:10,bt4:5,bt5:10,bt6:10,bt7:10,bt8:10,bt9:10,bt10:10},{},['^90','Dependência moderada']],
['barthel',{bt1:10,bt2:5,bt3:10,bt4:5,bt5:10,bt6:10,bt7:5,bt8:15,bt9:15,bt10:10},{},['^95','Dependência leve']],
['barthel',{bt1:10,bt2:5,bt3:10,bt4:5,bt5:10,bt6:10,bt7:10,bt8:15,bt9:15,bt10:10},{},['^100','Independente']],
['bisap',{bs1:true,bs2:true},{},['^2','Baixo risco']],
['bisap',{bs2:true,bs3:true,bs4:true},{},['^3','Alto risco']],
['bishop',{bi1:2,bi2:2,bi3:0,bi4:0,bi5:1},{},['^5','Desfavorável']],
['bishop',{bi1:2,bi2:1,bi3:1,bi4:0,bi5:2},{},['^6','Favorável']],
['bms',{bm1:false},{},['^0','Risco muito baixo']],
['bms',{bm2:true},{},['^1','Não é baixo risco']],
['bps',{bp1:2,bp2:1,bp3:2},{},['^5','Sem dor relevante']],
['bps',{bp1:2,bp2:1,bp3:3},{},['^6','Dor presente']],
['braden',{br1:1,br2:1,br3:2,br4:2,br5:1,br6:2},{},['^9','Risco muito alto']],
['braden',{br1:2,br2:1,br3:2,br4:1,br5:2,br6:2},{},['^10','Risco alto']],
['braden',{br1:2,br2:3,br3:1,br4:2,br5:2,br6:2},{},['^12','Risco alto']],
['braden',{br1:1,br2:2,br3:3,br4:3,br5:3,br6:1},{},['^13','Risco moderado']],
['braden',{br1:1,br2:3,br3:2,br4:3,br5:2,br6:3},{},['^14','Risco moderado']],
['braden',{br1:4,br2:3,br3:3,br4:2,br5:2,br6:1},{},['^15','Em risco']],
['braden',{br1:3,br2:2,br3:4,br4:4,br5:3,br6:2},{},['^18','Em risco']],
['braden',{br1:4,br2:3,br3:4,br4:3,br5:3,br6:2},{},['^19','Sem risco aumentado']],
['candida',{cn2:true,cn3:true},{},['^2','Baixo risco']],
['candida',{cn1:true,cn4:true},{},['^3','Alto risco']],
['caprini',{cpa0:true,k2_4:true},{},['^2','Risco Baixo']],
['caprini',{cpa3:true,k1_0:false},{},['^3','Risco Moderado']],
['caprini',{cpa3:true,k1_3:true},{},['^4','Risco Moderado']],
['caprini',{cpa2:true,k3_3:true},{},['^5','Risco Alto']],
['carg',{cr1:true,cr4:true,cr11:true},{},['^5','Baixo risco']],
['carg',{cr3:true,cr6:true,cr11:true},{},['^6','Risco intermediário']],
['carg',{cr5:true,cr7:true,cr8:true,cr10:true},{},['^9','Risco intermediário']],
['carg',{cr1:true,cr4:true,cr6:true,cr7:true,cr11:true},{},['^10','Alto risco']],
['centor',{cea1:true,ce1:false},{},['^1','Baixa probabilidade']],
['centor',{cea1:true,ce3:true},{},['^2','Probabilidade intermediária']],
['centor',{cea1:true,ce2:true,ce4:true},{},['^3','Probabilidade intermediária']],
['centor',{cea1:true,ce1:true,ce3:true,ce4:true},{},['^4','Alta probabilidade']],
['cfs',{cf3:true},{},['^3','Não frágil']],
['cfs',{cf4:true},{},['^4','Fragilidade muito leve']],
['cfs',{cf5:true},{},['^5','Frágil']],
['cha',{cha0:true,ch1:false},{},['^0','Baixo risco']],
['cha',{cha1:true,ch1:false},{},['^1','Risco intermediário']],
['cha',{cha2:true,ch1:false},{},['^2','Alto risco']],
['charlson',{chA:0,chL:0,chD:0,chT:0,ch1:false},{},['^0','Sobrevida estimada em 10 anos: 98%']],
['charlson',{chA:0,chL:0,chD:0,chT:0,ch8:true},{},['^1','Sobrevida estimada em 10 anos: 96%']],
['charlson',{chA:1,chL:0,chD:1,chT:0,ch1:false},{},['^2','Sobrevida estimada em 10 anos: 90%']],
['charlson',{chA:2,chL:0,chD:1,chT:0,ch1:false},{},['^3','Sobrevida estimada em 10 anos: 77%']],
['charlson',{chA:3,chL:1,chD:0,chT:0,ch1:false},{},['^4','Sobrevida estimada em 10 anos: 53%']],
['charlson',{chA:1,chL:0,chD:1,chT:0,ch3:true,ch12:true},{},['^5','Sobrevida estimada em 10 anos: 21%']],
['charlson',{chA:1,chL:0,chD:1,chT:0,ch6:true,ch7:true,ch9:true},{},['^6','Sobrevida estimada em 10 anos: 2%']],
['charlson',{chA:1,chL:0,chD:2,chT:0,ch1:true,ch6:true,ch12:true},{},['^7','Sobrevida estimada em 10 anos: 0%']],
['child',{cp1:1,cp2:1,cp3:2,cp4:1,cp5:1},{},['^6','Classe A']],
['child',{cp1:2,cp2:1,cp3:1,cp4:2,cp5:1},{},['^7','Classe B']],
['child',{cp1:2,cp2:1,cp3:2,cp4:2,cp5:2},{},['^9','Classe B']],
['child',{cp1:2,cp2:2,cp3:2,cp4:2,cp5:2},{},['^10','Classe C']],
['cisne',{cs1:false},{},['^0','Baixo risco']],
['cisne',{cs4:true},{},['^1','Risco intermediário']],
['cisne',{cs1:true},{},['^2','Risco intermediário']],
['cisne',{cs3:true,cs4:true,cs5:true},{},['^3','Alto risco']],
['ciwa',{cw1:0,cw2:1,cw3:2,cw4:0,cw5:2,cw6:0,cw7:1,cw8:2,cw9:0,cw10:1},{},['^9','Abstinência Leve']],
['ciwa',{cw1:1,cw2:0,cw3:0,cw4:0,cw5:0,cw6:0,cw7:2,cw8:3,cw9:2,cw10:2},{},['^10','Abstinência Moderada']],
['ciwa',{cw1:1,cw2:0,cw3:3,cw4:3,cw5:4,cw6:2,cw7:2,cw8:1,cw9:0,cw10:2},{},['^18','Abstinência Moderada']],
['ciwa',{cw1:1,cw2:5,cw3:4,cw4:0,cw5:4,cw6:0,cw7:2,cw8:2,cw9:0,cw10:1},{},['^19','Abstinência Grave']],
['cpis',{cp1:2,cp2:0,cp3:2,cp4:2,cp5:0,cp6:0},{},['^6','Não sugere pneumonia']],
['cpis',{cp1:1,cp2:2,cp3:0,cp4:2,cp5:1,cp6:1},{},['^7','Sugere pneumonia']],
['denova',{dn1:true,dn2:true},{},['^2','Baixo risco']],
['denova',{dn1:true,dn2:true,dn3:true},{},['^3','Ecocardiograma transesofágico indicado']],
['epds',{ep1:1,ep2:3,ep3:2,ep4:1,ep5:0,ep6:0,ep7:0,ep8:0,ep9:0,ep10:0},{},['^7','Rastreio negativo']],
['epds',{ep1:2,ep2:3,ep3:1,ep4:2,ep5:0,ep6:2,ep7:0,ep8:0,ep9:0,ep10:0},{},['^10','Rastreio positivo']],
['epworth',{ep0:2,ep1:3,ep2:1,ep3:0,ep4:2,ep5:1,ep6:1,ep7:0},{},['^10','Normal']],
['epworth',{ep0:2,ep1:0,ep2:1,ep3:2,ep4:2,ep5:0,ep6:1,ep7:3},{},['^11','Sonolência diurna excessiva']],
['fager',{fg1:0,fg2:0,fg3:0,fg4:2,fg5:0,fg6:0},{},['^2','Muito baixa']],
['fager',{fg1:0,fg2:0,fg3:0,fg4:3,fg5:0,fg6:0},{},['^3','Baixa']],
['fager',{fg1:1,fg2:0,fg3:1,fg4:0,fg5:1,fg6:1},{},['^4','Baixa']],
['fager',{fg1:1,fg2:1,fg3:1,fg4:0,fg5:1,fg6:1},{},['^5','Média']],
['fager',{fg1:2,fg2:1,fg3:1,fg4:0,fg5:1,fg6:1},{},['^6','Elevada']],
['fager',{fg1:3,fg2:1,fg3:1,fg4:0,fg5:1,fg6:1},{},['^7','Elevada']],
['fager',{fg1:3,fg2:1,fg3:1,fg4:1,fg5:1,fg6:1},{},['^8','Muito elevada']],
['ferriman',{fg10:1,fg11:0,fg12:0,fg13:0,fg14:0,fg15:0,fg16:2,fg17:0,fg18:0},{},['^3','Abaixo do corte']],
['ferriman',{fg10:0,fg11:0,fg12:1,fg13:0,fg14:2,fg15:0,fg16:0,fg17:1,fg18:0},{},['^4','Hirsutismo conforme a etnia']],
['ferriman',{fg10:0,fg11:1,fg12:1,fg13:1,fg14:0,fg15:0,fg16:1,fg17:1,fg18:0},{},['^5','Hirsutismo conforme a etnia']],
['ferriman',{fg10:0,fg11:2,fg12:1,fg13:1,fg14:0,fg15:0,fg16:1,fg17:1,fg18:0},{},['^6','Hirsutismo']],
['finnegan',{fn1:2,fn2:0,fn3:0,fn4:1,fn5:0,fn11:0,fn17:0,fn22:0,fn13:true,fn15:true,fn16:true},{},['^7','Escore < 8']],
['finnegan',{fn1:0,fn2:2,fn3:0,fn4:1,fn5:3,fn11:0,fn17:0,fn22:0,fn10:true,fn13:true},{},['^8','Escore ≥ 8']],
['fisher',{fm0:true},{},['^0','Grau 0']],
['fisher',{fm1:true},{},['^1','Grau 1']],
['fisher',{fm2:true},{},['^2','Grau 2']],
['fisher',{fm3:true},{},['^3','Grau 3']],
['fisher',{fm4:true},{},['^4','Grau 4']],
['flacc',{fl1:0,fl2:0,fl3:0,fl4:0,fl5:0},{},['^0','Sem dor']],
['flacc',{fl1:1,fl2:0,fl3:0,fl4:0,fl5:0},{},['^1','Dor leve']],
['flacc',{fl1:1,fl2:1,fl3:0,fl4:1,fl5:0},{},['^3','Dor leve']],
['flacc',{fl1:0,fl2:1,fl3:1,fl4:1,fl5:1},{},['^4','Dor moderada']],
['flacc',{fl1:2,fl2:1,fl3:1,fl4:1,fl5:1},{},['^6','Dor moderada']],
['flacc',{fl1:1,fl2:1,fl3:2,fl4:2,fl5:1},{},['^7','Dor intensa']],
['gad7',{ga1:0,ga2:2,ga3:1,ga4:1,ga5:0,ga6:0,ga7:0},{},['^4','Mínima']],
['gad7',{ga1:2,ga2:0,ga3:1,ga4:2,ga5:0,ga6:0,ga7:0},{},['^5','Leve']],
['gad7',{ga1:1,ga2:1,ga3:1,ga4:1,ga5:2,ga6:1,ga7:2},{},['^9','Leve']],
['gad7',{ga1:1,ga2:3,ga3:1,ga4:1,ga5:1,ga6:2,ga7:1},{},['^10','Moderada']],
['gad7',{ga1:1,ga2:2,ga3:1,ga4:2,ga5:2,ga6:3,ga7:3},{},['^14','Moderada']],
['gad7',{ga1:2,ga2:1,ga3:2,ga4:2,ga5:2,ga6:3,ga7:3},{},['^15','Grave']],
['gcsped',{po3:true,pv1:true,pm4:true},{},['^8','TCE grave']],
['gcsped',{po1:true,pv4:true,pm4:true},{},['^9','TCE moderado']],
['gcsped',{po2:true,pv5:true,pm5:true},{},['^12','TCE moderado']],
['gcsped',{po4:true,pv5:true,pm4:true},{},['^13','TCE leve']],
['gds15',{gq1:1,gq2:0,gq3:0,gq4:0,gq5:1,gq6:0,gq7:1,gq8:0,gq9:0,gq10:0,gq11:1,gq12:0,gq13:1,gq14:0,gq15:0},{},['^5','Abaixo do corte']],
['gds15',{gq1:1,gq2:1,gq3:0,gq4:0,gq5:1,gq6:0,gq7:1,gq8:0,gq9:1,gq10:0,gq11:1,gq12:0,gq13:0,gq14:0,gq15:0},{},['^6','Sugere depressão']],
['goldman',{gm1:true},{},['^5','Classe I']],
['goldman',{gm7:true,gm8:true},{},['^6','Classe II']],
['goldman',{gm1:true,gm6:true},{},['^12','Classe II']],
['goldman',{gm4:true,gm7:true,gm8:true,gm9:true},{},['^13','Classe III']],
['goldman',{gm1:true,gm4:true,gm5:true,gm6:true,gm7:true},{},['^25','Classe III']],
['goldman',{gm1:true,gm3:true,gm5:true,gm8:true},{},['^26','Classe IV']],
['hama',{ha1:1,ha2:0,ha3:0,ha4:0,ha5:0,ha6:1,ha7:1,ha8:0,ha9:0,ha10:0,ha11:1,ha12:2,ha13:1,ha14:0},{},['^7','Sem ansiedade ou mínima']],
['hama',{ha1:1,ha2:0,ha3:0,ha4:0,ha5:0,ha6:1,ha7:0,ha8:2,ha9:2,ha10:0,ha11:0,ha12:1,ha13:1,ha14:0},{},['^8','Ansiedade leve']],
['hama',{ha1:2,ha2:0,ha3:2,ha4:0,ha5:0,ha6:0,ha7:1,ha8:2,ha9:1,ha10:0,ha11:2,ha12:0,ha13:2,ha14:2},{},['^14','Ansiedade leve']],
['hama',{ha1:2,ha2:0,ha3:1,ha4:0,ha5:1,ha6:0,ha7:2,ha8:0,ha9:2,ha10:2,ha11:0,ha12:0,ha13:2,ha14:3},{},['^15','Ansiedade moderada']],
['hama',{ha1:0,ha2:0,ha3:2,ha4:1,ha5:3,ha6:2,ha7:1,ha8:1,ha9:2,ha10:2,ha11:2,ha12:2,ha13:3,ha14:2},{},['^23','Ansiedade moderada']],
['hama',{ha1:2,ha2:1,ha3:2,ha4:2,ha5:3,ha6:1,ha7:2,ha8:3,ha9:2,ha10:2,ha11:3,ha12:1,ha13:0,ha14:0},{},['^24','Ansiedade grave']],
['hamd',{hd_1:1,hd_2:0,hd_3:1,hd_4:1,hd_5:0,hd_6:0,hd_7:0,hd_8:0,hd_9:1,hd_10:1,hd_11:0,hd_12:0,hd_13:0,hd_14:0,hd_15:0,hd_16:1,hd_17:1},{},['^7','Sem depressão']],
['hamd',{hd_1:1,hd_2:0,hd_3:1,hd_4:0,hd_5:0,hd_6:0,hd_7:1,hd_8:1,hd_9:0,hd_10:0,hd_11:1,hd_12:0,hd_13:0,hd_14:1,hd_15:1,hd_16:1,hd_17:0},{},['^8','Depressão leve']],
['hamd',{hd_1:0,hd_2:3,hd_3:0,hd_4:1,hd_5:2,hd_6:1,hd_7:0,hd_8:1,hd_9:1,hd_10:1,hd_11:2,hd_12:1,hd_13:0,hd_14:1,hd_15:1,hd_16:1,hd_17:0},{},['^16','Depressão leve']],
['hamd',{hd_1:1,hd_2:2,hd_3:3,hd_4:1,hd_5:1,hd_6:0,hd_7:1,hd_8:0,hd_9:1,hd_10:1,hd_11:1,hd_12:1,hd_13:0,hd_14:1,hd_15:1,hd_16:1,hd_17:1},{},['^17','Depressão moderada']],
['hamd',{hd_1:3,hd_2:2,hd_3:2,hd_4:0,hd_5:0,hd_6:0,hd_7:2,hd_8:3,hd_9:1,hd_10:2,hd_11:0,hd_12:1,hd_13:2,hd_14:1,hd_15:3,hd_16:1,hd_17:0},{},['^23','Depressão moderada']],
['hamd',{hd_1:1,hd_2:2,hd_3:1,hd_4:1,hd_5:0,hd_6:0,hd_7:3,hd_8:1,hd_9:1,hd_10:3,hd_11:2,hd_12:2,hd_13:2,hd_14:1,hd_15:1,hd_16:1,hd_17:2},{},['^24','Depressão grave']],
['handoc',{hd2:1,hd1:true},{},['^2','Baixo risco']],
['handoc',{hd2:0,hd3:true,hd5:true,hd6:true},{},['^3','Ecocardiograma indicado']],
['hestia',{hes1:false},{},['^0','Elegível para tratamento ambulatorial']],
['hestia',{hes8:true},{},['^1','Não elegível para tratamento ambulatorial']],
['hsi',{hs1:2,hs2:0},{},['^2','Dependência baixa']],
['hsi',{hs1:3,hs2:0},{},['^3','Dependência moderada']],
['hsi',{hs1:3,hs2:1},{},['^4','Dependência moderada']],
['hsi',{hs1:3,hs2:2},{},['^5','Dependência alta']],
['humpty',{hd1:1,hd2:1,hd3:1,hd4:3,hd5:1,hd6:2,hd7:2},{},['^11','Baixo risco de queda']],
['humpty',{hd1:2,hd2:1,hd3:2,hd4:2,hd5:1,hd6:1,hd7:3},{},['^12','Alto risco de queda']],
['ich',{ih1:0,ih2:0,ih5:0,ih3:false},{},['^0','Mortalidade em 30 dias: 0%']],
['ich',{ih1:1,ih2:0,ih5:0,ih3:false},{},['^1','Mortalidade em 30 dias: 13%']],
['ich',{ih1:1,ih2:1,ih5:0,ih3:false},{},['^2','Mortalidade em 30 dias: 26%']],
['ich',{ih1:1,ih2:1,ih5:1,ih3:false},{},['^3','Mortalidade em 30 dias: 72%']],
['ich',{ih1:2,ih2:1,ih5:1,ih3:false},{},['^4','Mortalidade em 30 dias: 97%']],
['ich',{ih1:2,ih2:1,ih5:1,ih4:true},{},['^5','Mortalidade em 30 dias: 100%']],
['ich',{ih1:2,ih2:1,ih5:1,ih3:true,ih4:true},{},['^6','Mortalidade em 30 dias: sem dados (nenhum caso na coorte)']],
['khorana',{kh0:0,kh1:false},{},['^0','Baixo risco']],
['khorana',{kh0:0,kh4:true},{},['^1','Risco intermediário']],
['khorana',{kh0:0,kh1:true,kh4:true},{},['^2','Risco intermediário']],
['khorana',{kh0:1,kh1:true,kh4:true},{},['^3','Alto risco']],
['kocher',{kc1:false},{},['^0','Artrite séptica: < 0,2%']],
['kocher',{kc2:true},{},['^1','Artrite séptica: 3,0%']],
['kocher',{kc2:true,kc3:true},{},['^2','Artrite séptica: 40,0%']],
['kocher',{kc2:true,kc3:true,kc4:true},{},['^3','Artrite séptica: 93,1%']],
['kocher',{kc1:true,kc2:true,kc3:true,kc4:true},{},['^4','Artrite séptica: 99,6%']],
['man',{ma1:2,ma2:1,ma3:2,ma4:0,ma5:1,ma6:2,ma7:1,ma8:0,ma9:1,ma10:1,ma11:'0.5',ma12:0,ma13:'0.5',ma14:2,ma15:0,ma16:2,ma17:'0.5',ma18:0},{},['^16,5','Desnutrição']],
['man',{ma1:0,ma2:3,ma3:0,ma4:2,ma5:2,ma6:1,ma7:1,ma8:1,ma9:1,ma10:1,ma11:'0.5',ma12:0,ma13:1,ma14:1,ma15:1,ma16:'0.5',ma17:1,ma18:0},{},['^17','Risco de desnutrição']],
['man',{ma1:1,ma2:2,ma3:1,ma4:2,ma5:1,ma6:3,ma7:0,ma8:1,ma9:1,ma10:1,ma11:'0.5',ma12:1,ma13:1,ma14:2,ma15:2,ma16:2,ma17:1,ma18:1},{},['^23,5','Risco de desnutrição']],
['man',{ma1:1,ma2:2,ma3:1,ma4:2,ma5:2,ma6:3,ma7:0,ma8:1,ma9:0,ma10:2,ma11:1,ma12:1,ma13:1,ma14:2,ma15:1,ma16:2,ma17:1,ma18:1},{},['^24','Estado nutricional normal']],
['mascc',{ma1:5,ma2:5,ma3:4,ma4:4,ma5:0,ma6:0,ma7:2},{},['^20','Alto risco']],
['mascc',{ma1:5,ma2:0,ma3:4,ma4:4,ma5:3,ma6:3,ma7:2},{},['^21','Baixo risco']],
['mfi5',{mf1:false},{},['^0','Sem fragilidade pelo índice']],
['mfi5',{mf5:true},{},['^1','Fragilidade leve']],
['mfi5',{mf2:true,mf3:true},{},['^2','Fragilidade maior']],
['mnasf',{mn1:1,mn2:2,mn3:2,mn4:0,mn5:2,mn6:'0p'},{},['^7','Desnutrição']],
['mnasf',{mn1:2,mn2:3,mn3:0,mn4:2,mn5:0,mn6:1},{},['^8','Risco de desnutrição']],
['mnasf',{mn1:1,mn2:2,mn3:1,mn4:2,mn5:2,mn6:'3p'},{},['^11','Risco de desnutrição']],
['mnasf',{mn1:2,mn2:3,mn3:2,mn4:2,mn5:1,mn6:2},{},['^12','Estado nutricional normal']],
['morse',{mo1:0,mo2:0,mo3:0,mo4:0,mo5:20,mo6:0},{},['^20','Risco baixo']],
['morse',{mo1:0,mo2:0,mo3:15,mo4:0,mo5:10,mo6:0},{},['^25','Risco médio']],
['morse',{mo1:25,mo2:0,mo3:15,mo4:0,mo5:0,mo6:0},{},['^40','Risco médio']],
['morse',{mo1:0,mo2:15,mo3:15,mo4:0,mo5:0,mo6:15},{},['^45','Risco alto']],
['nihss',{n1a:0,n1b:0,n1c:0,n2:0,n3:0,n4:0,n5a:0,n5b:0,n6a:0,n6b:0,n7:0,n8:0,n9:0,n10:0,n11:0},{},['^0','Sem déficit']],
['nihss',{n1a:1,n1b:0,n1c:0,n2:0,n3:0,n4:0,n5a:0,n5b:0,n6a:0,n6b:0,n7:0,n8:0,n9:0,n10:0,n11:0},{},['^1','AVC menor']],
['nihss',{n1a:0,n1b:0,n1c:0,n2:0,n3:1,n4:0,n5a:0,n5b:0,n6a:0,n6b:0,n7:0,n8:1,n9:1,n10:1,n11:0},{},['^4','AVC menor']],
['nihss',{n1a:0,n1b:0,n1c:0,n2:0,n3:1,n4:1,n5a:0,n5b:1,n6a:0,n6b:1,n7:0,n8:0,n9:1,n10:0,n11:0},{},['^5','Moderado']],
['nihss',{n1a:2,n1b:1,n1c:2,n2:0,n3:3,n4:0,n5a:2,n5b:0,n6a:0,n6b:1,n7:0,n8:1,n9:1,n10:1,n11:1},{},['^15','Moderado']],
['nihss',{n1a:0,n1b:1,n1c:2,n2:0,n3:0,n4:2,n5a:0,n5b:2,n6a:0,n6b:1,n7:2,n8:1,n9:3,n10:2,n11:0},{},['^16','Moderado a grave']],
['nihss',{n1a:0,n1b:1,n1c:1,n2:1,n3:1,n4:0,n5a:3,n5b:3,n6a:2,n6b:4,n7:1,n8:1,n9:0,n10:1,n11:1},{},['^20','Moderado a grave']],
['nihss',{n1a:2,n1b:1,n1c:1,n2:1,n3:0,n4:0,n5a:2,n5b:1,n6a:3,n6b:2,n7:2,n8:0,n9:3,n10:2,n11:1},{},['^21','Grave']],
['nips',{ni1:0,ni2:1,ni3:0,ni4:1,ni5:1,ni6:0},{},['^3','Sem dor pelo corte']],
['nips',{ni1:1,ni2:1,ni3:0,ni4:0,ni5:1,ni6:1},{},['^4','Dor']],
['norton',{no1:3,no2:2,no3:1,no4:3,no5:2},{},['^11','Alto risco']],
['norton',{no1:2,no2:2,no3:1,no4:4,no5:3},{},['^12','Em risco']],
['norton',{no1:3,no2:3,no3:3,no4:3,no5:2},{},['^14','Em risco']],
['norton',{no1:4,no2:2,no3:4,no4:2,no5:3},{},['^15','Baixo risco']],
['nugent',{},{ng1:'3',ng2:'0',ng3:'3'},['^3','Normal']],
['nugent',{},{ng1:'3',ng2:'1',ng3:'4'},['^4','Intermediário']],
['nugent',{},{ng1:'1',ng2:'2',ng3:'2'},['^6','Intermediário']],
['nugent',{},{ng1:'1',ng2:'2',ng3:'4'},['^7','Vaginose bacteriana']],
['padua',{pd5:true,pd7:true},{},['^3','Baixo risco']],
['padua',{pd5:true,pd6:true,pd9:true},{},['^4','Alto risco']],
['painad',{pn1:0,pn2:0,pn3:0,pn4:0,pn5:0},{},['^0','Sem sinais de dor']],
['painad',{pn1:0,pn2:0,pn3:0,pn4:1,pn5:0},{},['^1','Dor leve']],
['painad',{pn1:0,pn2:0,pn3:1,pn4:1,pn5:1},{},['^3','Dor leve']],
['painad',{pn1:1,pn2:0,pn3:1,pn4:2,pn5:0},{},['^4','Dor moderada']],
['painad',{pn1:0,pn2:2,pn3:1,pn4:1,pn5:2},{},['^6','Dor moderada']],
['painad',{pn1:1,pn2:1,pn3:1,pn4:2,pn5:2},{},['^7','Dor intensa']],
['phq9',{pq1:0,pq2:0,pq3:1,pq4:1,pq5:1,pq6:0,pq7:0,pq8:1,pq9:0},{},['^4','Mínima']],
['phq9',{pq1:1,pq2:0,pq3:0,pq4:0,pq5:1,pq6:1,pq7:1,pq8:0,pq9:1},{},['^5','Leve']],
['phq9',{pq1:1,pq2:0,pq3:0,pq4:2,pq5:1,pq6:1,pq7:2,pq8:0,pq9:2},{},['^9','Leve']],
['phq9',{pq1:0,pq2:2,pq3:1,pq4:2,pq5:2,pq6:0,pq7:0,pq8:1,pq9:2},{},['^10','Moderada']],
['phq9',{pq1:2,pq2:2,pq3:2,pq4:3,pq5:2,pq6:1,pq7:1,pq8:1,pq9:0},{},['^14','Moderada']],
['phq9',{pq1:3,pq2:0,pq3:1,pq4:2,pq5:3,pq6:1,pq7:3,pq8:2,pq9:0},{},['^15','Moderadamente grave']],
['phq9',{pq1:3,pq2:2,pq3:2,pq4:2,pq5:3,pq6:1,pq7:2,pq8:1,pq9:3},{},['^19','Moderadamente grave']],
['phq9',{pq1:1,pq2:3,pq3:3,pq4:3,pq5:2,pq6:1,pq7:3,pq8:3,pq9:1},{},['^20','Grave']],
['pitt',{pt1:0,pt2:1,pt3:true},{},['^3','Menor risco']],
['pitt',{pt1:1,pt2:1,pt4:true},{},['^4','Alto risco']],
['ranson',{ra3:true,ra8:true},{},['^2','Pancreatite leve']],
['ranson',{ra2:true,ra7:true,ra10:true},{},['^3','Pancreatite grave']],
['rass',{'rs-1':true},{},['^−1','Sedação']],
['rass',{rs0:true},{},['^0','Alvo usual']],
['rass',{rs1:true},{},['^+1','Agitação']],
['rcri',{lc1:true},{},['^1','Risco Baixo']],
['rcri',{lc2:true,lc3:true},{},['^2','Risco Intermediário']],
['rcri',{lc1:true,lc4:true,lc5:true},{},['^3','Risco Alto']],
['rockall',{rk1:0,rk2:0,rk3:0,rk4:0,rk5:0},{rkm:'C'},['^0','Mortalidade 0%']],
['rockall',{rk1:0,rk2:0,rk3:0,rk4:0,rk5:0},{rkm:'P'},['^0','Mortalidade 0,2%']],
['rockall',{rk1:0,rk2:1,rk3:0,rk4:1,rk5:0},{rkm:'P'},['^1','Mortalidade 2,4%']],
['rockall',{rk1:0,rk2:1,rk3:0,rk4:0,rk5:0},{rkm:'C'},['^1','Mortalidade 0%']],
['rockall',{rk1:1,rk2:0,rk3:0,rk4:1,rk5:0},{rkm:'C'},['^2','Mortalidade 0,2%']],
['rockall',{rk1:0,rk2:0,rk3:2,rk4:1,rk5:2},{rkm:'P'},['^2','Mortalidade 5,6%']],
['rockall',{rk1:0,rk2:0,rk3:0,rk4:1,rk5:2},{rkm:'C'},['^3','Mortalidade 2,9%']],
['rockall',{rk1:2,rk2:1,rk3:0,rk4:1,rk5:2},{rkm:'P'},['^3','Mortalidade 11%']],
['rockall',{rk1:1,rk2:1,rk3:0,rk4:0,rk5:2},{rkm:'C'},['^4','Mortalidade 5,3%']],
['rockall',{rk1:1,rk2:1,rk3:2,rk4:0,rk5:2},{rkm:'P'},['^4','Mortalidade 24,6%']],
['rockall',{rk1:1,rk2:1,rk3:3,rk4:1,rk5:2},{rkm:'P'},['^5','Mortalidade 39,6%']],
['rockall',{rk1:0,rk2:1,rk3:3,rk4:1,rk5:0},{rkm:'C'},['^5','Mortalidade 10,8%']],
['rockall',{rk1:2,rk2:1,rk3:2,rk4:1,rk5:0},{rkm:'C'},['^6','Mortalidade 17,3%']],
['rockall',{rk1:2,rk2:2,rk3:2,rk4:0,rk5:0},{rkm:'P'},['^6','Mortalidade 48,9%']],
['rockall',{rk1:2,rk2:2,rk3:3,rk4:2,rk5:2},{rkm:'P'},['^7','Mortalidade 50%']],
['rockall',{rk1:1,rk2:1,rk3:2,rk4:1,rk5:2},{rkm:'C'},['^7','Mortalidade 27%']],
['rockall',{rk1:2,rk2:1,rk3:3,rk4:2,rk5:0},{rkm:'C'},['^8','Mortalidade 41,1%']],
['sic',{sc1:1,sc2:0,sc3:2},{},['^3','Não preenche SIC']],
['sic',{sc1:2,sc2:1,sc3:2},{},['^5','SIC presente']],
['silverman',{sv1:0,sv2:0,sv3:0,sv4:0,sv5:0},{},['^0','Sem desconforto']],
['silverman',{sv1:0,sv2:0,sv3:1,sv4:0,sv5:0},{},['^1','Leve']],
['silverman',{sv1:0,sv2:1,sv3:1,sv4:2,sv5:0},{},['^4','Leve']],
['silverman',{sv1:1,sv2:2,sv3:1,sv4:1,sv5:0},{},['^5','Moderado a grave']],
['stopbang',{sb5:true,sb7:true},{},['^2','Baixo risco']],
['stopbang',{sb1:true,sb4:true,sb5:true,sb6:true,sb8:true},{},['^5','Alto risco']],
['tace',{ta1:0,ta3:true},{},['^1','Rastreio negativo']],
['tace',{ta1:0,ta2:true,ta4:true},{},['^2','Rastreio positivo']],
['timi',{t1:true,t7:true},{},['^2','Baixo']],
['timi',{t2:true,t5:true,t7:true},{},['^3','Intermediário']],
['timi',{t1:true,t2:true,t3:true,t4:true},{},['^4','Intermediário']],
['timi',{t2:true,t4:true,t5:true,t6:true,t7:true},{},['^5','Alto']],
['timist',{ts0:0,ts1:false},{},['^0','Mortalidade em 30 dias: 0,8%']],
['timist',{ts0:0,ts5:true},{},['^1','Mortalidade em 30 dias: 1,6%']],
['timist',{ts0:2,ts1:false},{},['^2','Mortalidade em 30 dias: 2,2%']],
['timist',{ts0:0,ts3:true,ts6:true},{},['^3','Mortalidade em 30 dias: 4,4%']],
['timist',{ts0:0,ts3:true,ts5:true,ts6:true},{},['^4','Mortalidade em 30 dias: 7,3%']],
['timist',{ts0:0,ts2:true,ts3:true},{},['^5','Mortalidade em 30 dias: 12,4%']],
['timist',{ts0:3,ts3:true,ts5:true},{},['^6','Mortalidade em 30 dias: 16,1%']],
['timist',{ts0:2,ts3:true,ts4:true,ts7:true},{},['^7','Mortalidade em 30 dias: 23,4%']],
['timist',{ts0:2,ts1:true,ts2:true,ts6:true,ts7:true},{},['^8','Mortalidade em 30 dias: 26,8%']],
['timist',{ts0:3,ts3:true,ts4:true,ts6:true,ts7:true},{},['^9','Mortalidade em 30 dias: 35,9%']],
['virsta',{vi8:true},{},['^2','Baixo risco']],
['virsta',{vi7:true,vi10:true},{},['^3','Risco aumentado']],
['vsg',{vsa4:true,vs1:false},{},['^4','Risco Baixo']],
['vsg',{vsa4:true,vs7:true},{},['^5','Risco Intermediário']],
['vsg',{vsa4:true,vs1:true},{},['^6','Risco Intermediário']],
['vsg',{vsa4:true,vs1:true,vs4:true,vs8:true},{},['^7','Risco Alto']],
['wellsp',{wp1:true,wp7:true},{},['^4,0','TEP improvável']],
['wellsp',{wp2:true,wp5:true},{},['^4,5','TEP provável']],
['wellst',{wt5:true},{},['^1','TVP improvável']],
['wellst',{wt1:true,wt7:true},{},['^2','TVP provável']],
['westley',{wy1:0,wy2:0,wy3:0,wy4:1,wy5:1},{},['^2','Leve']],
['westley',{wy1:0,wy2:0,wy3:1,wy4:0,wy5:2},{},['^3','Moderado']],
['westley',{wy1:5,wy2:0,wy3:0,wy4:0,wy5:0},{},['^5','Moderado']],
['westley',{wy1:0,wy2:4,wy3:0,wy4:2,wy5:0},{},['^6','Grave']],
['westley',{wy1:0,wy2:5,wy3:2,wy4:2,wy5:2},{},['^11','Grave']],
['westley',{wy1:5,wy2:4,wy3:2,wy4:0,wy5:1},{},['^12','Insuficiência respiratória iminente']],
// Cortes das calculadoras: valor refeito fora do app, um caso de cada lado (24/12/2026)
['tfg',{cr:3.65,age:46},{sex:'F'},['KDIGO G5']],
['tfg',{cr:3.23,age:67},{sex:'F'},['KDIGO G4']],
['tfg',{cr:1.86,age:64},{sex:'F'},['KDIGO G4']],
['tfg',{cr:1.8,age:69},{sex:'F'},['KDIGO G3b']],
['tfg',{cr:1.54,age:35},{sex:'F'},['KDIGO G3b']],
['tfg',{cr:1.22,age:79},{sex:'F'},['KDIGO G3a']],
['tfg',{cr:1.23,age:32},{sex:'F'},['KDIGO G3a']],
['tfg',{cr:1.17,age:41},{sex:'F'},['KDIGO G2']],
['tfg',{cr:0.85,age:38},{sex:'F'},['KDIGO G2']],
['tfg',{cr:0.6,age:81},{sex:'F'},['KDIGO G1']],
['qtc',{qt:450,fc:60},{sex2:'M'},['Normal', 'Bazett450']],
['qtc',{qt:451,fc:60},{sex2:'M'},['Prolongado', 'Bazett451']],
['qtc',{qt:470,fc:60},{sex2:'F'},['Normal', 'Bazett470']],
['qtc',{qt:471,fc:60},{sex2:'F'},['Prolongado', 'Bazett471']],
['qtc',{qt:340,fc:60},{sex2:'M'},['Normal', 'Bazett340']],
['qtc',{qt:339,fc:60},{sex2:'M'},['Curto', 'Bazett339']],
['qtc',{qt:499,fc:60},{sex2:'F'},['Prolongado', 'Bazett499']],
['qtc',{qt:500,fc:60},{sex2:'F'},['QTc ≥ 500', 'Bazett500']],
['imc',{wt:139.6,ht:200},{},['Obesidade grau I']],
['imc',{wt:140,ht:200},{},['Obesidade grau II']],
['imc',{wt:159.6,ht:200},{},['Obesidade grau II']],
['imc',{wt:160,ht:200},{},['Obesidade grau III']],
['rac',{raa:29,rac2:100},{},['^29', 'A1']],
['rac',{raa:30,rac2:100},{},['^30', 'A2']],
['rac',{raa:300,rac2:100},{},['^300', 'A2']],
['rac',{raa:301,rac2:100},{},['^301', 'A3']],
['tsat',{tsfe:57,tsct:300},{},['Abaixo de 20%']],
['tsat',{tsfe:60,tsct:300},{},['Entre 20% e 45%']],
['tsat',{tsfe:135,tsct:300},{},['Entre 20% e 45%']],
['tsat',{tsfe:138,tsct:300},{},['Acima de 45%']],
['irrs',{ir1:52.5,ir2:500},{},['^105', 'Até 105']],
['irrs',{ir1:53,ir2:500},{},['^106', 'Acima de 105']],
['mecvent',{mv1:450,mv2:10,mv3:25},{},['^15', 'Complacência estática30 mL']],
['mecvent',{mv1:400,mv2:9,mv3:25},{},['^16', 'Acima de 15']],
['tug',{tugs:11.9},{},['Abaixo do corte']],
['tug',{tugs:12},{},['Risco de quedas']],
['tug',{tugs:19.9},{},['sai sozinho']],
['tug',{tugs:20},{},['Mobilidade limitada']],
['tug',{tugs:30},{},['muito limitada']],
['osm',{osn:140,osg:90,osu:30,osmm:300},{},['Gap osmolar10']],
['osm',{osn:140,osg:90,osu:30,osmm:301},{},['Gap acima de 10']],
['osm',{osn:140,osg:90,osu:30,osmm:310},{},['Gap acima de 10']],
['osm',{osn:140,osg:90,osu:30,osmm:311},{},['Gap > 20']],
['maddrey',{mdp:17,mdc:12,mdb:9},{},['^32,0', 'Hepatite alcoólica grave']],
['maddrey',{mdp:17,mdc:12,mdb:8.9},{},['^31,9', 'Abaixo do corte']],
['fe',{fes:'Na',feu:13,fep:140,feuc:20,fepc:2},{},['Sugere pré-renal']],
['fe',{fes:'Na',feu:14,fep:140,feuc:20,fepc:2},{},['Indeterminado']],
['fe',{fes:'Na',feu:42,fep:140,feuc:20,fepc:2},{},['Indeterminado']],
['fe',{fes:'Na',feu:43,fep:140,feuc:20,fepc:2},{},['Compatível com NTA']],
['fe',{fes:'Ur',feu:350,fep:100,feuc:20,fepc:2},{},['^35,00', 'Sugere pré-renal']],
['fe',{fes:'Ur',feu:360,fep:100,feuc:20,fepc:2},{},['^36,00', 'Indeterminado']],
['fe',{fes:'Ur',feu:500,fep:100,feuc:20,fepc:2},{},['^50,00', 'Indeterminado']],
['fe',{fes:'Ur',feu:510,fep:100,feuc:20,fepc:2},{},['^51,00', 'Compatível com NTA']],
['lra',{lrb:1,lra:1.49},{},['^Sem LRA']],
['lra',{lrb:1,lra:1.5},{},['^Estágio 1']],
['lra',{lrb:1,lra:1.99},{},['^Estágio 1']],
['lra',{lrb:1,lra:2},{},['^Estágio 2']],
['lra',{lrb:1,lra:2.99},{},['^Estágio 2']],
['lra',{lrb:1,lra:3},{},['^Estágio 3']],
['lra',{lrd:0.49,lrh:5},{},['^Sem LRA']],
['lra',{lrd:0.49,lrh:6},{},['^Estágio 1']],
['lra',{lrd:0.49,lrh:12},{},['^Estágio 2']],
['lra',{lrd:0.5,lrh:24},{},['^Sem LRA']],
['lra',{lrd:0.29,lrh:24},{},['^Estágio 3']],
['lra',{lrd:0.3,lrh:24},{},['^Estágio 2']],
['light',{lpp:3,lps:6,llp:100,lls:200,lln:200},{},['Transudato']],
['light',{lpp:3.1,lps:6,llp:100,lls:200,lln:200},{},['Exsudato']],
['light',{lpp:2,lps:6,llp:120,lls:200,lln:200},{},['Transudato']],
['light',{lpp:2,lps:6,llp:121,lls:200,lln:200},{},['Exsudato']],
['light',{lpp:2,lps:6,llp:100,lls:200,lln:150},{},['Transudato']],
['light',{lpp:2,lps:6,llp:101,lls:200,lln:150},{},['Exsudato']],
['eixo',{d1:8.66,avf:-5},{},['Normal']],
['eixo',{d1:5,avf:-3.5},{},['Desvio para a esquerda']],
['eixo',{d1:0,avf:10},{},['Normal']],
['eixo',{d1:-1,avf:10},{},['Desvio para a direita']],
['eixo',{d1:-10,avf:-1},{},['Desvio extremo']],
['eixo',{d1:0,avf:-10},{},['Desvio para a esquerda']],
['itb',{itbbd:100,itbtd:90},{},['Doença arterial periférica']],
['itb',{itbbd:100,itbtd:91},{},['Limítrofe']],
['itb',{itbbd:100,itbtd:99},{},['Limítrofe']],
['itb',{itbbd:100,itbtd:100},{},['Normal']],
['itb',{itbbd:100,itbtd:140},{},['Normal']],
['itb',{itbbd:100,itbtd:141},{},['Não compressível']],
['vanco',{vti:1,vtau:12,vc1:25.2,vt1:1,vc2:10.7,vdt:8},{},['Abaixo do alvo']],
['vanco',{vti:1,vtau:12,vc1:27.9,vt1:1,vc2:9.2,vdt:8},{},['No alvo']],
['vanco',{vti:1,vtau:12,vc1:25.2,vt1:1,vc2:24.8,vdt:8},{},['No alvo']],
['vanco',{vti:1,vtau:12,vc1:39.9,vt1:1,vc2:14.9,vdt:8},{},['Acima do alvo']],
['rnclass',{rcs:27,rcd:6,rcw:2499},{rcsx:'M'},['Pré-termo extremo', 'Baixo peso']],
['rnclass',{rcs:28,rcd:0,rcw:2499},{rcsx:'M'},['Muito pré-termo', 'Baixo peso']],
['rnclass',{rcs:32,rcd:0,rcw:2499},{rcsx:'M'},['Pré-termo moderado', 'Baixo peso']],
['rnclass',{rcs:34,rcd:0,rcw:2499},{rcsx:'M'},['Pré-termo tardio', 'Baixo peso']],
['rnclass',{rcs:37,rcd:0,rcw:2499},{rcsx:'M'},['Termo precoce', 'Baixo peso']],
['rnclass',{rcs:39,rcd:0,rcw:2499},{rcsx:'M'},['Termo completo', 'Baixo peso']],
['rnclass',{rcs:41,rcd:0,rcw:2499},{rcsx:'M'},['Termo tardio', 'Baixo peso']],
['rnclass',{rcs:42,rcd:0,rcw:2499},{rcsx:'M'},['Pós-termo', 'Baixo peso']],
['agualivre',{awn:160,awt:150,aww:3,awf:'_0.6'},{},['^0,12L', '5,0 mL/h']],
['gotas',{goc:1,gon:40,god:0.5},{gou:'mg',gob:'c'},['^20', 'Cada gota0,025 mg', 'Volume0,50 mL']],
['defbic',{bdw:1.2,bdh:10,bda:13},{},['^2,4', 'Espaço aparente0,79 L']],
// Regras de decisão: conduta da fonte de cada uma (24/12/2026)
['dengue',{dg12:true},{},['^B','Grupo B']],
['dengue',{dg12:true,dg4:true},{},['^C','10 mL/kg na 1ª hora']],
['dengue',{dg4:true,dg1:true},{},['^D','20 mL/kg em até 20 min']],
['dengue',{dg1:false},{},['^A','Grupo A']],
['duke',{dk2:true,dk3:true},{},['Endocardite definida']],
['duke',{dk2:true,dk5:true,dk6:true},{},['Endocardite possível']],
['duke',{dk2:true,dk5:true,dk6:true,dk7:true},{},['Endocardite definida']],
['duke',{dk2:true},{},['Endocardite rejeitada']],
['duke',{dk5:true,dk6:true},{},['Endocardite rejeitada']],
['duke',{dk5:true,dk6:true,dk7:true},{},['Endocardite possível']],
['duke',{dk5:true,dk6:true,dk7:true,dk8:true,dk9:true},{},['Endocardite definida']],
['duke',{dk1:true},{},['Endocardite definida']],
['tkcole',{tc1:true},{},['não preenchidos']],
['tkcole',{tc1:true,tc3:true},{},['Suspeita diagnóstica','Grau I (leve)']],
['tkcole',{tc1:true,tc3:true,tc6:true,tc7:true},{},['Diagnóstico definitivo','Grau II']],
['tkcole',{tc1:true,tc3:true,tc6:true,tc7:true,tc11:true},{},['Diagnóstico definitivo','Grau III']],
['tkcolang',{tg1:true,tg3:true,tg5:true,tg7:true},{},['Diagnóstico definitivo','Grau I (leve)']],
['tkcolang',{tg1:true,tg3:true,tg5:true,tg7:true,tg8:true},{},['Diagnóstico definitivo','Grau II']],
['cchr',{cc6:true},{},['Médio risco']],
['cchr',{cc6:true,cc5:true},{},['Alto risco']],
['pecarn',{pc4:true},{pcage:'0'},['Risco intermediário','0,9%']],
['pecarn',{pc4:true,pc1:true},{pcage:'0'},['Alto risco','4,4%']],
['pecarn',{pc1:true},{pcage:'2'},['Alto risco','4,3%']],
['qsofa',{q1:true},{},['^1','Negativo']],
['qsofa',{q1:true,q3:true},{},['^2','Positivo']],
['ilas',{il1:true},{},['Sem critério']],
['ilas',{il1:true,il2:true},{},['Alerta','SIRS 2/4']],
['ilas',{id1:true},{},['Sepse','1 disfunção']],
['nexus',{nx1:true},{},['NEXUS positivo']],
['tetano',{tt0:'m',tt1:'i'},{},['Vacina, sem soro']],
['tetano',{tt0:'a',tt1:'i'},{},['Vacina + soro','IGHAT 250 UI']],
['tetano',{tt0:'a',tt1:'v'},{},['Sem vacina nem soro']],
['tetano',{tt0:'m',tt1:'c'},{},['Sem vacina nem soro']],
['tetano',{tt0:'a',tt1:'c'},{},['Reforço da vacina','sem soro']],
['tetano',{tt0:'m',tt1:'d'},{},['Reforço da vacina, sem soro']],
['raiva',{rv0:'i',rv1:'d'},{},['Sem profilaxia']],
['raiva',{rv0:'g',rv1:'a'},{},['Observar o animal por 10 dias']],
['raiva',{rv0:'l',rv1:'b'},{},['dias 0, 3, 7 e 14']],
['raiva',{rv0:'l',rv1:'d'},{},['Vacina + soro']],
['raiva',{rv0:'g',rv1:'c'},{},['Vacina + soro']],
['ofidico',{of0:'bot',ofb1:'l'},{},['^3']],
['ofidico',{of0:'bot',ofb1:'g'},{},['^12']],
['ofidico',{of0:'laq',ofl1:'m'},{},['^10']],
['ofidico',{of0:'cro',ofc1:'g'},{},['^20']],
['ofidico',{of0:'ela',ofe1:'g'},{},['^10']],
// 25/12/2026: cortes que a mutação mostrou sem caso; valor da tabela da fonte, um de cada lado
['psi',{psa:50},{pss:'M'},['^50','Classe I']],                                // Fine 1997: classe I até 50 anos
['psi',{psa:51},{pss:'M'},['^51','Classe II']],
['psi',{psa:70},{pss:'M'},['^70','Classe II','0,6%']],
['psi',{psa:71},{pss:'M'},['^71','Classe III','0,9%']],
['psi',{psa:90},{pss:'M'},['^90','Classe III','0,9%']],
['psi',{psa:91},{pss:'M'},['^91','Classe IV','9,3%']],
['psi',{psa:70,ps2:true,ps12:true},{pss:'M'},['^130','Classe IV','9,3%']],
['psi',{psa:71,ps2:true,ps12:true},{pss:'M'},['^131','Classe V','27,0%']],
['psi',{psa:80},{pss:'F'},['^70','Classe II']],                               // mulher: idade − 10
['gcs',{'>':['input[name="o"][value="3"]','input[name="v"][value="4"]','input[name="m"][value="6"]']},{},['^13','Leve']], // ATLS: 13 a 15 leve, 9 a 12 moderado, 3 a 8 grave
['gcs',{'>':['input[name="o"][value="3"]','input[name="v"][value="3"]','input[name="m"][value="6"]']},{},['^12','Moderado']],
['gcs',{'>':['input[name="o"][value="2"]','input[name="v"][value="2"]','input[name="m"][value="5"]']},{},['^9','Moderado']],
['gcs',{'>':['input[name="o"][value="2"]','input[name="v"][value="2"]','input[name="m"][value="4"]']},{},['^8','Grave']],
['barthel',{bt1:10,bt2:5,bt3:10,bt4:5,bt5:10,bt6:10,bt7:10,bt8:15,bt9:15,bt10:10},{},['^100','Independente']],
['barthel',{bt1:10,bt2:5,bt3:10,bt4:5,bt5:10,bt6:10,bt7:10,bt8:15,bt9:15,bt10:5},{},['^95','Dependência leve']],
['barthel',{bt1:10,bt2:5,bt3:10,bt4:5,bt5:10,bt6:10,bt7:10,bt8:5,bt9:0,bt10:0},{},['^65','Dependência moderada']],
['barthel',{bt1:10,bt2:5,bt3:10,bt4:5,bt5:10,bt6:10,bt7:10,bt8:0,bt9:0,bt10:0},{},['^60','Dependência grave']],
['barthel',{bt1:10,bt2:5,bt3:10,bt4:0,bt5:0,bt6:0,bt7:0,bt8:0,bt9:0,bt10:0},{},['^25','Dependência grave']],
['barthel',{bt1:10,bt2:0,bt3:10,bt4:0,bt5:0,bt6:0,bt7:0,bt8:0,bt9:0,bt10:0},{},['^20','Dependência total']],
['gold',{gdv:80,gdr:1,gde:'_0',gds:'_1'},{},['GOLD 1','Grupo B','LABA + LAMA']],    // GOLD 2027: ≥ 80, 50 a 79, 30 a 49, < 30
['gold',{gdv:79,gdr:1,gde:'_0',gds:'_0'},{},['GOLD 2']],
['gold',{gdv:50,gdr:1,gde:'_0',gds:'_0'},{},['GOLD 2']],
['gold',{gdv:49,gdr:1,gde:'_0',gds:'_0'},{},['GOLD 3']],
['gold',{gdv:30,gdr:1,gde:'_0',gds:'_0'},{},['GOLD 3']],
['gold',{gdv:29,gdr:1,gde:'_0',gds:'_0'},{},['GOLD 4']],
['gold',{gdv:60,gdr:1,gde:'_1',gds:'_0',gdeo:300},{},['Grupo E','LABA + LAMA + CI (']],
['gold',{gdv:60,gdr:1,gde:'_1',gds:'_0',gdeo:299},{},['Grupo E','LABA + LAMA (eos']],
['gold',{gdv:60,gde:'_0',gds:'_0'},{},['Sem obstrução confirmada']],
['gpg',{gwp:47.36,gwh:160},{},['Eutrofia','8,0 a 12,0']],                       // IMC 18,5
['gpg',{gwp:47.3,gwh:160},{},['Baixo peso','9,7 a 12,2']],
['gpg',{gwp:64,gwh:160},{},['Sobrepeso','7,0 a 9,0']],                          // IMC 25
['gpg',{gwp:63.9,gwh:160},{},['Eutrofia']],
['gpg',{gwp:76.8,gwh:160},{},['Obesidade','5,0 a 7,2']],                        // IMC 30
['gpg',{gwp:76.7,gwh:160},{},['Sobrepeso']],
['ldl',{ct:300,hdl:50,tg:399},{},['Friedewald170']],                            // Friedewald só com TG < 400
['ldl',{ct:300,hdl:50,tg:400},{},['Friedewaldinválido','TG ≥ 400']],
['pedem',{pa:0,pm:11},{},['^9,5kg','3,0 com cuff']],                            // APLS: 0,5 × meses + 4
['pedem',{pa:1,pm:0},{},['^10,0kg','4,25 sem cuff, 3,5 com cuff']],               // 2 × idade + 8
['pedem',{pa:2,pm:0},{},['^12,0kg','4,50 sem cuff, 4,00 com cuff']],
['pedem',{pa:5,pm:0},{},['^18,0kg']],
['pedem',{pa:6,pm:0},{},['^25,0kg']],                                             // 3 × idade + 7
['pedem',{pa:12,pm:0},{},['^43,0kg','Fórmula vale até 8 anos']],
['pedem',{pa:13,pm:0},{},['Informe o peso']],
['pedem',{pa:8,pm:0},{},['^31,0kg','6,00 sem cuff, 5,50 com cuff']],
['pedem',{pa:9,pm:0},{},['^34,0kg','Fórmula vale até 8 anos']],
['ferroped',{frs:'_T',fri:5},{},['Ainda não indicado']],                        // SBP 2026: 6 a 9, pausa 9 a 12, 12 a 15 meses
['ferroped',{frs:'_T',fri:6},{},['1º ciclo','10 a 12,5']],
['ferroped',{frs:'_T',fri:8},{},['1º ciclo']],
['ferroped',{frs:'_T',fri:9},{},['Pausa']],
['ferroped',{frs:'_T',fri:12},{},['2º ciclo','10 a 12,5']],
['ferroped',{frs:'_T',fri:15},{},['Dois ciclos previstos concluídos']],
['ferroped',{frs:'_T',fri:24},{},['Fora da faixa']],
['ferroped',{frs:'_P',fri:3,frp:4,frn:999},{},['^16,0','4 mg/kg/dia']],
['ferroped',{frs:'_P',fri:3,frp:4,frn:1000},{},['^12,0','3 mg/kg/dia']],
['ferroped',{frs:'_P',fri:3,frp:4,frn:1499},{},['^12,0','3 mg/kg/dia']],
['ferroped',{frs:'_P',fri:3,frp:4,frn:1501},{},['^8,0','2 mg/kg/dia']],
['ferroped',{frs:'_P',fri:3,frp:4,frn:2499},{},['^8,0','2 mg/kg/dia']],
['ferroped',{frs:'_P',fri:3,frp:4,frn:2500},{},['Fora da tabela']],
['ferroped',{frs:'_P',fri:0,frp:3,frn:1200},{},['Ainda não indicado','30 dias']],
['ferroped',{frs:'_P',fri:1,frp:3,frn:1200},{},['^9,0','3 mg/kg/dia']],
['ferroped',{frs:'_P',fri:11,frp:8,frn:1200},{},['^24,0','3 mg/kg/dia']],
['ferroped',{frs:'_P',fri:12,frp:9,frn:1200},{},['^9,0','1 mg/kg/dia']],
['ferroped',{frs:'_P',fri:24,frp:9,frn:1200},{},['Fora da faixa']],
['ferroped',{frs:'_D',frp:10},{},['30 a 60','3 a 6 mg/kg/dia']],
['ferroped',{frs:'_D',frp:10,frd:true},{},['^30','Desnutrição grave']],
['pf',{pfp:150,pff:50},{},['SDRA leve (Berlim)']],                              // P/F 300; Berlim 2012
['pf',{pfp:151,pff:50},{},['P/F: Acima de 300']],
['pf',{pfp:101,pff:50},{},['SDRA leve (Berlim)']],
['pf',{pfp:50,pff:50},{},['SDRA grave (Berlim)']],
['pf',{pfp:51,pff:50},{},['SDRA moderada (Berlim)']],
['pf',{pff:30,pfs:94.5},{},['^315','S/F ≤ 315: critério']],                     // definição global 2024
['pf',{pff:30,pfs:95},{},['S/F > 315.']],
['pf',{pff:50,pfs:98},{},['S/F só é válida com SpO₂ ≤ 97%']],
['pf',{pff:50,pfs:97},{},['^194']],
['pf',{pfp:80,pff:50,pfe:4},{},['PEEP < 5: classificação de Berlim não se aplica']],
['blatch',{bur:48,bhb:14,bpa:120},{bsx:'M'},['^2']],                            // Blatchford 2000, ureia em mmol/L: 6,5; 8; 10; 25
['blatch',{bur:49,bhb:14,bpa:120},{bsx:'M'},['^3']],
['blatch',{bur:60,bhb:14,bpa:120},{bsx:'M'},['^3']],
['blatch',{bur:61,bhb:14,bpa:120},{bsx:'M'},['^4']],
['blatch',{bur:30,bhb:13,bpa:120},{bsx:'M'},['^0']],                            // Hb homem 13, 12, 10
['blatch',{bur:30,bhb:12,bpa:120},{bsx:'M'},['^1']],
['blatch',{bur:30,bhb:11.9,bpa:120},{bsx:'M'},['^3']],
['blatch',{bur:30,bhb:10,bpa:120},{bsx:'M'},['^3']],
['blatch',{bur:30,bhb:9.9,bpa:120},{bsx:'M'},['^6']],
['blatch',{bur:30,bhb:12,bpa:120},{bsx:'F'},['^0']],                            // Hb mulher 12, 10
['blatch',{bur:30,bhb:11.9,bpa:120},{bsx:'F'},['^1']],
['blatch',{bur:30,bhb:10,bpa:120},{bsx:'F'},['^1']],
['blatch',{bur:30,bhb:9.9,bpa:120},{bsx:'F'},['^6']],
['blatch',{bur:30,bhb:14,bpa:110},{bsx:'M'},['^0']],                            // PAS 110, 100, 90
['blatch',{bur:30,bhb:14,bpa:109},{bsx:'M'},['^1']],
['blatch',{bur:30,bhb:14,bpa:100},{bsx:'M'},['^1']],
['blatch',{bur:30,bhb:14,bpa:99},{bsx:'M'},['^2']],
['blatch',{bur:30,bhb:14,bpa:90},{bsx:'M'},['^2']],
['blatch',{bur:30,bhb:14,bpa:89},{bsx:'M'},['^3']],
['phoenix',{px0:'_3',px1:'_2',px2:'0',px3:'0',pxp:99,pxf:100},{},['Respiratório3']],     // Phoenix, JAMA 2024, Tabela 2
['phoenix',{px0:'_3',px1:'_2',px2:'0',px3:'0',pxp:101,pxf:50},{},['Respiratório1']],
['phoenix',{px0:'_3',px1:'_2',px2:'0',px3:'0',pxp:100,pxf:25},{},['Respiratório0']],
['phoenix',{px0:'_3',px1:'_1',px2:'0',px3:'0',pxp:60,pxf:80},{},['Respiratório1']],
['phoenix',{px0:'_3',px1:'_2',px2:'0',px3:'0',pxs:88,pxf:60},{},['Respiratório3']],
['phoenix',{px0:'_3',px1:'_2',px2:'0',px3:'0',pxs:88.8,pxf:60},{},['Respiratório2']],    // S/F 148
['phoenix',{px0:'_3',px1:'_2',px2:'0',px3:'0',pxs:88,pxf:40},{},['Respiratório2']],      // S/F 220
['phoenix',{px0:'_3',px1:'_2',px2:'0',px3:'0',pxs:89,pxf:40},{},['Respiratório1']],
['phoenix',{px0:'_3',px1:'_2',px2:'0',px3:'0',pxs:73,pxf:25},{},['Respiratório0']],      // S/F 292
['phoenix',{px0:'_3',px1:'_0',px2:'0',px3:'0',pxl:4.9},{},['Cardiovascular0']],
['phoenix',{px0:'_3',px1:'_0',px2:'0',px3:'0',pxl:5},{},['Cardiovascular1']],
['phoenix',{px0:'_3',px1:'_0',px2:'0',px3:'0',pxl:10.9},{},['Cardiovascular1']],
['phoenix',{px0:'_3',px1:'_0',px2:'0',px3:'0',pxl:11},{},['Cardiovascular2']],
['phoenix',{px0:'_3',px1:'_0',px2:'0',px3:'1',pxi:true},{},['^1','Não preenche sepse']],
['phoenix',{px0:'_3',px1:'_0',px2:'0',px3:'2',pxi:true},{},['^2','Sepse']],
['phoenix',{px0:'_3',px1:'_0',px2:'1',px3:'1',pxi:true},{},['^2','Choque séptico']],
['air',{ai4:'0',ai5:9.9,ai6:69,ai7:9.9},{},['^0']],                             // Andersson: leucócitos 10 e 15 mil, segmentados 70 e 85%, PCR 10 e 50 mg/L
['air',{ai4:'0',ai5:10,ai6:69,ai7:5},{},['^1']],
['air',{ai4:'0',ai5:15,ai6:69,ai7:5},{},['^2']],
['air',{ai4:'0',ai5:8,ai6:70,ai7:5},{},['^1']],
['air',{ai4:'0',ai5:8,ai6:85,ai7:5},{},['^2']],
['air',{ai4:'0',ai5:8,ai6:60,ai7:10},{},['^1']],
['air',{ai4:'0',ai5:8,ai6:60,ai7:50},{},['^2']],
['ila',{ilb:1.9},{},['Oligoidrâmnio']],                                         // FEBRASGO 2025: bolsão 2 e 8 cm, ILA 5 e 24 cm
['ila',{ilb:2},{},['Normal']],
['ila',{ilb:7.9},{},['Normal']],
['ila',{ilb:8},{},['Polidrâmnio']],
['ila',{il1:6,il2:6,il3:6,il4:5.9},{},['ILA: Normal']],
['ila',{il1:6,il2:6,il3:6,il4:6},{},['ILA: Polidrâmnio']],
['ila',{il1:1,il2:1,il3:1,il4:1.9},{},['ILA: Oligoidrâmnio']],
['pecarnfi',{pf1:'0',pf2:4000,pf3:0.5},{},['Infecção bacteriana grave improvável']],     // PECARN 4.090 e 1,71; AAP 2021 4.000 e 0,5
['pecarnfi',{pf1:'0',pf2:4001,pf3:0.5},{},['Baixo risco só pelo PECARN']],
['pecarnfi',{pf1:'0',pf2:4090,pf3:0.5},{},['Baixo risco só pelo PECARN']],
['pecarnfi',{pf1:'0',pf2:4091,pf3:0.5},{},['Não é baixo risco']],
['pecarnfi',{pf1:'0',pf2:3000,pf3:0.51},{},['Baixo risco só pelo PECARN']],
['pecarnfi',{pf1:'0',pf2:3000,pf3:1.71},{},['Baixo risco só pelo PECARN']],
['pecarnfi',{pf1:'0',pf2:3000,pf3:1.72},{},['Não é baixo risco']],
['khorana',{kh0:0},{},['^0','0,8%']],                                           // Khorana 2008: 0; 1 a 2; ≥ 3
['khorana',{kh0:0,kh1:true},{},['^1','1,8%']],
['khorana',{kh0:2},{},['^2','considerar profilaxia']],
['khorana',{kh0:2,kh1:true},{},['^3','Alto risco','7,1%']],
// 25/12/2026: ferramentas que não tinham caso; pontos e faixas da fonte de cada uma
['lrinec',{"lr1": 10, "lr2": 8000, "lr3": 14, "lr4": 140, "lr5": 1, "lr6": 100},{},["^0", "Abaixo do corte"]], // Wong 2004: suspeita com 6 ou mais
['lrinec',{"lr1": 150, "lr2": 8000, "lr3": 14, "lr4": 140, "lr5": 1, "lr6": 181},{},["^5", "Abaixo do corte"]],
['lrinec',{"lr1": 150, "lr2": 8000, "lr3": 14, "lr4": 134, "lr5": 1, "lr6": 100},{},["^6", "Suspeita"]],
['lrinec',{"lr1": 150, "lr2": 8000, "lr3": 14, "lr4": 134, "lr5": 1, "lr6": 181},{},["^7", "Suspeita"]],
['lrinec',{"lr1": 150, "lr2": 8000, "lr3": 14, "lr4": 134, "lr5": 1.7, "lr6": 100},{},["^8", "Alta suspeita"]],
['lrinec',{"lr1": 200, "lr2": 26000, "lr3": 10, "lr4": 130, "lr5": 2, "lr6": 200},{},["^13"]],
['sofa',{"so1": 1, "so2": 0, "so3": 0, "so4": 0, "so5": 0, "so6": 0},{},["^1"]], // Vincent 1996: seis sistemas de 0 a 4
['sofa',{"so1": 1, "so2": 0, "so3": 0, "so4": 0, "so5": 0, "so6": 1},{},["^2"]],
['sofa',{"so1": 4, "so2": 4, "so3": 4, "so4": 4, "so5": 4, "so6": 4},{},["^24"]],
['marshall',{"msp": 401, "msf": 100, "msc": 1.0},{"mscv": "0"},["^0", "Respiratório0", "Renal0"]], // Banks 2013, Tabela 1
['marshall',{"msp": 400, "msf": 100, "msc": 1.0},{"mscv": "0"},["Respiratório1", "Sem falência"]],
['marshall',{"msp": 301, "msf": 100, "msc": 1.0},{"mscv": "0"},["Respiratório1"]],
['marshall',{"msp": 300, "msf": 100, "msc": 1.0},{"mscv": "0"},["Respiratório2", "Falência respiratória"]],
['marshall',{"msp": 201, "msf": 100, "msc": 1.0},{"mscv": "0"},["Respiratório2"]],
['marshall',{"msp": 200, "msf": 100, "msc": 1.0},{"mscv": "0"},["Respiratório3"]],
['marshall',{"msp": 102, "msf": 100, "msc": 1.0},{"mscv": "0"},["Respiratório3"]],
['marshall',{"msp": 101, "msf": 100, "msc": 1.0},{"mscv": "0"},["Respiratório4"]],
['marshall',{"msp": 450, "msf": 100, "msc": 1.4},{"mscv": "0"},["Renal1", "Sem falência"]],
['marshall',{"msp": 450, "msf": 100, "msc": 1.8},{"mscv": "0"},["Renal1"]],
['marshall',{"msp": 450, "msf": 100, "msc": 1.9},{"mscv": "0"},["Renal2", "Falência renal"]],
['marshall',{"msp": 450, "msf": 100, "msc": 3.6},{"mscv": "0"},["Renal2"]],
['marshall',{"msp": 450, "msf": 100, "msc": 3.7},{"mscv": "0"},["Renal3"]],
['marshall',{"msp": 450, "msf": 100, "msc": 4.9},{"mscv": "0"},["Renal3"]],
['marshall',{"msp": 450, "msf": 100, "msc": 5},{"mscv": "0"},["Renal4"]],
['marshall',{"msp": 300, "msf": 100, "msc": 1.9},{"mscv": "2"},["^3", "respiratória, renal, cardiovascular"]],
['apache2',{"ap1": 37, "ap2": 90, "ap3": 80, "ap4": 16, "ap5": 21, "ap6": 90, "ap8": 7.4, "ap9": 140, "ap10": 4, "ap11": 1, "ap12": 40, "ap13": 8, "ap14": 15, "ap15": 30, "apc": 0},{},["^0"]], // Knaus 1985
['apache2',{"ap1": 37, "ap2": 90, "ap3": 80, "ap4": 16, "ap5": 21, "ap6": 90, "ap8": 7.4, "ap9": 140, "ap10": 4, "ap11": 1, "ap12": 40, "ap13": 8, "ap14": 3, "ap15": 30, "apc": 0},{},["^12"]],
['apache2',{"ap1": 37, "ap2": 90, "ap3": 80, "ap4": 16, "ap5": 21, "ap6": 90, "ap8": 7.4, "ap9": 140, "ap10": 4, "ap11": 3.5, "ap12": 40, "ap13": 8, "ap14": 15, "ap15": 30, "apc": 0, "apr": true},{},["^8"]],
['apache2',{"ap1": 37, "ap2": 90, "ap3": 80, "ap4": 16, "ap5": 21, "ap6": 90, "ap8": 7.4, "ap9": 140, "ap10": 4, "ap11": 1, "ap12": 40, "ap13": 8, "ap14": 15, "ap15": 75, "apc": 5},{},["^11"]],
['apache2',{"ap1": 37, "ap2": 90, "ap3": 80, "ap4": 16, "ap5": 21, "ap6": 90, "ap8": 7.4, "ap9": 140, "ap10": 4, "ap11": 1, "ap12": 40, "ap13": 8, "ap14": 15, "ap15": 30, "apc": 2},{},["^2"]],
['apache2',{"ap1": 41, "ap2": 160, "ap3": 180, "ap4": 50, "ap5": 21, "ap6": 50, "ap8": 7.7, "ap9": 180, "ap10": 7, "ap11": 3.5, "ap12": 60, "ap13": 40, "ap14": 3, "ap15": 75, "apc": 5, "apr": true},{},["^71"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a"},{},["^16"]], // Moreno 2005: base 16; pontos das 3 caixas
['saps3',{"s3a": "18", "s3d": "7", "s3l": "8", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a"},{},["^49"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3c2": true, "s3c3": true, "s3c1": true, "s3c4": true, "s3c5": true, "s3c6": true, "s3c7": true},{},["^61"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3m1": true, "s3m8": true},{},["^12"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3m3": true, "s3m2": true},{},["^21"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "3", "s3s": "5", "s3sl": "0a", "s3o": "0a"},{},["^24"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "6", "s3sl": "-11", "s3o": "0a"},{},["^11"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3i1": true, "s3i2": true},{},["^25"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3g": 4},{},["^31"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3g": 5},{},["^26"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3g": 6},{},["^23"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3g": 7},{},["^18"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3g": 12},{},["^18"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3g": 13},{},["^16"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3sb": 39},{},["^27"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3sb": 40},{},["^24"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3sb": 69},{},["^24"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3sb": 70},{},["^19"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3sb": 119},{},["^19"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3sb": 120},{},["^16"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3hr": 119},{},["^16"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3hr": 120},{},["^21"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3hr": 159},{},["^21"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3hr": 160},{},["^23"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3tp": 34.9},{},["^23"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3tp": 35},{},["^16"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3cr": 1.1},{},["^16"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3cr": 1.2},{},["^18"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3cr": 1.9},{},["^18"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3cr": 2},{},["^23"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3cr": 3.4},{},["^23"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3cr": 3.5},{},["^24"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3b": 1.9},{},["^16"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3b": 2},{},["^20"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3b": 5.9},{},["^20"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3b": 6},{},["^21"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3w": 14.9},{},["^16"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3w": 15},{},["^18"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3p": 19},{},["^29"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3p": 20},{},["^24"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3p": 49},{},["^24"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3p": 50},{},["^21"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3p": 99},{},["^21"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3p": 100},{},["^16"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3ph": 7.25},{},["^19"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "0a", "s3ph": 7.26},{},["^16"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "5"},{},["^21"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "7"},{},["^23"]],
['saps3',{"s3a": "0a", "s3d": "0a", "s3l": "0a", "s3t": "0a", "s3s": "0a", "s3sl": "0a", "s3o": "11"},{},["^27"]],
['findrisc',{"fda": 40, "fdw": 60, "fdh": 170, "fdc": 70, "fd1": 0, "fd2": 0, "fd3": 0, "fd4": 0, "fd5": 0},{"fds": "M"},["^0", "Baixo"]], // formulário da Finnish Diabetes Association
['findrisc',{"fda": 44, "fdw": 60, "fdh": 170, "fdc": 70, "fd1": 0, "fd2": 0, "fd3": 0, "fd4": 0, "fd5": 0},{"fds": "M"},["^0"]],
['findrisc',{"fda": 45, "fdw": 60, "fdh": 170, "fdc": 70, "fd1": 0, "fd2": 0, "fd3": 0, "fd4": 0, "fd5": 0},{"fds": "M"},["^2"]],
['findrisc',{"fda": 54, "fdw": 60, "fdh": 170, "fdc": 70, "fd1": 0, "fd2": 0, "fd3": 0, "fd4": 0, "fd5": 0},{"fds": "M"},["^2"]],
['findrisc',{"fda": 55, "fdw": 60, "fdh": 170, "fdc": 70, "fd1": 0, "fd2": 0, "fd3": 0, "fd4": 0, "fd5": 0},{"fds": "M"},["^3"]],
['findrisc',{"fda": 64, "fdw": 60, "fdh": 170, "fdc": 70, "fd1": 0, "fd2": 0, "fd3": 0, "fd4": 0, "fd5": 0},{"fds": "M"},["^3"]],
['findrisc',{"fda": 65, "fdw": 60, "fdh": 170, "fdc": 70, "fd1": 0, "fd2": 0, "fd3": 0, "fd4": 0, "fd5": 0},{"fds": "M"},["^4"]],
['findrisc',{"fda": 40, "fdw": 72.2, "fdh": 170, "fdc": 70, "fd1": 0, "fd2": 0, "fd3": 0, "fd4": 0, "fd5": 0},{"fds": "M"},["^0"]],
['findrisc',{"fda": 40, "fdw": 72.25, "fdh": 170, "fdc": 70, "fd1": 0, "fd2": 0, "fd3": 0, "fd4": 0, "fd5": 0},{"fds": "M"},["^1"]],
['findrisc',{"fda": 40, "fdw": 86.7, "fdh": 170, "fdc": 70, "fd1": 0, "fd2": 0, "fd3": 0, "fd4": 0, "fd5": 0},{"fds": "M"},["^1"]],
['findrisc',{"fda": 40, "fdw": 86.8, "fdh": 170, "fdc": 70, "fd1": 0, "fd2": 0, "fd3": 0, "fd4": 0, "fd5": 0},{"fds": "M"},["^3"]],
['findrisc',{"fda": 40, "fdw": 60, "fdh": 170, "fdc": 93, "fd1": 0, "fd2": 0, "fd3": 0, "fd4": 0, "fd5": 0},{"fds": "M"},["^0"]],
['findrisc',{"fda": 40, "fdw": 60, "fdh": 170, "fdc": 94, "fd1": 0, "fd2": 0, "fd3": 0, "fd4": 0, "fd5": 0},{"fds": "M"},["^3"]],
['findrisc',{"fda": 40, "fdw": 60, "fdh": 170, "fdc": 102, "fd1": 0, "fd2": 0, "fd3": 0, "fd4": 0, "fd5": 0},{"fds": "M"},["^3"]],
['findrisc',{"fda": 40, "fdw": 60, "fdh": 170, "fdc": 103, "fd1": 0, "fd2": 0, "fd3": 0, "fd4": 0, "fd5": 0},{"fds": "M"},["^4"]],
['findrisc',{"fda": 40, "fdw": 60, "fdh": 170, "fdc": 79, "fd1": 0, "fd2": 0, "fd3": 0, "fd4": 0, "fd5": 0},{"fds": "F"},["^0"]],
['findrisc',{"fda": 40, "fdw": 60, "fdh": 170, "fdc": 80, "fd1": 0, "fd2": 0, "fd3": 0, "fd4": 0, "fd5": 0},{"fds": "F"},["^3"]],
['findrisc',{"fda": 40, "fdw": 60, "fdh": 170, "fdc": 88, "fd1": 0, "fd2": 0, "fd3": 0, "fd4": 0, "fd5": 0},{"fds": "F"},["^3"]],
['findrisc',{"fda": 40, "fdw": 60, "fdh": 170, "fdc": 89, "fd1": 0, "fd2": 0, "fd3": 0, "fd4": 0, "fd5": 0},{"fds": "F"},["^4"]],
['findrisc',{"fda": 45, "fdw": 60, "fdh": 170, "fdc": 70, "fd1": 2, "fd2": 0, "fd3": 2, "fd4": 0, "fd5": 0},{"fds": "M"},["^6", "Baixo", "1 em 100"]],
['findrisc',{"fda": 40, "fdw": 60, "fdh": 170, "fdc": 70, "fd1": 2, "fd2": 0, "fd3": 0, "fd4": 0, "fd5": 5},{"fds": "M"},["^7", "Levemente elevado", "1 em 25"]],
['findrisc',{"fda": 65, "fdw": 60, "fdh": 170, "fdc": 70, "fd1": 2, "fd2": 0, "fd3": 0, "fd4": 5, "fd5": 0},{"fds": "M"},["^11", "Levemente elevado"]],
['findrisc',{"fda": 40, "fdw": 60, "fdh": 170, "fdc": 70, "fd1": 2, "fd2": 0, "fd3": 0, "fd4": 5, "fd5": 5},{"fds": "M"},["^12", "Moderado", "1 em 6"]],
['findrisc',{"fda": 45, "fdw": 60, "fdh": 170, "fdc": 70, "fd1": 2, "fd2": 0, "fd3": 0, "fd4": 5, "fd5": 5},{"fds": "M"},["^14", "Moderado"]],
['findrisc',{"fda": 55, "fdw": 60, "fdh": 170, "fdc": 70, "fd1": 2, "fd2": 0, "fd3": 0, "fd4": 5, "fd5": 5},{"fds": "M"},["^15", "Alto", "1 em 3"]],
['findrisc',{"fda": 65, "fdw": 60, "fdh": 170, "fdc": 103, "fd1": 2, "fd2": 0, "fd3": 0, "fd4": 5, "fd5": 5},{"fds": "M"},["^20", "Alto"]],
['findrisc',{"fda": 65, "fdw": 60, "fdh": 170, "fdc": 103, "fd1": 2, "fd2": 1, "fd3": 0, "fd4": 5, "fd5": 5},{"fds": "M"},["^21", "Muito alto", "1 em 2"]],
['findrisc',{"fda": 70, "fdw": 100, "fdh": 170, "fdc": 110, "fd1": 2, "fd2": 1, "fd3": 2, "fd4": 5, "fd5": 5},{"fds": "M"},["^26"]],
['indchoque',{"icfc": 59, "icps": 100},{"icid": "a"},["0,59", "Sem choque"]], // Mutschler 2013; SIPA: Acker 2015
['indchoque',{"icfc": 60, "icps": 100},{"icid": "a"},["0,6", "Choque leve"]],
['indchoque',{"icfc": 99, "icps": 100},{"icid": "a"},["0,99", "Choque leve"]],
['indchoque',{"icfc": 100, "icps": 100},{"icid": "a"},["Choque moderado"]],
['indchoque',{"icfc": 139, "icps": 100},{"icid": "a"},["Choque moderado"]],
['indchoque',{"icfc": 140, "icps": 100},{"icid": "a"},["Choque grave"]],
['indchoque',{"icfc": 122, "icps": 100},{"icid": "4"},["SIPA normal"]],
['indchoque',{"icfc": 123, "icps": 100},{"icid": "4"},["SIPA elevado"]],
['indchoque',{"icfc": 100, "icps": 100},{"icid": "7"},["SIPA normal"]],
['indchoque',{"icfc": 101, "icps": 100},{"icid": "7"},["SIPA elevado"]],
['indchoque',{"icfc": 90, "icps": 100},{"icid": "13"},["SIPA normal"]],
['indchoque',{"icfc": 91, "icps": 100},{"icid": "13"},["SIPA elevado"]],
['eag',{"eg1": 5},{},["^97"]], // ADAG 2008 e tabela da ADA
['eag',{"eg1": 6},{},["^126"]],
['eag',{"eg1": 7},{},["^154"]],
['eag',{"eg1": 8},{},["^183"]],
['eag',{"eg1": 9},{},["^212"]],
['eag',{"eg1": 10},{},["^240"]],
['eag',{"eg1": 11},{},["^269"]],
['eag',{"eg1": 12},{},["^298"]],
['capurro',{"cpu1": 0, "cpu2": 0, "cpu3": 0, "cpu4": 0, "cpu5": 0},{},["29s 1d"]], // IG = soma + 204 dias
['capurro',{"cpu1": 24, "cpu2": 10, "cpu3": 10, "cpu4": 10, "cpu5": 0},{},["36s 6d", "Pré-termo"]],
['capurro',{"cpu1": 24, "cpu2": 15, "cpu3": 10, "cpu4": 10, "cpu5": 0},{},["37s 4d", "Termo"]],
['katz',{"kz1": true, "kz2": true, "kz3": true, "kz4": true, "kz5": true, "kz6": true},{},["^0", "Independente nas 6"]],
['katz',{"kz1": true, "kz2": true, "kz3": true, "kz4": true, "kz5": true},{},["^1", "alimentação"]],
['katz',{"kz1": true},{},["^5"]],
['lawton',{"lw1": 3, "lw2": 3, "lw3": 3, "lw4": 3, "lw5": 3, "lw6": 3, "lw7": 3, "lw8": 3, "lw9": 3},{},["^27", "Independente"]],
['lawton',{"lw1": 2, "lw2": 3, "lw3": 3, "lw4": 3, "lw5": 3, "lw6": 3, "lw7": 3, "lw8": 3, "lw9": 3},{},["^26", "Dependente em 1 de 9"]],
['lawton',{"lw1": 1, "lw2": 1, "lw3": 1, "lw4": 1, "lw5": 1, "lw6": 1, "lw7": 1, "lw8": 1, "lw9": 1},{},["^9", "Dependente em 9 de 9"]],
['nrs',{"nr1": 1, "nr2": 1, "nr3": 0},{},["^2", "Sem risco"]], // Kondrup 2003: risco com 3 ou mais
['nrs',{"nr1": 1, "nr2": 1, "nr3": 1},{},["^3", "Risco nutricional"]],
['tencs',{"tc20": 3, "tc21": 4, "tc22": 3, "tc23": 2},{},["^10", "Normal"]],
['tencs',{"tc20": 3, "tc21": 3, "tc22": 2, "tc23": 0},{},["^8", "Normal"]],
['tencs',{"tc20": 3, "tc21": 3, "tc22": 1, "tc23": 0},{},["^7", "Possível"]],
['tencs',{"tc20": 3, "tc21": 3, "tc22": 0, "tc23": 0},{},["^6", "Possível"]],
['tencs',{"tc20": 3, "tc21": 2, "tc22": 0, "tc23": 0},{},["^5", "Provável"]],
['eva',{"ev": "_0"},{},["^0", "Sem dor"]],
['eva',{"ev": "_3"},{},["^3", "Dor leve"]],
['eva',{"ev": "_4"},{},["^4", "Dor moderada"]],
['eva',{"ev": "_6"},{},["^6", "Dor moderada"]],
['eva',{"ev": "_7"},{},["^7", "Dor intensa"]],
['mmrc',{">": ["input[name=\"mr\"][value=\"1\"]"]},{},["^1"]],
['mmrc',{">": ["input[name=\"mr\"][value=\"2\"]"]},{},["^2", "mais sintomático"]],
['snap',{"sn0": 2, "sn1": 2, "sn2": 2, "sn3": 2, "sn4": 2, "sn5": 1, "sn6": 1, "sn7": 1, "sn8": 1, "sn9": 3, "sn10": 3, "sn11": 3, "sn12": 3, "sn13": 3, "sn14": 0, "sn15": 0, "sn16": 0, "sn17": 0},{},["5, 5", "Abaixo do corte"]], // 6 itens "bastante" ou "demais" por domínio
['snap',{"sn0": 2, "sn1": 2, "sn2": 2, "sn3": 2, "sn4": 2, "sn5": 2, "sn6": 1, "sn7": 1, "sn8": 1, "sn9": 3, "sn10": 3, "sn11": 3, "sn12": 3, "sn13": 3, "sn14": 0, "sn15": 0, "sn16": 0, "sn17": 0},{},["Predomínio desatento"]],
['snap',{"sn0": 2, "sn1": 2, "sn2": 2, "sn3": 2, "sn4": 2, "sn5": 1, "sn6": 1, "sn7": 1, "sn8": 1, "sn9": 3, "sn10": 3, "sn11": 3, "sn12": 3, "sn13": 3, "sn14": 3, "sn15": 0, "sn16": 0, "sn17": 0},{},["Predomínio hiperativo"]],
['snap',{"sn0": 2, "sn1": 2, "sn2": 2, "sn3": 2, "sn4": 2, "sn5": 2, "sn6": 1, "sn7": 1, "sn8": 1, "sn9": 3, "sn10": 3, "sn11": 3, "sn12": 3, "sn13": 3, "sn14": 3, "sn15": 0, "sn16": 0, "sn17": 0},{},["Combinado"]],
['fois',{">": ["input[name=\"fo\"][value=\"3\"]"]},{},["^3", "dependência de sonda"]],
['fois',{">": ["input[name=\"fo\"][value=\"4\"]"]},{},["^4", "com restrições"]],
['fois',{">": ["input[name=\"fo\"][value=\"6\"]"]},{},["^6", "com restrições"]],
['fois',{">": ["input[name=\"fo\"][value=\"7\"]"]},{},["^7", "sem restrições"]],
['pas',{">": ["input[name=\"pa\"][value=\"1\"]"]},{},["^1", "Sem entrada"]],
['pas',{">": ["input[name=\"pa\"][value=\"2\"]"]},{},["^2", "Penetração"]],
['pas',{">": ["input[name=\"pa\"][value=\"5\"]"]},{},["^5", "Penetração"]],
['pas',{">": ["input[name=\"pa\"][value=\"6\"]"]},{},["^6", "Aspiração"]],
['eat10',{},{"ea1": "1", "ea2": "1", "ea3": "0", "ea4": "0", "ea5": "0", "ea6": "0", "ea7": "0", "ea8": "0", "ea9": "0", "ea10": "0"},["^2", "Abaixo do corte"]], // Belafsky 2008: 3 ou mais
['eat10',{},{"ea1": "1", "ea2": "1", "ea3": "1", "ea4": "0", "ea5": "0", "ea6": "0", "ea7": "0", "ea8": "0", "ea9": "0", "ea10": "0"},["^3", "Risco de disfagia"]],
['brugada',{">": ["input[name=\"bg1\"][value=\"s\"]"]},{},["Taquicardia ventricular", "Critério 1"]],
['brugada',{">": ["input[name=\"bg1\"][value=\"n\"]", "input[name=\"bg2\"][value=\"n\"]", "input[name=\"bg3\"][value=\"n\"]", "input[name=\"bg4\"][value=\"s\"]"]},{},["Critério 4"]],
['brugada',{">": ["input[name=\"bg1\"][value=\"n\"]", "input[name=\"bg2\"][value=\"n\"]", "input[name=\"bg3\"][value=\"n\"]", "input[name=\"bg4\"][value=\"n\"]"]},{},["TSV com aberrância"]],
['steurer',{">": ["input[name=\"st1\"][value=\"n\"]", "input[name=\"st2\"][value=\"n\"]", "input[name=\"st3\"][value=\"s\"]"]},{},["Taquicardia ventricular", "Critério 3"]],
['steurer',{">": ["input[name=\"st1\"][value=\"n\"]", "input[name=\"st2\"][value=\"n\"]", "input[name=\"st3\"][value=\"n\"]"]},{},["Taquicardia pré-excitada"]],
['frail',{"fr1": true},{},["^1", "Pré-frágil"]], // Morley 2012: 0; 1 a 2; 3 a 5. Doenças pontuam com 5 ou mais
['frail',{"fr1": true, "fr2": true},{},["^2", "Pré-frágil"]],
['frail',{"fr1": true, "fr2": true, "fr3": true},{},["^3", "Frágil"]],
['frail',{"fr1": true, "frd0": true, "frd1": true, "frd2": true, "frd3": true},{},["^1", "4 de 11"]],
['frail',{"fr1": true, "frd0": true, "frd1": true, "frd2": true, "frd3": true, "frd4": true},{},["^2", "5 de 11"]],
['ramsay',{">": ["input[name=\"rm\"][value=\"1\"]"]},{},["^1"]],
['ramsay',{">": ["input[name=\"rm\"][value=\"2\"]"]},{},["^2"]],
['ramsay',{">": ["input[name=\"rm\"][value=\"3\"]"]},{},["^3"]],
['ramsay',{">": ["input[name=\"rm\"][value=\"4\"]"]},{},["^4"]],
['ramsay',{">": ["input[name=\"rm\"][value=\"5\"]"]},{},["^5"]],
['ramsay',{">": ["input[name=\"rm\"][value=\"6\"]"]},{},["^6"]],
['flebite',{">": ["input[name=\"fl\"][value=\"0\"]"]},{},["^0", "Sem flebite"]],
['flebite',{">": ["input[name=\"fl\"][value=\"4\"]"]},{},["^4", "Flebite grau 4"]],
['fugulin',{"fu0": 4, "fu1": 3, "fu2": 1, "fu3": 1, "fu4": 1, "fu5": 1, "fu6": 1, "fu7": 1, "fu8": 1, "fu9": 1, "fu10": 1, "fu11": 1},{},["^17", "mínimos"]],
['fugulin',{"fu0": 4, "fu1": 4, "fu2": 1, "fu3": 1, "fu4": 1, "fu5": 1, "fu6": 1, "fu7": 1, "fu8": 1, "fu9": 1, "fu10": 1, "fu11": 1},{},["^18", "intermediários"]],
['fugulin',{"fu0": 4, "fu1": 4, "fu2": 4, "fu3": 2, "fu4": 1, "fu5": 1, "fu6": 1, "fu7": 1, "fu8": 1, "fu9": 1, "fu10": 1, "fu11": 1},{},["^22", "intermediários"]],
['fugulin',{"fu0": 4, "fu1": 4, "fu2": 4, "fu3": 3, "fu4": 1, "fu5": 1, "fu6": 1, "fu7": 1, "fu8": 1, "fu9": 1, "fu10": 1, "fu11": 1},{},["^23", "Alta dependência"]],
['fugulin',{"fu0": 4, "fu1": 4, "fu2": 4, "fu3": 4, "fu4": 4, "fu5": 2, "fu6": 1, "fu7": 1, "fu8": 1, "fu9": 1, "fu10": 1, "fu11": 1},{},["^28", "Alta dependência"]],
['fugulin',{"fu0": 4, "fu1": 4, "fu2": 4, "fu3": 4, "fu4": 4, "fu5": 3, "fu6": 1, "fu7": 1, "fu8": 1, "fu9": 1, "fu10": 1, "fu11": 1},{},["^29", "semi-intensivos"]],
['fugulin',{"fu0": 4, "fu1": 4, "fu2": 4, "fu3": 4, "fu4": 4, "fu5": 4, "fu6": 4, "fu7": 2, "fu8": 1, "fu9": 1, "fu10": 1, "fu11": 1},{},["^34", "semi-intensivos"]],
['fugulin',{"fu0": 4, "fu1": 4, "fu2": 4, "fu3": 4, "fu4": 4, "fu5": 4, "fu6": 4, "fu7": 3, "fu8": 1, "fu9": 1, "fu10": 1, "fu11": 1},{},["^35", "Cuidados intensivos"]],
['cirsg',{"cg20": 3, "cg21": 4, "cg22": 2, "cg23": 0, "cg24": 0, "cg25": 0, "cg26": 0, "cg27": 0, "cg28": 0, "cg29": 0, "cg30": 0, "cg31": 0, "cg32": 0, "cg33": 0},{},["^9", "3 sistemas", "Índice de gravidade3", "grau 31", "grau 41"]],
['nyha',{">": ["input[name=\"ny\"][value=\"1\"]"]},{},["Classe I"]],
['nyha',{">": ["input[name=\"ny\"][value=\"2\"]"]},{},["Classe II"]],
['nyha',{">": ["input[name=\"ny\"][value=\"3\"]"]},{},["Classe III"]],
['nyha',{">": ["input[name=\"ny\"][value=\"4\"]"]},{},["Classe IV"]],
['lpp',{">": ["input[name=\"lp\"][value=\"T\"]"]},{},["Lesão tissular profunda"]],
['lpp',{">": ["input[name=\"lp\"][value=\"3\"]"]},{},["Estágio 3"]],
['ginactl',{"ga1": true},{},["^1", "Parcialmente"]], // GINA: 0; 1 a 2; 3 a 4
['ginactl',{"ga1": true, "ga2": true},{},["^2", "Parcialmente"]],
['ginactl',{"ga1": true, "ga2": true, "ga3": true},{},["^3", "Não controlada"]],
['forrest',{">": ["input[name=\"fo\"][value=\"IIa\"]"]},{},["Alto risco"]],
['forrest',{">": ["input[name=\"fo\"][value=\"IIb\"]"]},{},["intermediário"]],
['forrest',{">": ["input[name=\"fo\"][value=\"IIc\"]"]},{},["Baixo risco"]],
['mottling',{">": ["input[name=\"mt\"][value=\"3\"]"]},{},["^3"]],
['ims',{">": ["input[name=\"im\"][value=\"10\"]"]},{},["^10"]],
['berg',{"bg1": 4, "bg2": 4, "bg3": 4, "bg4": 4, "bg5": 4, "bg6": 4, "bg7": 4, "bg8": 4, "bg9": 4, "bg10": 4, "bg11": 4, "bg12": 4, "bg13": 4, "bg14": 4},{},["^56"]],
['berg',{"bg1": 1, "bg2": 1, "bg3": 1, "bg4": 1, "bg5": 1, "bg6": 1, "bg7": 1, "bg8": 1, "bg9": 1, "bg10": 1, "bg11": 1, "bg12": 1, "bg13": 1, "bg14": 1},{},["^14"]],
['aracr',{"ar1": 5, "ar2": 0, "ar3": 0, "ar4": 0},{},["^5", "Não classifica"]], // Aletaha 2010: 6 ou mais
['aracr',{"ar1": 5, "ar2": 0, "ar3": 0, "ar4": 1},{},["^6", "Classifica como AR"]],
['aracr',{"ar1": 5, "ar2": 3, "ar3": 1, "ar4": 1},{},["^10"]],
['ivcf',{"iv1": 0, "iv2": 0, "iv3": true, "iv4": true, "iv9": true},{},["^6", "Baixo risco"]], // IVCF-20: 0 a 6; 7 a 14; 15 a 40; AVD instrumental no máximo 4
['ivcf',{"iv1": 0, "iv2": 1, "iv3": true, "iv9": true},{},["^7", "Risco moderado"]],
['ivcf',{"iv1": 0, "iv2": 0, "iv6": true, "iv3": true, "iv20": true},{},["^14", "Risco moderado"]],
['ivcf',{"iv1": 0, "iv2": 1, "iv6": true, "iv3": true, "iv20": true},{},["^15", "Alto risco"]],
['detsky',{"dtk1": 10, "dtk2": 0, "dtk3": 0, "dtk5": true},{},["^15", "Classe I", "baixo risco"]], // ACP: 0 a 15; 20 a 30; mais de 30
['detsky',{"dtk1": 10, "dtk2": 0, "dtk3": 0, "dtk9": true},{},["^20", "Classe II"]],
['detsky',{"dtk1": 10, "dtk2": 20, "dtk3": 0},{},["^30", "Classe II"]],
['detsky',{"dtk1": 10, "dtk2": 20, "dtk3": 0, "dtk5": true},{},["^35", "Classe III"]],
['detsky',{"dtk1": 0, "dtk2": 0, "dtk3": 0, "dtv1": true},{},["Classe I: baixo risco", "abaixo de 3%"]],
['detsky',{"dtk1": 0, "dtk2": 0, "dtk3": 0, "dtv1": true, "dtv2": true},{},["Classe I: risco intermediário", "entre 3% e 15%"]],
['asa',{">": ["input[name=\"asa\"][value=\"3\"]"]},{},["ASA III"]],
['asa',{">": ["input[name=\"asa\"][value=\"4\"]"], "asae": true},{},["ASA IVE"]],
['anosmaco',{"am1": 20, "am2": 30},{},["^30,0"]],
['tmb',{"tmw": 70, "tmh": 175, "tma": 40},{"tmsx": "M"},["1.599"]], // Mifflin: 700 + 1093,75 − 200 + 5
// 25/12/2026: metade exata que a conta decimal deixava um pouco abaixo (61,49999) e arredondava para baixo
['gotas',{goc:1,gon:15,god:4.1},{gou:'mg',gob:'c'},['^62','61,5 gotas']],
['indchoque',{icfc:46,icps:80},{icid:'a'},['^0,58']],
// SOFA-2 (JAMA 2025): 6 sistemas de 0 a 4, soma de 0 a 24
['sofa2',{s21:0,s22:0,s23:1,s24:0,s25:0,s26:0},{},['^1','/ 24']],
['sofa2',{s21:1,s22:2,s23:3,s24:1,s25:2,s26:4},{},['^13']],
['sofa2',{s21:4,s22:4,s23:4,s24:4,s25:4,s26:4},{},['^24']],
// IHO-S (Greene e Vermillion 1964): média por superfície examinada; 9/6 + 3/6 = 2,00; com 2 dentes ausentes, 6/4 + 1/4 = 1,75
['ohis',{},{oh0d:'2',oh1d:'2',oh2d:'1',oh3d:'1',oh4d:'2',oh5d:'1',oh0c:'1',oh1c:'0',oh2c:'0',oh3c:'0',oh4c:'1',oh5c:'1'},['2,00','DI-S (debris)1,50','CI-S (cálculo)0,50']],
['ohis',{},{oh0d:'x',oh1d:'x',oh2d:'2',oh3d:'1',oh4d:'1',oh5d:'2',oh0c:'x',oh1c:'x',oh2c:'0',oh3c:'1',oh4c:'0',oh5c:'0'},['1,75','DI-S (debris)1,50','CI-S (cálculo)0,25']],
['ohis',{},{oh0d:'x',oh1d:'x',oh2d:'x',oh3d:'x',oh4d:'x',oh5d:'2',oh0c:'x',oh1c:'x',oh2c:'x',oh3c:'x',oh4c:'x',oh5c:'1'},['Marque ao menos 2']],
// CPO-D e ceo-d: soma simples, até 32 dentes permanentes e 20 decíduos
['cpod',{cpoc:3,cpop:2,cpoo:4},{cpt:'p'},['^9','/ 32']],
['cpod',{cpoc:30,cpop:2,cpoo:1},{cpt:'p'},['passa de 32']],
['cpod',{ceoc:10,ceoe:5,ceoo:5},{cpt:'d'},['^20','/ 20','ceo-d']],
['cpod',{ceoc:10,ceoe:5,ceoo:6},{cpt:'d'},['passa de 20']],
// Barcelona (protocolo BCNatal, Martínez et al., relido em 25/12/2026): estágios II a IV só com PFE < p10; vale o pior achado
['fgrbcn',{bcw:30,bcp:900,bc1:'u'},{bcs:'m'},['RCF estágio I','a partir de 37 semanas','1 a 2 semanas']],
['fgrbcn',{bcw:30,bcp:900,bc1:'u',bc2:'2'},{bcs:'m'},['RCF estágio II','a partir de 34 semanas, por cesariana','2 a 4 dias']],
['fgrbcn',{bcw:30,bcp:900,bc1:'u',bc2:'3'},{bcs:'m'},['RCF estágio III','a partir de 30 semanas','24 a 48 horas']],
['fgrbcn',{bcw:30,bcp:900,bc1:'u',bc3:'3'},{bcs:'m'},['RCF estágio III']],
['fgrbcn',{bcw:30,bcp:900,bc1:'u',bc3:'4'},{bcs:'m'},['RCF estágio IV','a partir de 26 semanas','12 a 48 horas']],
['fgrbcn',{bcw:30,bcp:900,bc1:'g',bc4:'4'},{bcs:'m'},['RCF estágio IV','a partir de 28 semanas']],
['fgrbcn',{bcw:30,bcp:1600,bc1:'u'},{bcs:'m'},['Sem critério de RCF']],
['fgrbcn',{bcw:30,bcp:1600,bc1:'u',bc2:'2'},{bcs:'m'},['Sem critério de RCF','exigem PFE < p10']],
['fgrbcn',{bcw:30,bcp:1600,bc1:'u',bc5:true},{bcs:'m'},['RCF estágio I']],
// Borg CR-10 (1982 e ATS 2002): valor marcado, de 0 a 10, com 0,5
['borg',{'>':['input[name="bg"][value="0.5"]']},{},['^0,5','/ 10']],
['borg',{'>':['input[name="bg"][value="10"]']},{},['^10','/ 10']],
// ASG (Detsky 1987): sem pontuação, classe A, B ou C dada pelo avaliador; perda de peso = (70 − 63)/70
['asg',{asgw0:70,asgw1:63,asgw2:'_s',asgi:'_s',asgf:'_s',asgm:'_0',asge0:'_0',asge1:'_0',asge2:'_0',asge3:'_0',asge4:'_0',asgc:'_B'},{},['^B','Moderadamente desnutrido','Perda de 10,0%']],
['asg',{asgw0:60,asgw1:63,asgw2:'_s',asgi:'_s',asgf:'_s',asgm:'_0',asge0:'_0',asge1:'_0',asge2:'_0',asge3:'_0',asge4:'_0',asgc:'_A'},{},['^A','Bem nutrido','Ganho de 5,0%']],
['asg',{asgw2:'_s',asgi:'_s',asgf:'_s',asgm:'_0',asge0:'_0',asge1:'_0',asge2:'_0',asge3:'_0',asge4:'_0',asgc:'_C'},{},['^C','Gravemente desnutrido']],
// Anticoncepção (OMS, MEC 6ª ed. 2025, tabela 5.12, relida em 25/12/2026). Ordem: COC, CIC, POP, AMPD, implante, DIU de cobre, SIU
['anticon',{acid:34,acms:true},{acut:'s',acdg:'m',acpp:'n'},MEC(2,2,1,2,2,1,2)], // enxaqueca sem aura, < 35 anos
['anticon',{acid:35,acms:true},{acut:'s',acdg:'m',acpp:'n'},MEC(3,3,1,2,2,1,2)], // ≥ 35 anos
['anticon',{acid:25,acma:true},{acut:'s',acdg:'m',acpp:'n'},MEC(4,4,2,2,2,1,2)], // enxaqueca com aura
['anticon',{acid:25,acta:true},{acut:'s',acdg:'m',acpp:'n'},MEC(4,4,3,3,3,1,3)], // TEV agudo
['anticon',{acid:25,actv:true},{acut:'s',acdg:'m',acpp:'n'},MEC(4,4,2,2,2,1,2)], // TEV prévio
['anticon',{acid:35,act1:true},{acut:'s',acdg:'m',acpp:'n'},MEC(3,2,1,1,1,1,1)], // < 15 cigarros, ≥ 35 anos
['anticon',{acid:35,act2:true},{acut:'s',acdg:'m',acpp:'n'},MEC(4,3,1,1,1,1,1)], // ≥ 15 cigarros
['anticon',{acid:25,acm1:true},{acut:'s',acdg:'m',acpp:'n'},MEC(4,4,4,4,4,1,4)], // câncer de mama atual
['anticon',{acid:25,acsg:true},{acut:'s',acdg:'m',acpp:'n'},MEC(2,2,2,3,3,4,4)], // sangramento inexplicado
['anticon',{acid:25,ach2:true},{acut:'s',acdg:'m',acpp:'n'},MEC(3,3,1,2,1,1,1)], // PA 140 a 159
['anticon',{acid:25,ach3:true},{acut:'s',acdg:'m',acpp:'n'},MEC(4,4,2,3,2,1,2)], // PA ≥ 160/100
['anticon',{acid:25,acdi:true},{acut:'s',acdg:'m',acpp:'n'},MEC(1,1,1,1,1,4,4)], // DIP atual
['anticon',{acid:25,acnu:true},{acut:'s',acdg:'m',acpp:'n'},MEC(1,1,1,1,1,2,2)], // nulípara
['anticon',{acid:25,acmi:true},{acut:'s',acdg:'m',acpp:'n'},MEC(1,1,1,1,1,4,4)], // cavidade distorcida
['anticon',{acid:25,acac:true},{acut:'s',acdg:'m',acpp:'n'},MEC(3,2,3,1,2,1,1)], // anticonvulsivante indutor
['anticon',{acid:25,achw:true},{acut:'s',acdg:'m',acpp:'n'},MEC(1,1,1,1,1,3,3)], // HIV estágio 3 ou 4
['anticon',{acid:25,acci2:true},{acut:'s',acdg:'m',acpp:'n'},MEC(4,3,3,3,3,1,3)], // cirrose descompensada
];
setTimeout(()=>{const d=w.document;let fail=0;
 // '>': cliques em ordem: seletor; '*' na frente = todos; '!N' = opção N das listas; ':nth(N)' no fim = o N-ésimo
 const clica=c=>{const a=s=>[...d.querySelectorAll('#app '+s)],m=c.match(/^(.*):nth\((\d+)\)$/);const L=c[0]==='*'?a(c.slice(1)):c[0]==='!'?[a('.po button')[+c.slice(1)]]:m?[a(m[1])[+m[2]]]:a(c).slice(0,1);if(!L.length||!L[0])throw Error(c);L.forEach(e=>e.click())};
 // '^N' = resultado começa com exatamente esse número ou texto
 const tem=(t,x)=>x instanceof RegExp?x.test(t):x[0]==='^'?t.startsWith(x.slice(1))&&!/^[\d,.]*\d/.test(t.slice(x.length-1)):t.includes(x);
 const SO=process.argv.slice(2),CS=SO.length?C.filter(c=>SO.includes(c[0])):C;
 for(const [id,f,sg,exp] of CS){w.location.hash='#'+id;w.eval('route()');
  try{for(const [k,v] of Object.entries(f)){const i=d.getElementById(k);if(k==='>'){v.forEach(clica);continue}if(i.type==='checkbox'||i.type==='radio'){i.checked=!!v;i.dispatchEvent(new w.Event('change'))}else{i.value=String(v);i.dispatchEvent(new w.Event(i.tagName==='SELECT'?'change':'input'))}}
   for(const [k,v] of Object.entries(sg)){d.querySelector(`#${k} [data-v="${v}"]`).click()}}
  catch(e){fail++;console.log('FALHA',id,'campo ou opção não achado:',e.message);continue}
  const t=d.getElementById('out').textContent.replace(/\s+/g,' '),falta=exp.filter(x=>!tem(t,x));
  if(falta.length){fail++;console.log('FALHA',id,JSON.stringify(f),'faltou',JSON.stringify(falta.map(String)),'em:',t.slice(0,150))}
  else console.log('OK    '+id)}
 console.log('casos',CS.length,'falhas',fail,'erros',errs);process.exit(fail||errs.length?1:0)},300);
