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
['phoenix',{px0:'_3',px1:'_2',px2:'0',px3:'0',pxp:100,pxf:50},{},['Respiratório2']], // Phoenix Tabela 2: P/F 200 com VMI = 2 (100 a 200)
['phoenix',{px0:'_3',px1:'_2',px2:'0',px3:'0',pxp:201,pxf:100},{},['Respiratório1']], // P/F 201 com VMI = 1 (< 400)
['phoenix',{px0:'_3',px1:'_2',px2:'0',px3:'0',pxs:88,pxf:40},{},['Respiratório2']], // S/F 220 com VMI = 2 (148 a 220)
['gaso',{gph:7.36,gpc:36,ghc:20},{},['Acidose metabólica','36,0 a 40,0']], // pH normal, HCO₃⁻ baixo; Winter 1,5×20 + 8 ± 2
['gaso',{gph:7.40,gpc:40,ghc:24},{},['Sem distúrbio evidente']], // tudo na faixa
['gaso',{gph:7.25,gpc:30,ghc:14,gna:140,gcl:115,gal:2},{},['AG corrigido','16,0 (elevado)','0,60']], // AG 11; +2,5×(4−2) = 16; (16−10)/(24−14)
['gaso',{gph:7.25,gpc:30,ghc:14,gna:140,gcl:115},{},['11,0 (normal)','AG urinário']], // sem albumina: AG 11 normal
['gaso',{gph:7.25,gpc:30,ghc:13},{},['Acidose metabólica','25,5 a 29,5']], // Winter 1,5×13 + 8 ± 2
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
