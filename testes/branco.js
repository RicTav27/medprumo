// Campo em branco: um campo obrigatório vazio nunca pode virar zero no resultado.
// Para cada ferramenta: preenche tudo com valores do meio do LIM (como o fuzz.js, modo 2), guarda o resultado,
// apaga um campo numérico obrigatório de cada vez e confere a saída. Também abre cada ferramenta sem nada.
// Ideia do teste "one blank field" do sophiewell.com (MIT, Copyright (c) 2026 Clay Good); código escrito para o MedPrumo.
// Uso: node branco.js [--avisos]   (de dentro de testes/, depois de ./preparar.sh)
// Aviso = o campo apagado não mudou o resultado (em geral é um dado alternativo, como o outro braço no ITB). Só lista com --avisos.
const {JSDOM}=require('jsdom');const fs=require('fs');
const dom=new JSDOM('<!doctype html><body>'+fs.readFileSync('medcalc.html','utf8')+'</body>',{runScripts:'dangerously',url:'https://x.test/'});
const w=dom.window;w.scrollTo=()=>{};w.matchMedia=()=>({matches:false});w.requestAnimationFrame=f=>f();const errs=[];w.addEventListener('error',e=>errs.push(e.message));
/* Campos que podem ficar vazios de propósito: id da ferramenta → ids dos campos (e o motivo). Conferir antes de somar. */
const PODE={
 ag:['alb'],                                   // albumina só corrige o AG; sem ela mostra o AG medido
 idcor:['icd'],                                // dias da IG: vazio vale 0 dias
 pf:['pfp'],                                   // sem PaO₂ mostra a S/F (SpO₂/FiO₂)
 phoenix:['pxp','pxl','pxs','pxf','pxm'],      // a própria ferramenta diz "Dado ausente vale 0", como no escore original
 ila:['il1','il2','il3','il4'],                // aceita os 4 quadrantes ou o maior bolsão
 saps3:['s3g','s3hr','s3tp','s3cr','s3b','s3w','s3ph','s3sb','s3p'] // campo vazio conta como normal, como na ficha oficial (a tela avisa)
};
const ev=(el,t)=>el.dispatchEvent(new w.Event(t));
setTimeout(()=>{const d=w.document,T=w.eval('TOOLS').map(t=>t.id),LIM=w.eval('LIM'),o=()=>d.getElementById('out');
 const txt=()=>o().textContent.replace(/\s+/g,' ').trim(),big=()=>{const b=o().querySelector('.big');return b?b.textContent.replace(/\s+/g,' ').trim():''};
 const bad=[],aviso=[];let campos=0;
 for(const id of T){w.location.hash='#'+id;w.eval('route()');const a=d.getElementById('app');
  /* 1. Ferramenta aberta sem nada: só pode pedir dados */
  if(big())bad.push(id+': abre com resultado sem nada preenchido ('+txt().slice(0,60)+')');
  /* 2. Tudo preenchido (meio do limite, primeira opção) */
  a.querySelectorAll('.seg').forEach(s=>{const b=s.querySelectorAll('button');if(b.length)b[0].click()});
  a.querySelectorAll('.po').forEach(po=>{const b=po.querySelectorAll('button');if(b.length)b[Math.floor(b.length/2)].click()});
  a.querySelectorAll('fieldset').forEach(f=>{const r=f.querySelectorAll('input[type=radio]');if(r.length){r[0].checked=true;ev(r[0],'change')}});
  const nums=[...a.querySelectorAll('input.num')];
  nums.forEach(i=>{const L=LIM[i.id]||[0,100];i.value=String(+((L[0]+L[1])/2).toFixed(2)).replace('.',',');ev(i,'input')});
  const cheio=big();if(!cheio)continue;
  /* 3. Um campo obrigatório vazio de cada vez */
  for(const i of nums){if(i.closest('[hidden]'))continue;const lab=(i.closest('label')?.textContent||'');if(/\[opcional\]/i.test(lab))continue;
   if((PODE[id]||[]).includes(i.id))continue;campos++;
   const v=i.value;i.value='';ev(i,'input');const t=txt(),b=big();
   if(/NaN|undefined|Infinity|Não foi possível/.test(t))bad.push(id+' sem '+i.id+': '+t.slice(0,80));
   else if(b&&b!==cheio)bad.push(id+' sem '+i.id+': calculou outro número ('+cheio+' → '+b+')');
   else if(b)aviso.push(id+' sem '+i.id+': o resultado não mudou ('+b+')');
   i.value=v;ev(i,'input')}}
 console.log('ferramentas',T.length,'campos testados',campos,'problemas',bad.length,'avisos',aviso.length);
 bad.forEach(x=>console.log('  ERRO',x));if(process.argv.includes('--avisos'))aviso.forEach(x=>console.log('  aviso',x));console.log('erros',errs);
 process.exit(bad.length||errs.length?1:0)},300);
