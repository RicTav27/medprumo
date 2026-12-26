# Como procurar e registrar fontes

Ler antes de conferir a fonte de qualquer ferramenta. As regras de conteúdo (qual fonte vence, nunca inventar número) estão no CLAUDE.md, seção "Conteúdo médico".

## 1. Antes de procurar

1. `cd testes && node fontes.js --fila`: mostra o que falta conferir na primária, por tipo.
2. Linha da ferramenta em `testes/fontes_registro.json`: tipo, data e o que foi lido.
3. Ferramenta já P, sem prazo vencido em `testes/fontes_revisao.json` e sem versão nova da fonte: não rechecar.
4. Buscar o id em claude/AUDITORIA_FONTES.md (Project) quando precisar do detalhe.

| Tipo | Significa | Rechecar? |
|---|---|---|
| P | Primária lida: artigo, diretriz, formulário oficial ou outra publicação dos próprios autores que traz a escala inteira. A nota diz qual e se foi só parte | Só se vencer ou sair versão nova |
| A | Resumo do artigo original traz todos os itens, pontos e cortes que o app usa | Não, salvo versão nova |
| R | Primária só no resumo ou em trecho | Sim, quando houver acesso |
| S | Só secundária | Sim |
| ? | Conferida antes, sem anotar o tipo | Sim |
| C | Só conta, sem fonte médica | Não |
| N | Nunca conferida | Sim, primeiro as que mudam dose ou conduta |

## 2. Onde procurar, na ordem

1. **PubMed Central, no navegador embutido do PC do dono.** Abrir um artigo do PMC numa aba. Dali, `fetch('/articles/PMCxxxx/')` + `DOMParser` lê vários de uma vez, sem abrir um por um. As tabelas ficam em `section.tw`.
2. **Descobrir se há texto aberto:** da mesma aba, a API do Europe PMC responde: `https://www.ebi.ac.uk/europepmc/webservices/rest/search?format=json&resultType=lite&query=EXT_ID:<PMID>`. O campo `pmcid` diz se está no PMC. Com `resultType=core` vem o resumo (`abstractText`). Dá para pedir dezenas de artigos em paralelo.
3. **SciELO (versões brasileiras):** abrir https://www.scielo.br numa aba (com https, senão o fetch falha). Dali, `fetch('/scielo.php?script=sci_arttext&pid=<PID>&lng=pt')`. O PID sai do DOI (10.1590/S1806-37132007000400008 → S1806-37132007000400008). Em artigo antigo a tabela é imagem: trocar o `body` da aba pelas imagens de `minio.scielo.br` e tirar captura.
4. **Diretriz brasileira:** SBC no PMC (Arq Bras Cardiol) e SBPT no PMC (J Bras Pneumol). Ministério da Saúde: PDF do gov.br por WebFetch, com `offset` nos longos.
5. **Diretriz internacional aberta:** site oficial (nice.org.uk, kdigo.org) por WebSearch e WebFetch. O PDF da GOLD não abre: o dono manda.
6. **Formulário oficial de escala (NIHSS, MNA, ECOG, GCS):** WebSearch com `allowed_domains` do dono da escala, depois WebFetch.
7. **PDF que o dono já tem:** pasta Downloads do PC, só o arquivo da tarefa.
8. **Diretriz fechada no site da revista:** procurar pelo título + PDF. Sociedades e hospitais hospedam a cópia (AAP 2022 na spp.pt, ESGE 2026 na esge.com, NPIAP e CAM-ICU na vumc.org).
9. **Tabela grande em PDF:** abrir o site numa aba, `fetch` do PDF e `pdfjs-dist` (cdn.jsdelivr.net). Comparar os valores com os do app por código, usando a posição das colunas.
10. **Artigo antigo no PMC sem texto:** a página traz as imagens em `cdn.ncbi.nlm.nih.gov/pmc/blobs/`. Pôr 2 no `body` da aba e tirar captura (Rockall, Ramsay).

