# MedPrumo: código, texto e visual (referência técnica)

Ler antes de mudar código, texto ou visual do app (app.js, app.css, index.html, dados, sw.js, pwa.js). Tarefa só de documentação, fonte, envio ou teste não precisa.

---

## Padrões de texto e visual do app

- Ortografia pelo Acordo Ortográfico de 1990. Datas DD/MM/AAAA.
- Decimal com vírgula; milhar com ponto (4.090/µL). Espaço entre número e unidade e depois de ≥, ≤, <, > (o app junta com espaço inquebrável).
- Na digitação, ponto e vírgula são decimais, sem ponto de milhar ("1.500" = 1,5).
- Sem travessão (—) no texto do app. Meia-risca (–) só em intervalo, sem espaço ("10–20 mg"); entre duas ideias, nenhum traço: vírgula, dois-pontos ou ponto. Hífen só em palavra composta. Sinal de menos (−) nos números. Texto oficial (CID-10, CMED) e questionário validado ficam como a fonte.
- Título dentro da ferramenta (rótulo de campo, título de escolha e de grupo, "Cálculo e interpretação"): Barlow Condensed 700 maiúsculo, espaçamento .05em, cor do texto; título de grupo fora e acima da caixa (8px), rótulo a 4px do campo ou dos botões, 29px acima do título de grupo. "[opcional]" em Barlow 700 minúsculo, na cor do rótulo (classe `.opc`, gerada por `unitLab` e `radios`). Botões de escolha (`.seg`) com a mesma borda, tamanho de letra e altura do campo de texto. Etapa do formulário (`.sec`) um nível acima. Os símbolos que Atkinson e Barlow não têm (₀ a ₄, ⁺ ⁻, α β κ τ, →, ↑) vêm de "MedPrumo Símbolos" (texto) e "MedPrumo Símbolos Título" (títulos), no fim das pilhas `--body` e `--display`. São gerados por `python3 tools/simbolos.py`: números e sinais saem da própria Atkinson ou Barlow; gregas e setas, da Inter (tools/fontes/), no tamanho da fonte que acompanham. Símbolo novo: acrescentar lá. Letra grega e µ não entram em texto com maiúsculas do CSS: β vira "B" e µg vira "MG" (usar mcg).
- Rótulos começam com maiúscula. Etiqueta do resultado sem ponto final; notas do resultado terminam com ponto.
- Rótulo opcional: "Nome (unidade) [opcional]". Medida em duas partes: grupo com título + "Anos"/"Meses" ou "Semanas"/"Dias", nunca "Nome: parte".
- Descrição curta (sub) da ferramenta na barra do topo, sem ponto final.
- "Cálculo e interpretação" / "Pontuação e interpretação": uma frase por linha; ordem cálculo → faixas → conduta → limites, notas de fonte por último.
- **Conduta na nota do resultado:** `out()` reconhece a frase de conduta (`CDT`, no app.js) e põe a classe `.cdt`: cor do texto e 1rem. Dado e observação ficam em cinza, .9rem. Frase nova de conduta: começar com verbo no infinitivo já listado em `CDT_V` ou somar o padrão, e conferir na tela.
- **Lista de Ferramentas:** todas abertas, por especialidade. Termo com hífen que não pode quebrar (D-dímero): `NOBR`.
- Instrução ao usuário no imperativo ("Informe", "Confira"); conduta clínica no infinitivo ("Iniciar", "Usar").
- Texto enxuto e profissional, só o que muda a conduta ou a leitura do resultado. Sem frases sobre o próprio app ("o app mostra", "o app usa", "ao digitar, o outro é apagado") nem sobre o processo de busca da fonte ("não foi localizada", "não foi conferida", "fonte conferida em"): isso vai no CONTEXTO. Divergência entre fontes que muda a conduta fica (ex.: SBN contra diretriz europeia, MS contra ACOG). Falta de diretriz brasileira só entra, em uma linha, quando o médico precisa saber que o protocolo local pode diferir. Sem repetir no "Cálculo e interpretação" o que o formulário ou o resultado já dizem.
- "Medicamentos", não "drogas" (exceto "drogas vasoativas"). Transaminases sempre "TGO/AST" e "TGP/ALT".
- Aviso de itens faltando: `falta()` (= `out('acc','','','Faltam itens','Preencha os itens que faltam.')`).
- Aviso de rodapé: "Não substitui o julgamento clínico, confira antes de usar" (uma linha).
- Cores iguais nos dois temas, exceto as do tema; vermelho de ação perigosa #b3261e nos dois. Paleta e cores rejeitadas: claude/DECISOES_ATUAIS.md, seção "Cores". Não propor cores já rejeitadas.
- Botão de tema só na tela inicial.
- Animação só curta e de resposta ao toque (26/12/2026): troca de tela 0,14 s (`entra()`), folha de filtros 0,22 s, outras caixas 0,15 s, cor do item tocado 0,2 s. Nunca em resultado de cálculo nem no cronômetro. Tudo desligado com `prefers-reduced-motion`. Sem `scroll-behavior:smooth` e sem interceptar a roda do mouse. Barra de rolagem: escondida no celular, fina só com mouse.
- Não usar ponto no meio (·) para separar itens ("parece muito IA"): vírgula, ou ponto e vírgula quando o item já tem vírgula. Só fica em unidade (mg·h/L). O `fixas.py` confere.
- Layout: em pé, uma coluna; celular deitado e tela larga, duas colunas onde ajuda.
- **Tipo de escolha (15/12/2026):**
  - **Lista de toque** (`sel`, ou `radios` com nota): uma resposta só entre opções que se excluem (Killip I a IV, faixas de idade, Glasgow). Resposta obrigatória: vazio cobra "Faltam itens".
  - **Caixa de marcar** (`chk`, `chkw`, `chk0`): itens independentes que podem somar (fatores de risco, critérios, achados); desmarcado = ausente. Agrupar os itens sim/não da ferramenta numa caixa só, depois das listas (como "Na admissão" no GRACE). Só caixas no formulário → botão "Nenhum se aplica".
  - **Botões lado a lado** (`segd`): 2 a 5 opções curtas que configuram o formulário ou a conta (sexo, unidade, método, tipo de SCA), não pontos de escore.
  - **Sim/Não em lista** (exceção à caixa): questionário validado lido ao paciente (GDS-15, Fagerström, FINDRISC, MAN, Morse), item que pontua no "Não" (MASCC) e resultado de exame (positivo/negativo): exigem resposta explícita.
  - Caixas que se excluem só valem em lista longa em que vale a pior categoria (Escolha da anticoncepção); no resto, opções que se excluem vão em lista.
