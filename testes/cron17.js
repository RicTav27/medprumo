// cronômetros: casos fora dos testes antigos (dados salvos corrompidos, relógio que pula, DU contra cálculo independente, layout, toques seguidos)
const {chromium}=require('./navegador');
const F='file://'+process.argv[2];
const T0=new Date('2026-10-25T10:00:00').getTime();
const out=(ok,msg)=>console.log((ok?'OK   ':'ERRO ')+msg);
(async()=>{const b=await chromium.launch();
const nova=async(save,{w=390,h=844,time=T0}={})=>{const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:true});const p=await ctx.newPage();const errs=[];p.errs=errs;p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/vibrate/.test(m.text()))errs.push(m.text())});
  await p.clock.install({time});
  if(save!==undefined)await p.addInitScript(s=>localStorage.setItem('cron',s),typeof save==='string'?save:JSON.stringify(save));
  await p.goto(F+'#cron');await p.clock.runFor(300);return p};
const T=async(p,s)=>(await p.innerText(s)).replace(/\s+/g,' ');

// A) relógio pula (aba em segundo plano / tela bloqueada): o que o registro mostra
{const p=await nova();await p.click('.modes [data-m="rcp"]');await p.click('#b1');await p.clock.fastForward(5*60000);await p.clock.runFor(100);
 const log=await T(p,'#log');console.log('A) 5 min num salto só, registro:',log);
 out(/02:00 2 min/.test(log),'alerta de 2 min registrado com o horário devido (02:00)');out(/02:10 10 s/.test(log),'alerta de 10 s registrado com o horário devido (02:10)');await p.context().close()}

// B) dados salvos corrompidos
const lixo={
 'JSON quebrado':'{',
 'null':'null','array':'[]',
 'versão errada':{v:2,mode:'rcp'},
 'modo inválido':{v:1,mode:'xx'},
 'tipos trocados':{v:1,mode:'rcp',s:{acc:'a',run:'sim',laps:'x',beep:1},r:{adr:[1,'a',null,-5,1e999],ami:'x',log:[{t:1,txt:'<img src=x onerror=window.__xss=1>'},{t:'a'},null,{t:5,txt:5}],rit:'zzz',cyc:-3,shock:'3'},u:{list:[{s:5,e:1},{s:1,e:2},null,'x'],cur:'x'}},
 'run sem t0':{v:1,mode:'rcp',r:{run:true}},
 'run com t0 no futuro':{v:1,mode:'rcp',r:{run:true,t0:T0+3600000,acc:0}},
 'números enormes':{v:1,mode:'simples',s:{run:true,t0:1,acc:1e300}},
 'du com cur antigo':{v:1,mode:'du',u:{list:[],cur:1}},
};
for(const [k,v] of Object.entries(lixo)){const p=await nova(v);const txt=await p.evaluate(()=>document.getElementById('app').innerText.replace(/\s+/g,' ').slice(0,200));
 const w=await p.evaluate(()=>document.querySelector('#w')?.innerText.replace(/\s+/g,' ')||'(sem #w)');
 const xss=await p.evaluate(()=>!!window.__xss||!!document.querySelector('#app img'));const ov=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
 console.log(`B) ${k}: tempo "${w}"${xss?' | XSS!':''}${ov?' | vaza na horizontal':''}${p.errs.length?' | erros '+JSON.stringify(p.errs):''}`);
 out(!p.errs.length&&!xss&&txt.length>20,'B) '+k+' abre sem erro');await p.context().close()}

