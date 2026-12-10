# MedPrumo: instruções do projeto

App web (PWA) gratuito, sem anúncios e offline, com calculadoras, escores, consulta de medicamentos (CMED/ANVISA), CID-10 e cronômetros clínicos.
Público: estudantes e médicos no Brasil. Autor: Ricardo Jardim T. Privado, acadêmico de medicina. Site: https://rictav27.github.io/medprumo/

Este arquivo tem as regras completas e vale como instrução. A seção "Regras novas" de claude/CONTEXTO.md (doc do Project) vale mais que este arquivo enquanto não houver push.

---

## Onde está cada coisa

| Onde | O que |
|---|---|
| CLAUDE.md (este) | Regras de trabalho e referência técnica do código |
| claude/CONTEXTO.md (Project) | Estado atual, regras novas, pendências, decisões, ideias, cores |
| claude/FERRAMENTAS.md (Project) | Lista das ferramentas |
| claude/HISTORICO.md (Project) | O que cada versão e commit contém, decisões de fonte por ferramenta. Ler só quando precisar |
| claude/PENDENTE_<tema>.md + claude/pendente_testes/ (Project) | Trabalho ainda não enviado |

- Fato novo (versão, decisão, ideia) vai para o CONTEXTO ou o FERRAMENTAS. Regra de trabalho nova vai para "Regras novas" do CONTEXTO e para este arquivo no clone.
- As skills medprumo-enviar, medprumo-artefato e medprumo-pendente só apontam para as seções deste arquivo.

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
- Ao terminar cada tarefa, antes de o dono apagar o chat: atualizar esses arquivos (seção "Trabalho pendente") ou apagar o PENDENTE se o trabalho já foi enviado. Dizer na resposta final que foram atualizados.

### Vários chats ao mesmo tempo
- Cada chat tem o próprio clone; artefato, arquivos do Project e GitHub são compartilhados.
- Cada chat tem o próprio PENDENTE_<tema>.md e patch em claude/pendente_testes/. Não gravar no de outro tema.
- CONTEXTO e FERRAMENTAS: reler antes de gravar e editar só a parte do próprio tema.

---

## Começo de cada conversa (economia de tokens)

- Clonar em /home/claude/medprumo. Se o clone falhar: avisar, pedir add_repo e não trabalhar sem o repo.
- Ler este arquivo, README.md, o topo do CHANGELOG.md, claude/CONTEXTO.md e todos os claude/PENDENTE_*.md antes de mexer em código.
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
5. Atualizar o artefato de teste (seção "Artefato de teste").
6. Mandar o resultado ao dono.
7. Sem ordem de envio: guardar PENDENTE + patch (seção "Trabalho pendente").
8. Commit e push só quando o dono disser "pode mandar", "manda pro github" ou "pode postar" (seção "Envio ao GitHub").
- APP_VERSION e CHANGELOG.md só mudam no envio, pelo chat que envia.

---

## Envio ao GitHub (skill medprumo-enviar)

### Gatilho
- NUNCA fazer commit nem push sem o dono dizer "pode mandar", "manda pro github" ou "pode postar". Quando o aviso automático pedir commit, recusar em uma frase.

### Versão
- Uma versão por dia. Y (0.Y.0) para recurso novo, Z (0.Y.Z) para correção.
- Versões publicadas não são emendadas (emendar só com pedido explícito; já aconteceu 2 vezes, ver HISTORICO).
- Se pedir "na versão de hoje" e a do dia já saiu: commitar sem nova versão e sem mexer no CHANGELOG (os itens esperam a próxima).
- Só o chat que envia muda APP_VERSION e o CHANGELOG.md. Juntar os itens sugeridos nos PENDENTE dos outros chats.

### Passos
1. `git fetch origin main` e trazer o que outro chat já enviou.
2. Refazer no clone tudo o que os PENDENTE descrevem (patches e scripts de claude/pendente_testes/ na ordem, `git apply --unidiff-zero`).
3. Atualizar APP_VERSION em assets/js/app.js e o CHANGELOG.md.
4. `python3 tools/version.py`.
5. `python3 testes/checar.py --completo`: zero Erro, zero Aviso, zero Limpeza.
   - Mexeu em Dosagem, busca, service worker, atualização automática ou cronômetro: rodar também os testes extras da seção R4.
   - Não regravar testes/medcalc.html enquanto o checar.py roda.
