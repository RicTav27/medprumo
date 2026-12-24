/* Valores esperados: cada caso preenche a ferramenta e exige trechos no resultado (#out, espaços juntados).
   Valor esperado tirado da fonte ou calculado à mão, nunca copiado do app. Falha → código 1 (Erro no checar.py).
   Ferramenta nova ou revisada: 2 a 3 casos, um de cada lado de cada corte.
   Linha: [id, {campo: valor}, {seletor: opção}, [trechos que o resultado precisa ter]] */
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM('<!doctype html><body>'+fs.readFileSync(__dirname+'/medcalc.html','utf8')+'</body>',{runScripts:'dangerously',url:'https://x.test/'});
const w=dom.window;w.scrollTo=()=>{};w.matchMedia=()=>({matches:false});const errs=[];w.addEventListener('error',e=>errs.push(e.message));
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
['dosekg',{dkw:0.85,dkd:0.015},{dkb:'d'},['0,0128mg','0,015 mg/kg × 0,85 kg']] // 0,01275
];
setTimeout(()=>{const d=w.document;let fail=0;
 for(const [id,f,sg,exp] of C){w.location.hash='#'+id;w.eval('route()');
  try{for(const [k,v] of Object.entries(f)){const i=d.getElementById(k);if(i.type==='checkbox'){i.checked=!!v;i.dispatchEvent(new w.Event('change'))}else{i.value=String(v);i.dispatchEvent(new w.Event(i.tagName==='SELECT'?'change':'input'))}}
   for(const [k,v] of Object.entries(sg)){d.querySelector(`#${k} [data-v="${v}"]`).click()}}
  catch(e){fail++;console.log('FALHA',id,'campo ou opção não achado:',e.message);continue}
  const t=d.getElementById('out').textContent.replace(/\s+/g,' '),falta=exp.filter(x=>!t.includes(x));
  if(falta.length){fail++;console.log('FALHA',id,JSON.stringify(f),'faltou',JSON.stringify(falta),'em:',t.slice(0,150))}
  else console.log('OK    '+id)}
 console.log('casos',C.length,'falhas',fail,'erros',errs);process.exit(fail||errs.length?1:0)},300);