11. **Tabela de um escore reproduzida em artigo aberto (rota mais rápida para muitos escores de uma vez):** numa aba do PMC, buscar na API do Europe PMC com `OPEN_ACCESS:Y AND IN_EPMC:Y`, abrir cada artigo com `fetch('/articles/PMCxxxx/')` (cerca de 1 s cada, 2 por vez) e filtrar `section.tw` por palavras do escore. Não usar o `fullTextXML` da API: leva 12 s por artigo. Rodar em segundo plano e guardar em `window`, porque a chamada cai em 45 s.
12. **Documento de instituição brasileira (ILAS, sociedades):** procurar o PDF dentro do site da própria instituição (`ilas.org.br/wp-content/uploads/`), não só protocolo de hospital que a cita. O protocolo de hospital mistura critérios próprios.
13. **Manuscrito do autor:** repositório da universidade (lup.lub.lu.se, monash.edu, core.ac.uk) costuma ter o artigo inteiro.

### Medicamentos: cadastro e bula (26/12/2026)

- **Fonte oficial:** dados abertos da Anvisa, `https://dados.anvisa.gov.br/dados/` (`DADOS_ABERTOS_MEDICAMENTOS.csv`, `CONSULTAS/PRODUTOS/TA_CONSULTA_MEDICAMENTOS.CSV`, `TA_PRECO_MEDICAMENTO.csv`, `TA_RESTRICAO_MEDICAMENTO.csv`). Traz registro, princípio ativo, situação e restrição. O shell não alcança o site; o navegador em nuvem abre a pasta.
- **Mesmos arquivos pelo shell:** `git clone --depth 1 https://github.com/Diorgerb/medicamento-aberto` (pasta `public/fontes`, atualizado sozinho, com SHA-256 no manifesto). É cópia de terceiro: conferir o SHA-256 e que os produtos batem com os do app antes de usar.
- **Conferir a base:** `python3 tools/confere_registro.py PASTA`. Rodar a cada tabela nova da CMED. Mostra só o que não bate e ainda não foi lido (o lido fica em `tools/registro_ok.json`).
- **O cadastro não decide sozinho:** lista excipiente e fórmula antiga do mesmo registro, e às vezes erra a forma (tofacitinibe 5 mg da Fiocruz como liberação prolongada). Diferença → ler a bula.
- **Bula:** WebSearch com nome + laboratório + "bula" + dose. Preferir o PDF do fabricante (cristalia.com.br, eurofarma.com.br, zambon.com); depois a cópia do PDF em farmácia ou no bula.gratis. bulas.med.br e consultaremedios servem para achar, não para decidir sozinhos.
- **Não funciona:** Bulário Eletrônico (abre, mas a busca volta vazia no navegador em nuvem), smerp.com.br (sem dados), bula-anvisa.s3 pelo shell (bloqueado).

### CID-10 (26/12/2026)

- **Fonte oficial:** CC BR-FIC, centro da OMS no Ministério da Saúde: `http://plataforma.saude.gov.br/cc-br-fic/` (só http; abre no navegador em nuvem). Traz a tabela da versão 2019, a lista de códigos incluídos, excluídos e alterados e as notas técnicas.
- **Versão em vigor:** o SIM usa a CID-10 versão 2019 desde 01/2025 (antes, 2008). CID-11: a Nota Técnica 45/2026 diz que não entra em 2027. Rever quando sair o novo cronograma.
- **O que o SUS aceita:** `tb_cid.txt` do SIGTAP (cópia em github.com/raphaelfh/omnisus, `sources/sigtap/`). Em 11/2026 só trazia parte dos códigos novos e mantinha os que saíram.
- **Tabela 2019 pelo shell:** github.com/almeidava93/intrepid-datasus, PR 39, `cid10_sim.csv` (gerado dos CNV do DATASUS; 186 novos, 235 alterados e 105 excluídos, igual ao documento do DATASUS).
- **Título em inglês da OMS:** `icd10-to-icd11.json` em github.com/SidneyBissoli/medical-terminologies-mcp (tabela de transição da OMS). Serve para conferir a tradução.
- **Nomes alterados em 2019:** a tradução do DATASUS tem erros ("Peludo - leucemia de células"). Dos 235, entraram os que mudaram de sentido ou de termo, conferidos com o inglês; ficaram fora os que só mudaram a grafia.

