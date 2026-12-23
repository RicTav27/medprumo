# MedPrumo: instruções do projeto

App web (PWA) gratuito, sem anúncios e offline, com calculadoras, escores, consulta de medicamentos (CMED/ANVISA), CID-10 e cronômetros clínicos.
Público: estudantes e médicos no Brasil. Autor: Ricardo Jardim T. Privado, médico, CRM-GO 42094. Site: https://rictav27.github.io/medprumo/

Este arquivo tem as regras completas e vale como instrução. A seção "Regras novas" de claude/CONTEXTO_ATUAL.md (doc do Project) vale mais que este arquivo enquanto não houver push.

---

## Onde está cada coisa

| Onde | O que |
|---|---|
| CLAUDE.md (este) | Regras de trabalho e referência técnica do código |
| claude/CONTEXTO_ATUAL.md (Project) | Estado atual, regras novas, decisões novas, pendências, cores. Curto, lido sempre |
| claude/DECISOES.md (Project) | Consulta: decisões e ideias até 16/12/2026. Buscar o tema antes de propor algo ao dono. Só leitura |
| claude/CONTEXTO_2.md e CONTEXTO.md (Project) | Consulta: histórico de tarefas e estado antigo (até 16/12/2026). Só leitura; o estado de hoje é o CONTEXTO_ATUAL |
| claude/FERRAMENTAS.md (Project) | Lista das ferramentas, gerada do app.js por claude/pendente_testes/gen_ferramentas.py (não editar à mão) |
| claude/HISTORICO.md (Project) | O que cada versão, commit e tarefa contém, decisões de fonte por ferramenta. Ler só quando precisar (busca) |
| claude/AUDITORIA_FONTES.md (Project) | Conferência de fonte e lógica por ferramenta, prazos de revisão |
| FONTE_<tema>.md (raiz do Project) | Transcrições de fontes oficiais lidas pelo Claude Duet, citadas pelo nome na AUDITORIA_FONTES (não mover) |
| claude/IDEIAS_*.md, FMB_*, FETALMED_*, REFERENCIAS_* (Project) | Material de apoio por tema; ler só quando a tarefa for desse tema |
| claude/PENDENTE_<tema>.md + claude/pendente_testes/ (Project) | Trabalho ainda não enviado |

- Fato novo vai para o CONTEXTO (versão, pendência, decisão, ideia), o HISTORICO (tarefa terminada) ou o FERRAMENTAS. Regra de trabalho nova vai para "Regras novas" do CONTEXTO e para este arquivo no clone.
- Docs do Project: a lista acima é fixa. Mudar doc existente só com project_write + `edits`, nunca apagar e recriar. Doc novo só PENDENTE_<tema>.md, patch ou FONTE_<tema>.md, depois de conferir com project_info que o caminho não existe. Quem cria um PENDENTE ou patch apaga no envio.
- Não passar ao dono tarefa de arrumar arquivo. Se um caminho travar por duplicata, contornar e registrar no CONTEXTO.
- Envio, artefato de teste e trabalho pendente: só nas skills medprumo-enviar, medprumo-artefato e medprumo-pendente.

---

## Como responder ao dono

