"""Velocidade em celular com rede lenta: primeira visita (perfil limpo) e segunda visita (app guardado pelo service worker).
Chromium em tamanho de celular, CPU 4x mais lenta e dois perfis de rede (4G lento e 3G). Servidor local com gzip e
Cache-Control de 10 min, como o GitHub Pages.
Mede: primeira pintura (FCP), tela inicial pronta (campo de busca na tela) e KB que a página baixou até ficar pronta
(Resource Timing da própria página; o service worker baixa o app de novo em paralelo e isso não entra).
Só avisa: linhas 'AVISO ...' (e anotação no Actions); sai com código 1 só se a tela inicial não abrir ou houver erro de JavaScript.
Uso: python3 velocidade.py
Fora do checar.py de propósito: rodando junto com outros testes, a CPU dividida muda o tempo medido."""
import gzip, http.server, io, os, shutil, sys, tempfile, threading
from playwright.sync_api import sync_playwright

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
tmp = tempfile.mkdtemp()
for f in ['index.html', 'manifest.webmanifest', 'sw.js']:
    shutil.copy(os.path.join(R, f), tmp)
shutil.copytree(os.path.join(R, 'assets'), os.path.join(tmp, 'assets'))

# Limite de KB baixados até a tela inicial (compactados). 18/12/2026: ~297 KB (app.js ~214 KB, fontes ~65 KB, CSS ~15 KB).
# Aviso com ~15% a mais. Limites de tempo: definir depois da primeira execução no Actions, com os números dela.
LIMITE_KB = 340
# Perfis de rede (ida e volta em ms, download e upload em kbit/s), perto dos perfis "Slow 4G" e "3G" do DevTools do Chrome
REDES = [('4G lento', 562.5, 1440, 675), ('3G', 2000, 400, 400)]
CPU = 4
TEXTO = ('.html', '.js', '.css', '.webmanifest', '.svg', '.txt', '.json')


class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=tmp, **k)

    def end_headers(self):
        self.send_header('Cache-Control', 'max-age=600')
        super().end_headers()

    def do_GET(self):
        caminho = self.translate_path(self.path)
        if os.path.isdir(caminho):
            caminho = os.path.join(caminho, 'index.html')
        if caminho.endswith(TEXTO) and os.path.isfile(caminho) and 'gzip' in self.headers.get('Accept-Encoding', ''):
            corpo = gzip.compress(open(caminho, 'rb').read(), 6)
            self.send_response(200)
            self.send_header('Content-Type', self.guess_type(caminho))
            self.send_header('Content-Encoding', 'gzip')
            self.send_header('Content-Length', str(len(corpo)))
            self.end_headers()
            try:
                self.wfile.write(corpo)
            except (BrokenPipeError, ConnectionResetError):
                pass
            return
        try:
            super().do_GET()
        except (BrokenPipeError, ConnectionResetError):
            pass

    def log_message(self, *a):
        pass


srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H)
threading.Thread(target=srv.serve_forever, daemon=True).start()
U = f'http://127.0.0.1:{srv.server_address[1]}/'
falhas, avisos, linhas = 0, [], []
FCP = "(performance.getEntriesByName('first-contentful-paint')[0]||{}).startTime||0"
# Bytes que a própria página recebeu (cabeçalho + corpo compactado); resposta do service worker ou do cache conta 0
BYTES = "performance.getEntriesByType('navigation').concat(performance.getEntriesByType('resource')).reduce((s,e)=>s+(e.transferSize||0),0)"


def mede(pg):
    """Espera a tela inicial (campo de busca) e devolve (FCP em ms, pronta em ms, KB baixados até ficar pronta)."""
    pg.wait_for_selector('#q', timeout=90000)
    pronta = pg.evaluate('performance.now()')
    kb = pg.evaluate(BYTES) / 1024
    pg.wait_for_function(f'({FCP})>0', timeout=30000)
    return pg.evaluate(FCP), pronta, kb


try:
    with sync_playwright() as p:
        b = p.chromium.launch()
        for nome, rtt, down, up in REDES:
            ctx = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=3, is_mobile=True, has_touch=True, bypass_csp=True)
            pg = ctx.new_page()
            errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            cdp = ctx.new_cdp_session(pg)
            cdp.send('Network.enable')
            cdp.send('Network.emulateNetworkConditions', {'offline': False, 'latency': rtt,
                     'downloadThroughput': down * 1000 / 8, 'uploadThroughput': up * 1000 / 8})
            cdp.send('Emulation.setCPUThrottlingRate', {'rate': CPU})
            pg.goto(U, wait_until='commit', timeout=90000)
            fcp, pronta, kb = mede(pg)
            linhas.append((nome, 'primeira visita', fcp, pronta, kb))
            # segunda visita: espera o service worker guardar o app e recarrega
            pg.wait_for_function('navigator.serviceWorker.controller', timeout=120000)
            pg.reload(wait_until='commit', timeout=90000)
            fcp2, pronta2, kb2 = mede(pg)
            linhas.append((nome, 'segunda visita', fcp2, pronta2, kb2))
            if errs:
                falhas += 1
                print(f'FALHA erro de JavaScript ({nome}): {errs[0][:300]}', flush=True)
            if kb > LIMITE_KB:
                avisos.append(f'{nome}: {kb:.0f} KB baixados até a tela inicial na primeira visita (limite {LIMITE_KB} KB)')
            ctx.close()
        b.close()
except Exception as e:  # noqa
    falhas += 1
    print(f'FALHA {type(e).__name__}: {str(e)[:400]}', flush=True)
finally:
    srv.shutdown()
    shutil.rmtree(tmp, ignore_errors=True)

tab = io.StringIO()
tab.write(f'### Velocidade em celular (CPU {CPU}x mais lenta)\n\n| Rede | Visita | Primeira pintura | Tela inicial pronta | Baixado até a tela |\n|---|---|---|---|---|\n')
for nome, visita, fcp, pronta, kb in linhas:
    tab.write(f'| {nome} | {visita} | {fcp / 1000:.1f} s | {pronta / 1000:.1f} s | {kb:.0f} KB |\n')
print(tab.getvalue(), flush=True)
for a in avisos:
    print('AVISO ' + a, flush=True)
    print(f'::warning title=Velocidade::{a}', flush=True)
if os.environ.get('GITHUB_STEP_SUMMARY'):
    with open(os.environ['GITHUB_STEP_SUMMARY'], 'a', encoding='utf-8') as s:
        s.write(tab.getvalue() + ''.join(f'\n- Aviso: {a}' for a in avisos) + '\n')
print(f'falhas: {falhas}', flush=True)
sys.exit(1 if falhas else 0)
