/* Todos os cortes dos escores com faixas numéricas: em cada corte, confere o valor exato e o passo logo abaixo.
   Tabelas escritas a partir do artigo original (não do app). Falha → código 1.
   Linha: [id, campos de base, campo, passo, onde ler os pontos, [[a partir de, pontos], ...]]
   Leitura: texto = linha do resultado; null = diferença do total em relação à base. */
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM('<!doctype html><body>'+fs.readFileSync(__dirname+'/medcalc.html','utf8')+'</body>',{runScripts:'dangerously',url:'https://x.test/'});
const w=dom.window;w.scrollTo=()=>{};w.matchMedia=()=>({matches:false});const errs=[];w.addEventListener('error',e=>errs.push(e.message));
const N={f:{nfr:16,nsp:98,npa:120,nfc:70,nt:37},s:{nesc:'1',no2:'0',ncon:'A'}},N2={f:{...N.f,nsp:90},s:{...N.s,nesc:'2',no2:'1'}};
const G={f:{gage:55,ghr:80,gsbp:130,gcr:1,gkil:'0'},s:{grt:'N'}};
const A={f:{ap1:37,ap2:90,ap3:80,ap4:16,ap5:21,ap6:90,ap8:7.4,ap9:140,ap10:4,ap11:1,ap12:40,ap13:8,ap14:15,ap15:30,apc:'0'},s:{}},A5={f:{...A.f,ap5:60,ap7:100},s:{}};
const C={f:{crh:42,crc:130,crf:60,crp:140},s:{crsx:'M'}},L={f:{lr1:10,lr2:8000,lr3:14,lr4:140,lr5:1,lr6:100},s:{}};
const T=[
 // NEWS2 (Royal College of Physicians 2017, Chart 1)
 ['news2',N,'nfr',1,'FR',[[1,3],[9,1],[12,0],[21,2],[25,3]]],
 ['news2',N,'nsp',1,'SpO₂',[[50,3],[92,2],[94,1],[96,0]]],
 ['news2',N2,'nsp',1,'SpO₂',[[50,3],[84,2],[86,1],[88,0],[93,1],[95,2],[97,3]]],
 ['news2',N,'npa',1,'PAS',[[30,3],[91,2],[101,1],[111,0],[220,3]]],
 ['news2',N,'nfc',1,'FC',[[20,3],[41,1],[51,0],[91,1],[111,2],[131,3]]],
 ['news2',N,'nt',.1,'Temperatura',[[25,3],[35.1,1],[36.1,0],[38.1,1],[39.1,2]]],
 // GRACE (Granger, Arch Intern Med 2003, nomograma)
 ['grace',G,'gage',1,'Idade',[[18,0],[30,8],[40,25],[50,41],[60,58],[70,75],[80,91],[90,100]]],
 ['grace',G,'ghr',1,'FC',[[20,0],[50,3],[70,9],[90,15],[110,24],[150,38],[200,46]]],
 ['grace',G,'gsbp',1,'PAS',[[40,58],[80,53],[100,43],[120,34],[140,24],[160,10],[200,0]]],
 ['grace',G,'gcr',.01,'Creatinina',[[.1,1],[.4,4],[.8,7],[1.2,10],[1.6,13],[2,21],[4,28]]],
 // APACHE II (Knaus, Crit Care Med 1985, Figura 1)
 ['apache2',A,'ap1',.1,null,[[25,4],[30,3],[32,2],[34,1],[36,0],[38.5,1],[39,3],[41,4]]],
 ['apache2',A,'ap2',1,null,[[20,4],[50,2],[70,0],[110,2],[130,3],[160,4]]],
 ['apache2',A,'ap3',1,null,[[20,4],[40,3],[55,2],[70,0],[110,2],[140,3],[180,4]]],
 ['apache2',A,'ap4',1,null,[[2,4],[6,2],[10,1],[12,0],[25,1],[35,3],[50,4]]],
 ['apache2',A,'ap6',1,null,[[30,4],[55,3],[61,1],[71,0]]],
 ['apache2',A5,'ap7',1,null,[[0,0],[200,2],[350,3]]],
 ['apache2',A,'ap8',.01,null,[[6.8,4],[7.15,3],[7.25,2],[7.33,0],[7.5,1],[7.6,3],[7.7,4]]],
 ['apache2',A,'ap9',1,null,[[100,4],[111,3],[120,2],[130,0],[150,1],[155,2],[160,3],[180,4]]],
 ['apache2',A,'ap10',.1,null,[[1.5,4],[2.5,2],[3,1],[3.5,0],[5.5,1],[6,3],[7,4]]],
 ['apache2',A,'ap11',.1,null,[[.2,2],[.6,0],[1.5,2],[2,3],[3.5,4]]],
 ['apache2',A,'ap12',.1,null,[[10,4],[20,2],[30,0],[46,1],[50,2],[60,4]]],
 ['apache2',A,'ap13',.1,null,[[.1,4],[1,2],[3,0],[15,1],[20,2],[40,4]]],
 ['apache2',A,'ap15',1,null,[[18,0],[45,2],[55,3],[65,5],[75,6]]],
 // CRUSADE (Subherwal, Circulation 2009). ClCr: "até 15, até 30..." = o ponto muda acima do corte
 ['crusade',C,'crh',.1,'Hematócrito',[[15,9],[31,7],[34,3],[37,2],[40,0]]],
 ['crusade',C,'crc',1,'ClCr',[[5,39],[16,35],[31,28],[61,17],[91,7],[121,0]]],
 ['crusade',C,'crf',1,'FC',[[30,0],[71,1],[81,3],[91,6],[101,8],[111,10],[121,11]]],
 ['crusade',C,'crp',1,'PAS',[[50,10],[91,8],[101,5],[121,1],[181,3],[201,5]]],
 // LRINEC (Wong, Crit Care Med 2004)
 ['lrinec',L,'lr1',1,'PCR',[[1,0],[150,4]]],['lrinec',L,'lr2',100,'Leucócitos',[[2000,0],[15000,1],[25100,2]]],
 ['lrinec',L,'lr3',.1,'Hemoglobina',[[5,2],[11,1],[13.6,0]]],['lrinec',L,'lr4',1,'Sódio',[[110,2],[135,0]]],
 ['lrinec',L,'lr5',.1,'Creatinina',[[.3,0],[1.7,2]]],['lrinec',L,'lr6',1,'Glicose',[[50,0],[181,1]]]
];
setTimeout(()=>{const d=w.document;let n=0,fail=0;
 const set=(k,v)=>{const i=d.getElementById(k);i.value=String(v);i.dispatchEvent(new w.Event(i.tagName==='SELECT'?'change':'input'))};
 const abre=(id,b)=>{w.location.hash='#'+id;w.eval('route()');for(const [k,v] of Object.entries(b.f))set(k,v);for(const [k,v] of Object.entries(b.s))d.querySelector(`#${k} [data-v="${v}"]`).click()};
 const total=()=>parseInt(d.querySelector('#out .big').textContent.replace('−','-'),10);
 const linha=l=>{const r=[...d.querySelectorAll('#out .rows > *')].find(e=>e.firstElementChild&&e.firstElementChild.textContent.trim()===l);return r?parseInt(r.lastElementChild.textContent,10):NaN};
 for(const [id,b,campo,passo,lab,F] of T){abre(id,b);const t0=lab?0:total(),dec=(String(passo).split('.')[1]||'').length;
  F.forEach(([v,p],i)=>{const L=[[v,p]];if(i)L.push([+(v-passo).toFixed(dec),F[i-1][1]]);
   for(const [x,e] of L){set(campo,x);n++;const g=lab?linha(lab):total()-t0;if(g!==e){fail++;console.log('FALHA',id,campo,'=',x,'esperado',e,'app',g,d.getElementById('out').textContent.slice(0,90))}}})}
 console.log('cortes conferidos',n,'falhas',fail,'erros',errs);process.exit(fail||errs.length?1:0)},300);
