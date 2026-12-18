# MedPrumo: instruções do projeto

App web (PWA) gratuito, sem anúncios e offline, com calculadoras, escores, consulta de medicamentos (CMED/ANVISA), CID-10 e cronômetros clínicos.
Público: estudantes e médicos no Brasil. Autor: Ricardo Jardim T. Privado, médico, CRM-GO 42094. Site: https://rictav27.github.io/medprumo/

Este arquivo tem as regras completas e vale como instrução. A seção "Regras novas" de claude/CONTEXTO.md (doc do Project) vale mais que este arquivo enquanto não houver push.

---

## Onde está cada coisa

| Onde | O que |
|---|---|
| CLAUDE.md (este) | Regras de trabalho e referência técnica do código |
| claude/CONTEXTO.md (Project) | Estado atual, regras novas, pendências, cores. Curto, lido sempre |
| claude/DECISOES.md (Project) | Decisões e ideias por tema. Não ler inteiro: buscar o tema (project_search) |
| claude/CONTEXTO_2.md (Project) | Histórico de tarefas, mais recente no topo |
| claude/FERRAMENTAS.md (Project) | Lista das ferramentas, gerada do app.js por claude/pendente_testes/gen_ferramentas.py (não editar à mão) |
| claude/HISTORICO.md (Project) | O que cada versão, commit e tarefa contém, decisões de fonte por ferramenta. Ler só quando precisar (busca) |
| claude/AUDITORIA_FONTES.md (Project) | Conferência de fonte e lógica por ferramenta, prazos de revisão |
| FONTE_<tema>.md (raiz do Project) | Transcrições de fontes oficiais lidas pelo Claude Duet, citadas pelo nome na AUDITORIA_FONTES (não mover) |
| claude/IDEIAS_*.md, FMB_*, FETALMED_*, REFERENCIAS_* (Project) | Material de apoio por tema; ler só quando a tarefa for desse tema |
| claude/PENDENTE_<tema>.md + claude/pendente_testes/ (Project) | Trabalho ainda não enviado |

- Fato novo vai para o CONTEXTO (versão, pendência), o DECISOES (decisão, ideia) ou o FERRAMENTAS. Regra de trabalho nova vai para "Regras novas" do CONTEXTO e para este arquivo no clone.
- Antes de gravar um doc novo no Project, conferir com project_info que o caminho não existe: a ferramenta recusa ler, gravar e apagar um caminho com mais de um doc, e só o dono remove duplicata, em claude.ai.
- Envio, artefato de teste e trabalho pendente: só nas skills medprumo-enviar, medprumo-artefato e medprumo-pendente.

---

## Como responder ao dono

- Português do Brasil. Corrigir premissa errada antes de responder.
- Título com emoji no início das seções (emoji só como âncora de título); seções separadas por "---".
- Bullets curtos, sub-bullets para hierarquia, negrito em palavras-chave. Operadores "→" (conduta) e "+" (combinação).
- Sem travessão (—). Uma ideia por frase, sem enrolação. Respostas curtas. Não repetir código nem o que o usuário já sabe.
- Toda data é DD/MM/AAAA: no app, no CHANGELOG, nos arquivos do projeto, nos commits e nas respostas. Exceção: dentro do código o formato pode ser o que o programa exige, se o usuário nunca vir assim.
- Para escolher entre opções visuais: mandar página HTML de amostras com código e contraste; se muito parecidas, também capturas do app lado a lado.
- Dizer o que foi testado e o que não foi.
- Terminar com: o que foi feito, o que foi testado (ou "não testado, fica para o envio"), estado do artefato, estado do GitHub, arquivos do projeto atualizados.
- Contato do app: ricardotaveira123@gmail.com. Nunca outro e-mail.

---

## Memória entre chats