// C) DU contra cálculo independente (listas aleatórias, relógio fixo)
{let seed=7;const rnd=()=>(seed=(seed*1664525+1013904223)%4294967296)/4294967296;let bad=0,n=0;
 for(let k=0;k<40;k++){const now=T0,list=[];let t=now-(rnd()<.5?35:12)*60000-rnd()*600000;
  const cnt=Math.floor(rnd()*40);for(let i=0;i<cnt;i++){const d=(20+rnd()*70)*1000;t+=(30+rnd()*240)*1000;if(t+d>now-1000)break;list.push({s:Math.round(t),e:Math.round(t+d)})}
  // casos de borda: contração exatamente a 10 e a 30 min
  if(k%5===0&&list.length)list[list.length-1].s=now-600000,list[list.length-1].e=now-600000+40000;
  const cur=k%3===0?now-20000:null;
  const p=await nova({v:1,mode:'du',u:{list,cur}});
  const R=list.filter(c=>c.s>=now+0-1800000),L=list;const e10=L.filter(c=>c.s>=now-600000).length+(cur?1:0);
  const tNow=await p.evaluate(()=>Date.now());
  const in10=L.filter(c=>c.s>=tNow-600000).length+(cur?1:0);
  const r30=L.filter(c=>c.s>=tNow-1800000);
  const dur=r30.length?Math.round(r30.reduce((a,c)=>a+(c.e-c.s),0)/r30.length/1000):null;
  const ints=L.slice(1).map((c,i)=>[c.s,c.s-L[i].s]).filter(x=>x[0]>=tNow-1800000).map(x=>x[1]);const int=ints.length?ints.reduce((a,c)=>a+c,0)/ints.length:null;
  const txt=await T(p,'#du');const m=txt.match(/^(\d+)contrações \/ 10 min/);const dm=txt.match(/Duração média (\d+) s|Duração média (sem dados)/);const im=txt.match(/Intervalo médio (\d\d):(\d\d)|Intervalo médio (sem dados)/);
  const gotIn10=m&&+m[1],gotDur=dm&&(dm[1]!==undefined?+dm[1]:null),gotInt=im&&(im[1]!==undefined?(+im[1]*60+ +im[2]):null);
  const expInt=int==null?null:Math.floor(int/1000);
  n++;if(gotIn10!==in10||gotDur!==dur||gotInt!==expInt){bad++;console.log('   difere k='+k,{in10,gotIn10,dur,gotDur,expInt,gotInt,txt:txt.slice(0,150)})}
  await p.context().close()}
 out(!bad,`C) DU: ${n-bad}/${n} listas aleatórias batem com o cálculo independente`)}
// C3) contração esquecida de ontem: não entra na média, não apaga o aviso de > 5 em 10 min e não prende a tela acesa
 {const c=await b.newContext({viewport:{width:390,height:844}}),p=await c.newPage();
  await p.addInitScript(()=>{window.__wl=0;Object.defineProperty(navigator,'wakeLock',{configurable:true,value:{request:async()=>{window.__wl++;const l=new EventTarget();l.release=async()=>{window.__wl--};return l}}});
   if(!sessionStorage.x){sessionStorage.x=1;const t=Date.now(),v={s:t-864e5,e:t-864e5+4e4};localStorage.setItem('cron',JSON.stringify({v:1,mode:'du',s:{},r:{},u:{list:[v],cur:null}}))}});
  await p.goto(F+'#cron');await p.waitForTimeout(400);out(await p.evaluate(()=>window.__wl)===0,'C3) contração de ontem não prende a tela acesa');
  await p.evaluate(()=>{const t=Date.now();for(let i=0;i<6;i++)CR.u.list.push({s:t-(9-i*1.5)*6e4,e:t-(9-i*1.5)*6e4+4e4})});await p.waitForTimeout(300);
  const x=(await p.innerText('#du')).replace(/\s+/g,' ');out(/confirmar na média/i.test(x)&&/01:30/.test(x)&&/aguardando 30 min/.test(x),'C3) 6 em 10 min com contração de ontem: '+x);await c.close()}
// C2) média de 30 min e taquissistolia: limiar 5 por 10 min = 15 contrações em 30 min não é taqui, 16 é
for(const [n,exp] of [[15,false],[16,true]]){const nn=n+1;const now=T0,list=[];for(let i=0;i<nn;i++){const s=now-1790000+i*Math.floor(1700000/nn);list.push({s,e:s+45000})}
 // primeira contração precisa ter 30 min de histórico: coloca a 1ª a 30 min
 list[0].s=now-1800000-1000;list[0].e=list[0].s+45000;
 const p=await nova({v:1,mode:'du',u:{list,cur:null}});const t=await T(p,'#du');const taq=/Taquissistolia/i.test(t);const med=(t.match(/Média\/10 min \(30 min\) ([\d,]+)/)||[])[1];
 out(taq===exp,`C2) ${n} contrações em 30 min: média ${med}, taquissistolia ${taq} (esperado ${exp})`);await p.context().close()}

