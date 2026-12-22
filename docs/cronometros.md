# MedPrumo: cronômetros (referência técnica)

Parte do CLAUDE.md, seção R3. Ler antes de mexer no cronômetro.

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
- **Pintura e série da Dinâmica uterina (22/12/2026):** em `CRON_PAINT`, escrever texto só por `put(id, html)`, que ignora valor repetido (20 pinturas por segundo). Contagem, médias e intervalo usam só a série atual (`duIni`): mais de 30 min sem contração começa série nova; a lista mostra todas até Zerar. A tela só fica acesa com cronômetro rodando ou série atual (`wakeOn`).