- Instruções do formulário (`.note`, `.pln`) com 2 ou mais frases saem uma por linha (`noteLines`, como o "Cálculo e interpretação"); passos "1. ... 2. ..." saem um passo por linha. Escrever a instrução em frases curtas, sem `<br>`.
- Pontos das opções (`.po button b`, `.opt>b`): à esquerda, logo antes do texto, só o número (Atkinson 700 1rem, `--accent`, sem fundo), alinhado à direita numa coluna da largura do maior valor do grupo (`ptsW` põe `--pw` em ch). Não voltar à coluna da direita.
- Escala de texto em Atkinson: só .8rem (rodapé, fonte), .9rem (secundário, notas do resultado) e 1rem (corpo); títulos e números grandes à parte. Não usar .85rem nem .95rem em Atkinson. Rótulos em maiúsculas usam Barlow (`var(--display)`); selos com fundo (`.pill`, `.tag`) ficam em Atkinson.

---

## R1. Estrutura do repositório

```
index.html               página única (PWA; <header id="bar"> + <main id="app">; sem os 3 scripts de dados, carregados por app.js)
manifest.webmanifest     manifesto do app instalável (id "/medprumo/", sem `orientation`: o app segue a rotação automática do aparelho)
sw.js                    service worker (cache offline; hash atualizado por tools/version.py)
assets/js/app.js         todo o app (ferramentas, rotas, cronômetro, medicamentos, CID-10, Instalar, Novidades)
assets/js/viewport.js    tema inicial, cor da barra do sistema (themeMeta) e altura de tela
assets/js/pwa.js         service worker, atualização automática, aviso "App atualizado" e armazenamento persistente
assets/css/app.css       estilos (tokens de cor por tema em :root e [data-theme="dark"]); @font-face no topo
assets/fonts/            3 fontes WOFF2 (latin) + licenças OFL em .txt
assets/icons/            icon.svg e PNGs (192, 512, maskable, apple-touch, favicon)
assets/data/medicamentos.js  base CMED (atualizar com `python3 tools/cmed.py Lista_PMC_*.xlsx --relatorio rel.txt`; `--manter "nome;nome"` guarda substâncias ausentes da lista)
tools/cmed_regras.py      regras da base de medicamentos: junta nomes repetidos (hidrato, grafia), agrupa nutrição parenteral e diálise, encurta o fabricante e fixa a receita conferida na norma (`RX`); o `cmed.py` já chama no fim. Receita `ISM` = isento em parte das formas. Limite de quantidade: `limite()` grava `rx[4]` (dias de tratamento; `M` = controle especial 60 e Notificação A 30; ausente = só hospital ou regra própria) e o app escreve o texto em `rxLim()`. `MOVER` leva ao nome certo a associação que a planilha registra com um princípio ativo só; `classes()` tira a classe que repete o nome. `IGUAIS` junta a mesma substância com dois nomes e `TROCAR` corrige produto na linha errada (chave: nome sem acento depois da 1ª passada + marca limpa por `limpa()`). `CLASSE_FIXA` corrige classe que não serve para o remédio e `CLASSE_FIM` junta classes escritas de dois jeitos. `caixa()` põe siglas, gêneros e autores na grafia certa (fator VIII, vacina BCG, Ginkgo biloba L.): no app, o nome só recebe a 1ª letra maiúscula (`nm()`); marca passa por `tc()`. `APR` (trocas) e `APRES_FIXA` (linha inteira) corrigem a apresentação da planilha: INF depois de solução é infusão, não infantil; "LIB RET" no fim é retard. `VIA_ERRADA`: via que a bula não tem (bupivacaína hiperbárica como IV). Forma ou via nova aparece em `formPT()`, no app.js
tools/cmed_doses.py       ordem das doses nas associações: a página usa ordem alfabética e a planilha usa a do rótulo. Só roda na base crua (o `cmed.py` chama); a base gravada traz `ord` (posição das páginas sem ordem confirmada, que mostram o aviso) e não é reordenada. Associação nova com o aviso: conferir na bula e pôr em `ORDEM`; embalagem com comprimidos diferentes vai em `CICLO`, com o nome de cada componente
tools/confere_registro.py  cruza a base com o cadastro da Anvisa pelo número de registro (rodar a cada tabela nova; docs/fontes.md, seção 2); `tools/registro_ok.json` guarda as diferenças já lidas
tools/referencia.json     marcas da Lista de Medicamentos de Referência da Anvisa (IN 353/2025 e alterações), usadas no grupo "Referência"; o tipo "Novo" da CMED não quer dizer referência
assets/data/cid10.js     CID-10 do DATASUS, versão 2019; `CID_NOVO`, `CID_SAIU` e `CID_ANTES` (nome de 2008, também na busca) geram o aviso na linha (`cidNota`) (ortografia AO1990, erros de digitação da tabela oficial corrigidos em 25/12/2026; J63.5 "Estanose" está certo)
assets/data/growth.js    curvas OMS (LMS) e INTERGROWTH
docs/img/logo.svg        logo do README
docs/fontes.md           como procurar e registrar fontes; ler antes de conferir fonte médica
docs/testes.md           detalhe dos testes (antiga seção R4); ler só ao rodar ou mudar teste
docs/cronometros.md      cronômetros e RCP (antiga seção R3); ler só ao mexer no cronômetro
tools/version.py         lê o CHANGELOG ("## X.Y.Z Beta (DD/MM/AAAA)", lista única), grava CHANGES no app e atualiza o cache do sw.js
tools/gen_og.py          gera og-image.png (imagem ao compartilhar o link)
tools/gen_telas.py       gera docs/img/telas.webp (telas do README); refazer quando o visual mudar
tools/gen_ferramentas.py gera a lista de ferramentas (dist/FERRAMENTAS.md), que vai para claude/FERRAMENTAS.md no Project
tools/bundle.py          gera um HTML único (artefato de teste; embute fontes em base64 e os 3 dados)
testes/                  scripts de teste (fora do app e do cache); testes/golden/ = referência do antigos.py
.github/workflows/checar.yml  checagem rápida e completa (com Playwright) a cada push no main
CHANGELOG.md, README.md, LICENSE.md, CLAUDE.md
```