// D) layout e alvos de toque com valores grandes, telas pequenas
for(const [w,h] of [[320,568],[360,640],[390,844]]){
 const dados={v:1,mode:'rcp',r:{run:true,t0:T0-(1000*60+30)*1000,acc:0,cyc:0,adr:[1e6,2e6,3e6,4e6,5e6,6e6,7e6,8e6,9e6,1e7],ami:[1,2],shock:12,rit:'c',lastRit:'c',log:Array.from({length:60},(_,i)=>({t:i*1000,txt:i%3?'Choque '+i:'Adrenalina 1 mg ('+i+'ª)'}))},u:{list:[],cur:null}};
 for(const modo of ['rcp','simples','du']){const d={...dados,mode:modo,s:{t0:T0-(2000*60+1)*1000,acc:0,run:true,laps:Array.from({length:40},(_,i)=>i*1000),beep:true,lastMin:0},u:{list:Array.from({length:60},(_,i)=>({s:T0-3600000+i*60000,e:T0-3600000+i*60000+50000})),cur:T0-10000}};
  const p=await nova(d,{w,h});const r=await p.evaluate(()=>({ov:document.documentElement.scrollWidth-innerWidth,sm:[...document.querySelectorAll('#app button')].filter(e=>e.offsetParent&&!e.closest('details')&&e.getBoundingClientRect().height<36&&!e.classList.contains('mini')).map(e=>e.id||e.textContent.trim().slice(0,12)+':'+Math.round(e.getBoundingClientRect().height)),wt:(()=>{const e=document.querySelector('#w');return e&&e.scrollWidth>e.clientWidth})()}));
  out(r.ov<=0&&!r.wt&&!r.sm.length,`D) ${w}x${h} ${modo}: vaza ${r.ov}px | tempo cortado ${r.wt} | botões <40px ${JSON.stringify(r.sm)}${p.errs.length?' erros '+p.errs:''}`);await p.context().close()}}

// E) toque seguido no mesmo botão em menos de 1 s é ignorado; depois de 1 s conta
{const p=await nova();await p.click('.modes [data-m="rcp"]');await p.click('#b1');await p.clock.runFor(1000);
 for(const [id,c,nome] of [['#dA','#cA','adrenalina'],['#dM','#cM','amiodarona'],['#dS','#cS','choque']]){
  await p.click(id);await p.clock.runFor(150);await p.click(id);await p.clock.runFor(100);const a=await T(p,c);
  await p.clock.runFor(1000);await p.click(id);await p.clock.runFor(100);const b2=await T(p,c);
  out(a==='1'&&b2==='2',`E) ${nome}: 2 toques em 150 ms contam ${a} (esperado 1); novo toque após 1 s conta ${b2} (esperado 2)`)}
 await p.context().close()}
{const p=await nova();await p.click('.modes [data-m="rcp"]');await p.click('#b2');await p.clock.runFor(100);console.log('E2) Novo ciclo antes de iniciar → registro:',await T(p,'#log'),'| tempo',await T(p,'#w'));await p.context().close()}

// F) metrônomo ao pausar a RCP
{const p=await nova();await p.addInitScript(()=>{});await p.click('.modes [data-m="rcp"]');await p.click('#b1');await p.click('#tm');await p.clock.runFor(500);await p.click('#b1');await p.clock.runFor(500);
 console.log('F) RCP pausada, metrônomo ligado?',await p.getAttribute('#tm','aria-pressed'),'| intervalo ativo?',await p.evaluate(()=>!!MET.timer&&MET.on));await p.context().close()}

// G) relógio do aparelho volta 1 h com a RCP rodando
{const p=await nova();await p.click('.modes [data-m="rcp"]');await p.click('#b1');await p.clock.runFor(60000);const a=await T(p,'#w');await p.clock.setSystemTime(T0-3600000);await p.clock.runFor(1000);
 console.log('G) relógio -1 h: antes',a,'| depois',await T(p,'#w'));await p.context().close()}