### Antes de agir (o Claude erra aqui)
Os erros desta sessão não foram por falta de regra: a regra existia e não foi lida. Em 23/12/2026 o Claude rodou a checagem completa duas vezes sem pedido (a seção "Testes" proíbe) e só achou a diretriz brasileira da SBD depois de o dono cobrar duas vezes (a seção "Conteúdo médico" já mandava procurar).
- **Antes de rodar teste, conferir fonte, enviar ou mexer em corte: abrir a seção deste arquivo sobre aquilo e seguir.** `grep` no CLAUDE.md pelo tema custa segundos; refazer o trabalho custa a conversa inteira.
- **Não especular sobre o ambiente, a conta ou as ferramentas.** Sem saber por que algo aconteceu, dizer "não sei" e, se der, olhar. Em 23/12/2026 o Claude disse que a troca de modelo era limite de uso; era classificador de biologia, e o próprio app dizia isso na tela.
- **Número em resposta vem de comando rodado, não de memória.** No mesmo dia saiu "76 casos" onde eram 58.
- **Regra nova só se não existir ainda.** Se já existe, o certo é cumprir, e no máximo apontar onde falhou. Não duplicar regra entre CLAUDE.md e CONTEXTO_ATUAL.
- **Arquivo e organização do Project são do Claude, nunca tarefa para o dono** (22/12/2026: "não quero ficar tendo que apagar coisa"; 23/12/2026: "Se vira claude, já te falei que esses arquivos é só vc que mexe"). Caminho com 2 cópias não aceita `project_write` nem `project_delete`, e isso não vira pedido: usar o caminho como arquivo morto de consulta (`project_search` ainda acha) e gravar o que importa em outro doc que já existe. O dono autorizou reaproveitar arquivo em vez de criar novo (23/12/2026: "Se precisar, reaproveite esse arquivo"). Em "Só o dono pode fazer" só entra o que depende do aparelho ou dos olhos dele.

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
- Tudo que precisa sobreviver vai para: claude/CONTEXTO_ATUAL.md, claude/FERRAMENTAS.md, PENDENTE_<tema>.md + patch (Project) e CLAUDE.md, README.md e CHANGELOG.md (repo).
- Ao terminar cada tarefa, antes de o dono apagar o chat: atualizar esses arquivos (skill medprumo-pendente) ou apagar o PENDENTE se o trabalho já foi enviado. Dizer na resposta final que foram atualizados.
- "Estado atual" do CONTEXTO guarda só o estado de hoje; o que ficou velho vai para o HISTORICO.
- Não gravar planilhas grandes no Project: o limite é cerca de 2 MB de conhecimento (um TSV de 6 MB foi recusado em 14/12/2026).

### Vários chats ao mesmo tempo
- Cada chat tem o próprio clone; artefato, arquivos do Project e GitHub são compartilhados.
- Cada chat tem o próprio PENDENTE_<tema>.md e patch em claude/pendente_testes/. Não gravar no de outro tema.
- Para gravar: onde skills ou instruções do Project dizem "CONTEXTO" ou "DECISOES", usar claude/CONTEXTO_ATUAL.md; onde dizem "CONTEXTO_2", usar claude/HISTORICO.md.
- CONTEXTO e FERRAMENTAS: reler antes de gravar e editar só a parte do próprio tema.

---

## Começo de cada conversa (economia de tokens)

- Clonar em /home/claude/medprumo. Se o clone falhar: avisar, pedir add_repo e não trabalhar sem o repo.
- Ler este arquivo, README.md, o topo do CHANGELOG.md, claude/CONTEXTO_ATUAL.md e todos os claude/PENDENTE_*.md antes de mexer em código.
- claude/HISTORICO.md, claude/FERRAMENTAS.md e os docs de consulta: não ler inteiros; buscar (project_search) pelo id ou nome da ferramenta só quando a tarefa mexer nela.
- docs/testes.md e docs/cronometros.md: ler só quando a tarefa rodar ou mudar teste, ou mexer no cronômetro.
- docs/codigo.md (padrões de texto e visual, estrutura, como escrever uma ferramenta, segurança): ler só quando a tarefa mudar código, texto ou visual do app.
- docs/fontes.md (onde e como procurar fonte, o que não abre, como registrar): ler antes de conferir qualquer fonte médica.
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

Estrutura completa: docs/codigo.md (seção R1).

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
- **Trabalho não enviado:** skill medprumo-pendente (PENDENTE + patch, CONTEXTO, FERRAMENTAS e HISTORICO).
- As regras desses três assuntos ficam só nas skills; não repetir aqui. Regra nova de um deles: escrever em "Regras novas" do CONTEXTO e avisar o dono para atualizar a skill.

---

## Testes