Comandos:
- `python3 tools/version.py` depois de qualquer mudança (o `checar.py` também roda; o hash do cache do sw.js só muda por ele). `APP_VERSION` em `app.js` é mudada à mão ao enviar versão.
- `python3 tools/bundle.py <saida>.html` para o arquivo único.
- O cache do sw.js pega só index.html, manifest e assets/ (CLAUDE.md e testes/ ficam fora).

## R2. Como uma ferramenta é escrita (app.js)

Cada ferramenta é um objeto no array `TOOLS`:

```js
{id:'curb',cat:'Pneumologia',name:'CURB-65',sub:'Gravidade e local de tratamento da PAC',
 src:'Lim et al., Thorax 2003, SBPT (PAC 2018)',
 form:()=>`...HTML do formulário...`,
 sync(){ ... opcional: mostra ou esconde blocos (el.hidden) conforme as escolhas ... },
 calc(){ ... out(estado, valor, unidade, etiqueta, nota, linhas) },
 how:()=>`...interpretação...`},
```

O `tool()` embrulha o formulário em `<div class="tf">` e põe a classe `split` em `#app` (duas colunas em tela larga); não depende de nada na ferramenta.

Helpers:
- `field(id,'Rótulo (unidade)')` campo numérico (aceita vírgula). Limites de plausibilidade em `LIM={id:[min,max]}` (todo campo numérico tem LIM). `unitLab` põe rótulo e unidade num `<span>` e aceita " [opcional]" no fim. **Só inteiro:** `isInt(id,lab)` (lista `INTF` + "Idade (anos)" com LIM mínimo ≥ 1); para forçar inteiro em campo novo, somar o id em `INTF`. Campo só inteiro recebe `inputMode='numeric'` ao abrir a ferramenta; os outros `decimal`; campos com LIM mínimo negativo (d1, avf) `text`.
- **Filtro de digitação:** ouvinte `input` em captura no `document` limpa `input.num`: só dígitos, vírgula e ponto (e sinal no começo quando o LIM mínimo é negativo). Roda antes do cálculo.
- `sel(id,'Rótulo',[[valor,'texto'],...])` opções em botões (pontos mostrados automaticamente). Valor começando com `_` não mostra a insígnia de pontos. **Seleção opcional:** `sel(...).replace('<select ','<select data-opt="1" ')` (o `missing()` ignora).
- `segd(id,'Rótulo',[[valor,'texto'],...],padrãoÍndice,classe)` botões compactos lado a lado (Dosagem; classes `g3` e `g5`; Queimaduras `qmet`). Sem padrão = índice -1. Valor com `segVal(id)`; `missing()` cobra os não escolhidos, ignorando os em `[hidden]`.
- `chk(id,'texto')` caixa +1; `chkw(id,'texto',peso)` caixa com peso; `chk0(id,'texto')` caixa sem pontos (regras de decisão, Katz, Escolha da anticoncepção).
- `nt('Rótulo','nota pequena abaixo')`, `table(cabeçalho,linhas)`, `radios(...)`.
- Leitura: `num(id)`, `pts([ids])`, `wsum([ids])`, `sumSel([ids])`, `segVal(id)`.
- `num(id)` lê com `pnum`: **vírgula ou ponto são decimais, sem ponto de milhar** ("1.500" = 1,5); um só separador; sinal no começo; texto que não é número ou dois separadores → NaN → "Valor fora do limite". O parâmetro `kilo` ficou sem uso. Teste: testes/numero.js.
- `escH(texto)`: obrigatório para pôr no HTML qualquer texto de fora.
- `out(state,big,unit,pill,note,rows)`: state = 'ok' | 'warn' | 'bad' | 'acc'. Unidade `'pontos'` vira "ponto" com valor 1; a nota ganha ponto final sozinha; `big` e valores das linhas que forem número cru são formatados (vírgula, milhar, sinal −). Número em texto: sempre `fmt()`, nunca `${numero}` direto. Linha com subtexto: `<span class="pln">` dentro do nome e `<span class="nw">` no valor (Escolha da anticoncepção).
- **Dose, volume e vazão pequenos:** `fmtD(v)` no lugar de `fmt(v,1)`: 2 casas de 0,1 a 10 e 2 algarismos significativos abaixo de 0,1. Com casa fixa, 0,0375 mL/h saía 0,0 e 0,15 mL de adrenalina saía 0,2 (24/12/2026).
- **Valor perto de corte:** `fmtCut(v,cortes,le,casas=1)` no lugar de `fmt` quando a classificação usa corte: se arredondar cruzaria o corte, mostra uma casa a mais do lado certo (TFG 59,6 com G3a, nunca 60). Corte número = `v<corte`; `le` true ou corte em `[k]` = `v<=k` (use para `>`); `>=` é o mesmo que `<`. Classificação sempre no valor exato. Caso no `ref.js` de cada lado do corte. `imc(peso,altura em m)`. Resultado de divisão, soma ou subtração decimal que vai ser comparado com corte passa antes por `r9()`: 1,2 ÷ 0,8 dá 1,4999999999999998 e a LRA de 1,5× saía como "Sem LRA". `fmt` e `fmtD` já passam por `r9()`; conta que arredonda por conta própria usa `Math.round(r9(x))` (HbA1c 6% dava 125,49999 e saía 125, com 126 na tabela da ADA; 25/12/2026). Campo vazio não é zero: conferir `isNaN` antes de `||0` quando o zero muda o resultado.
- `copyText(texto,ok,no)`: copiar com reserva para navegador sem `navigator.clipboard`; usar sempre que precisar copiar.
- Só caixas de marcar no formulário → botão "Nenhum se aplica".
- `SCORE_IDS` define o que é Escore; o resto é Calculadora. **`TIPO_ESP` (id → tipo) define Conduta, Regra de decisão e Classificação** (`tipoDe(t)`, `TIPOS`); o tipo só aparece na folha de filtros.
- `CID_SIN`: termo do dia a dia → trecho da descrição oficial (sem acento; hífen vale como espaço); o 1º trecho aparece primeiro. `CRON_KW`: palavras que levam ao cronômetro na busca da tela inicial.
- `KW` = palavras-chave de busca (sem acento) de cada ferramenta (uma entrada por linha; conferir com grep se a chave já existe antes de somar). `CATS` = especialidades.
- Ids de campo únicos no app inteiro (ferro `fr*`; PECARN `pcw`; C-spine `csw2`, `csw3`; Dose por peso `dk*`, Gotas `go*`, Diluição `dl*`, Ampolas `mq*`, Infusão `if*`; CPO-D `cpo*`/`ceo*`; IHO-S `oh*`; EAT-10 `ea*`; Berg `bg*`; TC6M `tc*`; Escolha da anticoncepção `ac*`; Queimaduras `q*` e `l*` das regiões do Lund). Conferir com grep.
- Estado de sessão global de Queimaduras: `QPRE` (pré-seleção pelo endereço `#lund`) e `QAUTO` (método escolhido pela idade).
- No teste, `sel` vira botões: clicar `[data-for=ID][data-v=_x]`, não `select_option`; os botões `segd` (`.seg`) são clicados por `#ID [data-v=x]`.

