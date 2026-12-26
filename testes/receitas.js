/* Tipo de receita de cada medicamento contra as listas oficiais (testes/receita_listas.json, lidas na norma em 25/12/2026):
   Portaria 344 (RDC 1.036/2026), IN 360/2025 (antimicrobianos e GLP-1) e IN 285/2024 (isentos). Uso: node receitas.js */
const fs=require('fs'),R=__dirname+'/../';eval(fs.readFileSync(R+'assets/data/medicamentos.js','utf8').replace('const MED=','globalThis.MED='));
const J=JSON.parse(fs.readFileSync(__dirname+'/receita_listas.json','utf8'));
const n=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim();
const L={};for(const k of Object.keys(J))if(typeof J[k]==='string'&&k!=='lido')L[k]=J[k].split('; ').map(x=>[x,new RegExp('(^|[ +(])'+n(x).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'))]);
const ESP={A1:['A','RCE/A'],A2:['RCE/A','A'],A3:['A'],B1:['B'],B2:['B2'],C1:['RCE'],C2:['C2'],C3:['C3'],C5:['RCE'],IN360:['RET'],GLP1:['RET']};
/* Exceções com motivo: [trecho do nome, tipo de receita aceito, por quê] */
const EXC=[['bacitracina + sulfato de neomicina','MIP','LMIP: pomada'],['bacitracina zincica + sulfato de neomicina','MIP','LMIP: pomada'],
 ['cloridrato de procaina + mentol + sulfato de neomicina','MIP','LMIP'],['cloridrato de procaina + sulfato de neomicina','MIP','LMIP'],['sulfato de hidroxiquinolina + tirotricina','MIP','LMIP'],
 ['carisoprodol','S','B1, adendo 16'],['cloridrato de benzidamina','ISM','C1, adendo 7'],['cloridrato de loperamida','S','C1, adendo 2'],['cloridrato de tetracaina + isetionato','S','C1, adendo 5'],
 ['fenobarbital','RCE','B1, adendos'],['perampanel','RCE','B1, adendos'],['papaver somniferum','RCE','A1, adendo 3']];
const CTRL=['A','B','B2','C2','C3','RCE','RCE/A','RET'],SEM=[['benzoilmetronidazol','éster do metronidazol, incluído pela RDC 471/2021']];
const F=[];let ok=0;
for(const [nome,,pr,rx] of MED.d){const k=n(nome),h=Object.keys(ESP).filter(x=>L[x].some(l=>l[1].test(k)));
 if(!rx||!rx[1]){F.push(nome+': sem tipo de receita');continue}
 if(h.length&&!h.some(x=>ESP[x].includes(rx[0]))&&!EXC.some(e=>k.includes(e[0])&&e[1]===rx[0]))F.push(nome+': está na lista '+h.join(', ')+' e o app diz '+rx[0]);
 else if(!h.length&&CTRL.includes(rx[0])&&!SEM.some(e=>k.includes(e[0])))F.push(nome+': o app diz '+rx[0]+' e não está em nenhuma lista');
 else if(rx[0]==='MIP'&&pr.some(p=>p[4].some(a=>/\bINJ\b/.test(a))&&p[1]!=='Específico'))F.push(nome+': injetável nunca é isento (RDC 882/2024, art. 5º)');
 else if(rx[0]==='MIP'&&!rx[2]&&!/^IN 285/.test(rx[3]))F.push(nome+': isento sem fonte nem aviso');
 else ok++}
/* Quantidade por receita: Portaria 344, arts. 43, 46 e 59; RDC 50/2014 (sibutramina); RDC 1.017/2026 (fenfluramina). undefined = só hospital ou regra própria */
const LIM={'sulfato de morfina':30,'cloridrato de metilfenidato':30,'cloridrato de fenfluramina':180,'clonazepam':60,'alprazolam':60,'cloridrato de triexifenidil':60,'cloridrato de sibutramina':60,
 'cloridrato de sertralina':60,'cloridrato de amitriptilina':60,'cipionato de testosterona':60,'carbonato de lítio':60,'carbamazepina':180,'fenobarbital':180,'perampanel':180,'topiramato':180,'gabapentina':180,'pregabalina':180,
 'cloridrato de biperideno':180,'dicloridrato de pramipexol':180,'cloridrato de tramadol':'M','fosfato de codeína + paracetamol':'M','buprenorfina':'M','propofol':undefined,'sevoflurano':undefined,'misoprostol':undefined,'isotretinoína':undefined,'amoxicilina':undefined,'dipirona':undefined};
for(const [k,v] of Object.entries(LIM)){const e=MED.d.find(m=>m[0]===k);if(!e||e[3][4]!==v)F.push(k+': limite '+(e?e[3][4]:'ausente')+', esperado '+v)}
for(const [nome,,,rx] of MED.d)if(rx[4]&&!CTRL.includes(rx[0]))F.push(nome+': limite em receita sem controle');
/* Classe não pode ser só o nome do remédio repetido (metildopa, 25/12/2026) */
for(const [nome,cl] of MED.d)for(const c of [].concat(cl)){const x=n(c);if(!x||n(nome).split(' + ').some(y=>y===x||y.split(' de ').pop()===x))F.push(nome+': classe repete o nome (limite de texto): '+c)}
/* Uma classe por remédio, detalhe entre parênteses e não depois de vírgula (pedido do dono, 25/12/2026) */
for(const [nome,cl] of MED.d){const c=[].concat(cl);if(c.length!==1||/^[^()]*[a-zç], /.test(c[0]))F.push(nome+': classe fora do padrão (limite de texto): '+c.join(' | '))}
/* Associação escondida no princípio ativo isolado (paracetamol + codeína, 25/12/2026): nome da marca com + em substância única */
for(const [nome,,ps] of MED.d)if(!nome.includes(' + '))for(const p of ps)if(/[A-Z]{5}.*\+ *[A-Z]{5}/.test(n(p[0]).toUpperCase())&&!/dialise|nutricao|vacina|ringer/.test(n(nome)))F.push(nome+': associação no isolado (limite de texto): '+p[0])
/* Genérico leva o nome do princípio ativo: nome igual ao de OUTRA substância da base = linha errada da planilha (digoxina em metildigoxina, 25/12/2026).
   Diferença só de sal ou hidrato não conta. Valproato: o genérico de 500 mg da Biolab é a mesma linha do Epilenil 500 mg */
{const SAL=/^(d[aeo]|di|mono|acido|(di)?cloridrato|maleato|sodic[ao]|dissodic[ao]|potassic[ao]|calcic[ao]|magnesic[ao]|zincic[ao]|lactato|bromidrato|sv|sodio|.*idratad[ao])$/;
 const nu=x=>n(x).split(/ *\+ */).map(c=>c.split(' ').filter(w=>!SAL.test(w)).sort().join(' ')).sort().join('+'),NM=new Map(MED.d.map(e=>[nu(e[0]),e[0]]));
 for(const [nome,,ps] of MED.d)for(const p of ps)if(p[1]==='Genérico'){const k=nu(p[0]);if(k!==nu(nome)&&NM.has(k)&&nome!=='valproato de sódio')F.push(nome+': genérico de outra substância (limite de texto): '+p[0])}}
/* Mesma marca, laboratório e dose em duas páginas = o mesmo produto com dois nomes na planilha (Etna, Cyclofemina, 26/12/2026): juntar em IGUAIS.
   Bupican: a isobárica e a pesada têm a mesma dose de bupivacaína */
{const B=new Map();for(const [nome,,ps] of MED.d)for(const p of ps)if(p[1]!=='Genérico')for(const a of p[4])if(/\d/.test(a)){const k=p[0]+' ('+p[2]+') '+a.replace(/\s/g,'');(B.get(k)||B.set(k,new Set()).get(k)).add(nome)}
 for(const [k,v] of B)if(v.size>1&&!/^BUPICAN/.test(k))F.push(k+': em duas páginas (limite de texto): '+[...v].join(' | '))}
/* Classe conferida (26/12/2026): a planilha trazia soro fisiológico como preparação nasal, NPH como ação rápida e fenilefrina injetável como antigripal */
for(const [k,c] of Object.entries({'cloreto de sódio':'Soluções eletrolíticas','gliconato de cálcio':'Soluções eletrolíticas','insulina humana NPH':'intermediária','insulina humana regular':'ação rápida','insulina lispro':'ação rápida',
 'insulina asparte + insulina asparte protamina':'pré-misturas','cloridrato de fenilefrina':'Estimulantes cardíacos','cloridrato de naloxona':'Antídotos',
 'sulfato de ceftolozana + tazobactam sódico':'cefalosporinas','avibactam sódico + ceftazidima':'Cefalosporinas','cilastatina sódica + imipeném + relebactam':'Carbapenêmicos','tacrolimo':'calcineurina','levonorgestrel':'Progestagênios','acetato de noretisterona':'estreno',
 'acetato de medroxiprogesterona + cipionato de estradiol':'combinados injetáveis','enantato de noretisterona + valerato de estradiol':'combinados injetáveis','cloridrato de azelastina + propionato de fluticasona':'Corticosteroides','ácido salicílico + dipropionato de betametasona':'corticosteroides',
 'tranilcipromina':'inibidores da MAO','metronidazol':'Nitroimidazóis','diaspartato de pasireotida':'Somatostatina','oleato de monoetanolamina':'Esclerosantes','cloridrato de midazolam':'Anestésicos gerais'})){const e=MED.d.find(m=>m[0]===k);if(!e||!String(e[1]).includes(c))F.push(k+': classe (limite de texto) '+(e?e[1]:'ausente'))}
/* Classe que cita a via não pode ter remédio de outra via (tacrolimo do transplante em "dermatite", levofloxacino injetável em "orais", 26/12/2026) */
{const INJ=/\b(INJ|INFUS)\b/,ORAL=/ (COM|CAP|DRG|XPE)\b(?!.* (CAPI|TOP|DERM|VAG|PO INAL|INAL))/,OFT=/\bOFT\b/,R=[[/\b(orais|oral)\b/i,[INJ,OFT],/injet|oftalm/i],[/injetáve/i,[ORAL,OFT],/ora[il]|oftalm/i],[/tópic/i,[INJ,ORAL],/ora[il]|injet/i],[/nasa(l|is)\b/i,[INJ,ORAL,OFT],/ora[il]|oftalm|sistêmic/i],[/inalat|inalantes/i,[INJ,ORAL],/ora[il]|unguentos/i],[/oftalmol|oftálm/i,[INJ,ORAL],/ora[il]|sistêmic|injet|articular|cirúrgic/i]];
 for(const [nome,cl,ps] of MED.d)for(const [re,x,fora] of R)if(re.test(cl)&&!fora.test(cl)){const a=ps.flatMap(p=>p[4].map(a=>[p[0],' '+a])).find(a=>x.some(y=>y.test(a[1]))&&!/ SOL CAP$/.test(a[1]));if(a)F.push(nome+': classe não serve para a via (limite de texto): '+cl+' x '+a.join(''))}}
/* Via que mata: anestésico local (fora lidocaína) nunca IV, alcaloide da vinca nunca intratecal, penicilina benzatina ou procaína e decanoato nunca IV. A planilha trazia a bupivacaína hiperbárica como IV (26/12/2026) */
for(const [re,via] of [[/bupivaca|ropivaca|prilocaína|articaína|mepivaca/,/\bIV\b/],[/vincristina|vimblastina|vinorelbina/,/\bIT\b/],[/benzilpenicilina benzatina|procaína$|decanoato|enantato|palmitato de pali|embonato/,/\bIV\b/],[/tramadol/,/\bIT\b/]])
 for(const [nome,,ps] of MED.d)if(re.test(nome))for(const p of ps)for(const a of p[4])if(via.test(a))F.push(nome+': via perigosa (limite de texto): '+p[0]+' '+a)
/* Só estes remédios podem sair com via no neuroeixo; item novo: ler a bula antes de incluir. Metotrexato intratecal só em 25 mg/mL e citarabina só em 20 mg/mL */
const NEURO=/^(alfainterferona 2b|citarabina|metotrexato|nusinersena|sulfato de morfina|sulfato de polimixina B|cloridrato de (clonidina|prilocaína|(dextro|levo)?bupivacaína)( \+ .*)?)$/;
for(const [nome,,ps] of MED.d)for(const p of ps)for(const a of p[4]){if(/\bIT\b/.test(a)&&(!NEURO.test(nome)||nome==='metotrexato'&&!/^25 MG/.test(a)||nome==='citarabina'&&!/^20 MG/.test(a)))F.push(nome+': via intratecal sem conferir na bula (limite de texto): '+p[0]+' '+a);
 if(/caína/.test(nome)&&/SOL INJ (IA|EPI\/IM)$/.test(a))F.push(nome+': via do anestésico local errada (limite de texto): '+p[0]+' '+a)}
/* Só existem em liberação prolongada: a planilha às vezes não diz (Venlift OD, Tamsulon, Vastarel MR) */
for(const [nome,re] of [['cloridrato de venlafaxina',/ CAP/],['cloridrato de tansulosina',/ (CAP|COM)/],['dicloridrato de trimetazidina',/^35 MG/]])
 for(const p of (MED.d.find(m=>m[0]===nome)||F.push(nome+': sumiu da lista')&&[,,[]])[2])for(const a of p[4])if(re.test(a)&&!/LIB/.test(a))F.push(nome+': falta a liberação prolongada (limite de texto): '+p[0]+' '+a);
/* Unidade escrita errado na planilha, e marca na página do sal errado */
for(const [nome,,ps] of MED.d)for(const p of ps){for(const a of p[4])if(/MG\.ML|UI\.I|%\/ML|MG\/ML MG|\bPCC\b/.test(a))F.push(nome+': unidade errada (limite de texto): '+p[0]+' '+a);
 if(nome==='sulfadiazina'&&p[4].some(a=>/CREM/.test(a))||nome==='nimesulida'&&p[4].some(a=>/^400 /.test(a)))F.push(nome+': produto de outra página (limite de texto): '+p[0])}
/* Gotas: a planilha diz "solução oral" e põe o frasco gotejador na embalagem; dipirona 500 mg/mL e mais 50 saíam como solução oral (26/12/2026) */
for(const [nome,d] of Object.entries({'dipirona':'500','paracetamol':'200','ibuprofeno':'50 100','nimesulida':'50','clonazepam':'2,5','cloridrato de tramadol':'100','oxalato de escitalopram':'20','cloridrato de clorpromazina':'40','cloridrato de levomepromazina':'40','periciazina':'10 40','fenobarbital':'40','cloridrato de metoclopramida':'4','bromoprida':'4','cetoprofeno':'20','cetorolaco trometamina':'20','cloridrato de fluoxetina':'20','maleato de dexclorfeniramina':'2,8','fosfato sódico de prednisolona':'11','sulfato de morfina':'10','glicinato férrico':'263,16','sulfato ferroso':'25','ácido fólico':'0,2'}))for(const x of d.split(' ')){
 const L=(MED.d.find(m=>m[0]===nome)||[,,[]])[2].flatMap(p=>p[4].filter(a=>a.startsWith(x+' MG/ML ')&&!/INJ|INFUS|SUP|XPE/.test(a)).map(a=>p[0]+' '+a));
 if(!L.length)F.push(nome+' '+x+' mg/mL: sumiu da lista (limite de texto)');for(const a of L)if(!/GOT/.test(a))F.push(nome+': é em gotas (limite de texto): '+a)}
/* Página certa pelo cadastro da Anvisa (tools/confere_registro.py) e pela bula (26/12/2026) */
for(const [m,pg] of Object.entries({'VITACID PLUS':'fluocinolona acetonida + hidroquinona + tretinoína','ALPHANATE':'fator VIII de coagulação + fator von Willebrand','COLPATRIN':'metronidazol + nistatina','COBAPETIT':'cloridrato de ciproeptadina + cobamamida','REHIDRAZOL':'citrato de sódio + cloreto de potássio + cloreto de sódio + glicose','GELOL':'cânfora + mentol + salicilato de metila','MASSAGEOL':'cânfora + mentol + salicilato de metila'})){
 const o=MED.d.filter(e=>e[2].some(p=>p[0]===m)).map(e=>e[0]);if(o.join()!==pg)F.push(m+': página errada (limite de texto): '+o.join(' | '))}
/* Doses na ordem do nome da página (tools/cmed_doses.py, 26/12/2026): em metade das associações saíam na ordem do rótulo ("50 mg + 12,5 mg" em hidroclorotiazida + losartana).
   Doses que existem de cada princípio ativo, na ordem do nome; o Naprix A (ramipril + anlodipino na bula) não tem 10 + 5 de anlodipino + ramipril */
for(const [k,ds] of Object.entries({'hidroclorotiazida + losartana potássica':['12,5 25','50 100'],'hidroclorotiazida + valsartana':['12,5 25','80 160 320'],'hidroclorotiazida + olmesartana medoxomila':['12,5 25','20 40'],'hidroclorotiazida + maleato de enalapril':['12,5 25','10 20'],
 'atenolol + clortalidona':['25 50 100','12,5 25'],'besilato de anlodipino + losartana potássica':['2,5 5','50 100'],'besilato de anlodipino + valsartana':['5 10','80 160 320'],'besilato de anlodipino + olmesartana medoxomila':['5 10','20 40'],'besilato de anlodipino + ramipril':['5 10','2,5 5 10'],
 'besilato de anlodipino + indapamida + perindopril arginina':['5 10','1,25 2,5','5 10'],'cloridrato de metformina + fosfato de sitagliptina':['500 850 1000','50 100'],'cloridrato de metformina + glibenclamida':['500 1000','2,5 5'],'empagliflozina + linagliptina':['10 25','5'],
 'ezetimiba + sinvastatina':['10','10 20 40 80'],'carbidopa + levodopa':['25','100 250'],'cloridrato de benserazida + levodopa':['25 50','100 200'],'carbidopa + entacapona + levodopa':['12,5 25 37,5 50','200','50 100 150 200'],
 'cloridrato de tramadol + paracetamol':['37,5','325'],'fosfato de codeína + paracetamol':['7,5 30','500'],'cafeína + citrato de orfenadrina + dipirona':['50 100','35 70','300 600'],'cafeína + carisoprodol + diclofenaco sódico + paracetamol':['30','125','50','300'],
 'etinilestradiol + levonorgestrel':['0,02 0,03 0,05 20','0,1 0,10 0,15 0,25 100'],'drospirenona + etinilestradiol':['3','0,02 0,03'],'acetato de ciproterona + etinilestradiol':['2','0,035'],'sulfametoxazol + trimetoprima':['400 800 40 80','80 160 8 16'],
 'amoxicilina + clavulanato de potássio':['500 875 40 50 80 120','125 5,7 12,5 11,4 11,5 8,58'],'dolutegravir sódico + lamivudina':['50','300'],'isoniazida + rifampicina':['75 150','150 300'],'cloridrato de etambutol + isoniazida + pirazinamida + rifampicina':['275','75','400','150'],
 'propionato de fluticasona + xinafoato de salmeterol':['50 100 125 250 500','25 50'],'brometo de umeclidínio + furoato de fluticasona + trifenatato de vilanterol':['62,5','100','25']})){
 const i=MED.d.findIndex(m=>m[0]===k),L=i<0?[]:MED.d[i][2].flatMap(p=>p[4]).filter(a=>/^\d/.test(a)).map(a=>[a,a.split(' + ').map(x=>/^[\d.,]+/.exec(x)[0].replace(/(,\d*[1-9])0+$/,'$1'))]);
 if(!L.length||MED.ord.includes(i))F.push(k+': ordem das doses (limite de texto) sem linha para conferir');
 for(const [a,v] of L)if(v.length!==ds.length||v.some((x,j)=>!ds[j].split(' ').includes(x))||k.endsWith('ramipril')&&v.join()==='10,5')F.push(k+': dose fora da ordem do nome (limite de texto): '+a)}
for(const i of MED.ord)if(!MED.d[i][0].includes(' + '))F.push(MED.d[i][0]+': aviso de ordem das doses em substância isolada (limite de texto)');
/* NPH e regular nunca na mesma página (marca com N ou R no fim) */
for(const [nome,,ps] of MED.d)for(const p of ps){const q=/^insulina humana (NPH|regular)/.exec(nome);if(q&&(q[1]==='NPH'?/ R$/:/ N$|NPH/).test(p[0]))F.push(nome+': insulina trocada (limite de texto): '+p[0])}
/* Siglas e nomes próprios na grafia certa (Fator VIII, vacina BCG, Ginkgo biloba) */
for(const [nome] of MED.d)if(/\b(fator (ii|vii|viii|ix|x|xiii)|bcg|hpv|hepatite [ab]|polimixina b|von willebrand|bothrops|ginkgo|neisseria)\b/.test(nome))F.push(nome+': sigla em minúscula (limite de texto)');
if(ok+F.filter(x=>!/limite/.test(x)).length!==MED.d.length)F.push('contagem não fecha');
console.log(F.map(x=>'FALHA '+x).join('\n')+(F.length?'\n':'')+'Receitas: '+ok+' certas, '+F.length+' falhas');process.exit(F.length?1:0);
