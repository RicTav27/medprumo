"""Gera docs/img/telas.webp, a imagem das telas do README. Rodar na raiz: python3 tools/gen_telas.py (precisa de playwright e pillow)."""
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
import http.server,threading,os
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('dist',exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',8932),H);threading.Thread(target=sv.serve_forever,daemon=True).start()
U='http://127.0.0.1:8932/index.html'  # servidor local, só enquanto o script roda
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':800},device_scale_factor=2,service_workers='block',locale='pt-BR',has_touch=True,is_mobile=True)
    c.route('**/*goatcounter*',lambda r:r.abort());q=c.new_page()
    def shot(n):
        q.evaluate("document.activeElement&&document.activeElement.blur()");q.wait_for_timeout(400);q.screenshot(path=f'dist/t_{n}.png')
    q.goto(U);q.wait_for_timeout(1500);shot('home')
    q.goto(U+'#gaso');q.wait_for_timeout(600)
    ids=q.eval_on_selector_all('#app input.num','e=>e.map(x=>x.id)');print(ids)
    for i,v in zip(ids,['7,25','28','12','140','100']):q.fill('#'+i,v)
    q.wait_for_timeout(400);print(q.inner_text('#out')[:400])
    q.evaluate("scrollTo(0,document.querySelector('#out').getBoundingClientRect().top+scrollY-330)");shot('gaso')
    q.goto(U);q.wait_for_timeout(500);q.fill('#app input','losartana');q.wait_for_timeout(700);shot('busca')
    q.goto(U);q.wait_for_timeout(500);q.click('[aria-label="Trocar tema"]');q.wait_for_timeout(300);q.goto(U+'#cron');q.wait_for_timeout(500)
    q.click('text=RCP');q.wait_for_timeout(500);shot('rcp')
    b.close()
W,Hh,R,G=390,800,34,46;S=2
L=['home','gaso','busca','rcp'];im=Image.new('RGBA',((W+4)*4*S//1+G*3,(Hh+4)*S),(0,0,0,0))
for i,n in enumerate(L):
    s=Image.open(f'dist/t_{n}.png').convert('RGBA');f=Image.new('RGBA',(W*S+8,Hh*S+8),(0,0,0,0))
    m=Image.new('L',f.size,0);ImageDraw.Draw(m).rounded_rectangle((0,0,f.width-1,f.height-1),R*S+4,fill=255);f.paste((138,148,166,255),(0,0),m)
    m=Image.new('L',s.size,0);ImageDraw.Draw(m).rounded_rectangle((0,0,s.width-1,s.height-1),R*S,fill=255);f.paste(s,(4,4),m)
    im.paste(f,(i*(W*S+8+G),0))
im=im.crop(im.getbbox());im=im.resize((1800,round(im.height*1800/im.width)),Image.LANCZOS)
im.save('docs/img/telas.webp',quality=88,method=6);print(im.size,os.path.getsize('docs/img/telas.webp'))
