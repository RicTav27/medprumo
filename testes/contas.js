/* Contas refeitas do zero: cada fórmula publicada foi escrita aqui de novo, sem olhar a do app, e comparada com o número mostrado
   em sorteios dentro da faixa clínica (semente fixa). Pega troca de coeficiente, unidade ou sinal. Tolerância: 1 unidade da última
   casa mostrada (perto de corte o app mostra o lado certo, não o arredondado). Divergência → código 1.
     node contas.js [sorteios por ferramenta] [semente] */
const {JSDOM}=require('jsdom');const fs=require('fs');
const ARG=process.argv.slice(2),SO=ARG.filter(a=>isNaN(a)),[A1,A2]=ARG.filter(a=>!isNaN(a));const NS=+A1||25;let S=+A2||5;const R=()=>{S=(S*1664525+1013904223)%4294967296;return S/4294967296};
const u=(a,b,d=1)=>+(a+R()*(b-a)).toFixed(d),pk=a=>a[Math.floor(R()*a.length)],ln=Math.log,E=Math.exp,cl=(v,a,b)=>Math.min(b,Math.max(a,v));
// ferramenta: [sorteio dos campos ('g:' botões, 's:' lista, 'c:' caixa), conta, linha do resultado se não for o número grande]
const T={
 pam:[()=>({pms:u(60,220,0),pmd:u(25,58,0)}),v=>v.pmd+(v.pms-v.pmd)/3],
 imc:[()=>({wt:u(30,160),ht:u(140,200,0)}),v=>v.wt/(v.ht/100)**2],
 tfg:[()=>({cr:u(.4,8,2),age:u(18,95,0),'g:sex':pk(['F','M'])}),v=>{const f=v['g:sex']==='F',k=f?.7:.9,a=f?-.241:-.302;return 142*Math.min(v.cr/k,1)**a*Math.max(v.cr/k,1)**-1.2*.9938**v.age*(f?1.012:1)}],
 cg:[()=>({cga:u(18,95,0),cgw:u(40,130),cgc:u(.4,8,2),'g:cgs':pk(['F','M'])}),v=>(140-v.cga)*v.cgw/72/v.cgc*(v['g:cgs']==='F'?.85:1)],
 ag:[()=>({na:u(125,155,0),cl:u(90,115,0),hco3:u(5,35,0),alb:u(1.5,5)}),v=>v.na-v.cl-v.hco3+2.5*(4-v.alb)],
 ca:[()=>({cat:u(6,14),alb2:u(1.5,5)}),v=>v.cat+.8*(4-v.alb2)],
 osm:[()=>({osn:u(115,160,0),osg:u(60,900,0),osu:u(15,250,0)}),v=>2*v.osn+v.osg/18+v.osu/6],
 sc:[()=>({scw:u(3,130),sch:u(50,200,0)}),v=>Math.sqrt(v.scw*v.sch/3600)],
 fib4:[()=>({fba:u(20,85,0),fbs:u(10,300,0),fbl:u(10,300,0),fbp:u(50,400,0)}),v=>v.fba*v.fbs/(v.fbp*Math.sqrt(v.fbl))],
 homa:[()=>({hog:u(65,250,0),hoi:u(2,60)}),v=>v.hog*v.hoi/405],
 cl24:[()=>({cuc:u(20,250,0),cuv:u(500,4000,0),cpc:u(.5,6,2)}),v=>v.cuc*v.cuv/(v.cpc*1440)],
 rac:[()=>({raa:u(1,900,0),rac2:u(20,300,0)}),v=>v.raa/(v.rac2/100)],
 qtc:[()=>({qt:u(300,520,0),fc:u(45,130,0),'g:sex2':pk(['F','M'])}),v=>v.qt/Math.sqrt(60/v.fc),'Bazett'],
 vm:[()=>({vmh:u(150,200,0),'g:vms':pk(['F','M'])}),v=>(v['g:vms']==='F'?45.5:50)+.91*(v.vmh-152.4)],
 holl:[()=>({hsw:u(3,70)}),v=>v.hsw<=10?100*v.hsw:v.hsw<=20?1000+50*(v.hsw-10):1500+20*(v.hsw-20)],
 cort:[()=>({'s:cod':pk(['_25','_20','_5','_5p','_4','_0.75','_0.6']),cdd:u(1,500)}),v=>v.cdd/parseFloat(v['s:cod'].slice(1))*5],
 ganz:[()=>({gzw:u(8,110),gza:u(4,10),gzt:u(12,16)}),v=>v.gzw*(v.gzt-v.gza)*2.4+(v.gzw>=35?500:15*v.gzw)],
 agualivre:[()=>({awn:u(146,180,0),awt:u(138,145,0),aww:u(5,110),'s:awf':pk(['_0.6','_0.5','_0.45'])}),v=>v.aww*+v['s:awf'].slice(1)*(v.awn/v.awt-1)],
 adrogue:[()=>({adn:u(100,130,0),adw:u(10,110,0),'s:adf':pk(['0.6','0.5','0.45']),'s:ads':pk(['513','154']),adk:pk([0,20,40]),adt:u(2,10,0)}),v=>(+v['s:ads']+v.adk-v.adn)/(v.adw*v['s:adf']+1)],
 defbic:[()=>({bdw:u(5,110),bdh:u(3,15,0),bda:u(16,24,0)}),v=>(.4+2.6/v.bdh)*v.bdw*(v.bda-v.bdh)],
 eag:[()=>({eg1:u(4.5,12)}),v=>28.7*v.eg1-46.7],
 tsat:[()=>({tsfe:u(10,250,0),tsct:u(180,500,0)}),v=>v.tsfe/v.tsct*100],
 gasa:[()=>({gsa1:u(2,5),gsa2:u(.2,1.9)}),v=>v.gsa1-v.gsa2],
 irrs:[()=>({ir1:u(8,50,0),ir2:u(100,800,0)}),v=>v.ir1/(v.ir2/1000)],
 rox:[()=>({rxs:u(80,100,0),rxf:u(30,100,0),rxr:u(12,50,0),'s:rxt':'12'}),v=>v.rxs/(v.rxf/100)/v.rxr],
 maddrey:[()=>({mdp:u(12,45),mdc:u(11,14),mdb:u(1,40)}),v=>4.6*(v.mdp-v.mdc)+v.mdb],
 lille:[()=>({lia:u(25,75,0),lial:u(1.5,4.5),lib0:u(3,40),lib7:u(1,40),lipt:u(12,40),'c:lir':pk([true,false])}),v=>{const r=3.19-.101*v.lia+1.47*v.lial+.0165*17.1*(v.lib0-v.lib7)-.206*(v['c:lir']?1:0)-.0065*17.1*v.lib0-.0096*v.lipt;return 1/(1+E(r))}],
 mecvent:[()=>({mv1:u(200,600,0),mv2:u(3,15,0),mv3:u(18,45,0)}),v=>v.mv3-v.mv2],
 indchoque:[()=>({'g:icid':'a',icfc:u(40,180,0),icps:u(50,200,0)}),v=>v.icfc/v.icps],
 tmb:[()=>({tmw:u(40,150),tmh:u(145,200,0),tma:u(19,90,0),'g:tmsx':pk(['F','M'])}),v=>10*v.tmw+6.25*v.tmh-5*v.tma+(v['g:tmsx']==='M'?5:-161)],
 pid:[()=>({pih:u(153,200,0),piw:u(40,150),'g:pis':pk(['F','M'])}),v=>(v['g:pis']==='M'?50:45.5)+.91*(v.pih-152.4)],
 hadlock:[()=>({hdc:u(180,350,0),hda:u(150,380,0),hdf:u(28,75,0)}),v=>{const h=v.hdc/10,a=v.hda/10,f=v.hdf/10;return 10**(1.326-.00326*a*f+.0107*h+.0438*a+.158*f)}],
 tc6m:[()=>({tca:u(20,79,0),'g:tcsx':pk(['F','M']),tcw:u(45,110),tch:u(150,190,0)}),v=>890.46-6.11*v.tca+.0345*v.tca**2+48.87*(v['g:tcsx']==='M')-4.87*v.tcw/(v.tch/100)**2],
 pimax:[()=>({rma:u(20,80,0),'g:rmsx':pk(['F','M'])}),v=>v['g:rmsx']==='M'?155.3-.8*v.rma:110.4-.49*v.rma],
 vanco:[()=>({vti:pk([1,1.5,2]),vtau:pk([12,24]),vc1:u(20,45),vt1:pk([1,1.5,2]),vc2:u(8,18),vdt:pk([3,4,4.5])}),v=>{const k=ln(v.vc1/v.vc2)/v.vdt,M=v.vc1*E(k*v.vt1),m=M*E(-k*(v.vtau-v.vti));return 24/v.vtau*(v.vti*(M+m)/2+(M-m)/k)}],
 meld:[()=>({bil:u(.5,30),crm:u(.5,6),inr:u(.8,5),nam:u(118,145,0),albm:u(1.2,4.5),'g:sexm':pk(['F','M'])}),v=>{const b=ln(Math.max(1,v.bil)),i=ln(Math.max(1,v.inr)),c=ln(cl(v.crm,1,3)),n=137-cl(v.nam,125,137),a=3.5-cl(v.albm,1.5,3.5);return cl(Math.round(1.33*(v['g:sexm']==='F')+4.56*b+.82*n-.24*n*b+9.09*i+11.14*c+1.85*a-1.83*a*c+6),6,40)},'MELD 3.0'],
 ttkg:[()=>({tku:u(10,120,0),tkp:u(2,7.5),tkuo:u(310,900,0),tkpo:u(270,305,0)}),v=>(v.tku/v.tkp)/(v.tkuo/v.tkpo)],
 pf:[()=>({pfp:u(40,180,0),pff:u(30,100,0)}),v=>v.pfp/(v.pff/100)],
 got:[()=>({gtv:u(100,2000,0),'g:gtu':'h',gtt:u(1,24)}),v=>v.gtv*20/(v.gtt*60)],
 dil:[()=>({dlq:u(1,2000),dlv:u(5,1000,0)}),v=>v.dlq/v.dlv>=1?v.dlq/v.dlv:v.dlq/v.dlv*1000],
 infusao:[()=>({ifm:u(4,400),ifv:u(50,500,0),'g:ifu':'ugkgmin',ifw:u(1,110),ifx:u(.05,10,2)}),v=>v.ifx*v.ifw*60/1000/(v.ifm/v.ifv)],
 dosekg:[()=>({'g:dkb':'d',dkw:u(.8,90),dkd:u(.01,50,2)}),v=>v.dkw*v.dkd],
 anosmaco:[()=>({am1:u(1,60,0),am2:u(1,60,0)}),v=>v.am1/20*v.am2]
};
const dom=new JSDOM('<!doctype html><body>'+fs.readFileSync(__dirname+'/medcalc.html','utf8')+'</body>',{runScripts:'dangerously',url:'https://x.test/'});
const w=dom.window;w.scrollTo=()=>{};w.matchMedia=()=>({matches:false});const errs=[];w.addEventListener('error',e=>errs.push(e.message));
setTimeout(()=>{const d=w.document,ev=(e,t)=>e.dispatchEvent(new w.Event(t,{bubbles:true}));let n=0,fail=0;
 const put=(k,v)=>{const [t,id]=k.includes(':')?k.split(':'):['n',k],e=d.getElementById(id);
  if(t==='n'){e.value=String(v).replace('.',',');ev(e,'input')}else if(t==='c'){e.checked=v;ev(e,'change')}else if(t==='s'){e.value=v;ev(e,'change')}else{const b=e.querySelector(`[data-v="${v}"]`);if(b.getAttribute('aria-pressed')!=='true')b.click()}};
 const lê=s=>{const m=String(s).replace(/−/g,'-').match(/-?[\d.]+(,\d+)?/);return m?[Number(m[0].replace(/\./g,'').replace(',','.')),(m[0].split(',')[1]||'').length]:[NaN,0]};
 for(const [id,[g,f,row]] of Object.entries(T)){if(SO.length&&!SO.includes(id))continue;let ruim=0,ex='';
  for(let i=0;i<NS;i++){const v=g();w.location.hash='#'+id;w.eval('route()');for(const [k,x] of Object.entries(v))put(k,x);
   const r=row?[...d.querySelectorAll('#out .rows > *')].find(e=>e.firstElementChild.textContent.includes(row)):null,t=row?(r?r.lastElementChild.textContent:''):(d.querySelector('#out .big')||{textContent:''}).textContent;
   const [s,dec]=lê(t),e=f(v);n++;if(!(Math.abs(s-e)<=10**-dec*1.001+1e-9*Math.abs(e))){ruim++;ex=ex||JSON.stringify(v)+' esperado '+e.toFixed(4)+' app '+(t||d.getElementById('out').textContent).slice(0,60)}}
  if(ruim){fail++;console.log('FALHA',id,ruim+' de '+NS,ex)}}
 console.log('contas',SO.length?SO.filter(i=>T[i]).length:Object.keys(T).length,'comparações',n,'falhas',fail,'erros',errs);process.exit(fail||errs.length?1:0)},300);