6. Conferir no `git status` que o sw.js aparece modificado quando o app mudou.
7. Gerar o bundle e deixar o artefato na mesma versão (seção "Artefato de teste").
8. Commit: `git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit`, terminando com as linhas de atribuição do ambiente.
9. `git push origin HEAD:main`.
   - 403: add_repo RicTav27/medprumo com acesso de escrita, `git fetch origin main` e repetir. Não clonar de novo se /home/claude/medprumo já existir.
10. Conferir Actions e Pages: `gh run list -R RicTav27/medprumo -L 3`.
11. Mover o conteúdo dos PENDENTE enviados para CONTEXTO, FERRAMENTAS e HISTORICO (reler antes, editar só a parte do tema) e apagar do Project esses PENDENTE e seus patches e scripts.
12. Se o CLAUDE.md foi no push: conferir que contém tudo de "Regras novas" do CONTEXTO e esvaziar essa seção ("Nenhuma").
- Todo commit, mesmo sem versão nova: rodar `python3 testes/checar.py` (ou `tools/version.py`) e conferir o sw.js no `git status`.

### Fim do envio
- Mandar o relatório (testes/relatorio.html) se o dono pediu checagem.
- Dizer: versão enviada, testes rodados, estado do artefato, Actions/Pages, e "Contexto do projeto atualizado" com o que mudou.

---

## CHANGELOG

- Estilo patch notes (Keep a Changelog + SemVer): só o que muda para quem usa o app.
- Título: "## X.Y.Z Beta (DD/MM/AAAA)". Lista única por versão, sem subtítulos "###".
- Ordem: "Novas ferramentas: A, B, C" → outras novidades e melhorias → "Fontes atualizadas: A, B, C" → correções ("Corrigido o ...", sem dois-pontos) por último.
- Ferramentas novas: sempre com o nome, nunca só a contagem, todas numa linha, sem separar por especialidade.
- Mudança de conduta, dose, corte ou fonte: só o nome da ferramenta, na linha "Fontes atualizadas".
- Correções: frase sem dois-pontos ("Corrigido o X", "Corrigida a Y, que ..."); pequenas juntas numa linha. Erro clínico relevante ganha linha própria dizendo o que estava errado.
- Itens de uma linha, sem ponto final, no máximo 8. Agrupar a mesma ideia.
- Sem número de dose ou corte e sem ano ou edição de fonte; vale ano ou parêntese que faz parte do nome da ferramenta. Parêntese só para sigla, ex.: "(ASG)".
- Proibido "etc.", "incluindo", "e outros" e travessão.
- Não entram: mudança muito pequena, ajuste interno, ortografia pontual, limpeza de código, testes, ajuste visual menor (cores, logo, fontes das letras). Na dúvida, perguntar.
- `tools/version.py` confere essas regras em todas as versões e para com erro (inclusive data fora de DD/MM/AAAA e "###"). Nomes de ferramenta do app (`name:'...'`) ficam fora das checagens de ano e parêntese. O app guarda todas as versões no `CHANGES`.

---

## Artefato de teste (skill medprumo-artefato)