// H) salvar ao ocultar a página
{const p=await nova();await p.click('#b1');await p.clock.runFor(2500);const s=await p.evaluate(()=>{Object.defineProperty(document,'visibilityState',{value:'hidden',configurable:true});document.dispatchEvent(new Event('visibilitychange'));return JSON.parse(localStorage.getItem('cron')).s.run});out(s===true,'H) estado salvo ao ocultar a página (simples rodando)');await p.context().close()}
// I) conduta por ritmo (vindo de cron14 a cron16). c/n = chocável/não chocável, S/A/M = choque, adrenalina, amiodarona, número = esperar ms
// não chocável: adrenalina já, repetir a cada 3 a 5 min; chocável: choque, adrenalina após o 2º choque, amiodarona após o 3º (300 mg) e o 5º (150 mg)
{const F=['c','S','c','S','A','c','S','M'];
 const X=[['sem ritmo',[],'-','-','-'],['AESP',['n'],'due','off','off'],['AESP + adrenalina',['n','A'],'prox','off','off'],['AESP → FV',['n','A','c'],'prox','-','due'],
  ['FV',['c'],'-','-','due'],['FV, choque 1',['c','S'],'-','-','ha'],['FV mantida',['c','S','c'],'-','-','due'],['FV, choque 2',['c','S','c','S'],'due','-','ha'],
  ['FV, choque 3',['c','S','c','S','A','c','S'],'prox','due','ha'],['FV, choque 3 + amiodarona',F,'prox','ha','ha'],['FV → assistolia',['c','S','n'],'due','off','off'],
  ['adrenalina há 1 min',['n','A',59000],'prox','off','off'],['adrenalina há 3 min, vira FV',['n','A',180000,'c'],'due','-','due'],['adrenalina há 5 min',['n','A',300000],'late','off','off'],
  ['FV com adrenalina há 2 min → AESP',['c','S','c','S','A',120000,'n'],'prox','off','off'],['2ª adrenalina há 1 min → FV',['n','A',200000,'A',60000,'c'],'prox','-','due'],
  ['choque 4',[...F,'c','S'],'prox','ha','ha'],['choque 5',[...F,'c','S','c','S'],'prox','due','ha'],['choque 5 + amiodarona 150',[...F,'c','S','c','S','M'],'prox','ha','ha'],['choque 6, amiodarona completa',[...F,'c','S','c','S','M','c','S'],'prox','ha','ha'],
  ['amiodarona tardia no choque 5, choque 6',['c','S','c','S','c','S','c','S','c','S','M','c','S'],'due','ha','ha'],['amiodarona tardia no choque 5, choque 7',['c','S','c','S','c','S','c','S','c','S','M','c','S','c','S'],'due','due','ha'],
  ['choque 5, vira AESP',[...F,'c','S','c','S','n'],'prox','off','off'],['AESP → FV no choque 5',[...F,'c','S','n','c','S'],'prox','due','ha']];
 let bad=0,doses='';
 for(const [nome,seq,...exp] of X){const p=await nova();await p.click('.modes [data-m="rcp"]');await p.click('#b1');await p.clock.runFor(1000);
  for(const k of seq){if(typeof k==='number')await p.clock.runFor(k);else if(k==='c'||k==='n')await p.click(`#rit [data-k="${k}"]`);else await p.click('#d'+k);await p.clock.runFor(1000)}
  const got=await p.evaluate(()=>['dA','dM','dS'].map(i=>{const d=document.getElementById(i),t=d.querySelector('.dt').textContent;return d.dataset.off==='true'?'off':d.dataset.state||(/^próx/.test(t)?'prox':/^há/.test(t)?'ha':'-')}));
  if(got.join()!==exp.join()||p.errs.length){bad++;console.log(`   difere: ${nome}: esperado ${exp} | saiu ${got} ${p.errs}`)}
  if(/150$/.test(nome))doses=await T(p,'#log');await p.context().close()}
 out(!bad,`I) RCP: ${X.length-bad}/${X.length} sequências de ritmo com a conduta certa`);
 out(/Amiodarona 300 mg/.test(doses)&&/Amiodarona 150 mg/.test(doses),'I) amiodarona: 1ª dose 300 mg, 2ª dose 150 mg')}

// J) ciclo de 2 min: alarme, 10 s de checagem, Novo ciclo, alarme com outra tela aberta, pausa congela
{const p=await nova();await p.evaluate(()=>{window.__v=0;Object.defineProperty(navigator,'vibrate',{configurable:true,value:()=>{window.__v++;return true}})});const go=ms=>p.clock.runFor(ms),v=()=>p.evaluate(()=>window.__v),due=()=>p.evaluate(()=>document.getElementById('b2').classList.contains('due'));
 await p.click('.modes [data-m="rcp"]');await p.click('#b1');await go(119000);out(await v()===0&&/Próxima checagem/i.test(await T(p,'#cl')),'J) 1:59 sem alarme');
 await go(1300);out(await v()===1&&/Checar ritmo/i.test(await T(p,'#cl')),'J) 2:00 alarme e "Checar ritmo"');
 await go(10500);out(await v()===2&&await due(),'J) 2:10 segundo alarme e Novo ciclo em destaque');
 await p.click('#b2');await go(300);out(/^01:59|^02:00/.test(await T(p,'#cr'))&&!await due(),'J) Novo ciclo volta a contar 2 min');
 await p.evaluate(()=>location.hash='#imc');await go(121000);out(await v()===3,'J) alarme do 2º ciclo com outra tela aberta');
 await p.evaluate(()=>location.hash='#cron');await go(300);await p.click('#b1');await go(300);const a=await T(p,'#w')+await T(p,'#cr');await go(60000);out(a===await T(p,'#w')+await T(p,'#cr'),'J) pausa congela o tempo e o ciclo');
 await p.click('#rz');await go(100);await p.click('.dlg [data-a="y"]');await go(1200);out(await T(p,'#w')==='00:00'&&await T(p,'#cA')==='0'&&/Iniciar/.test(await T(p,'#b1')),'J) zerar limpa tempo e medicamentos');out(!p.errs.length,'J) sem erro de JavaScript '+p.errs);await p.context().close()}