- O dono apaga o chat ao terminar cada tarefa e abre um chat novo para cada tarefa nova.
- Nunca depender do histórico de chats nem buscar conversa antiga.
- Tudo que precisa sobreviver vai para: claude/CONTEXTO.md, claude/FERRAMENTAS.md, PENDENTE_<tema>.md + patch (Project) e CLAUDE.md, README.md e CHANGELOG.md (repo).
- Ao terminar cada tarefa, antes de o dono apagar o chat: atualizar esses arquivos (skill medprumo-pendente) ou apagar o PENDENTE se o trabalho já foi enviado. Dizer na resposta final que foram atualizados.

### Vários chats ao mesmo tempo
- Cada chat tem o próprio clone; artefato, arquivos do Project e GitHub são compartilhados.
- Cada chat tem o próprio PENDENTE_<tema>.md e patch em claude/pendente_testes/. Não gravar no de outro tema.
- CONTEXTO e FERRAMENTAS: reler antes de gravar e editar só a parte do próprio tema.

---

## Começo de cada conversa (economia de tokens)

- Clonar em /home/claude/medprumo. Se o clone falhar: avisar, pedir add_repo e não trabalhar sem o repo.
- Ler este arquivo, README.md, o topo do CHANGELOG.md, claude/CONTEXTO.md e todos os claude/PENDENTE_*.md antes de mexer em código.
- claude/DECISOES.md, claude/HISTORICO.md e claude/FERRAMENTAS.md: não ler inteiros; buscar (project_search) pelo id ou nome da ferramenta só quando a tarefa mexer nela.
- docs/testes.md e docs/cronometros.md: ler só quando a tarefa rodar ou mudar teste, ou mexer no cronômetro.
- Cada conversa cuida de um bloco de trabalho. Não reler o projeto: abrir só os trechos de app.js ligados ao pedido (grep pelo id).
- Tudo o que se sabe vem dos arquivos, não de chats anteriores. Usar sempre o repo como base, nunca uma cópia antiga.

---

## Pastas

| Caminho | O que é |
|---|---|
| assets/js/app.js | Todo o app. Editar à mão, exceto a linha `CHANGES` (gerada) |
| assets/css/app.css, assets/js/viewport.js, assets/js/pwa.js, index.html, manifest.webmanifest | Fonte, editar à mão |
| assets/data/ | Dados (CMED, CID-10, curvas OMS) |
| CHANGELOG.md, README.md, LICENSE.md, CLAUDE.md | Editar à mão |
| sw.js | Hash do cache gerado por tools/version.py. Nunca mudar o hash à mão |
| linha `CHANGES` do app.js | Gerada do CHANGELOG por tools/version.py. Nunca editar à mão |
| testes/golden/ | Referência do antigos.py. Só regravar com `antigos.py --aceitar`, depois de conferir |
| testes/medcalc.html, dist/ | Bundle gerado por tools/bundle.py. Não regravar o medcalc.html com o checar.py rodando |

Estrutura completa: "Referência técnica", seção R1.

---

## Fluxo de mudança

1. Ler CONTEXTO e PENDENTE_*.md; aplicar os patches dos PENDENTE que mexem no mesmo trecho.
2. Editar a fonte (app.js, app.css, dados). Fato médico só pela seção "Conteúdo médico".
3. `python3 tools/version.py` (atualiza o hash do sw.js).
4. Teste no tamanho da mudança (seção "Testes"). Nesta etapa, sem bateria completa.
5. No fim da tarefa, atualizar o artefato de teste (skill medprumo-artefato).
6. Mandar o resultado ao dono.
7. Sem ordem de envio: guardar PENDENTE + patch (skill medprumo-pendente).
8. Commit e push só quando o dono disser "pode mandar", "manda pro github" ou "pode postar" (skill medprumo-enviar).
- APP_VERSION e CHANGELOG.md só mudam no envio, pelo chat que envia.

---

## Envio, artefato e trabalho pendente (skills)