- Slug: 2cb0af96-88d5-47cb-b536-c2266df43776 (https://claude.ai/artifact/6X5MBMASjXbTUtRoaSFN3o).
- Atualizar SEMPRE que o app mudar, sem esperar pedido nem envio ao GitHub.
- O artefato não tem service worker nem pwa.js: atualização automática, aviso "App atualizado" e abertura pela cópia guardada só valem no site.
- Primeiro passo: get_artifact. Se a versão não for a que este chat publicou por último, outro chat mexeu.
- Sem PENDENTE e sem outro chat mexendo:
  1. `python3 tools/bundle.py dist/index.html` (dentro da pasta de trabalho, não em /tmp; dist/ é ignorado pelo Git).
  2. publish_files com slug, base_version e `as: index.html`.
- Com PENDENTE ou outro chat mexendo:
  - Usar só edit_version com trechos pequenos. Nunca publish_files com o bundle inteiro.
  - Se um old_text não for achado ou houver conflito: read_artifact e refazer o que faltar.
  - Não regerar com bundle.py sem antes refazer no clone tudo o que os PENDENTE descrevem, ou pegar o código do artefato.
  - Republicar inteiro só quando nenhum outro chat mexe, juntando todo trabalho pendente.
- Falha: se a publicação for negada pelo ambiente, não contornar; avisar no fim. (Já aconteceu e passou na nova tentativa a pedido do dono.)

---

## Trabalho pendente (skill medprumo-pendente)

Trabalho local sem push some quando a conversa acaba. Ao terminar uma tarefa sem envio:

### PENDENTE
1. Gravar claude/PENDENTE_<tema>.md com o suficiente para refazer.
   - Cada chat só grava o PENDENTE do próprio tema.
   - Se depende de outro PENDENTE, dizer a ordem.
   - Listar os itens sugeridos para o CHANGELOG (só o chat que envia mexe no CHANGELOG e no APP_VERSION).
2. Guardar o patch em claude/pendente_testes/ (`git diff -U0`) e conferir que aplica limpo.
   - Sem a linha CHANGES do app.js e sem o sw.js (o version.py regera).
   - testes/golden/ não vai para o Project.
3. Troca de valores por texto (ex.: cores) vira script com assert de que o texto antigo existe, não patch. Cada ajuste novo é um script novo, na ordem, listado no PENDENTE.

### CONTEXTO, FERRAMENTAS e HISTORICO
- Atualizar sozinho quando mudar algo duradouro: versão publicada, ferramenta nova ou removida, cor, teste, decisão de fonte, regra do dono, ideia ainda não decidida.
- Regra de trabalho nova: escrever em "Regras novas" do CONTEXTO e aplicar no CLAUDE.md do clone (entra no patch do PENDENTE).
- Reler o arquivo antes de gravar, editar só a parte do próprio tema, sem detalhes passageiros.
- Avisar no fim: "Contexto do projeto atualizado" e o que mudou.

---

## Testes

- Não rodar a cada mudança. Rodar só antes de enviar ou quando o dono pedir ("bug testing", "checa", "testa").
- Mudança pequena: só `node --check` e, se for visual, uma captura. Sem checar.py, sem teste extra e sem relatório não pedido.
- Antes do envio: `checar.py --completo` com 0 Erro, 0 Aviso, 0 Limpeza. Erro bloqueia o envio.
- Mandar o relatório (testes/relatorio.html) quando o dono pedir checagem.
- `./preparar.sh` (de dentro de testes/) só ao testar.
- Pesquisa na web só quando o fato pode ter mudado ou a conduta depende dele.
- Ao mexer em layout da tela inicial ou área segura: repetir em todas as famílias de iPhone (lista no HISTORICO, "Depois da 0.19.0 (28af094)").
- Detalhes de cada teste: seção R4.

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
- Sinônimos de busca (CID_SIN, MED_SIN): cada trecho tem que existir no texto da tabela do app.
- Z-Library e pirataria: não. Caminho legal para texto pago: CAPES/CAFe, COMUT, biblioteca, ou pedir o PDF ao dono.

---

## Padrões de texto e visual do app

- Ortografia pelo Acordo Ortográfico de 1990. Datas DD/MM/AAAA.
- Decimal com vírgula; milhar com ponto (4.090/µL). Espaço entre número e unidade e depois de ≥, ≤, <, > (o app junta com espaço inquebrável).
- Na digitação, ponto e vírgula são decimais, sem ponto de milhar ("1.500" = 1,5).
- Rótulos começam com maiúscula. Etiqueta do resultado sem ponto final; notas do resultado terminam com ponto.
- Rótulo opcional: "Nome (unidade) [opcional]". Medida em duas partes: grupo com título + "Anos"/"Meses" ou "Semanas"/"Dias", nunca "Nome: parte".
- Descrição curta (sub) da ferramenta na barra do topo, sem ponto final.
- "Como funciona" / "Pontuação e interpretação": uma frase por linha; ordem cálculo → faixas → conduta → limites, notas de fonte por último.
- Instrução ao usuário no imperativo ("Informe", "Confira"); conduta clínica no infinitivo ("Iniciar", "Usar").
- Texto enxuto e profissional, só o que muda a conduta ou a leitura do resultado. Sem frases sobre o próprio app ("o app mostra", "o app usa", "ao digitar, o outro é apagado") nem sobre o processo de busca da fonte ("não foi localizada", "não foi conferida", "fonte conferida em"): isso vai no CONTEXTO. Divergência entre fontes que muda a conduta fica (ex.: SBN contra diretriz europeia, MS contra ACOG). Falta de diretriz brasileira só entra, em uma linha, quando o médico precisa saber que o protocolo local pode diferir. Sem repetir no "Como funciona" o que o formulário ou o resultado já dizem.
- "Medicamentos", não "drogas" (exceto "drogas vasoativas"). Transaminases sempre "TGO/AST" e "TGP/ALT".
- Aviso de itens faltando: `out('acc','','','Faltam itens','Preencha os itens que faltam.')`.
- Aviso de rodapé: "Não substitui o julgamento clínico, confira antes de usar" (uma linha).
- Cores iguais nos dois temas, exceto as do tema; vermelho de ação perigosa #b3261e nos dois. Paleta e cores rejeitadas: CONTEXTO, seção "Cores". Não propor cores já rejeitadas.
- Botão de tema só na tela inicial. Sem animações decorativas.
- Layout: em pé, uma coluna; celular deitado e tela larga, duas colunas onde ajuda.
- Escala de texto em Atkinson: só .8rem (rodapé, fonte), .9rem (secundário, notas do resultado) e 1rem (corpo); títulos e números grandes à parte. Não usar .85rem nem .95rem em Atkinson. Rótulos em maiúsculas usam Barlow (`var(--display)`); selos com fundo (`.pill`, `.tag`) ficam em Atkinson.

---

## Não quebrar

- Wrapper escondido: `<div id hidden><div class="form">`, nunca `.form` no próprio wrapper com `hidden` (o `display:grid` anula `hidden`).
- Um só `MutationObserver` em `#app` e um só `keydown` global das caixas `.dlg`. Somar a eles, nunca criar outro.
- Qualquer `setTimeout` novo que desenhe na tela deve ser cancelado ao trocar de tela (`route()`).
- Número em texto sempre por `fmt()`; texto de fora no HTML sempre por `escH()`.
- Ids de campo únicos no app inteiro (conferir com grep).
- CSP: sem `style="..."`, `on...=`, `<script>` ou `<style>` embutidos no HTML gerado.
- Service worker: instalação com `cache:'no-cache'`; nunca `'reload'`, `'force-cache'` nem `'default'`.
- Dados não vão para `JSON.parse('...')` (medido pior com o app guardado).
- Fontes das letras: só arquivos 400 e 700; não declarar outros pesos nem acrescentar itálico.
- Não deixar servidor local ligado nas portas dos testes (`pkill -f http.server` antes do `checar.py`).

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
assets/data/medicamentos.js  base CMED
assets/data/cid10.js     CID-10 (ortografia AO1990)
assets/data/growth.js    curvas OMS (LMS) e INTERGROWTH
docs/img/logo.svg        logo do README
tools/version.py         lê o CHANGELOG ("## X.Y.Z Beta (DD/MM/AAAA)", lista única), grava CHANGES no app e atualiza o cache do sw.js
tools/bundle.py          gera um HTML único (artefato de teste; embute fontes em base64 e os 3 dados)
testes/                  scripts de teste (fora do app e do cache); testes/golden/ = referência do antigos.py
.github/workflows/checar.yml  checagem rápida a cada push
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
- **Atualização automática (`pwa.js`):** versão nova instalada com o app aberto → recarrega sozinho (`controllerchange` → `go()`; na tela `#cron` espera a saída). Depois: aviso "App atualizado para a versão X" com botão Novidades; some em 5 s (pausa com ponteiro ou foco). Compara `localStorage 'mpv'` com `APP_VERSION`; primeira visita não mostra aviso; commit sem versão nova atualiza calado.

## R3. Cronômetros

Modos: Simples, RCP e Dinâmica uterina (título "Cronômetros"). Estado `CR` {s, r, u} em localStorage 'cron', gravado a cada 1 s **só com cronômetro rodando** (`crOn()`), em cliques e ao ocultar a página; ao abrir, cada campo é saneado (`crFix`, `isT`, `crLoad`); `crTick` (setTimeout encadeado) comanda alertas e `CRON_PAINT`; tempo por `Date.now()`; Wake Lock enquanto roda. Em paisagem e tela larga, `#cv` vira duas colunas (relógio, ciclo e botões à esquerda; ritmo, drogas, metrônomo e registro à direita; DU com o resultado ao lado); o Simples sem ritmo nem resultado fica em uma coluna de 520 px.

RCP (AHA 2025, SBC 2019):
- Metrônomo 100, 110, 120/min na mesma caixa.
- Ciclo de 2 min; alerta aos 2 min "checar ritmo / trocar compressor"; "Checar ritmo: máximo de 10 s"; após 10 s, "Novo ciclo" fica vermelho. "Novo ciclo" antes de iniciar não faz nada.
- Ritmo: Chocável (FV / TV sem pulso) e Não chocável (AESP / assistolia); começa desmarcado em RCP nova.
- Cards "fazer agora":
  - Choque: a cada ritmo chocável marcado sem choque depois.
  - Adrenalina: imediata no não chocável; após o 2º choque no chocável; depois "próx. mm:ss" 3 min da última dose, amarelo de 3 a 5 min, "atrasada" após 5 min.
  - Amiodarona: 300 mg após o 3º choque; 150 mg após o 5º choque e ao menos 2 choques após a 1ª dose (SBC 2019, Resuscitation Council UK 2021; a AHA não define o momento da 2ª dose).
  - Em não chocável, choque e amiodarona ficam apagados.
- Trava de 1 s por botão de adrenalina (`dA`), amiodarona (`dM`) e choque (`dS`), sem indicação visual.
- Registro em linha do tempo (choque #e53935, droga #1a8f9b, ritmo #b87400, outros #7d8f98); botão Copiar usa `copyText`.
- Zerar RCP em vermelho #b3261e nos dois temas.
- Não corrigir (decisão do dono): relógio do aparelho que volta 1 h com a RCP rodando congela a contagem por 1 h.

## R4. Testes (pasta testes/; instruções em testes/README.md)

**Rotina padrão: `python3 testes/checar.py`** (~25 s: `tools/version.py` + hash do cache, bundle, audit, allpages, fuzz, numero, nenhum, dom19, dom20, ref, lint e `limpeza.js`); **`--completo`** (~3 min: + telas, antigos, temas, cores, cron17, seguranca, pwatest, pwa2); **`--tudo`** (+ `telas.py --todos` com 45 aparelhos e macaco, rodar em segundo plano); **`--seguido`** roda um teste por vez. Gera `testes/relatorio.html` e `.json` (Erro, Aviso, Limpeza; Erro bloqueia o envio; Aviso e Limpeza devem ser zero antes de enviar). Preparar com `./preparar.sh` (rodar de dentro de `testes/`).
- O `checar.py` roda `tools/version.py` no início e acusa Erro se o hash do `sw.js` não bater com os arquivos ou se um arquivo faltar na lista offline.
- **Não regravar `testes/medcalc.html` (bundle) enquanto o `checar.py` roda:** o lint lê o arquivo pela metade e acusa Erro falso.
- **Não deixar servidor local ligado nas portas dos testes** (ex.: 8766 do `seguranca.py`): dá falha falsa em "sem internet abre o app". Encerrar com `pkill -f http.server` antes do `checar.py`.
- `limpeza.js`: ícone sem uso, id inexistente em `TIPO_ESP`/`KW`, sinônimo da CID-10 que não acha código, alvo de `MED_SIN` inexistente, seletor CSS sem uso, declaração sobrescrita.
- **`telas.py`:** telas de base (celular, deitado, tablet, computador): tela inicial cabe e não vaza; todas as páginas em 11 larguras: estouro lateral, texto cortado, campo com fonte < 16 px, alvo de toque < 32 px; contraste WCAG nos dois temas. `--todos`: 45 aparelhos. `--fotos`: capturas em `telas_shots/` (ignorada pelo Git).
- **`antigos.py`:** roda `dom3` a `dom18`, `rev`, `fmt2`, `formato`, `meem` e `busca` e compara a saída com `testes/golden/`. Só mostra o que mudou. `--aceitar` regrava a referência, só depois de conferir a mudança.
- `colors.py` (no `--completo` como `cores`): cores fora dos tokens; ignora mistura com transparência e desenhos SVG.
- `cron17.js` (no `--completo`): relógio que pula, dados corrompidos, DU, layout 320/360/390, trava de 1 s, metrônomo ao pausar, relógio -1 h, salvar ao ocultar.
- `dom19.js`: Dosagem contra valores calculados à mão. `dom20.js`: busca com índice pela metade ou vazio dá o mesmo resultado que o índice completo.
- `numero.js`: tabela de 43 formas de digitar (ponto e vírgula decimais, sem milhar, texto inválido) e, em todas as ferramentas, "x.y" igual a "x,y" em todo campo não inteiro; preenche com inteiro os campos de `isInt`.
- `pwa2.py` (no `--completo`): título da aba, cor da barra do sistema por tema, atualização automática, abertura com rede lenta pela cópia guardada, servidor fora do ar, relógio dos cronômetros parado fora de uso.
- **Testes extras do envio (mexeu em Dosagem, busca, service worker, atualização automática ou cronômetro):** Dosagem → `dom19.js`; busca → `dom20.js` e `macaco.py` com sementes novas; service worker e atualização → `seguranca.py`, `pwatest.py`, `pwa2.py`; cronômetro → `cron17.js` e o `cronN.js` do trecho mexido.
- **Só à mão (fora do `checar.py`):** `cron.js` e `cron2` a `cron16` (`node testes/cronN.js "$PWD/testes/medcalc.html"`; o `cron.js` leva ~8 min), `fmtaudit.py`, `dump.js` (exporta o texto de todas as ferramentas em `testes/rev/`), `medchk.js`, `macaco.py [ações] [semente]` (vale rodar com sementes novas antes de versão grande), **`anticon.py`** (Escolha da anticoncepção contra a tabela da MEC 6; rodar ao mexer na ferramenta) e **`anticon_ordem.py [semente]`** (ordem aleatória e troca de idade no meio contra preenchimento limpo).
- **Revisão geral de resultados (scripts não guardados):** jsdom ou Playwright abre cada ferramenta, preenche (2 cenários; 40 preenchimentos aleatórios; ou mínimo, meio e máximo do LIM com a primeira, a do meio e a última opção), lê `#out` e procura NaN, ponto decimal, "1 pontos", nota sem ponto, hífen no lugar do sinal de menos, etiqueta repetida e valor do LIM recusado. Teclado: digitar "a1b 2,5c%e", "-3", "1.200" e colar "70kg" em todos os campos visíveis. Vale repetir ao criar muitas ferramentas. Demora ~4 min por semente, rodar em segundo plano.
- **Teste de uma ferramenta no navegador:** carregar `testes/medcalc.html#id` no Playwright, preencher por `evaluate` (valor com vírgula + evento `input`) e ler `#res` ou `.result`.
- **Auditorias à mão (scripts não guardados):** axe-core (npm, injetado com Playwright e `bypass_csp=True`) em todas as rotas nos dois temas; Lighthouse (`npx lighthouse` com `CHROME_PATH=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome` e `--chrome-flags="--headless=new --no-sandbox"`); downloads da primeira visita com servidor que registra 200/304 e perfil limpo (`launch_persistent_context`).
- **Emulação de aparelho:** `p.devices['Pixel 7']`, `'Galaxy S9+'`, `'iPhone 13'`, `'iPad (gen 7)'` no Playwright (Chromium; não é Samsung Internet nem Safari). Toque com `page.tap`; rotação trocando o viewport. Área segura: trocar `env(safe-area-inset-*)` por valor fixo via `page.route` no CSS, com `service_workers='block'` e o handler criado por função que devolve o handler.
- Outros: `seguranca.py` (CSP, dados salvos maliciosos ou corrompidos, service worker sem internet e instalação com `cache:'no-cache'`, nenhuma requisição externa além do contador, 3 fontes locais), `pwatest.py` (offline), `temas.js` (layout igual entre temas; `node temas.js <caminho absoluto do medcalc.html> shoot.py`, segundo argumento obrigatório), ESLint 8.57.
- **Safari (WebKitGTK):** Playwright WebKit não baixa aqui (o proxy bloqueia). O que funcionou: `apt-get install -y webkit2gtk-driver xvfb` e `pip install --break-system-packages selenium`; script com `webdriver.WebKitGTK` (Options com `binary_location=/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser` e argumento `--automation`), rodado com `xvfb-run -a`. Não é o Safari do iPhone. A janela do MiniBrowser tem largura mínima de 447 px: para simular iPhone, abrir a página num `<iframe>` do tamanho do aparelho, servido por `python3 -m http.server`. Não está no `checar.py`.
- Limite: Safari do iPhone real e Samsung Internet não rodam no ambiente. Firefox também não baixa.
- `set_offline` do Playwright não vale para o service worker: parar o servidor local.
- Rota de ferramenta é `index.html#id`. O ambiente não alcança fonts.googleapis.com nem o site publicado (proxy 403). `gh api` para repos/…/pages também dá 403; usar `gh api repos/RicTav27/medprumo`. `gh run list` funciona para Actions e Pages.
- Playwright: clicar em caixa de marcar e opções de `sel` pelo texto (ou `[data-for=ID][data-v=_x]`); botões `segd` por `#ID [data-v=x]`; relógio falso: `runFor` antes de ler contadores. Texto dentro de `details` fechado: abrir (`d.open=true`) antes de ler. `page.evaluate`/`wait_for_function` com string falham pela CSP (sem `unsafe-eval`): usar `bypass_csp=True` ou função.
- Revisão ortográfica: pyspellchecker (pt) + varredura de grafias pré-AO em app.js, cid10.js e medicamentos.js.
- Pasta testes/ não entra no cache do app.
- **Fontes em PDF:** WebFetch não abre PMC com reCAPTCHA; usar o PubMed MCP (`convert_article_ids` mostra se há PMC; `get_full_text_article`; `lookup_article_by_citation` + `get_article_metadata` dão PMID e DOI; alguns textos completos o PMC não entrega). Downloads por curl são bloqueados pelo proxy; WebFetch com `offset` lê PDFs grandes por partes. PDFs mandados pelo dono: `pdftotext -layout` (escaneados: `pdftoppm -r 200 -png` + `tesseract`; imagem da página com o Read); iris.who.int, NCBI, ResearchGate e rbqueimaduras.com.br não abrem no ambiente: pedir o PDF ao dono.
- Fontes das letras: geradas com `pyftsubset` (fontTools, `pip install fonttools brotli`); faixa e comando no HISTORICO, "Depois da 0.17.0 (2b95017)".

## R5. Segurança

- CSP no index.html (meta): `default-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' https://rictav27.goatcounter.com; object-src 'none'; base-uri 'none'; form-action 'none'`.
  - Proibido no HTML gerado: atributo `style="..."`, `on..."..."`, `<script>` e `<style>` embutidos. Estilo dinâmico só por `el.style`.
  - Recurso externo novo precisa entrar na CSP. `tools/bundle.py` tira a CSP do arquivo único.
- **Fontes:** 3 WOFF2 latin (SIL OFL 1.1) gerados com `pyftsubset` dos repositórios originais: Atkinson Hyperlegible 400 e 700 e Barlow Condensed 700 (`--display`). `@font-face` no topo do app.css; version.py inclui assets/fonts no cache. ≤ ≥ ≠ ≈ √ Δ estão nas fontes do app; subscritos, gregas, setas, ∛ ⋮ ★ ☆ caem na fonte do sistema.
- Texto de fora entra no HTML só com `escH()`. O título da aba usa `textContent` (`setTitle`).
- Dados salvos validados ao abrir: cron, fav, qs, ff, tema, mpv (`mpv` só vale no formato X.Y.Z). A origem rictav27.github.io é compartilhada com outros sites do dono no GitHub Pages (mesmo localStorage).
- Contador (GoatCounter): só rotas conhecidas; endereço desconhecido conta como "/".
- Service worker: instalação com `cache:'no-cache'` (confere cada arquivo com o servidor; 304 reaproveita a cópia do navegador; nunca usar `'force-cache'` nem `'default'`); na primeira visita o registro espera CID-10 e medicamentos; a página do app abre sempre da cópia guardada; outros endereços do site vão à rede e, sem internet, abrem o app guardado.
- O app não usa bibliotecas de terceiros.
- Não dá para impedir o app de abrir dentro de outro site (frame-ancestors não funciona por meta no GitHub Pages); risco baixo.
