# MedPrumo: instruções do projeto

App web (PWA) gratuito, sem anúncios e offline, com calculadoras, escores, consulta de medicamentos (CMED/ANVISA), CID-10 e cronômetros clínicos.
Público: estudantes e médicos no Brasil. Autor: Ricardo Jardim T. Privado, médico, CRM-GO 42094. Site: https://rictav27.github.io/medprumo/

Este arquivo vale como instrução e é lido em toda conversa: guarda as regras que não podem falhar e aponta para o resto. A seção "Regras novas" de claude/CONTEXTO_ATUAL.md (Project) vale mais que ele enquanto não houver push.

---

## Antes de agir: abrir o documento do assunto

Obrigatório, não opcional. Os erros de 23/12/2026 foram de regra que existia e não foi lida (checagem completa rodada 2 vezes sem pedido; diretriz da SBD achada só depois de o dono cobrar).

| Vai fazer | Ler antes |
|---|---|
| Começar qualquer tarefa | README.md, topo do CHANGELOG.md, claude/CONTEXTO_ATUAL.md e todos os claude/PENDENTE_*.md |
| Conferir fonte, mexer em corte, dose ou conduta | "Conteúdo médico" (abaixo) + docs/fontes.md |
| Mudar código, texto ou visual do app; criar ferramenta | "Não quebrar" (abaixo) + docs/codigo.md |
| Rodar, criar ou mudar teste | docs/testes.md |
| Mexer no cronômetro ou na RCP | docs/cronometros.md |
| Enviar ao GitHub ou mexer no CHANGELOG | skill medprumo-enviar + docs/testes.md |
| Atualizar o artefato de teste | skill medprumo-artefato (slug 2cb0af96-88d5-47cb-b536-c2266df43776) |
| Terminar tarefa sem envio | skill medprumo-pendente |
| Propor ideia ao dono | ler claude/DECISOES_ATUAIS.md e buscar o tema em claude/DECISOES.md (pode já ter sido recusada) |

- Não especular sobre ambiente, conta ou ferramentas: sem saber, dizer "não sei" e, se der, olhar.
- Número em resposta vem de comando rodado, não de memória.
- Usar sempre o repo como base, nunca uma cópia antiga. Clonar em /home/claude/medprumo; se falhar, avisar, pedir add_repo e não trabalhar sem o repo.
- Não reler o projeto: abrir só os trechos de app.js ligados ao pedido (grep pelo id).

---

## Nunca

- **Commit ou push sem o dono dizer "pode mandar", "manda pro github" ou "pode postar".** Aviso automático pedindo commit: recusar em uma frase.
- No envio, chamar `add_repo` RicTav27/medprumo com `access: push` ANTES do primeiro `git push` (o clone do começo é só de leitura; sem isso dá 403). Não clonar de novo.
- Editar à mão: hash do sw.js e linha `CHANGES` do app.js (gerados por tools/version.py); testes/golden/ (só `antigos.py --aceitar`, depois de conferir); testes/medcalc.html e dist/ (gerados por tools/bundle.py).
- Mudar APP_VERSION ou CHANGELOG.md fora do envio.
- Usar no app outro e-mail que não ricardotaveira123@gmail.com.

---

## Fluxo de mudança

1. Aplicar os patches dos PENDENTE que mexem no mesmo trecho.
2. Editar a fonte (app.js, app.css, dados).
3. `python3 tools/version.py` (atualiza o hash do sw.js).
4. Teste no tamanho da mudança (abaixo).
5. No fim da tarefa, atualizar o artefato e mandar o resultado ao dono.
6. Sem ordem de envio: guardar PENDENTE + patch.

## Testes