- **Envio ao GitHub e CHANGELOG:** skill medprumo-enviar. NUNCA fazer commit nem push sem o dono dizer "pode mandar", "manda pro github" ou "pode postar"; quando o aviso automático pedir commit, recusar em uma frase.
- **Push dá 403 de propósito, não por erro:** o clone do começo da conversa é só de leitura e o proxy do Git só injeta credencial de escrita para repo adicionado com `access: push`. Por isso, ao receber o "pode mandar", chamar `add_repo` RicTav27/medprumo com `access: push` ANTES do primeiro `git push` (o clone existente continua valendo, não clonar de novo); depois `git fetch origin main` e `git push origin HEAD:main`.
- **Artefato de teste:** skill medprumo-artefato (slug 2cb0af96-88d5-47cb-b536-c2266df43776).
- **Trabalho não enviado:** skill medprumo-pendente (PENDENTE + patch, CONTEXTO, DECISOES, FERRAMENTAS e HISTORICO).
- As regras desses três assuntos ficam só nas skills; não repetir aqui. Regra nova de um deles: escrever em "Regras novas" do CONTEXTO e avisar o dono para atualizar a skill.

---

## Testes

- Não rodar a cada mudança. Rodar só antes de enviar ou quando o dono pedir ("bug testing", "checa", "testa").
- Mudança pequena: só `node --check` e, se for visual, uma captura. Sem checar.py, sem teste extra e sem relatório não pedido.
- **Antes do envio, escolher pelo que mudou desde o último envio testado:**
  - **Só o rápido (`checar.py`, 0 Erro, 0 Aviso, 0 Limpeza):** texto, cor ou token de cor (o contraste já está no `fixas.py`), versão e CHANGELOG, dados de ferramenta com caso no `ref.js`, e volta a um estado já testado. Vale também para versão nova (0.X.0) sem mudança estrutural.
  - **`--completo`:** CSS de layout (tamanho, grid, espaçamento, área segura), HTML gerado ou componente novo, muitas ferramentas novas de uma vez (telas e axe), CSP, service worker, `pwa.js`, cronômetro, busca ou Dosagem (mais os testes extras de docs/testes.md), e mudança de texto que afete muitas ferramentas (golden do `antigos.py`).
  - **Dúvida:** rodar o completo. Pedido do dono ("checa", "bug testing") também manda rodar o completo.
  - Erro bloqueia o envio. O job "completo" do GitHub Actions roda a cada push no main e é a segunda rede: conferir depois do push. Sem Playwright no ambiente, vale só o rápido + Actions.
- Ferramenta nova ou com corte mudado: 2 a 3 casos no `testes/ref.js`, um de cada lado de cada corte, com o valor da fonte (nunca copiado do app).
- Mandar o relatório (testes/relatorio.html) quando o dono pedir checagem.
- `./preparar.sh` (de dentro de testes/) só ao testar.
- Pesquisa na web só quando o fato pode ter mudado ou a conduta depende dele.
- Ao mexer em layout da tela inicial ou área segura: repetir em todas as famílias de iPhone (lista no HISTORICO, "Depois da 0.19.0 (28af094)").
- Detalhes de cada teste: docs/testes.md.
- **Antes de versão grande (0.X.0):** rodar de novo a auditoria de segurança da Cloudflare (a mesma de 12/12/2026) e comparar com `medprumo/seguranca/baseline.json` nos arquivos do projeto. Achado novo ou pior que a linha de base bloqueia o envio até o dono decidir; achado que sumiu sai da linha de base.

---

## Conteúdo médico

