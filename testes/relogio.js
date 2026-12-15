// Relógio: o resultado só pode mudar com a data de hoje nas ferramentas que dependem dela.
// Abre o app duas vezes, com o relógio de hoje e com o relógio 365 dias à frente, preenche cada ferramenta
// do mesmo jeito (meio do LIM; datas vazias com valor fixo, datas que já abrem com hoje ficam com hoje) e compara a saída. Diferença fora da lista DATA = Erro.
// Ideia do teste "clock-dependent" do sophiewell.com (MIT, Copyright (c) 2026 Clay Good); código escrito para o MedPrumo.
// Uso: node relogio.js   (de dentro de testes/, depois de ./preparar.sh)
const {JSDOM}=require('jsdom');const fs=require('fs');
const HTML='<!doctype html><body>'+fs.readFileSync('medcalc.html','utf8')+'</body>';
/* Ferramentas cujo resultado depende da data de hoje de propósito (id → motivo). Conferir antes de somar. */
const DATA={
 ig:'Data de referência abre com hoje',
 oms:'Data da medida abre com hoje'
};
const DIA=864e5,iso=t=>new Date(t).toISOString().slice(0,10),D60=iso(Date.now()-60*DIA),D30=iso(Date.now()-30*DIA); /* datas fixas: 60 e 30 dias antes de hoje (relógio real) */
function rodar(off){return new Promise(res=>{
 const dom=new JSDOM(HTML,{runScripts:'dangerously',url:'https://x.test/',beforeParse(win){const D=win.Date;
  class FD extends D{constructor(...a){a.length?super(...a):super(D.now()+off)}static now(){return D.now()+off}}win.Date=FD}});
 const w=dom.window;w.scrollTo=()=>{};w.matchMedia=()=>({matches:false});w.requestAnimationFrame=f=>f();const errs=[];w.addEventListener('error',e=>errs.push(e.message));
 setTimeout(()=>{const d=w.document,T=w.eval('TOOLS').map(t=>t.id),LIM=w.eval('LIM'),r={};const ev=(el,t)=>el.dispatchEvent(new w.Event(t));
  for(const id of T){if(id==='cron')continue;w.location.hash='#'+id;w.eval('route()');const a=d.getElementById('app');if(!a.querySelector('#out'))continue;
   a.querySelectorAll('.seg').forEach(s=>{const b=s.querySelectorAll('button');if(b.length)b[0].click()});
   a.querySelectorAll('.po').forEach(po=>{const b=po.querySelectorAll('button');if(b.length)b[Math.floor(b.length/2)].click()});
   a.querySelectorAll('fieldset').forEach(f=>{const x=f.querySelectorAll('input[type=radio]');if(x.length){x[0].checked=true;ev(x[0],'change')}});
   a.querySelectorAll('input[type=date]').forEach((i,k)=>{if(i.value)return;i.value=k?D30:D60;ev(i,'input');ev(i,'change')}); /* data que já vem com hoje fica como está */
   a.querySelectorAll('input.num').forEach(i=>{const L=LIM[i.id]||[0,100];i.value=String(+((L[0]+L[1])/2).toFixed(2)).replace('.',',');ev(i,'input')});
   r[id]=d.getElementById('out').textContent.replace(/\s+/g,' ').trim()}
  w.close();res({r,errs})},300)})}
(async()=>{const A=await rodar(0),B=await rodar(365*DIA);const bad=[],ok=[];
 for(const id in A.r){if(A.r[id]===B.r[id])continue;(DATA[id]?ok:bad).push(id+': '+A.r[id].slice(0,60)+' | +1 ano: '+B.r[id].slice(0,60))}
 for(const id in DATA)if(!(id in A.r)||A.r[id]===B.r[id])bad.push(id+': está em DATA, mas não mudou com a data (tirar da lista?)');
 console.log('ferramentas',Object.keys(A.r).length,'mudam com a data (esperado)',ok.length,'problemas',bad.length);
 bad.forEach(x=>console.log('  ERRO',x));const errs=[...A.errs,...B.errs];console.log('erros',errs);
 process.exit(bad.length||errs.length?1:0)})();
