# MedPrumo: testes (referência técnica)

Ler antes de rodar, criar ou mudar um teste. Comandos e tabela de cada modo: testes/README.md.

## Qual teste rodar

**Três momentos. Um teste só roda no momento dele (dono, 24/12/2026: "pra nao ficar rodando a cada mudança atoa").**

1. **Durante o trabalho (segundos):**
   - Texto, cor, espaçamento: só `node --check` e uma captura da tela mexida.
   - Conta, corte ou conduta: `python3 testes/checar.py --so ID [ID...]` (casos do `ref.js`, fórmulas do `contas.js` e o `mapa.js` só dessas ferramentas).
   - Cronômetro: `cron17.js`, uma vez, no fim da mudança. Teste mexido: só ele.
   - Não rodar aqui: `checar.py` sem opção, `antigos.py`, `telas.py`, `temas.js`, `axe.py`, segurança e offline.
2. **Fim da tarefa, antes do artefato:** nada além do momento 1. Várias mudanças juntas = um teste só, no fim.
3. **Envio, ou o dono pediu ("checa", "bug testing"): `python3 testes/checar.py --envio`**, uma vez. Soma as áreas mexidas desde o GitHub (`--ver` só mostra o que rodaria). Se passou e o app não mudou depois, não repetir.

| Mudou | Roda, além do rápido |
|---|---|
| Só texto de docs, CHANGELOG, workflow | nada |
| Conta, conduta ou texto de ferramenta | `antigos` |
| Campo, opção ou ferramenta nova | `antigos`, `telas`, `axe` |
| CSS | `telas`, `temas`, `cores`, `axe` |
| Cronômetro | `cron17`, `telas`, `axe` |
| CID-10, medicamentos, curvas | `antigos` |
| `index.html`, `sw.js` (além do hash), `pwa.js`, manifest, ícones, letras | `seguranca`, `pwatest`, `pwa2`, `telas` |
| Resto do `app.js` (funções usadas por todas) ou arquivo desconhecido | todos |
| Um teste | ele mesmo |

- `--completo` e `--tudo`: só se o dono pedir, ou `--tudo` antes de versão grande (0.X.0). Busca mexida: também `macaco.py` com semente nova. `mutacao.js`: só ao criar casos.
- Tempos de 24/12/2026, rodando juntos: rápido cerca de 40 s; completo 310 s (antigos 196, temas 186, segurança 159, cron17 107, axe 99, telas 92).
- Erro bloqueia o envio. O job "completo" do GitHub Actions roda a cada push que mexe em app ou testes e é a segunda rede (o site publica mesmo se ele falhar, por isso o teste local vem antes): conferir depois do push. Sem Playwright no ambiente, vale só o rápido + Actions.
- Ferramenta nova ou com corte mudado: 2 a 3 casos no `testes/ref.js`, um de cada lado de cada corte, com o valor da fonte (nunca copiado do app).
- Mandar o relatório (testes/relatorio.html) quando o dono pedir checagem.
- `./preparar.sh` (de dentro de testes/) só ao testar.
- Pesquisa na web só quando o fato pode ter mudado ou a conduta depende dele.
- Ao mexer em layout da tela inicial ou área segura: repetir em todas as famílias de iPhone (lista no HISTORICO, "Depois da 0.19.0 (28af094)").
- **Antes de versão grande (0.X.0):** rodar de novo a auditoria de segurança da Cloudflare (a mesma de 12/12/2026) e comparar com a linha de base (`baseline.json`, só no PC do dono, em `Downloads\medprumo-validacao-resumo`; pedir o arquivo). Achado novo ou pior que a linha de base bloqueia o envio até o dono decidir; achado que sumiu sai da linha de base.

## Detalhe de cada teste