## 3. O que não funciona (não tentar de novo)

| Onde | O que acontece |
|---|---|
| curl, wget, Python no ambiente | Proxy bloqueia sites fora do GitHub e dos pacotes |
| WebFetch no PMC | Cai no reCAPTCHA. Usar o navegador embutido |
| Wiley (Tokyo 2018, sociedades) | Verificação repete mesmo depois de passar (22/12/2026) |
| AHA Journals, JAMA, Lancet | Verificação de robô. Nunca contornar |
| PDF do PMC (CURB-65, McIsaac) | Passa por verificação e a página não traz imagem |
| PDFs das reuniões do TG18 (jshbps.jp) | Sem texto para ler |
| publications.aap.org (Pediatrics) | WebFetch dá erro no site (22/12/2026) |
| journals.lww.com (ASA 2025) e acog.org | Verificação de robô ou erro no site (22/12/2026) |
| Z-Library e parecidos | Proibido |

Texto pago: ficar com o resumo, marcar R e dizer na resposta o que falta. O dono pode abrir pela CAPES.

## 4. Armadilhas já vistas

- Resumo no PubMed e no SciELO troca "≥" por ">" (PHQ-9 de Santos 2013: o resumo diz > 9, a tabela diz ≥ 9). Corte vale o da tabela.
- Site secundário erra (MSD com a febre do Duke). Secundária não fecha conferência.
- Versão nova pode manter os critérios da antiga: conferir na antiga aberta e dizer isso na nota (Tokyo 2018 e 2013).
- Diretriz pode mudar um ponto do escore original (troponina do HEART). Seguir a regra do CLAUDE.md e contar a diferença no "Cálculo e interpretação".
- Diretriz citada pode ter sido substituída: buscar "update" + o ano atual antes de ler (a ESGE de 2021 virou a de 2026).
- Revista ou ano da citação também erram (Fugulin): conferir junto com o número.
- A mesma escala pode ter versões com pontos diferentes (Finnegan: tônus vale 1 ou 2). Achar a versão citada antes de chamar de erro.
- O corte pode variar entre estudos (Norton): dizer isso no "Cálculo e interpretação", sem escolher no escuro.
- Livro do NCBI: as tabelas ficam em páginas separadas (`/books/NBKxxx/table/`).
- Leitura automática de tabela perde célula vazia: na AAP 2022 a hora 0 é vazia e tudo parecia deslocado 1 hora. Conferir a posição da coluna antes de chamar de erro.
- Faixa de risco copiada de artigo de revisão pode ser de outro ano do mesmo autor (McIsaac: as faixas são de 2004, não de 1998).
- Escore com regra de combinação (STOP-Bang): o app tem que calcular a regra, não só avisar em texto.
- Unidade da pergunta também é fonte: o AUDIT conta dose de 10 g, e o app usava 14 g (dose dos EUA). Conferir a definição que a escala usa, não só os pontos.
- Escore citado pelo artigo original pode ser de versão modificada (CPIS: Singh 2000, não Pugin 1991).

- Conta "clássica" pode não estar no artigo que todos citam (cálcio corrigido: Payne 1973 usa fator 1,0; o 0,8 é do BMJ 1977). Abrir o artigo e ler a equação.
- O próprio autor pode mudar as faixas depois (AIR: 0 a 4 em 2008, 0 a 3 em 2021). Procurar a validação mais nova do autor.
- Item copiado de protocolo de hospital pode ter corte trocado (Sepse ILAS: o app usava lactato > 2 vezes o normal, que é o corte para volume, e não para disfunção).
- Documento da mesma instituição tem versões: abrir a página de materiais do site e ver a data de cada PDF antes de ler (ILAS: o protocolo de julho/2026 tirou INR e TTPA da lista de disfunções).

## 5. Depois de conferir

