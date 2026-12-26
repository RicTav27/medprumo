# Changelog

Notas de versão (Keep a Changelog + SemVer), em lista única por versão, no máximo 8 itens de uma linha, só o que muda para quem usa o app.
Ordem: correção que mudou um resultado clínico ("Corrigido o resultado do ..., que ..."), "Novas ferramentas: ...", outras novidades e melhorias, "Fontes atualizadas: ...", por fim as outras correções ("Corrigido o ...", sem dois-pontos).

## 0.29.6 Beta (26/12/2026)
- Corrigidos os resultados de Glicemia média estimada, Dose em gotas, Gotejamento do soro, Índice de choque e MELD, que arredondavam para baixo em alguns valores
- Corrigido o resultado da consulta de Medicamentos, que mostrava tipo de receita, classe ou via errada em alguns remédios
- Medicamentos mostra a validade da receita e a quantidade máxima dos controlados
- Medicamentos também busca pela classe e mostra as doses das associações na ordem do nome
- Medicamentos separa as marcas por tipo e segue a lista de referência da ANVISA
- Lista de medicamentos da CMED atualizada, sem nomes repetidos, e CID-10 com os códigos e nomes da versão em vigor
- Melhorado o uso no computador, com teclado e com leitor de tela
- Corrigida a busca, que podia repetir letras no teclado do Android, e os erros de digitação da CID-10

## 0.29.5 Beta (25/12/2026)
- Corrigido o resultado da IG e DPP, que escolhia o limite de dias pela idade do USG e não pela DUM
- Corrigidos os resultados de Infusão contínua, PCR pediátrica, Dose por peso, Dose em gotas, Diluição, Gotejamento, Raiva, Holliday-Segar, Déficit de água livre e Déficit de bicarbonato, que arredondavam demais valores pequenos
- IG e DPP segue a FEBRASGO, com o ACOG para comparar
- HAS-BLED segue os itens da SBC
- GRACE mostra a mortalidade em faixa quando o escore fica entre dois pontos da tabela
- Busca reconhece mais termos do dia a dia na CID-10 e leva aos Cronômetros
- Fontes atualizadas: IG e DPP, HAS-BLED
- Corrigida a unidade das plaquetas no SOFA e no SOFA-2, que podia ser lida como mL

## 0.29.4 Beta (24/12/2026)
- Corrigido o resultado da Gasometria, que apontava distúrbio misto em parte das alterações respiratórias simples
- Gasometria aceita amostra venosa, como triagem, e avisa quando o pH indica acidemia ou alcalemia grave
- Fontes atualizadas: Gasometria, Glicemia média estimada, Profilaxia antirrábica pós-exposição, Saturação de transferrina, 4Ts, CISNE, Lúpus, Finnegan, LUS (escore de ultrassom pulmonar)
- Corrigido o texto do MRC, que trazia uma nota da PImáx

## 0.29.3 Beta (23/12/2026)
- Corrigido o resultado da Dengue, que mandava o grupo C sem melhora direto ao grupo D
- Corrigido o resultado da Sepse (ILAS), que só aceitava lactato acima do dobro do normal como disfunção
- Corrigidos os resultados de STOP-Bang, AIR, AUDIT, Fração de excreção, TTKG, Borg modificada (CR-10) e PECARN: lactente febril, que classificavam errado parte dos casos
- Corrigidos os resultados de LRA (KDIGO), FIB-4, Glasgow-Blatchford, Relação P/F e S/F, Phoenix, IMC e Índice tornozelo-braquial (ITB), que podiam errar a classe com o valor exatamente no corte
- Corrigidos os resultados de Doses e TOT na PCR pediátrica, Dose por peso e Dinâmica uterina, que erravam o tubo só com o peso, arredondavam demais doses pequenas e somavam contrações antigas
- Dose por peso aceita a apresentação do rótulo e a dose máxima, Gotejamento do soro aceita minutos e Infusão contínua mostra a duração da solução
- Conduta com mais destaque no resultado, filtros ao lado da busca e "Cálculo e interpretação" no lugar de "Como funciona"
- Fontes atualizadas: Wells TEP, Wells TVP, Genebra revisado, PERC, sPESI, Hestia, QT corrigido, CHA₂DS₂-VA, GRACE, ABCD², ICH Score, ASPECTS, NIHSS, Forrest, Critérios de Duke-ISCVID, 4Ts, GASA, Lille, Corticoides, Candida score, Saturação de transferrina, Holliday-Segar, Ferro (Ganzoni)