- Nunca inventar número, dose, ponto de corte, escore, incidência ou nome de estudo.
- Conferir na fonte primária mais recente (artigo original, diretriz em vigor) antes de colocar.
- Antes de usar qualquer fonte (inclusive numa revisão), confirmar que é a versão em vigor: procurar se foi substituída ("replaces", "replaced by"), reafirmada ou atualizada, e usar a edição final, nunca versão preliminar ou rascunho. Procurar também protocolo brasileiro mais novo sobre o mesmo tema. Dizer na resposta qual versão foi conferida. Preferir diretrizes brasileiras (Ministério da Saúde, SBC, SBPT, SBP, FEBRASGO, SBGG) e citar a internacional quando divergir, dizendo qual é qual.
- Sociedade brasileira vence a internacional (SBN, AMIB, SBEM, SBQ e as acima), mesmo quando for só material de discussão clínica e não diretriz formal: usar, dizer na fonte e no "Como funciona" que não é diretriz formal, e citar a internacional que diverge. Protocolo de hospital, apostila e site de cursinho não contam como sociedade.
- Itens e pontos de escore seguem o artigo original; conduta e limites seguem a diretriz mais recente, brasileira primeiro. Número sem fonte primária sai do app.
- Escalas: preferir a versão brasileira validada (texto dos itens) e citar o original junto.
- Se a fonte não define algo, não completar: dizer o que falta e perguntar.
- Cada ferramenta tem "Fonte: …" no rodapé.
- Toda conferência de fonte ou de lógica de uma ferramenta vai para claude/AUDITORIA_FONTES.md (Project): data, versão da fonte conferida, se foi o original completo ou só parte, o que bateu, o que mudou e o que ficou em aberto. Antes de revisar uma ferramenta, ler a linha dela lá.
- Sinônimos de busca (CID_SIN, MED_SIN): cada trecho tem que existir no texto da tabela do app.
- Z-Library e pirataria: não. Caminho legal para texto pago: CAPES/CAFe, COMUT, biblioteca, ou pedir o PDF ao dono.

---

## Padrões de texto e visual do app

- Ortografia pelo Acordo Ortográfico de 1990. Datas DD/MM/AAAA.
- Decimal com vírgula; milhar com ponto (4.090/µL). Espaço entre número e unidade e depois de ≥, ≤, <, > (o app junta com espaço inquebrável).
- Na digitação, ponto e vírgula são decimais, sem ponto de milhar ("1.500" = 1,5).
- Sem travessão (—) no texto do app. Meia-risca (–) só em intervalo, sem espaço ("10–20 mg"); entre duas ideias, nenhum traço: vírgula, dois-pontos ou ponto. Hífen só em palavra composta. Sinal de menos (−) nos números. Texto oficial (CID-10, CMED) e questionário validado ficam como a fonte.
- Título dentro da ferramenta (rótulo de campo, título de escolha e de grupo, "Como funciona"): Barlow Condensed 700 maiúsculo, espaçamento .05em, cor do texto; título de grupo fora e acima da caixa (8px), rótulo a 4px do campo ou dos botões, 29px acima do título de grupo. "[opcional]" em Barlow 700 minúsculo, na cor do rótulo (classe `.opc`, gerada por `unitLab` e `radios`). Botões de escolha (`.seg`) com a mesma borda, tamanho de letra e altura do campo de texto. Etapa do formulário (`.sec`) um nível acima. Os símbolos que Atkinson e Barlow não têm (₀ a ₄, ⁺ ⁻, α β κ τ, →, ↑) vêm da fonte "MedPrumo Símbolos" (Inter, OFL), no fim das pilhas `--body` e `--display`.
- Rótulos começam com maiúscula. Etiqueta do resultado sem ponto final; notas do resultado terminam com ponto.
- Rótulo opcional: "Nome (unidade) [opcional]". Medida em duas partes: grupo com título + "Anos"/"Meses" ou "Semanas"/"Dias", nunca "Nome: parte".
- Descrição curta (sub) da ferramenta na barra do topo, sem ponto final.
- "Como funciona" / "Pontuação e interpretação": uma frase por linha; ordem cálculo → faixas → conduta → limites, notas de fonte por último.
- Instrução ao usuário no imperativo ("Informe", "Confira"); conduta clínica no infinitivo ("Iniciar", "Usar").
- Texto enxuto e profissional, só o que muda a conduta ou a leitura do resultado. Sem frases sobre o próprio app ("o app mostra", "o app usa", "ao digitar, o outro é apagado") nem sobre o processo de busca da fonte ("não foi localizada", "não foi conferida", "fonte conferida em"): isso vai no CONTEXTO. Divergência entre fontes que muda a conduta fica (ex.: SBN contra diretriz europeia, MS contra ACOG). Falta de diretriz brasileira só entra, em uma linha, quando o médico precisa saber que o protocolo local pode diferir. Sem repetir no "Como funciona" o que o formulário ou o resultado já dizem.
- "Medicamentos", não "drogas" (exceto "drogas vasoativas"). Transaminases sempre "TGO/AST" e "TGP/ALT".
- Aviso de itens faltando: `falta()` (= `out('acc','','','Faltam itens','Preencha os itens que faltam.')`).
- Aviso de rodapé: "Não substitui o julgamento clínico, confira antes de usar" (uma linha).
- Cores iguais nos dois temas, exceto as do tema; vermelho de ação perigosa #b3261e nos dois. Paleta e cores rejeitadas: CONTEXTO, seção "Cores". Não propor cores já rejeitadas.
- Botão de tema só na tela inicial. Sem animações decorativas.
- Layout: em pé, uma coluna; celular deitado e tela larga, duas colunas onde ajuda.
- **Tipo de escolha (15/12/2026):**
  - **Lista de toque** (`sel`, ou `radios` com nota): uma resposta só entre opções que se excluem (Killip I a IV, faixas de idade, Glasgow). Resposta obrigatória: vazio cobra "Faltam itens".
  - **Caixa de marcar** (`chk`, `chkw`, `chk0`): itens independentes que podem somar (fatores de risco, critérios, achados); desmarcado = ausente. Agrupar os itens sim/não da ferramenta numa caixa só, depois das listas (como "Na admissão" no GRACE). Só caixas no formulário → botão "Nenhum se aplica".
  - **Botões lado a lado** (`segd`): 2 a 5 opções curtas que configuram o formulário ou a conta (sexo, unidade, método, tipo de SCA), não pontos de escore.
  - **Sim/Não em lista** (exceção à caixa): questionário validado lido ao paciente (GDS-15, Fagerström, FINDRISC, MAN, Morse), item que pontua no "Não" (MASCC) e resultado de exame (positivo/negativo): exigem resposta explícita.
  - Caixas que se excluem só valem em lista longa em que vale a pior categoria (Escolha da anticoncepção); no resto, opções que se excluem vão em lista.
