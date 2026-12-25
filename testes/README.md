# Testes do MedPrumo

Scripts de teste usados no desenvolvimento. Não fazem parte do app nem entram no cache offline.

## Preparar
```
./preparar.sh      # instala dependências (uma vez) e gera testes/medcalc.html
```
Playwright e Chromium precisam estar instalados no sistema.

## Checagem rápida (recomendado)
```
python3 testes/checar.py --so ig tfg  # durante o trabalho: só essas ferramentas (segundos)
python3 testes/checar.py --envio      # antes de enviar: rápido + só os testes das áreas mexidas desde origin/main (--ver só mostra)
python3 testes/checar.py              # ~40 s: lógica, páginas, lint, código morto e hash do cache
python3 testes/checar.py --completo   # ~5 min: + temas, celular, cores, segurança, offline, atualização do app
python3 testes/checar.py --tudo       # + aparelhos e macaco (~25 min)
```
Roda `tools/version.py` (versão e hash do cache em `sw.js`), gera o bundle, roda os testes em paralelo (`--seguido` roda um por vez) e junta tudo em `testes/relatorio.html` (filtro por Erro, Aviso e Limpeza, busca por texto, arquivo:linha copiável, log de cada teste). Também imprime o resumo no terminal e grava `relatorio.json`. Sai com código 1 se houver Erro.
- **Erro:** bloqueia envio (teste falhou, lint com erro, lista citando ferramenta inexistente).
- **Aviso:** conferir (sinônimo da CID-10 que não acha código, cor fora dos tokens, alvo de toque pequeno).
- **Limpeza:** código morto (função ou ícone sem uso, seletor CSS sem uso, declaração CSS sobrescrita na mesma regra).
- Itens intencionais ficam em `LINT_OK` e `CORES_OK` no `checar.py`. `node limpeza.js` roda só a parte de código morto (saída JSON).
- Não pega ícone cujo nome também é usado como texto em outro lugar (ex.: rota).

## O que cada modo roda
| Modo | Testes | Para quê |
|---|---|---|
| rápido | `audit`, `allpages`, `fuzz`, `numero`, `nenhum`, `dom19`, `dom20`, `termos`, `ref`, `cortes`, `contas`, `branco`, `relogio`, `fontes`, lint, `limpeza` | lógica das ferramentas, valores esperados (`ref`), todos os cortes numéricos de NEWS2, GRACE, APACHE II, CRUSADE e LRINEC (`cortes`), 43 fórmulas refeitas do zero e comparadas em sorteios (`contas`), campo obrigatório vazio (`branco`), resultado que muda com a data de hoje (`relogio`), PMID das fontes e prazo de revisão (`fontes`), páginas, código morto |
| `--envio` | + os testes da área mexida (tabela em docs/testes.md) | antes de enviar |
| `--completo` | + `telas`, `antigos`, `temas`, `cores`, `axe`, `cron17`, `seguranca`, `pwatest`, `pwa2` | visual, campo novo, cronômetro, offline, segurança |
| `--tudo` | + `telas --todos` (45 aparelhos), `macaco` | antes de versão grande |

## Testes de interface
| Comando | O que testa |
|---|---|
| `python3 telas.py` | 19 telas (celular, deitado, tablet, computador): tela inicial cabe e não vaza; todas as páginas em 11 larguras (uma de cada lado de cada ponto de quebra do CSS): vazamento lateral, texto cortado, campo com fonte < 16 px, alvo de toque < 32 px; contraste do texto nos dois temas (WCAG). `--todos`: 45 aparelhos. `--fotos`: capturas em `telas_shots/` |
| `python3 antigos.py` | roda `dom3`, `dom6` a `dom9`, `formato`, `busca` e `mapa` (acha sozinho todos os cortes e pontos do app) e compara a saída com `golden/`. Só mostra o que mudou. `--aceitar` grava a nova referência |
| `node temas.js "$PWD/medcalc.html" shoot.py` | layout igual entre tema claro e escuro |
| `python3 colors.py` | cores fora dos tokens |
| `python3 safari.py [pasta]` | Safari (WebKit) em iPhone: todas as rotas nos dois temas, erro de JavaScript, vazamento lateral, fonte < 16 px. Precisa do Playwright WebKit (roda no Actions, workflow `safari.yml`) |
| `python3 pwa2.py`, `pwatest.py`, `seguranca.py` | PWA, offline e segurança |
| `python3 velocidade.py` | celular com CPU 4x mais lenta em 4G lento e 3G: primeira pintura, tela inicial pronta e KB baixados, na primeira e na segunda visita. Só avisa; roda no Actions fora do `checar.py` |
| `python3 macaco.py [ações] [semente]` | ações aleatórias em celular simulado |

## Só à mão
| Comando | Quando |
|---|---|
| `python3 fmtaudit.py "$PWD/medcalc.html" shoot.py` | auditoria de formatação (saída longa) |
| `node dump.js`, `node medchk.js [nomes]` | exportar textos para revisão; consultar a base de medicamentos |
| `node mutacao.js [ids]` | criou ou mudou caso no `ref.js`: troca cortes e números de propósito e mostra o que nenhum caso percebe |
| `python3 anticon.py` | mexeu na Escolha da anticoncepção: confere cada categoria contra a tabela da OMS (MEC 6ª ed.) |
| `python3 anticon_ordem.py [semente] [casos]` | mexeu na Escolha da anticoncepção: ordem aleatória e trocas no meio dão o mesmo resultado |

## Valores esperados (`ref.js`)
- Cada linha preenche uma ferramenta e exige trechos no resultado. Valor da fonte ou calculado à mão, nunca copiado do app.
- Ferramenta nova ou com corte mudado: 2 a 3 casos, um de cada lado de cada corte.

## GitHub Actions
- `checar.yml`: a cada push no main, menos quando só muda documentação. Job `checar` (rápido) e job `completo` (instala o Playwright). Relatórios ficam nos artefatos do run.
- `safari.yml`: quando o app muda (WebKit em Linux). `simulador.yml`: só mudança visual, ou à mão (macOS, tem fila).

## Cuidado
- Não regravar `medcalc.html` enquanto o `checar.py` roda.