## 0.29.2 Beta (22/12/2026)
- Corrigido o resultado das Curvas OMS, que usava a tabela errada na virada entre faixas de idade e omitia o peso/idade no fim da faixa
- Fontes atualizadas: GOLD (DPOC), mMRC
- Corrigidos o campo de data no iPhone, o botão Instalar e a nota de erro em tela estreita com fonte grande, e a busca com texto especial

## 0.29.1 Beta (21/12/2026)
- "Como funciona" abre e fecha com uma animação curta
- Botões de ação afundam um pouco ao toque
- Fontes atualizadas: GOLD (DPOC)
- Corrigidos os formulários e as opções, que passavam da largura da tela com fonte muito grande

## 0.29.0 Beta (19/12/2026)
- Novas ferramentas: Espirometria, PImáx e PEmáx (manovacuometria), LUS (escore de ultrassom pulmonar)

## 0.28.0 Beta (18/12/2026)
- A busca avisa quando não encontra nada, na tela inicial, em Medicamentos e no CID-10
- Tela Sobre explica o que o contador de acessos recebe
- Corrigida a lista de filtros, que arrastava a tela de trás ao rolar

## 0.27.2 Beta (17/12/2026)
- Prévia com imagem ao compartilhar o link do app
- Corrigidos os campos de data, que se sobrepunham no iPhone

## 0.27.1 Beta (16/12/2026)
- Títulos dos grupos de opções padronizados em todas as ferramentas
- ICH Score com caixas de marcar para inundação ventricular e origem infratentorial
- Corrigida a Idade corrigida, que mostrava erro com Semanas ou Idade cronológica em branco
- Corrigido o formulário de Acidente ofídico, Profilaxia antirrábica e Profilaxia do tétano, que mostrava letras no lugar dos pontos

## 0.27.0 Beta (15/12/2026)
- Novas ferramentas: Acidente ofídico, Profilaxia antirrábica pós-exposição, Profilaxia do tétano pós-ferimento
- Busca que entende perguntas em frase
- Link Pular para o conteúdo
- Corrigido o foco do teclado, que podia ficar atrás da barra do topo

## 0.26.0 Beta (14/12/2026)
- Corrigido o resultado do Phoenix, que dava 1 ponto respiratório com P/F 200 ou S/F 220 em ventilação invasiva
- Corrigido o resultado da Gasometria, que classificava o ânion gap sem a correção pela albumina e dava "sem distúrbio evidente" com pH normal e bicarbonato ou pCO₂ alterado
- Medicamentos atualizados pela lista mais recente da CMED
- Letra maior nas tabelas e nos menores textos
- Fontes atualizadas: MELD, SOFA-2, Phoenix
- Corrigido o arraste dos favoritos, que deixava o item fora da lista

## 0.25.0 Beta (13/12/2026)
- Busca mostra primeiro a ferramenta cujo nome começa com o termo digitado
- Busca de ferramentas, medicamentos e CID-10 pelo começo das palavras
- Listas de Ferramentas e Dosagem mais compactas
- Com teclado, a opção marcada fica destacada e as setas trocam a opção
- App instalado respeita a rotação automática do aparelho
- Textos revisados em todo o app
- Corrigido o app, que apagava a cópia offline dos outros apps do mesmo site

## 0.24.0 Beta (12/12/2026)
- Pontos das opções ao lado do texto
- Instruções dos formulários com uma frase por linha
- Metrônomo da RCP toca com o iPhone no silencioso
- Corrigido o som dos cronômetros no iPhone depois de bloquear a tela