- Instruções do formulário (`.note`, `.pln`) com 2 ou mais frases saem uma por linha (`noteLines`, como o "Como funciona"); passos "1. ... 2. ..." saem um passo por linha. Escrever a instrução em frases curtas, sem `<br>`.
- Pontos das opções (`.po button b`, `.opt>b`): à esquerda, logo antes do texto, só o número (Atkinson 700 1rem, `--accent`, sem fundo), alinhado à direita numa coluna da largura do maior valor do grupo (`ptsW` põe `--pw` em ch). Não voltar à coluna da direita.
- Escala de texto em Atkinson: só .8rem (rodapé, fonte), .9rem (secundário, notas do resultado) e 1rem (corpo); títulos e números grandes à parte. Não usar .85rem nem .95rem em Atkinson. Rótulos em maiúsculas usam Barlow (`var(--display)`); selos com fundo (`.pill`, `.tag`) ficam em Atkinson.

---

## Não quebrar

- Wrapper escondido: `<div id hidden><div class="form">`, nunca `.form` no próprio wrapper com `hidden` (o `display:grid` anula `hidden`).
- Um só `MutationObserver` em `#app` e um só `keydown` global das caixas `.dlg`. Somar a eles, nunca criar outro.
- Qualquer `setTimeout` novo que desenhe na tela deve ser cancelado ao trocar de tela (`route()`).
- Número em texto sempre por `fmt()`; texto de fora no HTML sempre por `escH()`.
- Ids de campo únicos no app inteiro (conferir com grep).
- CSP: sem `style="..."`, `on...=`, `<script>` ou `<style>` embutidos no HTML gerado.
- Service worker: instalação com `cache:'no-cache'`; nunca `'reload'`, `'force-cache'` nem `'default'`. Ao ativar, apagar só caches `medprumo-`.
- Dados não vão para `JSON.parse('...')` (medido pior com o app guardado).
- Fontes das letras: só arquivos 400 e 700; não declarar outros pesos nem acrescentar itálico.
- Não deixar servidor local ligado nas portas dos testes (`pkill -f http.server` antes do `checar.py`).
- Navegador antigo: sem lookbehind em regex (`(?<=`, `(?<!`): o Safari < 16.4 recusa o app.js inteiro e o app abre em branco (o lint barra). `:has()` só para enfeite: estado que a pessoa precisa ver leva classe também (opção de `radios()` escolhida = `.opt.on`, posta pelo `run0`).

