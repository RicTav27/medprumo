/* Mapa dos cortes: descobre sozinho em que valor o resultado de cada ferramenta muda de classe ou de pontos e imprime tudo.
   O antigos.py compara com golden/mapa.txt: corte, ponto ou faixa que mudar sem querer aparece com o nome da ferramenta e do campo.
   Não diz se o corte está certo (isso é do ref.js e do cortes.js, com valor da fonte), só que mudou.
   node mapa.js [ids]   (sem ids = todas) */
const {JSDOM}=require('jsdom');const fs=require('fs');
const so=process.argv.slice(2),html=process.env.MAPA_HTML||__dirname+'/medcalc.html';
const dom=new JSDOM('<!doctype html><body>'+fs.readFileSync(html,'utf8')+'</body>',{runScripts:'dangerously',url:'https://x.test/'});
const w=dom.window;w.scrollTo=()=>{};w.matchMedia=()=>({matches:false});
// relógio parado: o mapa não pode mudar com o dia em que roda
const criar=()=>{w.eval('{const D=Date,F=+new D(2026,0,15,12);Date=class extends D{constructor(...a){a.length?super(...a):super(F)}static now(){return F}}}');const d=w.document,A=()=>d.getElementById('app'),ev=(e,t)=>e.dispatchEvent(new w.Event(t,{bubbles:true}));
 const vis=e=>!(e.tagName==='SELECT'?e.parentElement:e).closest('[hidden]'),lim=id=>w.eval(`limOf('${id}')`);
 const sig=()=>{const o=d.getElementById('out'),b=o.querySelector('.big'),t=o.textContent.replace(/\s+/g,' ').trim();
  // número contínuo não entra (muda a cada passo); pontos de escore nome de classe com número (G3a, A2) e a cor entram
  const pt=b&&/(pontos?|crit\S*|sistemas?|\/ ?\d+)$/.test(b.textContent.trim())?b.textContent.replace(/\s+/g,''):'';
  const li=[...o.querySelectorAll('.rows > *')].map(e=>e.lastElementChild?e.lastElementChild.textContent.trim():'').filter(x=>/^[−-]?\d{1,3}$/.test(x)).join(',');
  return pt+'|'+(o.dataset.state||'')+' '+t.replace(/(^|[^A-Za-zÀ-ÿ\d])[−-]?\d[\d.,]*/g,'$1#').slice(0,400)+'|'+(pt?li:'')};
 const ctr=()=>{const L=[];A().querySelectorAll('input.num').forEach(e=>L.push({k:e.id,t:'n',e}));A().querySelectorAll('input[type=checkbox]').forEach(e=>L.push({k:e.id,t:'c',e}));
  A().querySelectorAll('select').forEach(e=>L.push({k:e.id,t:'s',e,o:[...e.options].map(o=>o.value).filter(v=>v!=='')}));
  A().querySelectorAll('.seg').forEach(e=>e.id&&L.push({k:e.id,t:'g',e,o:[...e.querySelectorAll('[data-v]')].map(b=>b.dataset.v)}));
  const R={};A().querySelectorAll('input[type=radio]').forEach(e=>(R[e.name]=R[e.name]||[]).push(e));for(const [n,l] of Object.entries(R))L.push({k:n,t:'r',e:l[0],l,o:l.map(x=>x.value)});return L};
 const put=(c,v)=>{if(c.t==='n'){c.e.value=String(v).replace('.',',');ev(c.e,'input')}else if(c.t==='c'){c.e.checked=v;ev(c.e,'change')}
  else if(c.t==='s'){c.e.value=v;ev(c.e,'change')}else if(c.t==='g'){const b=[...c.e.querySelectorAll('[data-v]')].find(b=>b.dataset.v===v);if(b&&b.getAttribute('aria-pressed')!=='true')b.click()}
  else{const r=c.l.find(x=>x.value===v);if(r&&!r.disabled){r.checked=true;ev(r,'change')}}};
 // valor típico para o campo: o mais perto do normal que cabe no limite
 const TIP={age:50,cga:60,gage:65,psa:60,lia:50,tca:50,rma:50,spa:50,tma:50,ap15:50,fda:50,pva:55,fba:50,wt:70,cgw:70,scw:70,tmw:70,tcw:70,piw:70,fdw:70,smw:95,gwp:65,gwa:75,adw:70,aww:70,cr:1,cgc:1,gcr:1,ap11:1,lr5:1,s3cr:1,ap10:4,ap12:40,ap13:8,ap14:15,s3g:15,s3ph:7.4,ap8:7.4,ap5:21,ap3:80,ap4:16,nfc:70,nfr:16,nsp:98,ghr:75,crf:65,crh:42,pvtc:200,pvhd:50,pvim:27,pvtf:90,na:140,adn:120,awn:160,awt:145,osn:140,nam:137,ap9:140,gna:140,lr4:140,ht:170,oht:107,sch:170,vmh:170,tmh:170,tch:170,pih:170,fdh:170,sph:170,smh:45,gph:7.4,gpc:40,ghc:24,hco3:24,gcl:104,cl:104,ap1:37,nt:37,s3tp:37,pxp:90,npa:120,gsbp:120,s3sb:125,crp:130,bpa:120,pms:120,pmd:80,icps:120,ap2:90,pvsb:120};
 const base=(id,L)=>{const [a,b]=lim(id);if(id in TIP)return TIP[id];const g=Math.exp((Math.log(Math.max(a,b/500,.05))+Math.log(b))/2);const v=b>20?Math.round(g):+g.toFixed(1);return Math.min(b,Math.max(a,v))};
 const abre=(id,oi=0)=>{w.location.hash='#'+id;w.eval('route()');const f=new Set();for(let p=0;p<5;p++){let n=0;for(const c of ctr()){if(f.has(c.k)||!vis(c.e))continue;f.add(c.k);n++;if(c.t==='n')put(c,base(c.k));else if(c.o&&c.o.length)put(c,c.o[Math.min(oi,c.o.length-1)])}if(!n)break}};
 const acha=k=>ctr().find(c=>c.k===k);
 const linhas=id=>{const R=[],cur=h=>{let x=0;for(const c of h)x=(x*31+c.charCodeAt(0))>>>0;return x.toString(36)},B={},ver=(l,v,s)=>(B[l]=B[l]||[]).push(`${v}${v?':':''}${s.split('|')[0]}~${cur(s)}`);
  abre(id);const C=ctr().filter(c=>vis(c.e)).map(c=>({k:c.k,t:c.t,o:c.o})),s0=sig();ver('base','',s0);
  // 1. cada opção e cada caixa, uma por vez
  for(const c of C){if(c.t==='n')continue;const L=c.t==='c'?[true]:c.o.slice(0,12);for(const v of L){const x=acha(c.k);if(!x||!vis(x.e))continue;put(x,v);ver(c.k,v===true?'x':v,sig());if(c.t==='c')put(acha(c.k),false)}
   if(c.t!=='c'){const x=acha(c.k);if(x)put(x,c.o[0])}}
  // 2. somando tudo aos poucos (passa por todas as faixas do escore), nos dois sentidos
  for(const rev of [0,1]){abre(id);const D=rev?[...C].reverse():C;for(const c of D){if(c.t==='n')continue;const L=c.t==='c'?[true]:rev?c.o:[...c.o].reverse();for(const v of (rev?L:[L[0]])){const x=acha(c.k);if(!x||!vis(x.e))continue;put(x,v);ver('soma'+rev,'',sig())}}}
  for(const [l,v] of Object.entries(B))R.push(`${id} ${l}: ${v.join(' ')}`);
  // 3. cada campo numérico: varre o limite e acha por bisseção o valor em que a classe muda, com a 1ª e a última opção das listas
  for(const oi of [0,9]){if(oi&&!C.some(c=>c.o&&c.o.length>1))continue;abre(id,oi);
   for(const c0 of ctr().filter(c=>c.t==='n'&&vis(c.e)).map(c=>c.k)){const [a,b]=lim(c0),x=acha(c0);if(!x)continue;const v0=x.e.value,int=w.eval(`isInt('${c0}',${JSON.stringify((x.e.closest('label')||{}).textContent||'')})`),q=int?1:b<=20?100:b<=500?10:1,rd=v=>Math.round(v*q)/q,f=v=>{put(x,rd(v));return sig()};
    const G=[],lo=Math.max(a,b/2000,.01);for(let i=0;i<=22;i++){G.push(a+(b-a)*i/22,Math.exp(Math.log(lo)+(Math.log(b)-Math.log(lo))*i/22))}
    const P=[...new Set(G.map(rd))].filter(v=>v>=a&&v<=b).sort((p,r)=>p-r);let pv=P[0],ps=f(pv),T=[];
    for(const v of P.slice(1)){const s=f(v);if(s!==ps){let l=pv,h=v,sl=ps,g=0;while(h-l>1/q+1e-9&&g++<24){const m=rd((l+h)/2);if(m<=l||m>=h)break;if(f(m)===sl)l=m;else h=m}T.push(`${h}~${cur(f(h))}`)}pv=v;ps=s}
    x.e.value=v0;ev(x.e,'input');if(T.length)R.push(`${id} ${oi?'b':'a'} ${c0}: ${T.length>14?T.length+' mudanças ~'+cur(T.join()):T.join(' ')}`)}}
  return R};
 return {linhas,ids:w.eval('TOOLS.map(t=>t.id)')}};
module.exports={criar,w};
if(require.main===module)setTimeout(()=>{const M=criar();for(const id of so.length?so:M.ids)console.log(M.linhas(id).join('\n'));process.exit(0)},400);else module.exports.pronto=new Promise(r=>setTimeout(r,400));
