/* Valores esperados: cada caso preenche a ferramenta e exige trechos no resultado (#out, espaços juntados).
   Valor esperado tirado da fonte ou calculado à mão, nunca copiado do app. Falha → código 1 (Erro no checar.py).
   Ferramenta nova ou revisada: 2 a 3 casos, um de cada lado de cada corte.
   Linha: [id, {campo: valor}, {seletor: opção}, [trechos que o resultado precisa ter]] */
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM('<!doctype html><body>'+fs.readFileSync(__dirname+'/medcalc.html','utf8')+'</body>',{runScripts:'dangerously',url:'https://x.test/'});
const w=dom.window;w.scrollTo=()=>{};w.matchMedia=()=>({matches:false});const errs=[];w.addEventListener('error',e=>errs.push(e.message));
const C=[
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
['tetano',{tt0:'a',tt1:'e'},{},['Reforço da vacina','Considerar IGHAT ou SAT']]  // situações especiais, alto risco: reforço, soro a considerar se cuidados posteriores inadequados (nota e)
];
setTimeout(()=>{const d=w.document;let fail=0;
 for(const [id,f,sg,exp] of C){w.location.hash='#'+id;w.eval('route()');
  try{for(const [k,v] of Object.entries(f)){const i=d.getElementById(k);i.value=String(v);i.dispatchEvent(new w.Event(i.tagName==='SELECT'?'change':'input'))}
   for(const [k,v] of Object.entries(sg)){d.querySelector(`#${k} [data-v="${v}"]`).click()}}
  catch(e){fail++;console.log('FALHA',id,'campo ou opção não achado:',e.message);continue}
  const t=d.getElementById('out').textContent.replace(/\s+/g,' '),falta=exp.filter(x=>!t.includes(x));
  if(falta.length){fail++;console.log('FALHA',id,JSON.stringify(f),'faltou',JSON.stringify(falta),'em:',t.slice(0,150))}
  else console.log('OK    '+id)}
 console.log('casos',C.length,'falhas',fail,'erros',errs);process.exit(fail||errs.length?1:0)},300);