- Não rodar a cada mudança. Rodar só antes de enviar ou quando o dono pedir ("bug testing", "checa", "testa").
- Mudança pequena: só `node --check` e, se for visual, uma captura. Sem checar.py, sem teste extra e sem relatório não pedido.
- **Antes do envio: `python3 testes/checar.py --envio`**, que escolhe sozinho pelo que mudou desde o GitHub (na dúvida, o completo). Mexeu em teste, rodar também o teste mexido; na busca, `macaco.py` com semente nova; no cronômetro, os testes extras. A regra que ele aplica:
  - **Só o rápido (`checar.py`, 0 Erro, 0 Aviso, 0 Limpeza):** texto, cor ou token de cor (o contraste já está no `fixas.py`), versão e CHANGELOG, dados de ferramenta com caso no `ref.js`, testes e workflows (rodar também o teste mexido), e volta a um estado já testado. Vale também para versão nova (0.X.0) sem mudança estrutural.
  - **Rápido + `antigos.py` (cerca de 1 min no total):** conta, conduta ou texto de ferramenta que já existe, inclusive Dosagem, sem mudar campos nem CSS. O `antigos.py` acusa se outra ferramenta mudou junto. Busca: idem, mais `macaco.py` com semente nova.
  - **`--completo`:** CSS de layout (tamanho, grid, espaçamento, área segura), HTML gerado ou componente novo, muitas ferramentas novas de uma vez (telas e axe), CSP, service worker, `pwa.js`, cronômetro (mais os testes extras de docs/testes.md), campo novo em formulário, e mudança de texto que afete muitas ferramentas (golden do `antigos.py`).
  - **Dúvida:** rodar o completo. Pedido do dono ("checa", "bug testing") também manda rodar o completo.
  - Erro bloqueia o envio. O job "completo" do GitHub Actions roda a cada push que mexe em app ou testes e é a segunda rede (o site publica mesmo se ele falhar, por isso o teste local vem antes): conferir depois do push. Sem Playwright no ambiente, vale só o rápido + Actions.
- Ferramenta nova ou com corte mudado: 2 a 3 casos no `testes/ref.js`, um de cada lado de cada corte, com o valor da fonte (nunca copiado do app).
- Mandar o relatório (testes/relatorio.html) quando o dono pedir checagem.
- `./preparar.sh` (de dentro de testes/) só ao testar.
- Pesquisa na web só quando o fato pode ter mudado ou a conduta depende dele.
- Ao mexer em layout da tela inicial ou área segura: repetir em todas as famílias de iPhone (lista no HISTORICO, "Depois da 0.19.0 (28af094)").
- Detalhes de cada teste: docs/testes.md.
- **Antes de versão grande (0.X.0):** rodar de novo a auditoria de segurança da Cloudflare (a mesma de 12/12/2026) e comparar com a linha de base (`baseline.json`, só no PC do dono, em `Downloads\medprumo-validacao-resumo`; pedir o arquivo). Achado novo ou pior que a linha de base bloqueia o envio até o dono decidir; achado que sumiu sai da linha de base.

---

## Conteúdo médico

- Nunca inventar número, dose, ponto de corte, escore, incidência ou nome de estudo.
- Conferir na fonte primária mais recente (artigo original, diretriz em vigor) antes de colocar.
- Antes de usar qualquer fonte (inclusive numa revisão), confirmar que é a versão em vigor: procurar se foi substituída ("replaces", "replaced by"), reafirmada ou atualizada, e usar a edição final, nunca versão preliminar ou rascunho. Procurar também protocolo brasileiro mais novo sobre o mesmo tema. Dizer na resposta qual versão foi conferida. Preferir diretrizes brasileiras (Ministério da Saúde, SBC, SBPT, SBP, FEBRASGO, SBGG) e citar a internacional quando divergir, dizendo qual é qual.
- Sociedade brasileira vence a internacional (SBN, AMIB, SBEM, SBQ e as acima), mesmo quando for só material de discussão clínica e não diretriz formal: usar, dizer na fonte e no "Cálculo e interpretação" que não é diretriz formal, e citar a internacional que diverge. Protocolo de hospital, apostila e site de cursinho não contam como sociedade.
- **Buscar a sociedade brasileira é passo obrigatório, não opcional (23/12/2026):** antes de fechar corte, critério ou conduta, procurar pelo TEMA no site da sociedade da área (SBD, SBN, AMIB, SBC, SBPT, SBP, FEBRASGO, SBGG, SBEM, ABRAMEDE), não só pela palavra "diretriz". Material educativo, capítulo e consenso contam. Quando não existir documento brasileiro, anotar no `testes/fontes_registro.json` que foi procurado e não achado, com a data, para o próximo chat não repetir a busca. Na gasometria isso falhou: a diretriz de cetoacidose da SBD (critério por pH venoso) só foi achada depois que o dono cobrou.
- Itens e pontos de escore seguem o artigo original; conduta e limites seguem a diretriz mais recente, brasileira primeiro. Número sem fonte primária sai do app.
- **Antes de mudar fórmula, corte ou conduta (23/12/2026, dono: "Não pode fazer erros assim, nunca mais"):** na Gasometria o Claude trocou 3,5 por 5 com base em um estudo, sem ler a revisão de 2025 que já sabia existir, e o app passou a errar casos clássicos. Ordem obrigatória:
  1. Ler o original E a revisão ou diretriz mais nova. Se uma delas não abrir, pedir o PDF ao dono e não mudar o código.
  2. Fontes divergentes: mostrar a divergência e o efeito no resultado ao dono e esperar a escolha dele.
  3. Rodar no app casos clínicos publicados, com resposta conhecida, de cada fonte, antes e depois da mudança. Caso que piora bloqueia a mudança.
  4. Pôr esses casos no `testes/ref.js` e só então atualizar o artefato.