1. Corrigir o app só se a fonte diferir, com caso no `testes/ref.js` (valor da fonte).
2. Atualizar a linha em `testes/fontes_registro.json`: tipo, data (AAAA-MM-DD) e nota curta com o que foi lido (artigo, PMCID, tabela) e o que não foi.
3. Validade nova em `testes/fontes_revisao.json`: `conferida`, `ciclo`, `revisar_ate` e `motivo` (seção 6).
4. Detalhe longo (o que mudou, dúvida): claude/AUDITORIA_FONTES.md.
5. `node fontes.js` (de dentro de testes/) sem erro. Ferramenta nova sem linha no registro é erro.

## 6. Validade e quando rechecar (24/12/2026)

Toda ferramenta com fonte médica tem validade (`revisar_ate`) em `testes/fontes_revisao.json`. Sem validade, ou com prazo maior que o do ciclo, o `fontes.js` dá erro. Só conta (tipo C) não tem.

| Ciclo | Quando usar | Prazo depois da conferência |
|---|---|---|
| mensal | Lista CMED | 1 mês |
| pendente | Versão nova anunciada, ou diretriz em vigor lida só no resumo ou em trecho | 3 a 6 meses |
| anual | Documento com edição todo ano (GOLD, GINA, ADA, calendário vacinal) | Até a próxima edição, no máximo 12 meses |
| diretriz | Diretriz, PCDT, portaria, consenso | 12 meses |
| classica | Escala ou fórmula cujo original não muda | 24 meses |

**Rechecar antes do prazo quando:**
1. Sair versão nova, errata, retratação ou revogação da fonte.
2. A tarefa for mudar fórmula, corte, dose ou conduta da ferramenta.
3. Alguém apontar erro ou um caso publicado não bater.
4. Chegar o texto completo de uma fonte lida só no resumo, em trecho ou por cópia secundária.
5. Sair documento brasileiro sobre um tema que hoje usa fonte internacional.

**Não rechecar** fora disso: fonte dentro da validade está conferida.

**Venceu:** procurar se há versão em vigor mais nova (brasileira primeiro). Não há → só renovar `conferida` e `revisar_ate`. Há → ler, comparar e seguir a ordem do CLAUDE.md antes de mudar corte. Vencida avisa, não bloqueia o envio.

Comandos (de dentro de testes/): `node fontes.js` mostra vencidas e as que vencem em 30 dias; `--agenda` lista todas por data; `--id gaso` mostra uma.

## Resumo e texto gratuito em lote (22/12/2026)
- Resumo do original pelo navegador (aba em pmc.ncbi.nlm.nih.gov): `eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&retmode=xml&id=PMID,PMID`.
- Links gratuitos de vários artigos de uma vez: Europe PMC REST com `resultType=core`, campo `fullTextUrlList`.
- Barraram com captcha ou erro: ard.bmj.com, nejm.org, academic.oup.com, sciencedirect.com, hal.science, jasn/LWW.