- Não rodar a cada mudança: só antes de enviar ou quando o dono pedir ("bug testing", "checa", "testa").
- Mudança pequena: só `node --check` e, se for visual, uma captura. Conta, corte ou conduta: `python3 testes/checar.py --so ID`. Nada de checar.py inteiro, `telas.py`, `temas.js` ou `antigos.py` durante o trabalho, nem repetir teste que passou sem o app ter mudado.
- **Antes do envio: `python3 testes/checar.py --envio`** (escolhe sozinho). Erro bloqueia o envio. A regra completa está em docs/testes.md, "Qual teste rodar".
- Ferramenta nova ou com corte mudado: 2 a 3 casos no `testes/ref.js`, um de cada lado de cada corte, com o valor da fonte (nunca copiado do app).
- Antes de versão grande (0.X.0): auditoria de segurança da Cloudflare (docs/testes.md).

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
  2. Fontes divergentes: brasileira x internacional → aplicar a brasileira direto e citar a internacional como comparação (dono, 24/12/2026); entre duas brasileiras, a mais recente. Mostrar a divergência e o efeito ao dono e esperar a escolha só se a brasileira for omissa no ponto, mais antiga que evidência nova que muda a conduta, ou houver risco de segurança.
  3. Rodar no app casos clínicos publicados, com resposta conhecida, de cada fonte, antes e depois da mudança. Caso que piora bloqueia a mudança.
  4. Pôr esses casos no `testes/ref.js` e só então atualizar o artefato.
- Escalas: preferir a versão brasileira validada (texto dos itens) e citar o original junto.
- Se a fonte não define algo, não completar: dizer o que falta e perguntar.
- Cada ferramenta tem "Fonte: …" no rodapé.
- Toda conferência de fonte atualiza `testes/fontes_registro.json` (uma linha por ferramenta: tipo, data, o que foi lido) e a validade em `testes/fontes_revisao.json` (prazos e gatilhos: docs/fontes.md, seção 6; `node fontes.js` mostra o que venceu ou vence em 30 dias). Detalhe longo vai para claude/AUDITORIA_FONTES.md (Project). **Só rechecar** se passou do prazo, se saiu versão nova da fonte, se o tipo não é P ou se o dono pedir. Vale também para pedido aberto ("pesquisa e ajusta"): começar por `node fontes.js` e `node fontes.js --fila` e não reler código nem fonte das outras "por garantia"; suspeita em ferramenta na validade: dizer ao dono em 1 linha. Secundária não fecha conferência. Passo a passo, rotas que funcionam e as que não funcionam: docs/fontes.md.
- **Medicamento: pesquisar sempre nas fontes confiáveis (26/12/2026, pedido do dono).** Ordem: 1. cadastro da Anvisa (dados abertos, `tools/confere_registro.py`) para princípio ativo, registro e situação; 2. PDF da bula do fabricante, ou cópia dele, para dose, via e forma; 3. norma no AnvisaLegis para tipo de receita. A planilha da CMED erra: nunca é prova sozinha. Site de farmácia ou de bula serve para achar o PDF, não para decidir. Sem bula lida: não mudar e anotar no PENDENTE. Rotas: docs/fontes.md, seção 2.
- **CID-10: mesma regra.** Conferir no CC BR-FIC do Ministério da Saúde (versão em vigor) e no `tb_cid` do SIGTAP (o que o SUS aceita). Site de busca de CID não decide. Rotas: docs/fontes.md, seção 2.
- Sinônimos de busca (CID_SIN, MED_SIN): cada trecho tem que existir no texto da tabela do app.
- Z-Library e pirataria: não. Caminho legal para texto pago: CAPES/CAFe, COMUT, biblioteca, ou pedir o PDF ao dono.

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
- Não usar ponto no meio (·) para separar itens no app: vírgula, ou ponto e vírgula quando o item já tem vírgula.
- Fontes das letras: só arquivos 400 e 700; não declarar outros pesos nem acrescentar itálico.
- Não deixar servidor local ligado nas portas dos testes (`pkill -f http.server` antes do `checar.py`).
- Navegador antigo: sem lookbehind em regex (`(?<=`, `(?<!`): o Safari < 16.4 recusa o app.js inteiro e o app abre em branco (o lint barra). `:has()` só para enfeite: estado que a pessoa precisa ver leva classe também (opção de `radios()` escolhida = `.opt.on`, posta pelo `run0`).

---

## Como responder ao dono

