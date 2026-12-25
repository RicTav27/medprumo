/* Busca da CID-10 e dos medicamentos: termo do dia a dia tem que achar o código (ou o princípio ativo) entre os 3 primeiros.
   Código esperado conferido na descrição oficial (24/12/2026). Termo novo em CID_SIN ou MED_SIN: linha nova aqui */
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM('<!doctype html><body>'+fs.readFileSync(__dirname+'/medcalc.html','utf8')+'</body>',{runScripts:'dangerously',url:'https://x.test/'});
const w=dom.window;w.scrollTo=()=>{};w.matchMedia=()=>({matches:false});
const CID={'pré-natal':'Z34','pós-operatório':'Z54.0','Depressão pós-parto':'F53.0','dm1':'E10','diabetes tipo 1':'E10','dm2':'E11','diabetes tipo 2':'E11','parto normal':'O80','parto vaginal':'O80','anemia ferropriva':'D50','convulsao febril':'R56.0',
'crise febril':'R56.0','zika':'A92.8','zika virus':'A92.8','nefrolitiase':'N20','urolitiase':'N20','ureterolitiase':'N20.1','calculo ureteral':'N20.1','colica renal':'N23',
'hpb':'N40','hiperplasia prostatica':'N40','mioma':'D25','miomatose':'D25','candidiase vaginal':'B37.3','candidiase vulvovaginal':'B37.3','vaginose':'N76.0','sindrome do panico':'F41.0',
'crise de panico':'F41.0','burnout':'Z73.0','tag':'F41.1','ela':'G12.2','neuropatia diabetica':'G63.2','pe diabetico':'E10.5','nefropatia diabetica':'N08.3','hashimoto':'E06.3',
'doenca de graves':'E05.0','nodulo de tireoide':'E04.1','sop':'E28.2','dip':'N73','colica menstrual':'N94.4','sangramento uterino':'N93','metrorragia':'N92.1','diabetes gestacional':'O24',
'dmg':'O24','trabalho de parto prematuro':'O60','prematuridade':'P07','prematuro':'P07','depressao pos parto':'F53.0','pre natal':'Z34','planejamento familiar':'Z30','sahos':'G47.3',
'covid longa':'U09','sinusopatia':'J01','rinossinusite':'J01','oma':'H66.0','rolha de cerume':'H61.2','cera no ouvido':'H61.2','perda auditiva':'H90','surdez':'H90',
'zumbido':'H93.1','epistaxe':'R04.0','sangramento nasal':'R04.0','tercol':'H00.0','sca':'I20.0','sindrome coronariana aguda':'I20.0','cardiopatia chagasica':'B57.2','fa':'I48',
'ar':'M05','tsv':'I47.1','bav':'I44','daop':'I73.9','doenca arterial periferica':'I73.9','ulcera venosa':'I83.0','abscesso perianal':'K61.0','drge':'K21',
'refluxo no bebe':'K21','h pylori':'B96.8','helicobacter':'B96.8','hda':'K92.2','hemorragia digestiva':'K92.2','hematoquezia':'K62.5','dii':'K50','retocolite':'K51',
'sii':'K58','intestino irritavel':'K58','diverticulite':'K57','diverticulose':'K57','varizes esofagicas':'I85','encefalopatia hepatica':'K72','coledocolitiase':'K80.5','colica biliar':'K80',
'hernia hiatal':'K44','hernia de hiato':'K44','varicocele':'I86.1','torcao testicular':'N44','torcao de testiculo':'N44','lra':'N17','hipercalemia':'E87.5','hipocalemia':'E87.6',
'potassio alto':'E87.5','potassio baixo':'E87.6','desidratacao':'E86','fascite plantar':'M72.2','esporao de calcaneo':'M77.3','lesao do manguito':'M75.1','lombociatalgia':'M54.4','fratura de punho':'S52.5',
'mordida de cachorro':'W54','picada de cobra':'X20','acidente ofidico':'X20','picada de escorpiao':'X22','acidente escorpionico':'X22','picada de aranha':'X21','intoxicacao exogena':'T50.9','tentativa de suicidio':'X84',
'overdose':'T40','abstinencia alcoolica':'F10.3','anafilaxia':'T78.2','alergia alimentar':'T78.0','angioedema':'T78.3','herpes labial':'B00.1','hpv':'A63.0','tinea':'B35',
'carcinoma basocelular':'C44','pti':'D69.3','hemofilia':'D66','leucopenia':'D70','neutropenia febril':'D70','neutropenia':'D70','gonorreia':'A54','verminose':'B82.0',
'sibilancia':'R06.2','bebe chiador':'R06.2','colica do lactente':'R10.4','assadura':'L22','criptorquidia':'Q53','testiculo nao descido':'Q53','checkup':'Z00.0','check up':'Z00.0',
'consulta de rotina':'Z00.0','renovacao de receita':'Z76.0','receita':'Z76.0','vacinacao':'Z23','vacina':'Z23','retirada de pontos':'Z48.0','pos operatorio':'Z54.0','acompanhante':'Z76.3',
'doacao de sangue':'Z52.0','luto':'Z63.4','estresse agudo':'F43.0','dor neuropatica':'M79.2','neuralgia':'M79.2','neuralgia do trigemeo':'G50.0','paralisia facial':'G51.0','edema de membros':'R60.0',
'inapetencia':'R63.0','linfonodomegalia':'R59','ma digestao':'K30','pcr':'I46','parada cardiorrespiratoria':'I46','choque septico':'A41.9','hiv positivo':'Z21','soropositivo':'Z21',
'sindrome gripal':'J11','srag':'J10','h1n1':'J10','hernia inguinal estrangulada':'K40.3','menisco':'M23.2','dtm':'K07.6','atm':'K07.6','virose':'B34.9',
'coceira':'L29','dor articular':'M25.5','dor muscular':'M79.1','labirintopatia':'H81','vppb':'H81.1','gravidez de alto risco':'Z35','gestacao':'Z34','gravida':'Z34'};
const MEDS={'amlodipina':'anlodipino','insulina regular':'insulina humana','insulina nph':'insulina humana','adrenalina':'epinefrina','aspirina':'acetilsalicílico','novalgina':'dipirona','glifage':'metformina','clavulin':'amoxicilina','lasix':'furosemida','xarelto':'rivaroxabana'};
setTimeout(()=>{let fail=0;const q=JSON.stringify;
 for(const [t,c] of Object.entries(CID)){const r=w.eval(`cidSearch(${q(t)},norm(${q(t)}),100).map(r=>r[0])`);if(!r.slice(0,3).some(x=>x.startsWith(c))){fail++;console.log('FALHA CID',t,'esperado',c,'veio',r.slice(0,3).join(' ')||'nada')}}
 for(const [t,c] of Object.entries(MEDS)){const r=w.eval(`medSearch(norm(${q(t)})).slice(0,3).map(i=>MED.d[i][0].toLowerCase())`);if(!r.some(x=>x.includes(c))){fail++;console.log('FALHA MED',t,'esperado',c,'veio',r.join(' | ')||'nada')}}
 console.log('termos',Object.keys(CID).length+Object.keys(MEDS).length,'falhas',fail);process.exit(fail?1:0)},500);
