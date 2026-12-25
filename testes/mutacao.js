/* Teste de mutação: troca de propósito um operador de comparação ou um número dentro do calc() de cada ferramenta com caso no
   ref.js e confere se algum caso falha. Mutante que sobrevive = corte ou ponto sem caso de teste. Só à mão, não entra no checar.py.
     node mutacao.js            resumo por ferramenta (pior primeiro)
     node mutacao.js gaso ig    só essas, com a lista do que sobreviveu
   Ideia do StrykerJS (stryker-mutator.io); aqui roda no mesmo jsdom, sem instalar nada. Sobrevivente pode ser equivalente
   (mudança que não altera nenhum resultado possível): ler antes de criar caso. Caso novo: valor da fonte, nunca do app. */
const {JSDOM}=require('jsdom');const fs=require('fs');
const alvo=process.argv.slice(2),src=fs.readFileSync(__dirname+'/ref.js','utf8');
const C=eval(src.slice(src.indexOf('const C=[')+8,src.indexOf('\n];',src.indexOf('const C=['))+2));
const dom=new JSDOM('<!doctype html><body>'+fs.readFileSync(__dirname+'/medcalc.html','utf8')+'</body>',{runScripts:'dangerously',url:'https://x.test/'});
const w=dom.window;w.scrollTo=()=>{};w.matchMedia=()=>({matches:false});
setTimeout(()=>{const d=w.document,por={};
 const L=n=>src.split('\n').find(l=>l.startsWith(' const '+n+'=')),H=eval(`(()=>{${L('clica')}\n${L('tem')}\nreturn {clica,tem}})()`);for(const c of C)(por[c[0]]=por[c[0]]||[]).push(c);
 const passa=([id,f,sg,exp])=>{try{w.location.hash='#'+id;w.eval('route()');
   for(const [k,v] of Object.entries(f)){const i=d.getElementById(k);if(k==='>'){v.forEach(H.clica);continue}if(i.type==='checkbox'||i.type==='radio'){i.checked=!!v;i.dispatchEvent(new w.Event('change'))}else{i.value=String(v);i.dispatchEvent(new w.Event(i.tagName==='SELECT'?'change':'input'))}}
   for(const [k,v] of Object.entries(sg))d.querySelector(`#${k} [data-v="${v}"]`).click();
   const t=d.getElementById('out').textContent.replace(/\s+/g,' ');return exp.every(x=>H.tem(t,x))}catch(e){return false}};
 const TROCA={'>=':'>','<=':'<','>':'>=','<':'<='},R=[];
 for(const id of Object.keys(por)){if(alvo.length&&!alvo.includes(id))continue;
  const s=w.eval(`TOOLS.find(t=>t.id==='${id}').calc.toString()`),M=[];
  // comparação com número (corte); fora de texto entre aspas e de tag HTML
  const lim=s.replace(/'(?:\\.|[^'\\])*'|`(?:\\.|\$\{[^}]*\}|[^`\\])*`/g,x=>' '.repeat(x.length));
  for(const m of lim.matchAll(/(>=|<=|>|<)(-?\d*\.?\d+)/g)){const p=m.index;if(lim[p-1]==='='||m[2]==='0')continue;
   M.push([p,m[1].length,TROCA[m[1]],`${m[0]} → ${TROCA[m[1]]}${m[2]}`]);
   const q=p+m[1].length,n=+m[2],nv=Number.isInteger(n)?n+1:+(n*1.1).toFixed(4);M.push([q,m[2].length,String(nv),`${m[0]} → ${m[1]}${nv}`])}
  let vivos=[];for(const [p,l,novo,txt] of M){const x=s.slice(0,p)+novo+s.slice(p+l);
   try{w.eval(`(()=>{const t=TOOLS.find(t=>t.id==='${id}');t.__c=t.__c||t.calc;t.calc=({${x}}).calc})()`)}catch(e){continue}
   if(por[id].every(passa))vivos.push(txt+'   …'+s.slice(Math.max(0,p-30),p+l+18).replace(/\s+/g,' ')+'…')}
  w.eval(`(()=>{const t=TOOLS.find(t=>t.id==='${id}');if(t.__c)t.calc=t.__c})()`);
  if(M.length)R.push([id,M.length,vivos])}
 R.sort((a,b)=>b[2].length/b[1]-a[2].length/a[1]);let n=0,v=0;
 for(const [id,m,l] of R){n+=m;v+=l.length;console.log(`${id}: ${m-l.length} de ${m} percebidos`);if(alvo.length)l.forEach(x=>console.log('   vivo '+x))}
 console.log(`total: ${n} trocas em ${R.length} ferramentas, ${n-v} percebidas (${Math.round((n-v)/n*100)}%)`);process.exit(0)},400);