Comportamentos globais:
- `sync()` roda antes de cada cálculo. `missing()` ignora `select` em `[hidden]` e `select[data-opt]`; `validate()` ignora campo numérico em `[hidden]` e campo vazio.
- Formulários mostram só o que se aplica à escolha feita, quando facilita: `sync()` + wrappers `hidden`.
- `lines()` transforma parágrafos com várias frases da interpretação em lista (cada frase vira uma linha: frase que depende da anterior fica ambígua, juntar numa só).
- **Caixa alta:** `keepCase()` protege símbolo e unidade (`SYM`: pH, FiO₂, µL, mg/dL, "24 h") em rótulo, título de escolha (`.pl`), grupo e selo. Símbolo novo em título: somar em `SYM`. O `telas.py` acusa o que escapar.
- **Um só `MutationObserver`** em `#app` (`ensureDisc`, `glue()`, `keepCase()` e o `body.wide`). Não criar outro: somar a este.
- **Layout largo:** `route()` tira a classe `split` de `#app` no começo; o `tool()` a põe no fim. `body.wide` vem do observer. Bloco CSS no fim do app.css (`(orientation:landscape) and (max-height:500px) and (min-width:600px),(min-width:900px)`); ao mexer em listas ou cronômetros, conferir com `telas.py --todos`.
- **Caixas `.dlg`** (`showBox`, `askConfirm`, folha de filtros): um só `keydown` global trata Esc e Tab; cada caixa define `d._close`. Não somar ouvinte de teclado por caixa.
- Descrição (sub) na barra do topo: `bar(título, voltar, sub)`; `bar()` também atualiza o título da aba (`setTitle`).
- **Voltar:** `history.back()` quando a página anterior é o destino; senão `location.replace`. `lastList` ('' home, 'esp', 'fav', 'dosagem') decide o destino de uma ferramenta; `MEDBACK` decide o do medicamento.
- Ordem da busca de Medicamentos (`medSearch`): nome ou marca igual ao digitado; depois quem começa com o texto, com mais produtos à venda primeiro (associação vale metade; marca de referência soma 8, outra marca 2). `MED_SIN` substitui a busca quando o texto inteiro está na lista. Classe também acha (`CLS_SIN` = sinônimos do dia a dia, como betabloqueador): em Medicamentos, em qualquer parte do nome da classe; na tela inicial, só pelo começo.
- Busca da home, Medicamentos e CID-10 volta ao usar Voltar ou atualizar (sessionStorage 'qs'). `norm()` tira acento, minúscula e hífen entre letras ou números; sem lookbehind (Safari antigo).
- **Busca digitada:** `typed(f)` (debounce de 120 ms, timer `TYPED`); `route()` cancela o timer. Qualquer `setTimeout` novo que desenhe na tela deve ser cancelado ao trocar de tela.
- **Dados tardios:** `DATA_SRC`, `hasData(k)`, `loadData(ks)`; `route()` espera os dados da página. Índices de busca montados em fatias por `idxWarm()`.
- **Campos salvos ao atualizar:** sessionStorage 'ff'. `tool()` grava a cada interação (`ffGrab`); restaura só em reload e só na primeira ferramenta aberta (`FRESTORE`, `ffApply`); `ffOk` valida. O cronômetro segue em localStorage 'cron'. A recarga automática de atualização usa isso.
- **Atualização automática (`pwa.js`):** versão nova instalada com o app aberto → recarrega sozinho (`controllerchange` → `go()`; na tela `#cron` espera a saída). Depois: aviso "App atualizado para a versão X" com botão Novidades; some em 5 s (pausa com ponteiro ou foco). Compara `localStorage 'mpv'` com `APP_VERSION`; primeira visita não mostra aviso; commit sem versão nova atualiza calado. Ao voltar do segundo plano, confere o sw.js (`registration.update()`, no máximo 1 vez por hora).

