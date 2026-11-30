# Ordem e troca de valores no meio: estado final igual => resultado igual ao de um preenchimento limpo
import random,sys
from playwright.sync_api import sync_playwright
import os
U='file://'+os.path.join(os.path.dirname(os.path.abspath(__file__)),'medcalc.html')+'#anticon'
SEG={'acut':['s','n'],'acdg':['b','m','x'],'acpf':['x','l','i','p','r'],'achm':['c','s'],'acpp':['n','a','s','ab'],'acpt':['48','21','28','42','6m','m'],'acab':['1','2','s']}
SNAP="""()=>{const r={seg:{},f:{},c:[]};document.querySelectorAll('#app .seg[id]').forEach(s=>{const b=s.querySelector('[aria-pressed="true"]');r.seg[s.id]=b?b.dataset.v:null});
['acid','acfi'].forEach(i=>r.f[i]=document.getElementById(i).value);document.querySelectorAll('#app input[type=checkbox]').forEach(c=>{if(c.checked)r.c.push(c.id)});return r}"""
def vis(pg,sel):return pg.is_visible(sel)
def act(pg,rnd):
    k=rnd.random()
    if k<0.35:
        i=rnd.choice(list(SEG));v=rnd.choice(SEG[i]);s=f'#{i} [data-v="{v}"]'
        if vis(pg,s):pg.click(s)
    elif k<0.55:pg.fill('#acid',str(rnd.choice([12,16,17,18,19,20,21,25,34,35,39,40,45,46,50,'',rnd.randint(10,60)])))
    elif k<0.62:
        if vis(pg,'#acfi'):pg.fill('#acfi',rnd.choice(['','0','1','2','3']))
    else:
        ids=pg.eval_on_selector_all('#app input[type=checkbox]','e=>e.map(x=>x.id)');i=rnd.choice(ids)
        if vis(pg,'#'+i):pg.click('#'+i)
def apply(pg,st):
    pg.goto('about:blank');pg.goto(U);pg.wait_for_selector('#acut')
    for i in ['acut','acdg','acpf','achm','acpp','acpt','acab']:
        v=st['seg'].get(i);cur=pg.eval_on_selector(f'#{i}','s=>s.querySelector("[aria-pressed=true]")?.dataset.v||null')
        if v and v!=cur:pg.eval_on_selector(f'#{i} [data-v="{v}"]','b=>b.click()')
        if not v and cur:pg.eval_on_selector(f'#{i} [data-v="{cur}"]','b=>b.click()')
    for i,v in st['f'].items():pg.eval_on_selector('#'+i,'(e,v)=>{e.value=v;e.dispatchEvent(new Event("input",{bubbles:true}))}',v)
    for c in st['c']:pg.eval_on_selector('#'+c,'e=>e.click()')
    pg.wait_for_timeout(40)
OUT='()=>document.getElementById("out").innerText'
seed=int(sys.argv[1]) if len(sys.argv)>1 else 1;N=int(sys.argv[2]) if len(sys.argv)>2 else 60
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844});E=[];pg.on('pageerror',lambda e:E.append(str(e)))
    rnd=random.Random(seed);F=0;sem=0;from collections import Counter;C=Counter()
    for n in range(N):
        pg.goto('about:blank');pg.goto(U);pg.wait_for_selector('#acut')
        for i,v in [('acut','s'),('acdg',rnd.choice(SEG['acdg'])),('acpp',rnd.choice(SEG['acpp']))]:pg.click(f'#{i} [data-v="{v}"]')
        if vis(pg,'#acpt'):pg.click(f'#acpt [data-v="{rnd.choice(SEG["acpt"])}"]')
        if vis(pg,'#acab'):pg.click(f'#acab [data-v="{rnd.choice(SEG["acab"])}"]')
        pg.fill('#acid',str(rnd.randint(14,55)))
        for _ in range(rnd.randint(8,40)):act(pg,rnd)
        if rnd.random()<0.8 and pg.input_value('#acid')=='':pg.fill('#acid',str(rnd.randint(14,55)))
        if rnd.random()<0.8:
            for i in ('acpt','acab'):
                if vis(pg,'#'+i) and pg.eval_on_selector('#'+i,'s=>!s.querySelector("[aria-pressed=true]")'):pg.click(f'#{i} [data-v="{rnd.choice(SEG[i])}"]')
        pg.wait_for_timeout(40);o1=pg.evaluate(OUT);st=pg.evaluate(SNAP)
        C[o1.split(chr(10))[0][:40]]+=1
        apply(pg,st);o2=pg.evaluate(OUT);st2=pg.evaluate(SNAP)
        if st2!=st:print('estado não reproduzido',n);sem+=1;continue
        if o1!=o2:
            F+=1;print('DIFERENTE',n,st);print('  seq :',o1[:200].replace('\n',' | '));print('  limpo:',o2[:200].replace('\n',' | '))
        if any(x in o1 for x in ('NaN','undefined','null')):F+=1;print('TEXTO RUIM',n,o1[:120])
    print(C.most_common(12));print('casos',N,'diferenças',F,'não reproduzidos',sem,'erros JS',E)