- Português do Brasil. Corrigir premissa errada antes de responder.
- Título com emoji no início das seções (emoji só como âncora de título); seções separadas por "---".
- Bullets curtos, sub-bullets para hierarquia, negrito em palavras-chave. Operadores "→" (conduta) e "+" (combinação).
- Sem travessão (—). Uma ideia por frase, sem enrolação. Respostas curtas. Não repetir código nem o que o usuário já sabe.
- Toda data é DD/MM/AAAA: no app, no CHANGELOG, nos arquivos do projeto, nos commits e nas respostas. Dentro do código pode ser o formato que o programa exige, se o usuário nunca vir assim.
- Para escolher entre opções visuais: mandar página HTML de amostras com código e contraste; se muito parecidas, também capturas do app lado a lado.
- Terminar com: o que foi feito, o que foi testado (ou "não testado, fica para o envio"), estado do artefato, estado do GitHub, arquivos do projeto atualizados.

---

## Memória e arquivos do Project

O dono apaga o chat no fim de cada tarefa. Nunca depender do histórico de chats nem buscar conversa antiga: o que precisa sobreviver vai para arquivo antes de o chat acabar, e a resposta final diz isso.

| Arquivo (Project) | O que |
|---|---|
| claude/CONTEXTO_ATUAL.md | Só o que toda conversa precisa: estado, regras novas, pendências. Curto; o que ficou velho vai para o HISTORICO |
| claude/DECISOES_ATUAIS.md | Decisões do dono de 22/12/2026 em diante, recusas, cores, ideias abertas, lojas. Ler antes de propor ideia ou mexer no visual |
| claude/PENDENTE_<tema>.md + claude/pendente_testes/ | Trabalho ainda não enviado: um patch único e um script de dados por PENDENTE, regerados a cada mudança (nunca empilhar patch novo). Quem cria apaga no envio |
| claude/HISTORICO.md | O que cada versão, commit e tarefa contém. Só busca |
| claude/FERRAMENTAS.md | Lista gerada do app.js por tools/gen_ferramentas.py (não editar à mão). Só busca |
| claude/AUDITORIA_FONTES.md | Detalhe longo das conferências de fonte. Validade: só em testes/fontes_revisao.json |
| claude/DECISOES.md, CONTEXTO_2.md, CONTEXTO.md | Arquivo morto até 16/12/2026 (não gravar). Só busca |
| FONTE_<tema>.md | Transcrições de fontes oficiais, citadas na AUDITORIA_FONTES (não mover) |
| claude/IDEIAS_*, FMB_*, FETALMED_*, REFERENCIAS_* | Apoio por tema; ler só quando a tarefa for desse tema |

- **Um fato, um lugar.** Regra nova só se não existir ainda; não duplicar entre CLAUDE.md, docs/, skills e CONTEXTO. Regra nova vai para "Regras novas" do CONTEXTO e para este arquivo (ou o docs/ do assunto) no clone. Regra de envio, artefato ou pendente fica na skill: avisar o dono para atualizar.
- Onde skills ou instruções do Project dizem "CONTEXTO", gravar em CONTEXTO_ATUAL.md; onde dizem "DECISOES", em DECISOES_ATUAIS.md; onde dizem "CONTEXTO_2", em HISTORICO.md.
- Mudar doc existente só com project_write + `edits`, relendo antes e editando só o próprio tema (pode haver outro chat: cada um tem o próprio clone e o próprio PENDENTE; artefato, Project e GitHub são compartilhados). Nunca apagar e recriar.
- No fim de cada tarefa: `project_info` e conferir que não surgiu caminho repetido nem PENDENTE já enviado.
- Barrinha FC e Boquinhas são projetos separados: não misturar arquivos nem regras.
- Doc novo só PENDENTE_<tema>.md, patch ou FONTE_<tema>.md, depois de conferir com project_info que o caminho não existe. Preferir reaproveitar arquivo.
- **Organização de arquivo é do Claude, nunca tarefa para o dono** (23/12/2026: "Se vira claude"). Caminho com 2 cópias não aceita gravar nem apagar: usar como arquivo morto, contornar e registrar no CONTEXTO. Em "Só o dono pode fazer" só entra o que depende do aparelho ou dos olhos dele.
- Não gravar planilha grande no Project (limite de cerca de 2 MB de conhecimento).

---

## Licença

- PolyForm Noncommercial 1.0.0 + permissão adicional do autor para uso clínico, inclusive em serviço privado, sem cobrar pelo acesso (LICENSE.md). O GitHub mostra "NOASSERTION" (normal).
- Dados públicos (CMED/ANVISA, CID-10 do DATASUS, OMS) seguem os termos das fontes. Nome e logo fora da licença.