**Só o rápido: `python3 testes/checar.py`** (~40 s: `tools/version.py` + hash do cache, bundle, audit, allpages, fuzz, numero, nenhum, dom19, dom20, termos, ref, cortes, contas, branco, relogio, fontes, lint, `limpeza.js` e `fixas.py`); **`--completo`** (~5 min: + telas, antigos, temas, cores, axe, cron17, seguranca, pwatest, pwa2); **`--tudo`** (+ `telas.py --todos` com 45 aparelhos e macaco, rodar em segundo plano); **`--seguido`** roda um teste por vez. Gera `testes/relatorio.html` e `.json` (Erro, Aviso, Limpeza; Erro bloqueia o envio; Aviso e Limpeza devem ser zero antes de enviar). Preparar com `./preparar.sh` (rodar de dentro de `testes/`).
- O `checar.py` roda `tools/version.py` no início e acusa Erro se o hash do `sw.js` não bater com os arquivos ou se um arquivo faltar na lista offline.
- **Checagens fixas (`testes/fixas.py`, Python puro, entra no rápido; FALHA vira Erro):** foco visível (regra global de `:focus-visible` com contorno; contorno desligado só com substituto, hoje `.search input` → `.search:focus-within`; anel claro na opção marcada), contraste das cores do tema nos dois temas (texto ≥ 4,5:1, borda de campo ≥ 3:1; par novo de cor entra na lista `PARES`) e service worker que só apaga caches com nome `medprumo-` (o site rictav27.github.io é de outros apps também e o Cache Storage é por origem).
- **`testes/axe.py` (no `--completo`):** axe-core (WCAG 2.0 a 2.2 A e AA + boas práticas) em todas as telas e nos dois temas, 390 px; violação vira Erro. Precisa de `testes/node_modules/axe-core` (`./preparar.sh`). Não substitui leitor de tela nem zoom 200%. Em 14/12/2026: 0 violações nas 241 telas. A checagem fixa também exige `html{scroll-padding-top}` (foco do teclado não fica atrás da barra do topo).
- **Não regravar `testes/medcalc.html` (bundle) enquanto o `checar.py` roda:** o lint lê o arquivo pela metade e acusa Erro falso.
- **Não deixar servidor local ligado nas portas dos testes** (ex.: 8766 do `seguranca.py`): dá falha falsa em "sem internet abre o app". Encerrar com `pkill -f http.server` antes do `checar.py`.
- `allpages.js`: abre todas as páginas e acusa texto inválido, falta de aviso e título, travessão e selo de pontos com letra (valor interno de `sel` aparecendo; ferramenta sem pontos usa `np`, sexto parâmetro de `sel`).
- `limpeza.js`: ícone sem uso, id inexistente em `TIPO_ESP`/`KW`, sinônimo da CID-10 que não acha código, alvo de `MED_SIN` inexistente, seletor CSS sem uso, declaração sobrescrita.
- **`telas.py`:** telas de base (celular, deitado, tablet, computador): tela inicial cabe e não vaza; todas as páginas em 11 larguras: estouro lateral, texto cortado, campo com fonte < 16 px, alvo de toque < 32 px; contraste WCAG nos dois temas; caixa alta (nota que herda o estilo do título, unidade ou símbolo deformado como µL). `--todos`: 45 aparelhos. `--fotos`: capturas em `telas_shots/` (ignorada pelo Git).
- **`antigos.py`:** roda `dom3`, `dom6` a `dom9`, `formato`, `busca` e `mapa` e compara a saída com `testes/golden/`. Só mostra o que mudou. `--aceitar` regrava a referência, só depois de conferir a mudança.
- `colors.py` (no `--completo` como `cores`): cores fora dos tokens; ignora mistura com transparência e desenhos SVG.
- `cron17.js` (no `--completo`): relógio que pula, dados corrompidos, DU, layout 320/360/390, trava de 1 s, metrônomo ao pausar, relógio -1 h, salvar ao ocultar; conduta por ritmo em 24 sequências (choque, adrenalina, amiodarona), alarmes de 2:00 e 2:10, pausa, zerar, reabrir, intervalo do metrônomo.
- `cortes.js` (no rápido): tabela inteira de pontos de NEWS2, GRACE, APACHE II, CRUSADE e LRINEC, escrita do artigo original; confere cada corte e o passo logo abaixo.
- `contas.js` (no rápido, cerca de 5 s): 43 fórmulas escritas de novo, sem olhar a do app, comparadas em sorteios com semente fixa; `node contas.js 200 7` faz mais sorteios. Fórmula nova com número contínuo ganha uma linha aqui.
- `termos.js` (no rápido): cerca de 190 termos do dia a dia que têm que achar o código da CID-10 ou o princípio ativo entre os 3 primeiros. Termo novo em `CID_SIN` ou `MED_SIN`: linha nova.
- `mapa.js` (no `antigos.py`): varre todas as ferramentas e registra em que valor o resultado muda de classe ou de pontos; compara com `golden/mapa.txt`. Diz que mudou, não se está certo.
- `mutacao.js` (à mão): troca cortes e números de propósito e mostra o que os casos do `ref.js` não percebem. Ideia do StrykerJS.
- `ref.js`: valores esperados por ferramenta (cálculo à mão ou fonte); `'^N'` exige que o resultado comece com esse número e `'>'` faz cliques em ordem; falha vira Erro. Todos os testes de lógica saem com código 1 quando acham problema.
- `dom19.js`: Dosagem contra valores calculados à mão. `dom20.js`: busca com índice pela metade ou vazio dá o mesmo resultado que o índice completo.
- `numero.js`: tabela de 43 formas de digitar (ponto e vírgula decimais, sem milhar, texto inválido) e, em todas as ferramentas, "x.y" igual a "x,y" em todo campo não inteiro; preenche com inteiro os campos de `isInt`.
- `pwa2.py` (no `--completo`): título da aba, cor da barra do sistema por tema, atualização automática, abertura com rede lenta pela cópia guardada, servidor fora do ar, relógio dos cronômetros parado fora de uso.
- `branco.js`: abre cada ferramenta vazia (não pode mostrar número), preenche tudo pelo meio do LIM e apaga um campo numérico obrigatório de cada vez; erro se aparecer NaN, "Não foi possível" ou outro número. Campo que pode ficar vazio de propósito vai na lista `PODE` com o motivo; `--avisos` lista campos que não mudaram o resultado. `relogio.js`: roda o app com o relógio de hoje e um ano à frente e compara a saída; só as ferramentas da lista `DATA` podem mudar. `fontes.js`: confere `testes/fontes_pmid.json` (PMID, DOI, autor e ano do artigo principal de 88 ferramentas) contra o `src` de cada uma e lista as fontes de `testes/fontes_revisao.json` com "revisar até" vencido (só avisa). `node fontes.js --rede` (à mão, precisa de internet) busca cada PMID no PubMed e cada DOI no Crossref; autor e ano diferentes = link para outro artigo. Ao trocar a fonte de uma ferramenta, atualizar a linha dela nos dois arquivos. Também confere que toda ferramenta tem linha em `testes/fontes_registro.json` (faltar = erro); `node fontes.js --fila` lista o que falta conferir (docs/fontes.md). Ideias do sophiewell.com (MIT).
- **Testes extras do envio (mexeu em Dosagem, busca, service worker, atualização automática ou cronômetro):** Dosagem → `dom19.js` (já no rápido) e `antigos.py`; busca → `dom20.js` (já no rápido), `antigos.py` e `macaco.py` com sementes novas; service worker e atualização → `seguranca.py`, `pwatest.py`, `pwa2.py`; cronômetro → `cron17.js`.
- **Só à mão (fora do `checar.py`):** `fmtaudit.py`, `dump.js` (exporta o texto de todas as ferramentas em `testes/rev/`), `medchk.js`, `macaco.py [ações] [semente]` (vale rodar com sementes novas antes de versão grande), **`anticon.py`** (Escolha da anticoncepção contra a tabela da MEC 6; rodar ao mexer na ferramenta) e **`anticon_ordem.py [semente]`** (ordem aleatória e troca de idade no meio contra preenchimento limpo).
- **Revisão geral de resultados (scripts não guardados):** jsdom ou Playwright abre cada ferramenta, preenche (2 cenários; 40 preenchimentos aleatórios; ou mínimo, meio e máximo do LIM com a primeira, a do meio e a última opção), lê `#out` e procura NaN, ponto decimal, "1 pontos", nota sem ponto, hífen no lugar do sinal de menos, etiqueta repetida e valor do LIM recusado. Teclado: digitar "a1b 2,5c%e", "-3", "1.200" e colar "70kg" em todos os campos visíveis. Vale repetir ao criar muitas ferramentas. Demora ~4 min por semente, rodar em segundo plano.
- **Teste de uma ferramenta no navegador:** carregar `testes/medcalc.html#id` no Playwright, preencher por `evaluate` (valor com vírgula + evento `input`) e ler `#res` ou `.result`.
- **Auditorias à mão (scripts não guardados):** axe-core (npm, injetado com Playwright e `bypass_csp=True`) em todas as rotas nos dois temas; Lighthouse (`npx lighthouse` com `CHROME_PATH=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome` e `--chrome-flags="--headless=new --no-sandbox"`); downloads da primeira visita com servidor que registra 200/304 e perfil limpo (`launch_persistent_context`).
- **Emulação de aparelho:** `p.devices['Pixel 7']`, `'Galaxy S9+'`, `'iPhone 13'`, `'iPad (gen 7)'` no Playwright (Chromium; não é Samsung Internet nem Safari). Toque com `page.tap`; rotação trocando o viewport. Área segura: trocar `env(safe-area-inset-*)` por valor fixo via `page.route` no CSS, com `service_workers='block'` e o handler criado por função que devolve o handler.
- Outros: `seguranca.py` (CSP, dados salvos maliciosos ou corrompidos, service worker sem internet e instalação com `cache:'no-cache'`, nenhuma requisição externa além do contador, 3 fontes locais), `pwatest.py` (offline), `temas.js` (layout igual entre temas; `node temas.js <caminho absoluto do medcalc.html> shoot.py`, segundo argumento obrigatório), ESLint 10 (`testes/eslint.config.js`; lint inclui `pwa.js` e barra lookbehind).
- **`velocidade.py` (no Actions, job `completo`, depois do `checar.py --completo`; fora do `checar.py` para não dividir a CPU; só avisa):** Chromium em celular de 390 px, CPU 4x mais lenta, redes 4G lento e 3G, servidor local com gzip e cache de 10 min como o GitHub Pages. Mede primeira pintura, tela inicial pronta (campo de busca) e KB baixados até ela, na primeira visita e na segunda (app guardado). Tabela no resumo da execução do Actions. Aviso se a primeira visita baixar mais que `LIMITE_KB` (340 KB; 297 KB em 18/12/2026). Limites de tempo: definir com os números da primeira execução.
- **Safari do iPhone no Actions (workflow `safari.yml`; só roda quando mudam index.html, manifest, sw.js, assets/ ou o próprio teste, mais à mão; execução antiga na fila é cancelada):** o job `webkit` (Linux) roda `testes/safari.py` (Playwright WebKit em iPhone pequeno e grande, todas as rotas nos dois temas: erro de JavaScript, vazamento lateral, campo com fonte < 16 px; fotos no artefato `safari-webkit`). **Workflow `simulador.yml` (macOS; só com mudança visual: CSS, index.html, ícones, fontes, viewport.js, pwa.js; HTML novo no app.js: rodar à mão com `gh workflow run simulador.yml`):** abre o app no Safari do Simulador de iOS do Xcode (iPhone mais novo, claro e escuro) e guarda fotos no artefato `safari-simulador`. Conferir as fotos depois do push. Cancelado aos 15 min com "job was not acquired" = GitHub sem vaga de macOS, não é erro do app: rodar de novo. Não testa chave de silêncio, tela bloqueada nem app instalado.
- **Safari (WebKitGTK):** Playwright WebKit não baixa aqui (o proxy bloqueia). O que funcionou: `apt-get install -y webkit2gtk-driver xvfb` e `pip install --break-system-packages selenium`; script com `webdriver.WebKitGTK` (Options com `binary_location=/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser` e argumento `--automation`), rodado com `xvfb-run -a`. Não é o Safari do iPhone. A janela do MiniBrowser tem largura mínima de 447 px: para simular iPhone, abrir a página num `<iframe>` do tamanho do aparelho, servido por `python3 -m http.server`. Não está no `checar.py`.
- Limite: Safari do iPhone real e Samsung Internet não rodam no ambiente. Firefox também não baixa. O PC do dono (Windows) não muda isso: só a pasta Downloads fica ligada, sem teste em navegador de lá.
- `set_offline` do Playwright não vale para o service worker: parar o servidor local.
- Rota de ferramenta é `index.html#id`. O ambiente não alcança fonts.googleapis.com nem o site publicado (proxy 403). `gh api` para repos/…/pages também dá 403; usar `gh api repos/RicTav27/medprumo`. `gh run list` funciona para Actions e Pages.
- **Node + Playwright:** os testes em Node pegam o Chromium por `testes/navegador.js`, que usa o navegador instalado quando a versão pedida pelo pacote não existe (era a causa de `temas` e `cron17` falharem só no ambiente do Claude). Teste novo em Node: `require('./navegador')`, não `require('playwright')`.
- Playwright: clicar em caixa de marcar e opções de `sel` pelo texto (ou `[data-for=ID][data-v=_x]`); botões `segd` por `#ID [data-v=x]`; relógio falso: `runFor` antes de ler contadores. Texto dentro de `details` fechado: abrir (`d.open=true`) antes de ler. `page.evaluate`/`wait_for_function` com string falham pela CSP (sem `unsafe-eval`): usar `bypass_csp=True` ou função.
- Revisão ortográfica: pyspellchecker (pt) + varredura de grafias pré-AO em app.js, cid10.js e medicamentos.js.
- Pasta testes/ não entra no cache do app.