## Achar o original de artigo pago (22/12/2026, lote 11)
1. Buscar o título entre aspas + "pdf full text". Cópias abertas apareceram em evidencio.com (modelos de predição), proqualis.fiocruz.br, scispace.com, zenodo.org, blogs de serviço universitário. Zenodo tem API com CORS.
2. Sem cópia: Europe PMC com `AUTH:"Autor X" AND "nome da escala" AND IN_PMC:Y`. Os próprios autores costumam repetir a tabela inteira em artigo aberto posterior.
3. Tabela em imagem no PMC: pegar o `img` de `cdn.ncbi.nlm.nih.gov/pmc/blobs/`, pôr no `body` e tirar captura.
4. PDF em site que bloqueia o WebFetch mas abre no navegador: `pdfjs-dist@3.11.174/legacy` na própria página (a 4.x não roda no navegador embutido).
5. OpenAlex (`api.openalex.org/works?filter=title.search:`) diz se há cópia aberta. Elsevier (jthjournal, kidney-international), deepblue.umich.edu e NEJM caem em verificação: parar ali.
6. Artigo anterior a 1923: `archive.org` e Zenodo têm o original em domínio público (DuBois 1916 abriu assim).
7. Já tentados sem sucesso em 23/12/2026: ovid.com, journals.lww.com e onlinelibrary.wiley.com (verificação), files.eric.ed.gov (PDF fora do ar).
8. **Mandar ao dono a lista de nome + DOI.** Ele baixa em Downloads e `device_stage_files` traz tudo de uma vez. Funcionou em 23/12/2026: 24 artigos lidos em uma rodada.
9. Ler o PDF: `pdftotext -layout`; se vier quase vazio, `pdftoppm -r 200` + `tesseract`. Tabela que some no texto (Blatchford, Pugh, Borg): `pdftoppm -r 130` da página e ler a imagem.
10. Faltam só Finnegan 1975, NIPS 1993, Norton 1962, NYHA 1994 e Klein e Palmer 1937 (sem DOI, biblioteca ou COMUT). Os arquivos freud1975, lawrence1991, liu2017, ACR e o de 1940 da pasta do dono são outros artigos.

## Fonte primária não quer dizer conduta atual (23/12/2026)
- Regra do dono: atual E primária. Itens e pontos vêm do original; conduta vem da diretriz em vigor, lida nela mesma. Trecho de busca só serve para achar a diretriz: o texto entra no app depois da leitura.
- Uma busca por tema cobre várias ferramentas (AVC, TEP, pancreatite, UTI). Gravar em `testes/fontes_revisao.json` mesmo quando nada mudou.
- `node`/`python` com fontes_revisao x TOOLS lista as que nunca tiveram essa busca.
- Navegador na nuvem abre sem o PC ligado: PMC, ScienceDirect com acesso livre e internationalguideline.com abrem (snapshot com `find`). ahajournals.org, jthjournal.org, journal-of-hepatology.eu e publications.aap.org param na verificação humana: pedir o PDF ao dono.

## Rotas confirmadas em 23/12/2026 (lote 16)
- **WebFetch abre:** PMC da IDSA/ATS e da ADA (que o conector do PubMed entrega vazios), NICE, gov.br/conitec (PDF), cofen.gov.br, internationalguideline.com, survivingsepsis.org. Ele devolve um resumo da página, não o texto: pedir o número exato e, em dose ou corte crítico, conferir no documento.
- **Texto em português no PMC:** diretrizes da SBC (IC 2026, cardiogeriatria 2026). Buscar os termos em português.
- **Versão em vigor:** `testes/fontes_revisao.json` cobre todas as ferramentas (fora as de tipo C, só conta). O campo `fonte` diz se foi lida, só resumo ou só busca.
- **PDF grande do dono (23/12/2026):** o Google Drive só entrega até 10 MB por arquivo, e a leitura direta de PDF maior vem vazia. Pedir anexo no chat, dividido em partes, ou Downloads com o PC ligado.
- Diretriz em PDF: ler também as figuras (algoritmo) com `pdftoppm`, porque o `pdftotext` não traz os cortes das caixas (ACC/AHA 2025, Fig. 8).
- **Fontes em PDF:** WebFetch não abre PMC com reCAPTCHA; usar o PubMed MCP (`convert_article_ids` mostra se há PMC; `get_full_text_article`; `lookup_article_by_citation` + `get_article_metadata` dão PMID e DOI; alguns textos completos o PMC não entrega). Downloads por curl são bloqueados pelo proxy; WebFetch com `offset` lê PDFs grandes por partes. PDFs mandados pelo dono: `pdftotext -layout` (escaneados: `pdftoppm -r 200 -png` + `tesseract`; imagem da página com o Read); iris.who.int, NCBI, ResearchGate e rbqueimaduras.com.br não abrem no ambiente: pedir o PDF ao dono, que salva em `C:\Users\Ricar\Downloads` (a única pasta do PC que o chat usa, e só quando precisa de arquivo); `device_stage_files` traz o arquivo. Chat sem o PC ligado: pedir o anexo.
