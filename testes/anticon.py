# Confere a ferramenta anticon contra a tabela 5.12 da MEC 6 (categoria de início), transcrita de novo do PDF
from playwright.sync_api import sync_playwright
import os
U='file://'+os.path.join(os.path.dirname(os.path.abspath(__file__)),'medcalc.html')+'#anticon'
COL={'Anticoncepcional oral combinado':0,'Adesivo ou anel vaginal combinado':0,'Injetável combinado mensal':1,'Progestágeno isolado oral':2,'Injetável trimestral (AMPD)':3,'Implante de etonogestrel':4,'DIU de cobre':5,'SIU-LNG':6}
X='3 ou 4'
# idade 25 (sem efeito de idade); ordem COC/P/CVR, CIC, POP, AMPD, implante, DIU-Cu, SIU-LNG
EXP={'acnu':[1,1,1,1,1,2,2],'acob':[2,2,1,1,1,1,1],'act1':[2,2,1,1,1,1,1],'act2':[2,2,1,1,1,1,1],
'acmf':[X,X,2,3,2,1,2],'ach1':[3,3,1,2,1,1,1],'ach2':[3,3,1,2,1,1,1],'ach3':[4,4,2,3,2,1,2],'acvd':[4,4,2,3,2,1,2],'achg':[2,2,1,1,1,1,1],
'actv':[4,4,2,2,2,1,2],'acta':[4,4,3,3,3,1,3],'actf':[2,2,1,1,1,1,1],'acci':[4,4,2,2,2,1,2],'actm':[4,4,2,2,2,1,2],'acts':[2,2,1,1,1,1,1],
'aciq':[4,4,2,3,2,1,2],'acav':[4,4,2,3,2,1,2],'acdl':[2,2,2,2,2,1,2],'acvn':[2,2,1,1,1,1,1],'acvv':[4,4,1,1,1,2,2],
'acms':[2,2,1,2,2,1,2],'acma':[4,4,2,2,2,1,2],'acle':[4,4,3,3,3,1,3],
'acd1':[2,2,2,2,2,1,2],'acd2':[X,X,2,3,2,1,2],'acvb':[3,2,2,2,2,1,2],'accl':[3,2,2,2,2,1,2],'achp':[X,3,1,1,1,1,1],'acci2':[4,3,3,3,3,1,3],'acad':[4,3,3,3,3,1,3],'achc':[4,X,3,3,3,1,3],'acfc':[2,2,1,1,1,2,1],'acfe':[1,1,1,1,1,2,1],
'acm1':[4,4,4,4,4,1,4],'acm2':[3,3,3,3,3,1,3],'acm3':[2,2,2,2,2,1,2],'acsg':[2,2,2,3,3,4,4],'acsi':[1,1,2,2,2,2,1],'acen':[1,1,1,1,1,2,1],'acdm':[1,1,1,1,1,2,1],'acni':[2,2,1,2,2,1,2],'accc':[2,2,1,2,2,4,4],'acce':[1,1,1,1,1,4,4],'acco':[1,1,1,1,1,3,3],'acmi':[1,1,1,1,1,4,4],'acdi':[1,1,1,1,1,4,4],'acis':[1,1,1,1,1,4,4],'actp':[1,1,1,1,1,4,4],'acdt':[1,1,1,1,1,3,3],'acdu':[1,1,1,1,1,4,4],
'achv':[1,1,1,1,1,2,2],'achw':[1,1,1,1,1,3,3],'acef':[2,2,2,1,2,2,2],'acac':[3,2,3,1,2,1,1],'aclt':[3,3,1,1,1,1,1],'acrf':[3,2,3,1,2,1,1]}
def go(pg,age='25',seg=(),chk=(),fill=()):
    pg.goto('about:blank');pg.goto(U);pg.wait_for_selector('#acut')
    base=[('acut','s'),('acdg','m'),('acpp','n')]
    d=dict(base);d.update(dict(seg))
    for i,v in d.items():
        if i=='acpp' or i=='acpt' or i=='acab':continue
        pg.click(f'#{i} [data-v="{v}"]')
    for i in ('acpp','acpt','acab'):
        if i in d:pg.click(f'#{i} [data-v="{d[i]}"]')
    pg.fill('#acid',age)
    for i,v in fill:pg.fill('#'+i,v)
    for c in chk:pg.check('#'+c)
    pg.wait_for_timeout(60)
    rows=pg.eval_on_selector_all('#out .rows div',"e=>e.map(d=>[d.querySelector('span').firstChild.textContent,d.querySelector('b').textContent])")
    cat={}
    for n,v in rows:
        nm=n.split(' (falha')[0]
        if nm in COL:
            c=v.split(':')[0].replace('Categoria ','')
            cat.setdefault(COL[nm],set()).add(c)
    return cat,rows,pg.inner_text('#out .pill') if pg.query_selector('#out .pill') else ''
def cmp(cat,exp):
    bad=[]
    for i,e in enumerate(exp):
        got=cat.get(i,set())
        if got!={str(e)}:bad.append((i,str(e),got))
    return bad