## R5. Segurança

- CSP no index.html (meta): `default-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' https://rictav27.goatcounter.com; object-src 'none'; base-uri 'none'; form-action 'none'`.
  - Proibido no HTML gerado: atributo `style="..."`, `on..."..."`, `<script>` e `<style>` embutidos. Estilo dinâmico só por `el.style`.
  - Recurso externo novo precisa entrar na CSP. `tools/bundle.py` tira a CSP do arquivo único.
- **Fontes:** 3 WOFF2 latin (SIL OFL 1.1) gerados com `pyftsubset` dos repositórios originais: Atkinson Hyperlegible 400 e 700 e Barlow Condensed 700 (`--display`). `@font-face` no topo do app.css; version.py inclui assets/fonts no cache. ≤ ≥ ≠ ≈ √ Δ estão nas fontes do app; subscritos, gregas, setas, ∛ ⋮ ★ ☆ caem na fonte do sistema.
- Texto de fora entra no HTML só com `escH()`. O título da aba usa `textContent` (`setTitle`).
- Dados salvos validados ao abrir: cron, fav, qs, ff, tema, mpv (`mpv` só vale no formato X.Y.Z). A origem rictav27.github.io é compartilhada com outros sites do dono no GitHub Pages (mesmo localStorage).
- Contador (GoatCounter): só rotas conhecidas; endereço desconhecido conta como "/".
- Service worker: ao ativar, apaga só caches que começam com `medprumo-` (nunca os dos outros apps do mesmo site); instalação com `cache:'no-cache'` (confere cada arquivo com o servidor; 304 reaproveita a cópia do navegador; nunca usar `'force-cache'` nem `'default'`); na primeira visita o registro espera CID-10 e medicamentos; a página do app abre sempre da cópia guardada; outros endereços do site vão à rede e, sem internet, abrem o app guardado.
- O app não usa bibliotecas de terceiros.
- Não dá para impedir o app de abrir dentro de outro site (frame-ancestors não funciona por meta no GitHub Pages); risco baixo.
- Fontes das letras: geradas com `pyftsubset` (fontTools, `pip install fonttools brotli`); faixa e comando no HISTORICO, "Depois da 0.17.0 (2b95017)".