## 0.23.0 Beta (11/12/2026)
- Novas ferramentas: GASA, Saturação de transferrina, Glicemia média estimada, Déficit de bicarbonato, Síndrome metabólica, Artrite reumatoide (ACR/EULAR 2010), Lúpus (EULAR/ACR 2019), Goldman, Detsky (ACP), Hestia, Khorana, IVCF-20
- Nova especialidade: Reumatologia
- CIWA-Ar classifica a gravidade pelas faixas da ASAM
- MELD e MELD-Na calculam sem o sexo, que só é pedido para o MELD 3.0
- Fontes atualizadas: Caprini, Apgar, Escala visual analógica (dor), PAINAD, CIWA-Ar, Eixo cardíaco, AUB-HAS2, Classificação da flebite, IMC, LRA (KDIGO), GRACE
- Corrigidos o LRA (KDIGO), que dava estágio 3 sem critério de lesão renal aguda, e o PSI / PORT, que tirava da classe I quem mora em instituição de longa permanência
- Corrigidos IMC, TFG, PAM, QTc e mais 17 ferramentas, que podiam mostrar o valor arredondado para o outro lado do corte
- Corrigido o app, que podia abrir em branco em iPhone com iOS anterior a 16.4

## 0.22.0 Beta (10/12/2026)
- Novas ferramentas: Critérios de Barcelona (RCF)
- Textos mais curtos e diretos em várias ferramentas
- Peso fetal estimado passa a usar a fórmula de Hadlock com cabeça, abdome e fêmur
- Fontes atualizadas: Índice de Bishop, Perfil biofísico fetal, Líquido amniótico (ILA), Ferriman-Gallwey, Escore de Nugent, Critérios de Amsel, T-ACE
- Corrigido o T-ACE, que não pontuava a tolerância de até 2 doses
- Corrigido o Perfil biofísico fetal, que mostrava 8/10 com oligoidrâmnio como normal
- Corrigido o rótulo do EPDS quando o item 10 pontua com total abaixo do corte

## 0.21.0 Beta (08/12/2026)
- Novas ferramentas: Manutenção venosa do adulto
- Letra maior nas notas dos resultados e na descrição dos códigos da CID-10

## 0.20.0 Beta (07/12/2026)
- Escolha da anticoncepção ganhou mais condições do critério de elegibilidade, a categoria "2 ou 3" e avisos para quem tem 40 anos ou mais
- Notas dos resultados aparecem uma por linha em todas as ferramentas
- Botão Instalar volta ao topo da tela inicial, com ícone e texto
- Fontes atualizadas: Escolha da anticoncepção

## 0.19.1 Beta (03/12/2026)
- Corrigido o espaço sobrando no topo e embaixo da tela inicial no iPhone

## 0.19.0 Beta (02/12/2026)
- Queimaduras ganhou a escolha de Lund-Browder, com troca automática pela idade
- Gasometria mostra o delta-delta e o delta gap
- Fontes atualizadas: Queimaduras, Ânion gap, Gasometria, Déficit de água livre, Correção do sódio, APACHE II e Critérios de Light
- Corrigido o limiar de reposição do Lund-Browder na criança, agora igual ao de Queimaduras

## 0.18.0 Beta (01/12/2026)
- Novas ferramentas: Escolha da anticoncepção
- App funciona deitado, com duas colunas no celular deitado e em tela larga
- Aviso de app atualizado some sozinho
- Fontes atualizadas: Doses e TOT na PCR pediátrica e Osmolaridade sérica
- Corrigido o tamanho do tubo com cuff de 1 a 2 anos na PCR pediátrica

## 0.17.0 Beta (30/11/2026)
- Novas ferramentas: PAINAD, Escala FRAIL, Escore de Nugent, Marshall modificado
- Aviso único de itens faltando em todas as ferramentas
- Relação P/F, Phoenix, APACHE II e Marshall modificado avisam quando a PaO₂ é impossível para a FiO₂
- Fontes atualizadas: Maddrey, Westley e Glasgow pediátrico
- Corrigidos os valores negativos em LDL-c, Peso ideal, Teste de caminhada de 6 minutos e QTc
- Corrigido o Cálcio corrigido, que aceitava valor em mmol/L