- Escalas: preferir a versão brasileira validada (texto dos itens) e citar o original junto.
- Se a fonte não define algo, não completar: dizer o que falta e perguntar.
- Cada ferramenta tem "Fonte: …" no rodapé.
- Toda conferência de fonte atualiza `testes/fontes_registro.json` (uma linha por ferramenta: tipo, data, o que foi lido) e, se a fonte pode mudar, `testes/fontes_revisao.json`. Detalhe longo vai para claude/AUDITORIA_FONTES.md (Project). **Só rechecar** se passou do prazo, se saiu versão nova da fonte, se o tipo não é P ou se o dono pedir. Secundária não fecha conferência. Passo a passo, rotas que funcionam e as que não funcionam: docs/fontes.md.
- Sinônimos de busca (CID_SIN, MED_SIN): cada trecho tem que existir no texto da tabela do app.
- Z-Library e pirataria: não. Caminho legal para texto pago: CAPES/CAFe, COMUT, biblioteca, ou pedir o PDF ao dono.

---

## Padrões de texto e visual do app

Ortografia, números, unidades, textos das ferramentas, cores e layout: docs/codigo.md. Ler antes de mudar texto ou visual do app.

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

Árvore de pastas e o que cada arquivo faz: docs/codigo.md.

## R2. Como uma ferramenta é escrita (app.js)

Objeto da `TOOLS`, `form`, `sync`, `calc`, `out`, `how` e funções de apoio: docs/codigo.md. Ler antes de criar ou mudar uma ferramenta.

## R3. Cronômetros

Modos, estado salvo, RCP (AHA 2025, SBC 2019) e decisões do dono: docs/cronometros.md. Ler antes de mexer no cronômetro.

## R4. Testes

Detalhe de cada teste, testes extras do envio, Safari, Playwright e limites do ambiente: docs/testes.md. Ler antes de rodar, criar ou mudar um teste.

- **Fontes em PDF:** WebFetch não abre PMC com reCAPTCHA; usar o PubMed MCP (`convert_article_ids` mostra se há PMC; `get_full_text_article`; `lookup_article_by_citation` + `get_article_metadata` dão PMID e DOI; alguns textos completos o PMC não entrega). Downloads por curl são bloqueados pelo proxy; WebFetch com `offset` lê PDFs grandes por partes. PDFs mandados pelo dono: `pdftotext -layout` (escaneados: `pdftoppm -r 200 -png` + `tesseract`; imagem da página com o Read); iris.who.int, NCBI, ResearchGate e rbqueimaduras.com.br não abrem no ambiente: pedir o PDF ao dono, que salva em `C:\Users\Ricar\Downloads` (a única pasta do PC que o chat usa, e só quando precisa de arquivo); `device_stage_files` traz o arquivo. Chat sem o PC ligado: pedir o anexo.
- Fontes das letras: geradas com `pyftsubset` (fontTools, `pip install fonttools brotli`); faixa e comando no HISTORICO, "Depois da 0.17.0 (2b95017)".

## R5. Segurança

CSP, `escH()`, dados salvos, contador, service worker e fontes das letras: docs/codigo.md. Ler antes de mudar HTML gerado, CSP, service worker ou dados salvos.