// K) reabrir o app mantém RCP, ritmo, choque e registro; DEA sem ritmo marcado vira chocável; zerada continua zerada
{const c=await b.newContext({viewport:{width:390,height:844}}),p=await c.newPage();await p.goto(F+'#cron');await p.waitForTimeout(300);
 await p.click('.modes [data-m="rcp"]');await p.click('#b1');await p.click('#dS');await p.waitForTimeout(1200);const rit=()=>p.getAttribute('#rit [data-k="c"]','aria-pressed');
 out(await rit()==='true','K) choque sem ritmo marcado (DEA) marca chocável');await p.reload();await p.waitForTimeout(600);
 out(/Pausar/.test(await T(p,'#b1'))&&await rit()==='true'&&await T(p,'#cS')==='1'&&/Choque 1/.test(await T(p,'#log')),'K) reabrir mantém RCP, ritmo, choque e registro');
 await p.click('#rz');await p.click('.dlg [data-a="y"]');await p.waitForTimeout(1200);await p.reload();await p.waitForTimeout(600);out(await T(p,'#w')==='00:00'&&/Iniciar/.test(await T(p,'#b1')),'K) RCP zerada continua zerada ao reabrir');await c.close()}

// L) metrônomo: intervalo entre bipes = 60 / bpm (relógio de verdade), e não dispara rajada depois de travar 3 s
{const b2=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']}),p=await b2.newPage();
 await p.addInitScript(()=>{window.__f=[];const O=window.AudioContext;window.AudioContext=class extends O{createOscillator(){const o=super.createOscillator(),st=o.start.bind(o);o.start=t=>{window.__f.push(t);st(t)};return o}}});
 await p.goto(F+'#cron');await p.waitForTimeout(300);await p.click('.modes [data-m="rcp"]');await p.click('#tm');
 for(const bpm of [110,120]){await p.click(`#bpm [data-b="${bpm}"]`);await p.waitForTimeout(300);await p.evaluate(()=>{__f=[]});await p.waitForTimeout(4000);const f=await p.evaluate(()=>__f),m=(f[f.length-1]-f[0])/(f.length-1);out(f.length>5&&Math.abs(m-60/bpm)<.005,`L) metrônomo ${bpm}: ${m.toFixed(3)} s entre bipes (esperado ${(60/bpm).toFixed(3)})`)}
 await p.evaluate(()=>{const e=Date.now()+3000;while(Date.now()<e){}__f=[]});await p.waitForTimeout(150);const n=await p.evaluate(()=>__f.length);out(n<=2,`L) depois de travar 3 s: ${n} bipe(s) agendado(s), sem rajada`);await b2.close()}

// M) simples: volta, pausa, zerar com confirmação; navegar não para
{const p=await nova();const go=ms=>p.clock.runFor(ms);await p.click('#b1');await go(65000);await p.click('#b2');await go(200);out(/Volta 1 01:05/.test(await T(p,'#laps')),'M) volta 1 em 01:05');
 await p.evaluate(()=>location.hash='#imc');await go(5000);await p.evaluate(()=>location.hash='#cron');await go(300);out(/^01:10/.test(await T(p,'#w')),'M) segue contando em outra tela');
 await p.click('#b1');await go(200);const a=await T(p,'#w');await go(5000);out(a===await T(p,'#w'),'M) pausa congela');await p.click('#b2');await go(100);await p.click('.dlg [data-a="y"]');await go(200);out(/^00:00/.test(await T(p,'#w'))&&!await T(p,'#laps'),'M) zerar limpa tempo e voltas');await p.context().close()}
await b.close()})();
