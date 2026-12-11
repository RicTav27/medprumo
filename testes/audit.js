const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM('<!doctype html><body>'+fs.readFileSync('medcalc.html','utf8')+'</body>',{runScripts:'dangerously',url:'https://x.test/'});
const w=dom.window;w.scrollTo=()=>{};w.matchMedia=()=>({matches:false});w.requestAnimationFrame=f=>f();const errs=[];w.addEventListener('error',e=>errs.push(e.message));
setTimeout(()=>{const d=w.document;const prob=[];const L=(...a)=>{console.log(...a);a.forEach(x=>{if(Array.isArray(x)&&x.length)prob.push(a[0])})};const T=w.eval('TOOLS'),S=w.eval('SCORE_IDS'),C=w.eval('CATS'),K=w.eval('KW');
 const ids=T.map(t=>t.id);const dup=ids.filter((x,i)=>ids.indexOf(x)!==i);
 L('ferramentas',ids.length,'ids duplicados',dup);
 L('SCORE_IDS inexistentes',S.filter(x=>!ids.includes(x)),'duplicados em SCORE_IDS',S.filter((x,i)=>S.indexOf(x)!==i));
 L('categorias fora de CATS',[...new Set(T.map(t=>t.cat))].filter(c=>!C.includes(c)),'CATS vazias',C.filter(c=>!T.some(t=>t.cat===c)));
 L('sem KW',ids.filter(i=>!K[i]));
 L('sem fonte/sub',T.filter(t=>!t.src||!t.sub).map(t=>t.id));
 const dupEl=[],howErr=[];
 for(const t of T){w.location.hash='#'+t.id;w.eval('route()');const a=d.getElementById('app');const el=[...a.querySelectorAll('[id]')].map(e=>e.id);const dd=el.filter((x,i)=>el.indexOf(x)!==i);if(dd.length)dupEl.push([t.id,[...new Set(dd)]]);
  try{const h=t.how();if(!h||/undefined|NaN/.test(h))howErr.push(t.id)}catch(e){howErr.push(t.id+':'+e.message)}}
 L('ids repetidos dentro da página',dupEl);L('how com problema',howErr);
 L('erros',errs);process.exit(prob.length?1:0)},300);