---

## Licença

- PolyForm Noncommercial 1.0.0 + permissão adicional do autor para uso clínico, inclusive em serviço privado, sem cobrar pelo acesso (LICENSE.md). O GitHub mostra "NOASSERTION" (normal).
- Dados públicos (CMED/ANVISA, CID-10 do DATASUS, OMS) seguem os termos das fontes. Nome e logo fora da licença.

---

# Referência técnica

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
assets/data/cid10.js     CID-10 (ortografia AO1990)
assets/data/growth.js    curvas OMS (LMS) e INTERGROWTH
docs/img/logo.svg        logo do README
docs/testes.md           detalhe dos testes (antiga seção R4); ler só ao rodar ou mudar teste
docs/cronometros.md      cronômetros e RCP (antiga seção R3); ler só ao mexer no cronômetro
tools/version.py         lê o CHANGELOG ("## X.Y.Z Beta (DD/MM/AAAA)", lista única), grava CHANGES no app e atualiza o cache do sw.js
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
- **Valor perto de corte:** `fmtCut(v,cortes,le,casas=1)` no lugar de `fmt` quando a classificação usa corte: se arredondar cruzaria o corte, mostra uma casa a mais do lado certo (TFG 59,6 com G3a, nunca 60). Corte número = `v<corte`; `le` true ou corte em `[k]` = `v<=k` (use para `>`); `>=` é o mesmo que `<`. Classificação sempre no valor exato. Caso no `ref.js` de cada lado do corte. `imc(peso,altura em m)`.
- `copyText(texto,ok,no)`: copiar com reserva para navegador sem `navigator.clipboard`; usar sempre que precisar copiar.
- Só caixas de marcar no formulário → botão "Nenhum se aplica".
- `SCORE_IDS` define o que é Escore; o resto é Calculadora. **`TIPO_ESP` (id → tipo) define Conduta, Regra de decisão e Classificação** (`tipoDe(t)`, `TIPOS`); o tipo só aparece na folha de filtros.
- `KW` = palavras-chave de busca (sem acento) de cada ferramenta (uma entrada por linha; conferir com grep se a chave já existe antes de somar). `CATS` = especialidades.
- Ids de campo únicos no app inteiro (ferro `fr*`; PECARN `pcw`; C-spine `csw2`, `csw3`; Dose por peso `dk*`, Gotas `go*`, Diluição `dl*`, Ampolas `mq*`, Infusão `if*`; CPO-D `cpo*`/`ceo*`; IHO-S `oh*`; EAT-10 `ea*`; Berg `bg*`; TC6M `tc*`; Escolha da anticoncepção `ac*`; Queimaduras `q*` e `l*` das regiões do Lund). Conferir com grep.
- Estado de sessão global de Queimaduras: `QPRE` (pré-seleção pelo endereço `#lund`) e `QAUTO` (método escolhido pela idade).
- No teste, `sel` vira botões: clicar `[data-for=ID][data-v=_x]`, não `select_option`; os botões `segd` (`.seg`) são clicados por `#ID [data-v=x]`.