## 0.16.0 Beta (29/11/2026)
- Novas ferramentas: Avaliação Subjetiva Global (ASG), Índice de choque
- Nova especialidade: Nutrição
- Fontes atualizadas: Queimaduras, NEXUS, Canadian C-spine, PCR pediátrica, Glasgow pediátrico, qSOFA, PAM, Controle da asma, Albuminúria, AIR, HEART, Mecânica ventilatória, CURB-65, sPESI, Padua, Sódio corrigido, Holliday-Segar e Apfel
- Corrigida a definição de choque séptico em Sepse (ILAS), que estava sem o lactato
- Corrigidos limites e valores fora das fontes em Correção do sódio, Mecânica ventilatória, BISAP, Fração de excreção, HEART e Child-Pugh

## 0.15.0 Beta (28/11/2026)
- Novas ferramentas: FOIS, Penetração-aspiração (PAS), EAT-10, IHO-S, CPO-D e ceo-d, Escala de Berg, Teste de caminhada de 6 minutos
- Novas especialidades: Fonoaudiologia e Odontologia
- Campos numéricos sem letras, com teclado de números e ponto ou vírgula como decimal
- TGO/AST e TGP/ALT com os nomes usados no Brasil
- Katz mostra o número de funções dependentes
- Corticoides: cortisona e betametasona
- Fontes atualizadas: RASS, CAM-ICU, Morse, Barthel, Katz, Capurro, Ranson, SOFA, GRACE e Icterícia (SBP 2021)
- Corrigidos a frequência de monitorização do NEWS2 e o andador, que era contado como ajuda no Barthel

## 0.14.2 Beta (22/11/2026)
- Corrigida a busca, que voltava para a lista ao tocar rápido num resultado

## 0.14.1 Beta (16/11/2026)
- Corrigidos o número inteiro em Glasgow e a idade de adulto, a etiqueta da Gasometria e do TTKG, o copiar link e o registro da RCP em alguns navegadores

## 0.14.0 Beta (12/11/2026)
- Tela Instalar refeita: passo a passo com desenhos, aberta já no aparelho em uso
- O app se atualiza sozinho e mostra as novidades em notas de versão
- Dosagem mais simples: botões e campos lado a lado em Dose por peso, Gotas, Ampolas de eletrólitos e Infusão contínua
- Infusão contínua: dose e vazão na mesma tela
- Gotas: aviso de que o tamanho da gota muda com o tipo de líquido
- Fontes atualizadas: Queimaduras, Silverman-Andersen, PECARN, Canadian CT Head, AIMS65, FIB-4, Ranson e Ventilação mecânica

## 0.13.0 Beta (11/11/2026)
- Seção Dosagem: dose por peso, gotas, diluição, ampolas de eletrólitos, gotejamento e infusão contínua
- O app abre na hora pela cópia salva, mesmo com internet lenta
- Corrigidos a cor da barra do sistema com tema diferente do aparelho e a idade nas Curvas OMS no dia dos 2 anos

## 0.12.0 Beta (09/11/2026)
- Novas ferramentas: Critérios de Steurer
- Tela Ferramentas com busca e filtros por tipo e especialidade
- Favoritos: arraste o ícone para mudar a ordem
- Busca da tela inicial inclui Medicamentos e CID-10 e aceita siglas e nomes populares
- Abertura e busca mais rápidas
- Tema escuro mais escuro
- Resultados lidos por leitores de tela
- Corrigida a seta de voltar em Medicamentos, Favoritos e CID-10

## 0.11.1 Beta (08/11/2026)
- Suplementação de ferro, PECARN e Canadian C-spine mostram só o que se aplica
- Busca aceita termos com ou sem hífen

## 0.11.0 Beta (07/11/2026)
- Novas ferramentas: Suplementação de ferro

## 0.10.0 Beta (03/11/2026)
- Calculadoras e escores guardam os dados ao atualizar a página
- Tipos de letra no próprio app, sem enviar dados ao Google
- Fontes atualizadas: Duke-ISCVID e VIRSTA
- Corrigidos os estreptococos típicos no Duke-ISCVID