F=0
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844});E=[];pg.on('pageerror',lambda e:E.append(str(e)))
    c,_,_=go(pg);bd=cmp(c,[1]*7);print('basal 25 anos',bd or 'ok');F+=len(bd)
    for k,v in EXP.items():
        c,_,_=go(pg,chk=[k]);bd=cmp(c,v)
        if bd:print('FALHA',k,bd);F+=1
    # idade
    for age,exp in [('15',[1,1,1,2,1,2,2]),('19',[1,1,1,1,1,2,2]),('20',[1]*7),('39',[1]*7),('40',[2,2,1,1,1,1,1]),('45',[2,2,1,1,1,1,1]),('46',[2,2,1,2,1,1,1])]:
        c,_,_=go(pg,age=age);bd=cmp(c,exp)
        if bd:print('FALHA idade',age,bd);F+=1
    # dependentes da idade
    for age,k,exp in [('35','act1',[3,2,1,1,1,1,1]),('35','act2',[4,3,1,1,1,1,1]),('34','act2',[2,2,1,1,1,1,1]),('35','acms',[3,3,1,2,2,1,2]),('16','acob',[2,2,1,2,1,2,2])]:
        c,_,_=go(pg,age=age,chk=[k]);bd=cmp(c,exp)
        if bd:print('FALHA',age,k,bd);F+=1
    # puerpério: lactante
    for t,exp in [('48',[4,4,2,2,2,1,2]),('21',[4,4,2,2,2,3,3]),('28',[4,4,2,2,2,3,3]),('42',[4,4,2,2,2,1,1]),('6m',[3,3,1,1,1,1,1]),('m',[2,2,1,1,1,1,1])]:
        c,_,_=go(pg,seg=[('acpp','a'),('acpt',t)]);bd=cmp(c,exp)
        if bd:print('FALHA lactante',t,bd);F+=1
    # não lactante, sem e com fator de risco de TEV
    for t,e0,e1 in [('48',[3,3,1,1,1,1,1],[4,4,1,1,1,1,1]),('21',[3,3,1,1,1,3,3],[4,4,1,1,1,3,3]),('28',[2,2,1,1,1,3,3],[3,3,1,1,1,3,3]),('42',[2,2,1,1,1,1,1],[3,3,1,1,1,1,1]),('6m',[1]*7,[1]*7)]:
        for rv,exp in ((0,e0),(1,e1)):
            c,_,_=go(pg,seg=[('acpp','s'),('acpt',t)],chk=['acrv'] if rv and t!='6m' else []);bd=cmp(c,exp)
            if bd:print('FALHA não lactante',t,'TEV' if rv else '',bd);F+=1
    c,_,_=go(pg,seg=[('acpp','s'),('acpt','m')],chk=['acsp']);bd=cmp(c,[1,1,1,1,1,4,4]);F+=bool(bd);bd and print('FALHA sepse',bd)
    for ab,exp in [('1',[1]*7),('2',[1,1,1,1,1,2,2]),('s',[1,1,1,1,1,4,4])]:
        c,_,_=go(pg,seg=[('acpp','ab'),('acab',ab)]);bd=cmp(c,exp)
        if bd:print('FALHA aborto',ab,bd);F+=1
    # combinação: vale a pior
    c,_,_=go(pg,chk=['acma','acsg']);bd=cmp(c,[4,4,2,3,3,4,4]);F+=bool(bd);bd and print('FALHA combinação',bd)
    # lei da laqueadura
    for age,fi,ok in [('20','',False),('21','',True),('19','2',True),('19','1',False),('17','2',False)]:
        _,rows,pill=go(pg,age=age,seg=[('acdg','x')],fill=[('acfi',fi)] if fi else ())
        r=[v for n,v in rows if n.startswith('Laqueadura')][0];got=r.startswith('Permitida')
        if got!=ok:print('FALHA lei',age,fi,r);F+=1
    # primeira escolha
    for seg,chk,esp in [([],[],'Implante'),([('acpf','p')],[],'Progestágeno isolado oral'),([('acpf','p')],['acma'],'Progestágeno isolado oral'),([('achm','s')],[],'DIU de cobre'),([('acpf','i'),('acdg','b')],[],'Injetável combinado mensal'),([],['acm1','acmi'],'Apenas método'),([('achm','s')],['acdi'],'Apenas método'),([],['acm1','acdi'],'Apenas método')]:
        _,_,pill=go(pg,seg=seg,chk=chk)
        if esp.lower() not in pill.lower():print('FALHA escolha',seg,chk,pill);F+=1
    # sem útero
    pg.goto('about:blank');pg.goto(U);pg.wait_for_selector('#acut');pg.click('#acut [data-v="n"]');pg.click('#acdg [data-v="x"]');pg.fill('#acid','30');pg.wait_for_timeout(60)
    t=pg.inner_text('#out');F+=('Vasectomia' not in t);print('sem útero ok' if 'Vasectomia' in t else 'FALHA sem útero')
    print('Erros JS',E);print('TOTAL DE FALHAS',F+len(E))