Comportamentos globais:
- `sync()` roda antes de cada cálculo. `missing()` ignora `select` em `[hidden]` e `select[data-opt]`; `validate()` ignora campo numérico em `[hidden]` e campo vazio.
- Formulários mostram só o que se aplica à escolha feita, quando facilita: `sync()` + wrappers `hidden`.
- `lines()` transforma parágrafos com várias frases da interpretação em lista (cada frase vira uma linha: frase que depende da anterior fica ambígua, juntar numa só).
- **Um só `MutationObserver`** em `#app` (`ensureDisc`, `glue()`, `keepCase()` e o `body.wide`). Não criar outro: somar a este.
- **Layout largo:** `route()` tira a classe `split` de `#app` no começo; o `tool()` a põe no fim. `body.wide` vem do observer. Bloco CSS no fim do app.css (`(orientation:landscape) and (max-height:500px) and (min-width:600px),(min-width:900px)`); ao mexer em listas ou cronômetros, conferir com `telas.py --todos`.
- **Caixas `.dlg`** (`showBox`, `askConfirm`, folha de filtros): um só `keydown` global trata Esc e Tab; cada caixa define `d._close`. Não somar ouvinte de teclado por caixa.
- Descrição (sub) na barra do topo: `bar(título, voltar, sub)`; `bar()` também atualiza o título da aba (`setTitle`).
- **Voltar:** `history.back()` quando a página anterior é o destino; senão `location.replace`. `lastList` ('' home, 'esp', 'fav', 'dosagem') decide o destino de uma ferramenta; `MEDBACK` decide o do medicamento.
- Busca da home, Medicamentos e CID-10 volta ao usar Voltar ou atualizar (sessionStorage 'qs'). `norm()` tira acento, minúscula e hífen entre letras ou números; sem lookbehind (Safari antigo).
- **Busca digitada:** `typed(f)` (debounce de 120 ms, timer `TYPED`); `route()` cancela o timer. Qualquer `setTimeout` novo que desenhe na tela deve ser cancelado ao trocar de tela.
- **Dados tardios:** `DATA_SRC`, `hasData(k)`, `loadData(ks)`; `route()` espera os dados da página. Índices de busca montados em fatias por `idxWarm()`.
- **Campos salvos ao atualizar:** sessionStorage 'ff'. `tool()` grava a cada interação (`ffGrab`); restaura só em reload e só na primeira ferramenta aberta (`FRESTORE`, `ffApply`); `ffOk` valida. O cronômetro segue em localStorage 'cron'. A recarga automática de atualização usa isso.
- **Atualização automática (`pwa.js`):** versão nova instalada com o app aberto → recarrega sozinho (`controllerchange` → `go()`; na tela `#cron` espera a saída). Depois: aviso "App atualizado para a versão X" com botão Novidades; some em 5 s (pausa com ponteiro ou foco). Compara `localStorage 'mpv'` com `APP_VERSION`; primeira visita não mostra aviso; commit sem versão nova atualiza calado. Ao voltar do segundo plano, confere o sw.js (`registration.update()`, no máximo 1 vez por hora).

## R3. Cronômetros

Modos, estado salvo, RCP (AHA 2025, SBC 2019) e decisões do dono: docs/cronometros.md. Ler antes de mexer no cronômetro.

## R4. Testes

Detalhe de cada teste, testes extras do envio, Safari, Playwright e limites do ambiente: docs/testes.md. Ler antes de rodar, criar ou mudar um teste.

- **Fontes em PDF:** WebFetch não abre PMC com reCAPTCHA; usar o PubMed MCP (`convert_article_ids` mostra se há PMC; `get_full_text_article`; `lookup_article_by_citation` + `get_article_metadata` dão PMID e DOI; alguns textos completos o PMC não entrega). Downloads por curl são bloqueados pelo proxy; WebFetch com `offset` lê PDFs grandes por partes. PDFs mandados pelo dono: `pdftotext -layout` (escaneados: `pdftoppm -r 200 -png` + `tesseract`; imagem da página com o Read); iris.who.int, NCBI, ResearchGate e rbqueimaduras.com.br não abrem no ambiente: pedir o PDF ao dono, que salva em `C:\Users\Ricar\Downloads` (a única pasta do PC que o chat usa, e só quando precisa de arquivo); `device_stage_files` traz o arquivo. Chat sem o PC ligado: pedir o anexo.
- Fontes das letras: geradas com `pyftsubset` (fontTools, `pip install fonttools brotli`); faixa e comando no HISTORICO, "Depois da 0.17.0 (2b95017)".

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