## 0.9.2 Beta (01/11/2026)
- Tela Novidades com a lista completa de cada versão

## 0.9.1 Beta (01/11/2026)
- Regra dos 9 escolhe adulto ou criança pela idade
- Lund-Browder com fator, diurese e manutenção para criança
- Corrigida a seta de voltar, que repetia páginas no histórico

## 0.9.0 Beta (31/10/2026)
- Novas ferramentas: Dengue, Duke-ISCVID, VIRSTA, HANDOC, DENOVA, LRINEC, Pitt bacteremia score, PECARN do lactente febril, Critérios de Kocher, Bacterial Meningitis Score e CISNE

## 0.8.0 Beta (30/10/2026)
- Novas ferramentas: Índice tornozelo-braquial (ITB)
- Descrição da ferramenta abaixo do título
- Interpretações com uma frase por linha
- Botão de tema só na tela inicial

## 0.7.1 Beta (29/10/2026)
- Corrigidos a RCP, o cronômetro e a busca, que perdiam o estado ao voltar ou atualizar a página

## 0.7.0 Beta (28/10/2026)
- Novas ferramentas: Escala de Lawton e Brody, TUG, MAN completa, Controle da asma (GINA)
- RCP com ritmos chocável e não chocável, doses sugeridas, contagem da adrenalina e alerta de checagem de ritmo
- Cronômetro com tela acesa enquanto roda

## 0.6.1 Beta (27/10/2026)
- Removido o bipe de ventilação do cronômetro de RCP
- Textos revisados em QT corrigido, Icterícia neonatal, Fugulin e AUB-HAS2
- Corrigido o nome repetido na classe Terapia coronariana

## 0.6.0 Beta (26/10/2026)
- Compartilhar o app por QR code e link
- MELD com mortalidade em 3 meses
- Dinâmica uterina com tela acesa e médias dos últimos 30 min
- Cortes e interpretações revisados
- Corrigido o metrônomo, que tocava vários bipes ao voltar ao app

## 0.5.0 Beta (25/10/2026)
- Medicamentos com a lista CMED de outubro e classe farmacológica
- Tipo de receita revisado pela legislação vigente
- CID-10 com os códigos de covid-19
- Explicações dentro dos itens de HEART, BISAP, PECARN, TIMI, SOFA-2 e Aldrete

## 0.4.0 Beta (22/10/2026)
- Novas ferramentas: Ottawa tornozelo e pé, Ottawa joelho, Canadian C-spine, Aldrete e Kroulik, Rockall, AIMS65, Maddrey, Lille, FOUR, ASPECTS, CPIS, SIC, Índice ROX, Candida score, PREVENT, CRUSADE, Sgarbossa, 4PEPS, 4Ts, Genebra revisado, Rodwell, Finnegan, Classificação do RN, Icterícia (SBP 2021), Icterícia (AAP 2022), Glasgow pediátrico, HAM-A, HAM-D, GDS-15, Edimburgo, ECOG, Karnofsky e Taxa metabólica basal
- Nova especialidade: Oncologia
- Opção Nenhum se aplica nos escores por critérios
- Layout para tablet e modo paisagem

## 0.3.0 Beta (21/10/2026)
- Instruções de aplicação em MEEM, 10-CS, NIHSS, Glasgow, RASS e CIWA-Ar
- Indicação de versão beta

## 0.2.0 Beta (20/10/2026)
- Novas ferramentas: MRC, IMS, IRRS, Mecânica ventilatória, FLACC, NIPS, Escala de Norton, Humpty Dumpty, AUDIT, HSI, Carga tabágica, T-ACE e Escore de mottling
- Nova especialidade: Fisioterapia
- SAPS 3 no lugar do SAPS II
- Nova identidade visual e novos ícones
- Licença PolyForm Noncommercial
- Fontes atualizadas: GOLD (DPOC)

## 0.1.0 Beta (19/10/2026)
- Lançamento com 137 calculadoras e escores, Medicamentos, CID-10, cronômetro e uso offline
