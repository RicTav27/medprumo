const APP_VERSION='0.29.6';
const CHANGES=[["0.29.6","2026-12-26",["Corrigidos os resultados de Glicemia média estimada, Dose em gotas, Gotejamento do soro, Índice de choque e MELD, que arredondavam para baixo em alguns valores","Corrigido o resultado da consulta de Medicamentos, que mostrava tipo de receita, classe ou via errada em alguns remédios","Medicamentos mostra a validade da receita e a quantidade máxima dos controlados","Medicamentos também busca pela classe e mostra as doses das associações na ordem do nome","Medicamentos separa as marcas por tipo e segue a lista de referência da ANVISA","Lista de medicamentos da CMED atualizada, sem nomes repetidos, e CID-10 com os códigos e nomes da versão em vigor","Melhorado o uso no computador, com teclado e com leitor de tela","Corrigida a busca, que podia repetir letras no teclado do Android, e os erros de digitação da CID-10"]],["0.29.5","2026-12-25",["Corrigido o resultado da IG e DPP, que escolhia o limite de dias pela idade do USG e não pela DUM","Corrigidos os resultados de Infusão contínua, PCR pediátrica, Dose por peso, Dose em gotas, Diluição, Gotejamento, Raiva, Holliday-Segar, Déficit de água livre e Déficit de bicarbonato, que arredondavam demais valores pequenos","IG e DPP segue a FEBRASGO, com o ACOG para comparar","HAS-BLED segue os itens da SBC","GRACE mostra a mortalidade em faixa quando o escore fica entre dois pontos da tabela","Busca reconhece mais termos do dia a dia na CID-10 e leva aos Cronômetros","Fontes atualizadas: IG e DPP, HAS-BLED","Corrigida a unidade das plaquetas no SOFA e no SOFA-2, que podia ser lida como mL"]],["0.29.4","2026-12-24",["Corrigido o resultado da Gasometria, que apontava distúrbio misto em parte das alterações respiratórias simples","Gasometria aceita amostra venosa, como triagem, e avisa quando o pH indica acidemia ou alcalemia grave","Fontes atualizadas: Gasometria, Glicemia média estimada, Profilaxia antirrábica pós-exposição, Saturação de transferrina, 4Ts, CISNE, Lúpus, Finnegan, LUS (escore de ultrassom pulmonar)","Corrigido o texto do MRC, que trazia uma nota da PImáx"]],["0.29.3","2026-12-23",["Corrigido o resultado da Dengue, que mandava o grupo C sem melhora direto ao grupo D","Corrigido o resultado da Sepse (ILAS), que só aceitava lactato acima do dobro do normal como disfunção","Corrigidos os resultados de STOP-Bang, AIR, AUDIT, Fração de excreção, TTKG, Borg modificada (CR-10) e PECARN: lactente febril, que classificavam errado parte dos casos","Corrigidos os resultados de LRA (KDIGO), FIB-4, Glasgow-Blatchford, Relação P/F e S/F, Phoenix, IMC e Índice tornozelo-braquial (ITB), que podiam errar a classe com o valor exatamente no corte","Corrigidos os resultados de Doses e TOT na PCR pediátrica, Dose por peso e Dinâmica uterina, que erravam o tubo só com o peso, arredondavam demais doses pequenas e somavam contrações antigas","Dose por peso aceita a apresentação do rótulo e a dose máxima, Gotejamento do soro aceita minutos e Infusão contínua mostra a duração da solução","Conduta com mais destaque no resultado, filtros ao lado da busca e \"Cálculo e interpretação\" no lugar de \"Como funciona\"","Fontes atualizadas: Wells TEP, Wells TVP, Genebra revisado, PERC, sPESI, Hestia, QT corrigido, CHA₂DS₂-VA, GRACE, ABCD², ICH Score, ASPECTS, NIHSS, Forrest, Critérios de Duke-ISCVID, 4Ts, GASA, Lille, Corticoides, Candida score, Saturação de transferrina, Holliday-Segar, Ferro (Ganzoni)"]],["0.29.2","2026-12-22",["Corrigido o resultado das Curvas OMS, que usava a tabela errada na virada entre faixas de idade e omitia o peso/idade no fim da faixa","Fontes atualizadas: GOLD (DPOC), mMRC","Corrigidos o campo de data no iPhone, o botão Instalar e a nota de erro em tela estreita com fonte grande, e a busca com texto especial"]],["0.29.1","2026-12-21",["\"Como funciona\" abre e fecha com uma animação curta","Botões de ação afundam um pouco ao toque","Fontes atualizadas: GOLD (DPOC)","Corrigidos os formulários e as opções, que passavam da largura da tela com fonte muito grande"]],["0.29.0","2026-12-19",["Novas ferramentas: Espirometria, PImáx e PEmáx (manovacuometria), LUS (escore de ultrassom pulmonar)"]],["0.28.0","2026-12-18",["A busca avisa quando não encontra nada, na tela inicial, em Medicamentos e no CID-10","Tela Sobre explica o que o contador de acessos recebe","Corrigida a lista de filtros, que arrastava a tela de trás ao rolar"]],["0.27.2","2026-12-17",["Prévia com imagem ao compartilhar o link do app","Corrigidos os campos de data, que se sobrepunham no iPhone"]],["0.27.1","2026-12-16",["Títulos dos grupos de opções padronizados em todas as ferramentas","ICH Score com caixas de marcar para inundação ventricular e origem infratentorial","Corrigida a Idade corrigida, que mostrava erro com Semanas ou Idade cronológica em branco","Corrigido o formulário de Acidente ofídico, Profilaxia antirrábica e Profilaxia do tétano, que mostrava letras no lugar dos pontos"]],["0.27.0","2026-12-15",["Novas ferramentas: Acidente ofídico, Profilaxia antirrábica pós-exposição, Profilaxia do tétano pós-ferimento","Busca que entende perguntas em frase","Link Pular para o conteúdo","Corrigido o foco do teclado, que podia ficar atrás da barra do topo"]],["0.26.0","2026-12-14",["Corrigido o resultado do Phoenix, que dava 1 ponto respiratório com P/F 200 ou S/F 220 em ventilação invasiva","Corrigido o resultado da Gasometria, que classificava o ânion gap sem a correção pela albumina e dava \"sem distúrbio evidente\" com pH normal e bicarbonato ou pCO₂ alterado","Medicamentos atualizados pela lista mais recente da CMED","Letra maior nas tabelas e nos menores textos","Fontes atualizadas: MELD, SOFA-2, Phoenix","Corrigido o arraste dos favoritos, que deixava o item fora da lista"]],["0.25.0","2026-12-13",["Busca mostra primeiro a ferramenta cujo nome começa com o termo digitado","Busca de ferramentas, medicamentos e CID-10 pelo começo das palavras","Listas de Ferramentas e Dosagem mais compactas","Com teclado, a opção marcada fica destacada e as setas trocam a opção","App instalado respeita a rotação automática do aparelho","Textos revisados em todo o app","Corrigido o app, que apagava a cópia offline dos outros apps do mesmo site"]],["0.24.0","2026-12-12",["Pontos das opções ao lado do texto","Instruções dos formulários com uma frase por linha","Metrônomo da RCP toca com o iPhone no silencioso","Corrigido o som dos cronômetros no iPhone depois de bloquear a tela"]],["0.23.0","2026-12-11",["Novas ferramentas: GASA, Saturação de transferrina, Glicemia média estimada, Déficit de bicarbonato, Síndrome metabólica, Artrite reumatoide (ACR/EULAR 2010), Lúpus (EULAR/ACR 2019), Goldman, Detsky (ACP), Hestia, Khorana, IVCF-20","Nova especialidade: Reumatologia","CIWA-Ar classifica a gravidade pelas faixas da ASAM","MELD e MELD-Na calculam sem o sexo, que só é pedido para o MELD 3.0","Fontes atualizadas: Caprini, Apgar, Escala visual analógica (dor), PAINAD, CIWA-Ar, Eixo cardíaco, AUB-HAS2, Classificação da flebite, IMC, LRA (KDIGO), GRACE","Corrigidos o LRA (KDIGO), que dava estágio 3 sem critério de lesão renal aguda, e o PSI / PORT, que tirava da classe I quem mora em instituição de longa permanência","Corrigidos IMC, TFG, PAM, QTc e mais 17 ferramentas, que podiam mostrar o valor arredondado para o outro lado do corte","Corrigido o app, que podia abrir em branco em iPhone com iOS anterior a 16.4"]],["0.22.0","2026-12-10",["Novas ferramentas: Critérios de Barcelona (RCF)","Textos mais curtos e diretos em várias ferramentas","Peso fetal estimado passa a usar a fórmula de Hadlock com cabeça, abdome e fêmur","Fontes atualizadas: Índice de Bishop, Perfil biofísico fetal, Líquido amniótico (ILA), Ferriman-Gallwey, Escore de Nugent, Critérios de Amsel, T-ACE","Corrigido o T-ACE, que não pontuava a tolerância de até 2 doses","Corrigido o Perfil biofísico fetal, que mostrava 8/10 com oligoidrâmnio como normal","Corrigido o rótulo do EPDS quando o item 10 pontua com total abaixo do corte"]],["0.21.0","2026-12-08",["Novas ferramentas: Manutenção venosa do adulto","Letra maior nas notas dos resultados e na descrição dos códigos da CID-10"]],["0.20.0","2026-12-07",["Escolha da anticoncepção ganhou mais condições do critério de elegibilidade, a categoria \"2 ou 3\" e avisos para quem tem 40 anos ou mais","Notas dos resultados aparecem uma por linha em todas as ferramentas","Botão Instalar volta ao topo da tela inicial, com ícone e texto","Fontes atualizadas: Escolha da anticoncepção"]],["0.19.1","2026-12-03",["Corrigido o espaço sobrando no topo e embaixo da tela inicial no iPhone"]],["0.19.0","2026-12-02",["Queimaduras ganhou a escolha de Lund-Browder, com troca automática pela idade","Gasometria mostra o delta-delta e o delta gap","Fontes atualizadas: Queimaduras, Ânion gap, Gasometria, Déficit de água livre, Correção do sódio, APACHE II e Critérios de Light","Corrigido o limiar de reposição do Lund-Browder na criança, agora igual ao de Queimaduras"]],["0.18.0","2026-12-01",["Novas ferramentas: Escolha da anticoncepção","App funciona deitado, com duas colunas no celular deitado e em tela larga","Aviso de app atualizado some sozinho","Fontes atualizadas: Doses e TOT na PCR pediátrica e Osmolaridade sérica","Corrigido o tamanho do tubo com cuff de 1 a 2 anos na PCR pediátrica"]],["0.17.0","2026-11-30",["Novas ferramentas: PAINAD, Escala FRAIL, Escore de Nugent, Marshall modificado","Aviso único de itens faltando em todas as ferramentas","Relação P/F, Phoenix, APACHE II e Marshall modificado avisam quando a PaO₂ é impossível para a FiO₂","Fontes atualizadas: Maddrey, Westley e Glasgow pediátrico","Corrigidos os valores negativos em LDL-c, Peso ideal, Teste de caminhada de 6 minutos e QTc","Corrigido o Cálcio corrigido, que aceitava valor em mmol/L"]],["0.16.0","2026-11-29",["Novas ferramentas: Avaliação Subjetiva Global (ASG), Índice de choque","Nova especialidade: Nutrição","Fontes atualizadas: Queimaduras, NEXUS, Canadian C-spine, PCR pediátrica, Glasgow pediátrico, qSOFA, PAM, Controle da asma, Albuminúria, AIR, HEART, Mecânica ventilatória, CURB-65, sPESI, Padua, Sódio corrigido, Holliday-Segar e Apfel","Corrigida a definição de choque séptico em Sepse (ILAS), que estava sem o lactato","Corrigidos limites e valores fora das fontes em Correção do sódio, Mecânica ventilatória, BISAP, Fração de excreção, HEART e Child-Pugh"]],["0.15.0","2026-11-28",["Novas ferramentas: FOIS, Penetração-aspiração (PAS), EAT-10, IHO-S, CPO-D e ceo-d, Escala de Berg, Teste de caminhada de 6 minutos","Novas especialidades: Fonoaudiologia e Odontologia","Campos numéricos sem letras, com teclado de números e ponto ou vírgula como decimal","TGO/AST e TGP/ALT com os nomes usados no Brasil","Katz mostra o número de funções dependentes","Corticoides: cortisona e betametasona","Fontes atualizadas: RASS, CAM-ICU, Morse, Barthel, Katz, Capurro, Ranson, SOFA, GRACE e Icterícia (SBP 2021)","Corrigidos a frequência de monitorização do NEWS2 e o andador, que era contado como ajuda no Barthel"]],["0.14.2","2026-11-22",["Corrigida a busca, que voltava para a lista ao tocar rápido num resultado"]],["0.14.1","2026-11-16",["Corrigidos o número inteiro em Glasgow e a idade de adulto, a etiqueta da Gasometria e do TTKG, o copiar link e o registro da RCP em alguns navegadores"]],["0.14.0","2026-11-12",["Tela Instalar refeita: passo a passo com desenhos, aberta já no aparelho em uso","O app se atualiza sozinho e mostra as novidades em notas de versão","Dosagem mais simples: botões e campos lado a lado em Dose por peso, Gotas, Ampolas de eletrólitos e Infusão contínua","Infusão contínua: dose e vazão na mesma tela","Gotas: aviso de que o tamanho da gota muda com o tipo de líquido","Fontes atualizadas: Queimaduras, Silverman-Andersen, PECARN, Canadian CT Head, AIMS65, FIB-4, Ranson e Ventilação mecânica"]],["0.13.0","2026-11-11",["Seção Dosagem: dose por peso, gotas, diluição, ampolas de eletrólitos, gotejamento e infusão contínua","O app abre na hora pela cópia salva, mesmo com internet lenta","Corrigidos a cor da barra do sistema com tema diferente do aparelho e a idade nas Curvas OMS no dia dos 2 anos"]],["0.12.0","2026-11-09",["Novas ferramentas: Critérios de Steurer","Tela Ferramentas com busca e filtros por tipo e especialidade","Favoritos: arraste o ícone para mudar a ordem","Busca da tela inicial inclui Medicamentos e CID-10 e aceita siglas e nomes populares","Abertura e busca mais rápidas","Tema escuro mais escuro","Resultados lidos por leitores de tela","Corrigida a seta de voltar em Medicamentos, Favoritos e CID-10"]],["0.11.1","2026-11-08",["Suplementação de ferro, PECARN e Canadian C-spine mostram só o que se aplica","Busca aceita termos com ou sem hífen"]],["0.11.0","2026-11-07",["Novas ferramentas: Suplementação de ferro"]],["0.10.0","2026-11-03",["Calculadoras e escores guardam os dados ao atualizar a página","Tipos de letra no próprio app, sem enviar dados ao Google","Fontes atualizadas: Duke-ISCVID e VIRSTA","Corrigidos os estreptococos típicos no Duke-ISCVID"]],["0.9.2","2026-11-01",["Tela Novidades com a lista completa de cada versão"]],["0.9.1","2026-11-01",["Regra dos 9 escolhe adulto ou criança pela idade","Lund-Browder com fator, diurese e manutenção para criança","Corrigida a seta de voltar, que repetia páginas no histórico"]],["0.9.0","2026-10-31",["Novas ferramentas: Dengue, Duke-ISCVID, VIRSTA, HANDOC, DENOVA, LRINEC, Pitt bacteremia score, PECARN do lactente febril, Critérios de Kocher, Bacterial Meningitis Score e CISNE"]],["0.8.0","2026-10-30",["Novas ferramentas: Índice tornozelo-braquial (ITB)","Descrição da ferramenta abaixo do título","Interpretações com uma frase por linha","Botão de tema só na tela inicial"]],["0.7.1","2026-10-29",["Corrigidos a RCP, o cronômetro e a busca, que perdiam o estado ao voltar ou atualizar a página"]],["0.7.0","2026-10-28",["Novas ferramentas: Escala de Lawton e Brody, TUG, MAN completa, Controle da asma (GINA)","RCP com ritmos chocável e não chocável, doses sugeridas, contagem da adrenalina e alerta de checagem de ritmo","Cronômetro com tela acesa enquanto roda"]],["0.6.1","2026-10-27",["Removido o bipe de ventilação do cronômetro de RCP","Textos revisados em QT corrigido, Icterícia neonatal, Fugulin e AUB-HAS2","Corrigido o nome repetido na classe Terapia coronariana"]],["0.6.0","2026-10-26",["Compartilhar o app por QR code e link","MELD com mortalidade em 3 meses","Dinâmica uterina com tela acesa e médias dos últimos 30 min","Cortes e interpretações revisados","Corrigido o metrônomo, que tocava vários bipes ao voltar ao app"]],["0.5.0","2026-10-25",["Medicamentos com a lista CMED de outubro e classe farmacológica","Tipo de receita revisado pela legislação vigente","CID-10 com os códigos de covid-19","Explicações dentro dos itens de HEART, BISAP, PECARN, TIMI, SOFA-2 e Aldrete"]],["0.4.0","2026-10-22",["Novas ferramentas: Ottawa tornozelo e pé, Ottawa joelho, Canadian C-spine, Aldrete e Kroulik, Rockall, AIMS65, Maddrey, Lille, FOUR, ASPECTS, CPIS, SIC, Índice ROX, Candida score, PREVENT, CRUSADE, Sgarbossa, 4PEPS, 4Ts, Genebra revisado, Rodwell, Finnegan, Classificação do RN, Icterícia (SBP 2021), Icterícia (AAP 2022), Glasgow pediátrico, HAM-A, HAM-D, GDS-15, Edimburgo, ECOG, Karnofsky e Taxa metabólica basal","Nova especialidade: Oncologia","Opção Nenhum se aplica nos escores por critérios","Layout para tablet e modo paisagem"]],["0.3.0","2026-10-21",["Instruções de aplicação em MEEM, 10-CS, NIHSS, Glasgow, RASS e CIWA-Ar","Indicação de versão beta"]],["0.2.0","2026-10-20",["Novas ferramentas: MRC, IMS, IRRS, Mecânica ventilatória, FLACC, NIPS, Escala de Norton, Humpty Dumpty, AUDIT, HSI, Carga tabágica, T-ACE e Escore de mottling","Nova especialidade: Fisioterapia","SAPS 3 no lugar do SAPS II","Nova identidade visual e novos ícones","Licença PolyForm Noncommercial","Fontes atualizadas: GOLD (DPOC)"]],["0.1.0","2026-10-19",["Lançamento com 137 calculadoras e escores, Medicamentos, CID-10, cronômetro e uso offline"]]];
const CONTATO='ricardotaveira123@gmail.com';
const DISC='Não substitui o julgamento clínico, confira antes de usar',DISCH=`<span class="dl">${DISC}</span>`;
/* MedPrumo: aplicação */
const $=id=>document.getElementById(id);
/* Texto posto dentro do HTML (busca digitada, dado salvo no aparelho): sai como texto, nunca como código */
const escH=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
/* Número digitado. Vírgula ou ponto são decimais (1,5 = 1.5). Não há ponto de milhar: mil se digita 1000.
   Mais de um separador (1.000,5 ou 1.2.3) ou texto que não é número (70kg) dá NaN e aparece como valor fora do limite. */
function pnum(v,L=[-Infinity,Infinity],kilo=false){
  let s=String(v??'').replace(/\s/g,'');if(/^[+−–]/.test(s))s=(s[0]==='+'?'':'-')+s.slice(1);
  const sg=s[0]==='-'?-1:1;if(sg<0)s=s.slice(1);
  return /^(\d+[.,]?\d*|[.,]\d+)$/.test(s)?sg*Number(s.replace(',','.')):NaN}
const limOf=id=>LIM[id]||[0,100000];
const numOf=i=>pnum(i.value,limOf(i.id),/×\s?10/.test(i.closest('label')?.textContent||''));
const num=id=>{const i=$(id);return i?numOf(i):NaN};
const fmt=(n,d=1)=>r9(n).toLocaleString('pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d}).replace(/^-(?=0(,0+)?$)/,'').replace(/^-/,'−');
// Valor com corte de classificação: 1 casa; se o arredondamento cruzar um corte, 2 casas do lado certo (24,98 e não 25,0 com Eutrofia). le: corte com <=
const fmtCut=(v,cuts,le,d=1)=>{v=Math.round(v*1e9)/1e9;const p=10**d,r=Math.round(v*p)/p,lo=(x,k)=>Array.isArray(k)?x<=k[0]:le?x<=k:x<k,k=cuts.find(k=>lo(v,k)!==lo(r,k));return k===undefined?fmt(v,d):fmt((lo(v,k)?Math.floor:Math.ceil)(v*p*10)/(p*10),d+1)};
// Tira o resíduo da conta decimal antes de comparar com um corte (1,2 ÷ 0,8 dá 1,4999999999999998 e não 1,5)
const r9=v=>Math.round(v*1e9)/1e9;
// Dose, volume ou vazão (> 0): 1 casa a partir de 10, 2 casas de 0,1 a 10 e 2 algarismos significativos abaixo de 0,1. Com casa fixa, 0,0375 mL/h saía 0,0
const fmtD=v=>r9(v).toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:v>=10?1:v>=.1?2:Math.min(6,1-Math.floor(Math.log10(v)))});
/* Resultado padrão quando falta preencher algo; IMC (peso em kg, altura em m) usado por IMC, FINDRISC e Ganho de peso gestacional */
const falta=()=>out('acc','','','Faltam itens','Preencha os itens que faltam.'),imc=(w,h)=>r9(w/(h*h));
const S={ok:'var(--r-ok)',warn:'var(--r-warn)',bad:'var(--r-bad)',acc:'var(--accent)',neu:'var(--muted)'};
/* Conduta dentro da nota do resultado (o que fazer): sai na cor do texto e em tamanho normal (.cdt); o resto da nota fica cinza.
   Frase nova que não casar aqui só fica cinza, como antes: conferir na tela ao criar conduta. */
const CDT_V='Acionar|Aplicar|Colher gasometria|Conferir os valores|Avaliar(?! a pele| como estava)|Manter o animal|Considerar|Desinfetar|Dosar|Encaminhar|Fazer|Infiltrar|Iniciar|Internar|Lavar|Limpar|Medir|Monitorizar|Não iniciar|Não limitar|Observar|Pedir|Preparar|Reavaliar|Recalcular|Repetir|Seguir com|Suspender|Tratar|Vacinar';
const CDT=new RegExp('^(?:'+CDT_V+')(?![a-zà-ÿ])|: (?:iniciar|repetir|reavaliar|pedir|preparo do colo|na dúvida clínica|avaliação médica urgente|exame de imagem|considerar|exsanguineotransfusão imediata|AAS \\+|D-dímero|ecocardiograma)|^(?:D-dímero|Exame de imagem|Ultrassom venoso|Ecocardiograma com|Elastografia|Angiografia|Estratégia invasiva|Tratamento ambulatorial|Candidato a|Sem limitação prévia|Dose terapêutica|Dose de reforço|Avaliação (?:de|urgente|pela)|Leito|Preferencialmente UTI|Ambulatorial, em|Domicílio|Grupo [IV]+\\.|Soro:|Se (?:algum critério|a probabilidade|negativo|positivo|permanecer|morrer|os cuidados)|Em imunodeprimido|Parto a partir|Seguimento a cada|Corticoide (?:nos|a partir)|Sulfato|Vacina antirrábica|Via intra(?:venosa|dérmica)|No idoso internado|Imunodeprimido recebe)|, usar o índice hálux|sugere não usar o CPIS|SBC 2025: (?:anticoag|sem indicação)|pode (?:ter alta|ser dispensado)|suspender o corticoide|não precisa de exame|indicado tratamento|Não dispensa|Não limitar|não indica antifúngico');
/* Nota longa, ou que mistura dado e conduta: uma frase por parágrafo */
function noteParts(n){const f=n.replace(/([a-zà-ÿ0-9)%°₂;])\.\s+(?=[A-ZÀ-Ý])/g,'$1\u0001').split('\u0001'),c=f.filter(x=>CDT.test(x)).length;return n.length>110||(c&&c<f.length)?f:[n]}
function out(state,big,unit,pill,note,rows){
  /* Sem resultado ainda (faltam itens, preencha, informe): cinza neutro, diferente das cores de resultado */
  if(state==='acc'&&big==='')state='neu';
  /* Singular com 1 ponto, e nota sempre com ponto final */
  if(unit==='pontos'&&/^[−-]?1(,0)?$/.test(String(big)))unit='ponto';
  /* Nota em lista, ou nota longa com várias frases: cada ideia em uma linha, como no "Cálculo e interpretação" */
  if(note){const P=(Array.isArray(note)?note:noteParts(String(note))).filter(Boolean).map(x=>/[\wÀ-ÿ%)°₂]$/.test(x)?x+'.':x);note=P.map(x=>`<p class="note${CDT.test(x)?' cdt':''}">${x}</p>`).join('')}
  /* Número cru vira texto com vírgula, milhar e sinal de menos tipográfico */
  const nf=v=>typeof v==='number'&&isFinite(v)?fmt(v,Number.isInteger(v)?0:Math.min(2,(String(v).split('.')[1]||'').length)):v;
  big=nf(big);if(rows)rows=rows.map(r=>[r[0],nf(r[1])]);
  const el=$('out');el.style.setProperty('--state',S[state]);el.dataset.state=state;
  el.innerHTML=`${big===''?'':`<div class="big">${big}<small>${unit||''}</small></div>`}${pill?`<span class="pill">${pill}</span>`:''}${note||''}${rows?`<div class="rows">${rows.map(r=>`<div><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')}</div>`:''}`;
}
const OPC=' <span class="opc">[opcional]</span>';
const unitLab=l=>'<span>'+String(l).replace(/\(([^()]*)\)( \[opcional\])?$/,'<span class="u">($1)</span>$2').replace(' [opcional]',OPC)+'</span>';
/* Campos numéricos como texto: no iPhone o teclado decimal usa vírgula, e type=number do Safari rejeita vírgula */
const numIn=id=>`<input id="${id}" class="num" type="text" inputmode="${(LIM[id]&&LIM[id][0]<0)?'text':'decimal'}" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" value="">`;
const field=(id,lab,val,extra='')=>`<label>${unitLab(lab)}${numIn(id)}</label>`;
const seg=(id,opts,full=true,lb='Sexo',opt=false)=>`<div class="${full?'full':''}"${opt?' data-opt':''}><label>${lb}</label><div class="seg" id="${id}">${opts.map((o,i)=>`<button type="button" data-v="${o[0]}" aria-pressed="false">${o[1]}</button>`).join('')}</div></div>`;
document.addEventListener('input',e=>{const t=e.target;if(!t.classList||!t.classList.contains('num'))return;const neg=limOf(t.id)[0]<0,v=t.value;let c=v.replace(neg?/[^\d.,+−–-]/g:/[^\d.,]/g,'');if(neg)c=c.replace(/(?!^)[+−–-]/g,'');if(c!==v){const p=Math.max(0,(t.selectionStart||0)-(v.length-c.length));t.value=c;try{t.setSelectionRange(p,p)}catch(_){}}},true);
let IFL='x',MQL='e';document.addEventListener('input',e=>{const i=e.target.id,G=[['ifx','ifr'],['mqe','mql','mqg']].find(g=>g.includes(i));if(!G)return;if(G[0]==='ifx')IFL=i==='ifx'?'x':'r';else MQL={mqe:'e',mql:'v',mqg:'m'}[i];if(e.target.value!=='')G.forEach(o=>{const f=document.getElementById(o);if(o!==i&&f){f.value='';f.classList.remove('bad')}})},true);
const segd=(id,lab,opts,def=-1,cls='')=>`<div class="full"><label>${lab}</label><div class="seg${cls?' '+cls:''}" id="${id}">${opts.map((o,i)=>`<button type="button" data-v="${o[0]}" aria-pressed="${i===def}">${o[1]}</button>`).join('')}</div></div>`;
const segVal=id=>document.querySelector(`#${id} [aria-pressed="true"]`)?.dataset.v;
/* Marcar erros item a item: NaN até marcar algum erro ou 'Nenhum erro' */
const errs=(id,items)=>`<div class="errs" id="${id}">${items.map(t=>`<button type="button" aria-pressed="false">${t}</button>`).join('')}<button type="button" data-none aria-pressed="false">Nenhum erro</button></div>`;
const errVal=id=>{const g=$(id);if(!g.querySelector('[aria-pressed="true"]'))return NaN;return g.querySelectorAll('button:not([data-none])[aria-pressed="true"]').length};
/* Primeira coluna em fonte de número só quando a coluna inteira é curta e numérica (pontos, faixas, classes) */
const table=(head,rows)=>{const tx=c=>String(c).replace(/<[^>]+>/g,'').replace(/&[a-z]+;/g,'x'),f=rows.map(r=>tx(r[0])),k=f.every(c=>c.length<=12)&&f.filter(c=>/[\d≤≥<>]/.test(c)||c.length<=4).length>=f.length/2;
 return `<div class="tbl${head.length>=7?' w7':''}"><table><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map((c,i)=>`<td${i===0&&k?' class="k"':''}>${c}</td>`).join('')}</tr>`).join('')}</table></div>`};
const radios=(name,legend,opts,checked,keep)=>`<fieldset><legend>${String(legend).replace(' [opcional]',OPC)}</legend>${opts.map(o=>`<label class="opt"><input type="radio" name="${name}" id="${name}${o[0]}" value="${o[0]}" ${keep&&o[0]===checked?'checked':''}><b>${o[2]??ptsLab(o[0])}</b>${o[1]}</label>`).join('')}</fieldset>`;
const SEX=[['F','Feminino'],['M','Masculino']];
const withNote=(html,note)=>html.replace('</legend>',`</legend><p class="note">${note}</p>`);
const chk0=(id,label)=>`<label class="opt"><input type="checkbox" id="${id}"><span>${label}</span></label>`;
const chk=(id,label,on)=>`<label class="opt"><input type="checkbox" id="${id}"><b class="pt">+1</b><span>${label}</span></label>`;
const ptsLab=v=>{if(String(v)[0]==='_')return '';v=String(v).replace(/^(\d+)[a-z]$/,'$1');const n=+v;return v===''?'':isNaN(n)?v:(n>0?'+'+String(v).replace('.',','):String(v).replace('-','−').replace('.',','))};
/* Rótulo com instrução curta abaixo (não entra no aviso de item faltando) */
const nt=(label,note)=>`${label}<small class="pln">${note.replace(/(≥|≤|&lt;|&gt;) /g,'$1&nbsp;')}</small>`;
/* np: sem selo de pontos (opção que já é o valor, ex.: horas, nível do RASS) */
const sel=(id,label,opts,def=0,cfg,np)=>cfg
 ?`<label>${label}<select id="${id}" data-cfg="1">${opts.map((o,i)=>`<option value="${o[0]}" ${i===def?'selected':''}>${o[1]||o[0]}</option>`).join('')}</select></label>`
 :`<div class="pick"><div class="pl">${label}</div><div class="po" role="radiogroup" aria-label="${String(label).replace(/<small class="pln">[\s\S]*?<\/small>/,'').replace(/<[^>]+>/g,'')}">${opts.map(o=>`<button type="button" role="radio" aria-checked="false" data-for="${id}" data-v="${o[0]}"><span>${String(o[1]||'Pontuação '+o[0]).replace(/(≥|≤|&lt;|&gt;) /g,'$1&nbsp;')}</span><b>${np?'':ptsLab(o[0])}</b></button>`).join('')}</div><select id="${id}" hidden tabindex="-1"><option value="" selected></option>${opts.map(o=>`<option value="${o[0]}">${o[0]}</option>`).join('')}</select></div>`;
document.addEventListener('click',e=>{const b=e.target.closest('.po button');if(!b)return;const s=$(b.dataset.for);if(!s)return;
  b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-checked',x===b));s.value=b.dataset.v;s.dispatchEvent(new Event('change'))});
const pts=ids=>ids.filter(i=>$(i).checked).length;
/* TUG: cronômetro no próprio formulário; ao parar, preenche o tempo */
let TUG=null;
document.addEventListener('click',e=>{const b=e.target.closest('#tugb');if(!b)return;const f=$('tugs');
  if(TUG){clearInterval(TUG.i);const t=(performance.now()-TUG.t0)/1000;TUG=null;f.value=fmt(t,1);b.textContent='Iniciar cronômetro';f.dispatchEvent(new Event('input'));return}
  TUG={t0:performance.now()};b.textContent='Parar';TUG.i=setInterval(()=>{if(!$('tugb')||!TUG){if(TUG)clearInterval(TUG.i);TUG=null;return}$('tugs').value=fmt((performance.now()-TUG.t0)/1000,1)},100)});
const chkw=(id,label,w,on)=>`<label class="opt"><input type="checkbox" id="${id}" data-w="${w}"><b>${w>0?'+':''}${String(w).replace('.',',').replace('-','−')}</b><span>${label}</span></label>`;

/* Martin/Hopkins: tabela original de 180 células (Martin et al., JAMA 2013) */
const MH_TG=[[7,49],[50,56],[57,61],[62,66],[67,71],[72,75],[76,79],[80,83],[84,87],[88,92],[93,96],[97,100],[101,105],[106,110],[111,115],[116,120],[121,126],[127,132],[133,138],[139,146],[147,154],[155,163],[164,173],[174,185],[186,201],[202,220],[221,247],[248,292],[293,399],[400,13975]];
const MH_F=[[3.5,3.4,3.3,3.3,3.2,3.1],[4.0,3.9,3.7,3.6,3.6,3.4],[4.3,4.1,4.0,3.9,3.8,3.6],[4.5,4.3,4.1,4.0,3.9,3.9],[4.7,4.4,4.3,4.2,4.1,3.9],[4.8,4.6,4.4,4.2,4.2,4.1],[4.9,4.6,4.5,4.3,4.3,4.2],[5.0,4.8,4.6,4.4,4.3,4.2],[5.1,4.8,4.6,4.5,4.4,4.3],[5.2,4.9,4.7,4.6,4.4,4.3],[5.3,5.0,4.8,4.7,4.5,4.4],[5.4,5.1,4.8,4.7,4.5,4.3],[5.5,5.2,5.0,4.7,4.6,4.5],[5.6,5.3,5.0,4.8,4.6,4.5],[5.7,5.4,5.1,4.9,4.7,4.5],[5.8,5.5,5.2,5.0,4.8,4.6],[6.0,5.5,5.3,5.0,4.8,4.6],[6.1,5.7,5.3,5.1,4.9,4.7],[6.2,5.8,5.4,5.2,5.0,4.7],[6.3,5.9,5.6,5.3,5.0,4.8],[6.5,6.0,5.7,5.4,5.1,4.8],[6.7,6.2,5.8,5.4,5.2,4.9],[6.8,6.3,5.9,5.5,5.3,5.0],[7.0,6.5,6.0,5.7,5.4,5.1],[7.3,6.7,6.2,5.8,5.5,5.2],[7.6,6.9,6.4,6.0,5.6,5.3],[8.0,7.2,6.6,6.2,5.9,5.4],[8.5,7.6,7.0,6.5,6.1,5.6],[9.5,8.3,7.5,7.0,6.5,5.9],[11.9,10.0,8.8,8.1,7.5,6.7]];
function mhFactor(tg,nh){const t=Math.round(tg);let r=MH_TG.findIndex(([a,b])=>t>=a&&t<=b);if(r<0)r=t<7?0:MH_TG.length-1;const c=nh<100?0:nh<130?1:nh<160?2:nh<190?3:nh<220?4:5;return MH_F[r][c]}

const wsum=ids=>ids.reduce((s,i)=>s+($(i).checked?parseFloat($(i).dataset.w):0),0);
const dateField=(id,lab,val)=>`<label>${lab}<input id="${id}" type="date" value="${val}"></label>`;
const isoDay=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const parseDay=v=>{if(!v)return null;const[a,b,c]=v.split('-').map(Number);return new Date(a,b-1,c)};
const daysBetween=(a,b)=>Math.round((Date.UTC(b.getFullYear(),b.getMonth(),b.getDate())-Date.UTC(a.getFullYear(),a.getMonth(),a.getDate()))/864e5);
const brDate=d=>d.toLocaleDateString('pt-BR');
const sd=n=>`${Math.floor(n/7)}s ${n%7}d`;
function ncdf(z){const t=1/(1+.3275911*Math.abs(z)/Math.SQRT2),y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-z*z/2);return .5*(1+(z<0?-y:y))}
/* OMS: z-score LMS (método oficial do pacote WHO anthro / anthroplus) */
function lmsAt(key,sex,age,monthly){const t=GS[key][sex];if(!t)return null;
  if(!monthly){const i=age-t.a0;if(i<0||i*3>=t.v.length)return null;return t.v.slice(i*3,i*3+3)}
  const lo=Math.floor(age),f=age-lo,i=lo-t.a0;if(i<0||(i+(f>0?1:0))*3>=t.v.length)return null;
  const a=t.v.slice(i*3,i*3+3);if(!(f>0))return a;const b=t.v.slice(i*3+3,i*3+6);return a.map((x,k)=>x+f*(b[k]-x))}
function zLMS(y,p,adj){const[l,m,s]=p;let z=(Math.pow(y/m,l)-1)/(s*l);if(adj){const c=k=>m*Math.pow(1+l*s*k,1/l);
  if(z>3)z=3+(y-c(3))/(c(3)-c(2));else if(z<-3)z=-3+(y-c(-3))/(c(-2)-c(-3))}return Math.round(z*100)/100}
const sumSel=ids=>ids.reduce((s,i)=>s+(isNaN(+$(i).value)?0:+$(i).value),0);

const MRC_G=[['1', 'Abdução do ombro'], ['2', 'Flexão do cotovelo'], ['3', 'Extensão do punho'], ['4', 'Flexão do quadril'], ['5', 'Extensão do joelho'], ['6', 'Dorsiflexão do tornozelo']];
const LUS_G=[['1','Anterior superior'],['2','Anterior inferior'],['3','Lateral superior'],['4','Lateral inferior'],['5','Posterior superior'],['6','Posterior inferior']];
/* INTERGROWTH-21st: P10 e P90 do peso ao nascer (g) por dia de IG, 24s0d a 42s6d (tabelas do pacote gigs, LSHTM) */
const IGW={"M":[[500,510,520,530,540,550,560,570,580,590,600,610,630,640,650,660,670,690,700,710,720,740,750,770,780,790,810,820,840,850,870,880,900,920,930,950,970,980,1000,1020,1030,1050,1070,1090,1110,1130,1150,1170,1190,1210,1230,1250,1270,1290,1310,1340,1360,1380,1410,1430,1450,1480,1500,1430,1470,1510,1550,1590,1630,1670,1710,1740,1780,1820,1850,1890,1920,1950,1990,2020,2050,2090,2120,2150,2180,2210,2240,2270,2300,2330,2360,2380,2410,2440,2470,2490,2520,2540,2570,2590,2620,2640,2670,2690,2710,2730,2760,2780,2800,2820,2840,2860,2880,2900,2920,2940,2960,2980,2990,3010,3030,3050,3060,3080,3090,3110,3120,3140,3150,3170,3180,3200,3210],[820,830,850,870,880,900,920,930,950,970,990,1010,1030,1040,1060,1080,1100,1130,1150,1170,1190,1210,1230,1260,1280,1300,1330,1350,1370,1400,1420,1450,1480,1500,1530,1560,1580,1610,1640,1670,1700,1730,1760,1790,1820,1850,1880,1920,1950,1980,2020,2050,2090,2120,2160,2190,2230,2270,2310,2350,2380,2420,2460,2520,2560,2600,2640,2670,2710,2750,2790,2820,2860,2890,2930,2960,3000,3030,3060,3090,3130,3160,3190,3220,3250,3280,3310,3340,3370,3390,3420,3450,3480,3500,3530,3550,3580,3610,3630,3650,3680,3700,3720,3750,3770,3790,3810,3830,3860,3880,3900,3920,3940,3950,3970,3990,4010,4030,4040,4060,4080,4090,4110,4130,4140,4160,4170,4190,4200,4210,4230,4240,4250]],"F":[[470,480,490,500,510,520,530,540,550,560,570,580,590,600,610,620,640,650,660,670,680,700,710,720,740,750,760,780,790,810,820,830,850,860,880,900,910,930,940,960,980,990,1010,1030,1050,1070,1080,1100,1120,1140,1160,1180,1200,1220,1240,1260,1280,1310,1330,1350,1370,1400,1420,1410,1450,1490,1530,1570,1610,1650,1680,1720,1750,1790,1820,1860,1890,1920,1960,1990,2020,2050,2080,2110,2140,2170,2200,2230,2250,2280,2310,2330,2360,2380,2410,2430,2460,2480,2500,2530,2550,2570,2590,2610,2630,2650,2670,2690,2710,2730,2740,2760,2780,2800,2810,2830,2840,2860,2870,2890,2900,2910,2930,2940,2950,2960,2980,2990,3000,3010,3020,3030,3040],[770,790,800,820,830,850,870,880,900,920,930,950,970,990,1010,1020,1040,1060,1080,1100,1120,1140,1160,1190,1210,1230,1250,1270,1300,1320,1340,1370,1390,1420,1440,1470,1500,1520,1550,1580,1600,1630,1660,1690,1720,1750,1780,1810,1840,1870,1900,1940,1970,2000,2040,2070,2110,2140,2180,2210,2250,2290,2330,2350,2400,2440,2480,2520,2560,2600,2640,2670,2710,2750,2790,2820,2860,2890,2930,2960,2990,3030,3060,3090,3120,3150,3180,3210,3240,3270,3300,3320,3350,3380,3400,3430,3460,3480,3510,3530,3550,3580,3600,3620,3640,3660,3680,3700,3720,3740,3760,3780,3800,3820,3840,3850,3870,3890,3900,3920,3930,3950,3960,3970,3990,4000,4010,4030,4040,4050,4060,4070,4080]]};
/* PREVENT, modelo base 10 anos: coeficientes (Khan et al., Circulation 2024; pacote preventr) na ordem dos termos de calc */
const PREV={"F":{"cvd":[0.793933,0.030524,-0.160686,-0.2394,0.360078,0.86676,0.536074,0.0,0.0,0.604592,0.043377,0.315167,-0.147765,-0.066361,0.119788,-0.081972,0.030677,-0.094635,-0.27057,-0.078715,0.0,-0.163781,-3.307728],"ascvd":[0.719883,0.117697,-0.151185,-0.083536,0.359285,0.834858,0.483108,0.0,0.0,0.486462,0.039778,0.226531,-0.059237,-0.039576,0.084442,-0.056784,0.032569,-0.103598,-0.241754,-0.079114,0.0,-0.167149,-3.819975],"hf":[0.899823,0.0,0.0,-0.455977,0.35765,1.038346,0.583916,-0.007229,0.299771,0.745164,0.055709,0.353444,0.0,-0.098151,0.0,0.0,0.0,-0.094666,-0.358104,-0.115945,-0.003878,-0.188429,-4.310409]},"M":{"cvd":[0.768853,0.073617,-0.095443,-0.434735,0.336266,0.769286,0.438687,0.0,0.0,0.537898,0.016483,0.288879,-0.133735,-0.047592,0.150273,-0.051787,0.019117,-0.104948,-0.225195,-0.089507,0.0,-0.15437,-3.031168],"ascvd":[0.709985,0.165866,-0.114429,-0.283721,0.323998,0.71896,0.395697,0.0,0.0,0.369007,0.020362,0.203652,-0.086558,-0.032292,0.114563,-0.03,0.023275,-0.092702,-0.201852,-0.097053,0.0,-0.121708,-3.500655],"hf":[0.897264,0.0,0.0,-0.681147,0.363446,0.923776,0.502374,-0.048584,0.372693,0.692692,0.025183,0.298092,0.0,-0.049773,0.0,0.0,0.0,-0.12892,-0.304092,-0.140169,0.006813,-0.179778,-3.946391]}};
/* AAP 2022, Supplemental Tables 1 a 4: limites (mg/dL × 10) por hora de vida, índice = hora − 1. p = fototerapia, x = exsanguíneo, 0 = sem e 1 = com fator de risco de neurotoxicidade, chave = semanas */
const AAPB={
"p0":{"40":[89,91,93,96,98,100,102,104,105,107,109,111,113,115,117,119,121,122,124,126,128,130,131,133,135,136,138,140,141,143,145,146,148,150,151,153,154,156,157,159,160,162,163,164,166,167,169,170,171,173,174,175,177,178,179,180,182,183,184,185,186,188,189,190,191,192,193,194,196,197,197,198,199,200,201,202,203,204,205,206,207,207,208,209,210,211,211,212,213,214,214,215,216,216,217,218,218,218,218,218,218,218,218,218,218,218,218,218,218,218,218,218,218,218,218,218,218,218,218],"39":[84,86,88,90,93,95,97,99,100,102,104,106,108,110,112,114,116,118,119,121,123,125,127,128,130,132,133,135,137,138,140,142,143,145,147,148,150,151,153,154,156,157,159,160,162,163,164,166,167,168,170,171,172,174,175,176,178,179,180,181,182,184,185,186,187,188,189,190,191,192,193,195,196,197,197,198,199,200,201,202,203,204,205,206,206,207,208,209,210,210,211,212,213,213,214,215,215,215,215,215,215,215,215,215,215,215,215,215,215,216,216,216,216,216,216,216,216,216,216,216,216,216,216,216,216,216,216,216,216,216,216,216,216,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,218,218,218,218,218,218,218,218,218,218,218],"38":[79,81,83,85,87,89,91,93,95,97,99,101,103,105,107,108,110,112,114,116,117,119,121,123,124,126,128,129,131,133,134,136,138,139,141,142,144,145,147,148,150,151,153,154,156,157,158,160,161,162,164,165,166,168,169,170,171,173,174,175,176,177,178,179,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,195,196,197,198,199,200,200,201,202,203,203,204,205,206,206,207,207,208,208,208,208,208,208,208,208,208,208,208,208,208,208,208,208,208,208,209,209,209,209,209,209,209,209,209,209,209,209,209,209,209,209,209,209,209,209,209,209,209,210,210,210,210,210,210,210,210,210,210,210,210,210,210,210,210,210,210,210,210,210,210,210,210,211,211,211,211,211,211,211,211,211,211,211,211,211,211,211,211,211,211,211,211,211,211,211,212,212,212,212,212,212,212,212,212,212,212,212,212,212,212,212,212,212,212,212,212,212,212,213,213,213,213,213,213,213,213,213,213,213,213,213,213,213,213,213,213,213,213,213,213,213,214,214,214,214,214,214,214,214,214,214,214,214,214,214,214,214,214,214,214,214,214,214,214,214,215,215,215,215,215,215,215,215,215,215,215,215,215,215,215,215,215,215,215,215,215,215,215,216,216,216,216,216,216,216,216,216,216,216,216,216,216,216,216,216,216,216,216,216,216,216,216,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,218,218,218,218,218,218,218,218,218,218,218],"37":[74,76,78,80,82,84,86,88,90,92,94,96,98,99,101,103,105,107,108,110,112,114,115,117,119,121,122,124,125,127,129,130,132,133,135,136,138,139,141,142,144,145,147,148,150,151,152,154,155,156,158,159,160,161,163,164,165,166,167,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,190,191,192,193,194,194,195,196,197,197,198,199,199,200,200,201,201,201,201,201,201,201,201,201,201,201,201,201,201,201,201,201,201,201,201,201,201,201,202,202,202,202,202,202,202,202,202,202,202,202,202,202,202,202,202,202,202,202,202,202,202,203,203,203,203,203,203,203,203,203,203,203,203,203,203,203,203,203,203,203,203,203,203,203,204,204,204,204,204,204,204,204,204,204,204,204,204,204,204,204,204,204,204,204,204,204,204,205,205,205,205,205,205,205,205,205,205,205,205,205,205,205,205,205,205,205,205,205,205,205,205,206,206,206,206,206,206,206,206,206,206,206,206,206,206,206,206,206,206,206,206,206,206,206,207,207,207,207,207,207,207,207,207,207,207,207,207,207,207,207,207,207,207,207,207,207,207,208,208,208,208,208,208,208,208,208,208,208,208,208,208,208,208,208,208,208,208,208,208,208,208,209,209,209,209,209,209,209,209,209,209,209,209,209,209,209,209,209,209,209,209,209,209,209,210,210,210,210,210,210,210,210,210,210,210,210,210,210,210,210,210,210,210,210,210,210,210,210,211,211,211,211,211,211,211,211,211,211,211,211,211,211,211,211,211,211,211,211,211,211,211,211,211,211,211,211,211,211],"36":[69,71,73,75,77,79,81,83,85,87,88,90,92,94,96,98,99,101,103,105,106,108,110,112,113,115,117,118,120,121,123,125,126,128,129,131,132,134,135,137,138,139,141,142,144,145,146,148,149,150,151,153,154,155,156,158,159,160,161,162,163,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,179,180,181,182,183,184,184,185,186,187,188,188,189,190,190,191,192,192,193,193,193,193,193,193,194,194,194,194,194,194,194,194,194,194,194,194,194,194,194,194,194,194,194,194,194,194,194,195,195,195,195,195,195,195,195,195,195,195,195,195,195,195,195,195,195,195,195,195,195,195,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,197,197,197,197,197,197,197,197,197,197,197,197,197,197,197,197,197,197,197,197,197,197,197,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,198,199,199,199,199,199,199,199,199,199,199,199,199,199,199,199,199,199,199,199,199,199,199,199,199,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,201,201,201,201,201,201,201,201,201,201,201,201,201,201,201,201,201,201,201,201,201,201,201,201,202,202,202,202,202,202,202,202,202,202,202,202,202,202,202,202,202,202,202,202,202,202,202,202,203,203,203,203,203,203,203,203,203,203,203,203,203,203,203,203,203,203,203,203,203,203,204,204,204,204,204,204,204,204,204,204,204,204,204,204,204,204,204,204,204,204,204,204,204,204,204,204],"35":[64,66,68,70,72,74,76,78,79,81,83,85,87,89,90,92,94,96,98,99,101,103,104,106,108,109,111,113,114,116,117,119,120,122,123,125,126,128,129,131,132,134,135,136,138,139,140,142,143,144,145,147,148,149,150,151,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,175,176,177,178,178,179,180,181,181,182,183,183,184,185,185,186,186,186,186,186,186,186,186,186,186,186,187,187,187,187,187,187,187,187,187,187,187,187,187,187,187,187,187,187,187,187,187,187,187,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,188,189,189,189,189,189,189,189,189,189,189,189,189,189,189,189,189,189,189,189,189,189,189,189,190,190,190,190,190,190,190,190,190,190,190,190,190,190,190,190,190,190,190,190,190,190,190,190,191,191,191,191,191,191,191,191,191,191,191,191,191,191,191,191,191,191,191,191,191,191,191,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,193,193,193,193,193,193,193,193,193,193,193,193,193,193,193,193,193,193,193,193,193,193,193,193,194,194,194,194,194,194,194,194,194,194,194,194,194,194,194,194,194,194,194,194,194,194,194,195,195,195,195,195,195,195,195,195,195,195,195,195,195,195,195,195,195,195,195,195,195,195,195,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196,196]},
"p1":{"38":[64,66,68,70,72,73,75,77,79,81,83,85,86,88,90,92,94,95,97,99,100,102,104,105,107,108,110,112,113,115,116,118,119,121,122,124,125,127,128,129,131,132,133,135,136,137,139,140,141,142,144,145,146,147,148,149,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,166,167,168,169,170,171,171,172,173,174,174,175,176,176,177,178,178,179,180,180,181,181,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182],"37":[59,61,63,65,67,69,70,72,74,76,78,80,81,83,85,87,89,90,92,94,95,97,99,100,102,104,105,107,108,110,111,113,114,116,117,119,120,122,123,124,126,127,129,130,131,132,134,135,136,138,139,140,141,142,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,166,167,168,169,170,170,171,172,172,173,174,174,175,176,176,177,178,178,179,179,179,179,179,179,179,179,179,179,179,179,179,179,179,179,180,180,180,180,180,180,180,180,180,180,180,180,180,180,180,180,180,180,180,181,181,181,181,181,181,181,181,181,181,181,181,181,181,181,181,181,181,181,181,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182],"36":[54,56,58,60,62,63,65,67,69,71,73,74,76,78,80,81,83,85,86,88,90,91,93,94,96,98,99,101,102,104,105,107,108,110,111,112,114,115,117,118,119,121,122,123,125,126,127,128,130,131,132,133,134,135,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,154,155,156,157,158,158,159,160,161,161,162,163,164,164,165,166,166,167,167,168,168,169,170,170,170,170,170,170,170,170,170,171,171,171,171,171,171,171,171,171,171,171,171,171,171,171,171,171,171,171,171,172,172,172,172,172,172,172,172,172,172,172,172,172,172,172,172,172,172,172,173,173,173,173,173,173,173,173,173,173,173,173,173,173,173,173,173,173,173,173,174,174,174,174,174,174,174,174,174,174,174,174,174,174,174,174,174,174,174,175,175,175,175,175,175,175,175,175,175,175,175,175,175,175,175,175,175,175,175,176,176,176,176,176,176,176,176,176,176,176,176,176,176,176,176,176,176,176,177,177,177,177,177,177,177,177,177,177,177,177,177,177,177,177,177,177,177,177,178,178,178,178,178,178,178,178,178,178,178,178,178,178,178,178,178,178,178,179,179,179,179,179,179,179,179,179,179,179,179,179,179,179,179,179,179,179,179,180,180,180,180,180,180,180,180,180,180,180,180,180,180,180,180,180,180,180,181,181,181,181,181,181,181,181,181,181,181,181,181,181,181,181,181,181,181,181,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182,182],"35":[49,51,53,55,56,58,60,62,64,65,67,69,71,72,74,76,77,79,81,82,84,86,87,89,90,92,93,95,96,98,99,101,102,103,105,106,108,109,110,112,113,114,115,117,118,119,120,122,123,124,125,126,127,128,130,131,132,133,134,135,136,137,138,139,140,141,142,142,143,144,145,146,147,148,148,149,150,151,151,152,153,153,154,155,155,156,157,157,158,158,159,159,160,161,161,161,162,162,162,162,162,162,162,162,162,162,162,162,162,162,162,162,162,162,162,163,163,163,163,163,163,163,163,163,163,163,163,163,163,163,163,163,163,163,164,164,164,164,164,164,164,164,164,164,164,164,164,164,164,164,164,164,164,164,165,165,165,165,165,165,165,165,165,165,165,165,165,165,165,165,165,165,165,166,166,166,166,166,166,166,166,166,166,166,166,166,166,166,166,166,166,166,166,167,167,167,167,167,167,167,167,167,167,167,167,167,167,167,167,167,167,167,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,169,169,169,169,169,169,169,169,169,169,169,169,169,169,169,169,169,169,169,170,170,170,170,170,170,170,170,170,170,170,170,170,170,170,170,170,170,170,170,171,171,171,171,171,171,171,171,171,171,171,171,171,171,171,171,171,171,171,171,172,172,172,172,172,172,172,172,172,172,172,172,172,172,172,172,172,172,172,173,173,173,173,173,173,173,173,173,173,173,173,173,173,173,173,173,173,173,173,174,174,174,174,174,174,174,174,174,174,174,174,174,174,174,174,174,174,174,174,174,174,174,174,174,174,174,174,174]},
"x0":{"38":[180,182,184,185,187,188,190,191,193,194,196,197,199,200,201,203,204,206,207,208,210,211,212,214,215,216,217,219,220,221,222,223,224,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,247,248,249,250,251,252,252,253,254,255,255,256,257,257,258,259,259,260,260,261,262,262,263,263,264,264,265,265,266,266,267,267,267,268,268,269,269,269,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270],"37":[170,171,173,175,176,178,179,181,182,184,185,187,188,189,191,192,194,195,196,198,199,201,202,203,205,206,207,208,210,211,212,213,215,216,217,218,219,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,245,246,247,248,249,249,250,251,252,252,253,254,255,255,256,257,257,258,258,259,260,260,261,261,262,262,263,263,264,264,265,265,265,266,266,266,266,266,266,266,266,266,266,266,267,267,267,267,267,267,267,267,267,267,267,267,267,267,267,268,268,268,268,268,268,268,268,268,268,268,268,268,268,268,268,269,269,269,269,269,269,269,269,269,269,269,269,269,269,269,269,270,270,270,270,270,270,270,270,270,270,270,270,270,270],"36":[159,161,162,164,165,167,168,169,171,172,174,175,177,178,179,181,182,183,185,186,187,189,190,191,192,194,195,196,197,199,200,201,202,204,205,206,207,208,209,210,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,232,233,234,235,236,237,238,238,239,240,241,241,242,243,244,244,245,246,246,247,248,248,249,250,250,251,252,252,253,253,254,254,255,255,255,255,255,256,256,256,256,256,256,256,256,256,256,256,256,257,257,257,257,257,257,257,257,257,257,257,257,257,258,258,258,258,258,258,258,258,258,258,258,258,258,259,259,259,259,259,259,259,259,259,259,259,259,259,260,260,260,260,260,260,260,260,260,260,260,260,260,260,261,261,261,261,261,261,261,261,261,261,261,261,261,261,262,262,262,262,262,262,262,262,262,262,262,262,262,262,262,263,263,263,263,263,263,263,263,263,263,263,263,263,263,263,264,264,264,264,264,264,264,264,264,264,264,264,264,264,264,264,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,265,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,267,267,267,267,267,267,267,267,267,267,267,267,267,267,267,267,267,267,267,268,268,268,268,268,268,268,268,268,268,268,268,268,268,268,268,268,268,268,268,269,269,269,269,269,269,269,269,269,269,269,269,269,269,269,269,269,269,269,269,269,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270,270],"35":[149,150,151,153,154,156,157,158,160,161,162,164,165,166,168,169,170,172,173,174,175,177,178,179,180,182,183,184,185,187,188,189,190,191,192,194,195,196,197,198,199,200,201,202,203,205,206,207,208,209,210,211,212,213,214,215,216,217,217,218,219,220,221,222,223,224,225,226,226,227,228,229,230,231,231,232,233,234,234,235,236,237,237,238,239,239,240,241,241,242,243,243,244,244,245,245,245,245,245,245,245,245,245,246,246,246,246,246,246,246,246,246,246,246,247,247,247,247,247,247,247,247,247,247,248,248,248,248,248,248,248,248,248,248,248,249,249,249,249,249,249,249,249,249,249,249,250,250,250,250,250,250,250,250,250,250,250,250,251,251,251,251,251,251,251,251,251,251,251,252,252,252,252,252,252,252,252,252,252,252,252,253,253,253,253,253,253,253,253,253,253,253,253,253,254,254,254,254,254,254,254,254,254,254,254,254,255,255,255,255,255,255,255,255,255,255,255,255,255,256,256,256,256,256,256,256,256,256,256,256,256,256,257,257,257,257,257,257,257,257,257,257,257,257,257,257,258,258,258,258,258,258,258,258,258,258,258,258,258,258,259,259,259,259,259,259,259,259,259,259,259,259,259,259,259,260,260,260,260,260,260,260,260,260,260,260,260,260,260,260,261,261,261,261,261,261,261,261,261,261,261,261,261,261,261,261,262,262,262,262,262,262,262,262,262,262,262,262,262,262,262,262,262,263,263,263,263,263,263,263,263,263,263,263,263,263,263,263,263,263,263,263,263,263,263,263,263,263,263,263,263,263,263,263,263,263,263,263,263]},
"x1":{"38":[148,150,151,152,154,155,156,158,159,160,161,163,164,165,166,167,169,170,171,172,173,174,176,177,178,179,180,181,182,183,184,185,187,188,189,190,191,192,193,194,195,196,197,198,199,199,200,201,202,203,204,205,206,207,208,208,209,210,211,212,213,213,214,215,216,217,217,218,219,220,220,221,222,222,223,224,225,225,226,227,227,228,228,229,230,230,231,231,232,233,233,234,234,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235],"37":[143,144,146,147,148,150,151,152,154,155,156,157,159,160,161,162,164,165,166,167,168,170,171,172,173,174,175,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,201,202,203,204,205,206,207,207,208,209,210,211,211,212,213,214,214,215,216,217,217,218,219,219,220,221,221,222,223,223,224,225,225,226,226,227,228,228,229,229,230,230,231,231,231,231,231,231,231,231,231,231,231,231,231,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,233,233,233,233,233,233,233,233,233,233,233,233,233,233,233,233,233,234,234,234,234,234,234,234,234,234,234,234,234,234,234,234,234,234,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235],"36":[137,139,140,141,143,144,145,147,148,149,151,152,153,154,156,157,158,159,161,162,163,164,165,166,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,192,193,194,195,196,197,197,198,199,200,201,201,202,203,203,204,205,206,206,207,208,208,209,209,210,211,211,212,212,213,214,214,215,215,216,216,217,217,218,218,219,219,220,220,220,221,221,221,221,221,221,221,221,221,221,221,222,222,222,222,222,222,222,222,222,222,222,222,223,223,223,223,223,223,223,223,223,223,223,223,223,224,224,224,224,224,224,224,224,224,224,224,224,224,225,225,225,225,225,225,225,225,225,225,225,225,225,225,226,226,226,226,226,226,226,226,226,226,226,226,226,226,227,227,227,227,227,227,227,227,227,227,227,227,227,227,227,228,228,228,228,228,228,228,228,228,228,228,228,228,228,228,228,229,229,229,229,229,229,229,229,229,229,229,229,229,229,229,229,230,230,230,230,230,230,230,230,230,230,230,230,230,230,230,230,230,230,231,231,231,231,231,231,231,231,231,231,231,231,231,231,231,231,231,231,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,233,233,233,233,233,233,233,233,233,233,233,233,233,233,233,233,233,233,233,233,233,233,234,234,234,234,234,234,234,234,234,234,234,234,234,234,234,234,234,234,234,234,234,234,234,234,234,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235,235],"35":[131,133,134,136,137,138,140,141,143,144,145,146,148,149,150,151,153,154,155,156,158,159,160,161,162,163,164,165,166,168,169,170,171,172,173,174,175,176,177,177,178,179,180,181,182,183,184,185,185,186,187,188,189,189,190,191,192,192,193,194,194,195,196,196,197,198,198,199,199,200,201,201,202,202,203,203,204,204,205,205,206,206,206,207,207,208,208,208,209,209,209,210,210,210,211,211,211,211,211,211,211,211,211,211,212,212,212,212,212,212,212,212,212,212,213,213,213,213,213,213,213,213,213,213,214,214,214,214,214,214,214,214,214,214,214,215,215,215,215,215,215,215,215,215,215,215,216,216,216,216,216,216,216,216,216,216,216,217,217,217,217,217,217,217,217,217,217,217,218,218,218,218,218,218,218,218,218,218,218,218,219,219,219,219,219,219,219,219,219,219,219,219,220,220,220,220,220,220,220,220,220,220,220,220,220,221,221,221,221,221,221,221,221,221,221,221,221,222,222,222,222,222,222,222,222,222,222,222,222,222,222,223,223,223,223,223,223,223,223,223,223,223,223,223,223,224,224,224,224,224,224,224,224,224,224,224,224,224,224,225,225,225,225,225,225,225,225,225,225,225,225,225,225,225,226,226,226,226,226,226,226,226,226,226,226,226,226,226,226,226,227,227,227,227,227,227,227,227,227,227,227,227,227,227,227,227,227,228,228,228,228,228,228,228,228,228,228,228,228,228,228,228,228,228,229,229,229,229,229,229,229,229,229,229,229,229,229,229,229,229,229,229,229,229,229,229,229,229,229,229,229,229,229,229,229,229,229,229,229]}
};
/* Ferramentas: {id, cat (especialidade), name, sub, src (fonte), form(), calc(), how() (explicação), sync() opcional} */
/* Lawton e Brody: itens na ordem do Ministério da Saúde (Cadernos de Atenção Básica nº 19) e rótulo curto para o resultado */
const LAWTON=[['Usar o telefone','telefone'],['Fazer compras','compras'],['Preparar as próprias refeições','refeições'],['Arrumar a casa','arrumar a casa'],['Lavar e passar a roupa','lavar roupa'],['Cuidar das finanças','finanças'],['Tomar os remédios na dose e no horário corretos','remédios'],['Ir a locais distantes usando transporte, sem planejamento especial','transporte'],['Fazer trabalhos manuais domésticos, como pequenos reparos','reparos']];
/* Percentis dos Dopplers fetais (Critérios de Barcelona).
   Uterinas: Gómez 2008 (modelo, IG em dias). Cerebral média e relação cerebroplacentária: Baschat e Gembruch 2003, DP pela calculadora da Fetal Medicine Barcelona (20 a 41+6 sem).
   Peso fetal: curva por sexo da calculadora da Fetal Medicine Barcelona (Figueras 2008, sem dados maternos; 24 a 44 sem, 200 a 6.000 g). Umbilical: Arduini e Rizzo 1990 (percentis 5, 50 e 95, 20 a 42 sem), z por interpolação linear. */
const BCN=(()=>{
 const Z3=[-1.645,0,1.645];
 const UA=[[1.04,1.54,2.03],[.98,1.47,1.96],[.92,1.41,1.9],[.86,1.35,1.85],[.81,1.3,1.79],[.76,1.25,1.74],[.71,1.2,1.69],[.67,1.16,1.65],[.63,1.12,1.61],[.59,1.08,1.57],[.56,1.05,1.54],[.53,1.02,1.51],[.5,.99,1.48],[.48,.97,1.46],[.46,.95,1.44],[.44,.94,1.43],[.43,.92,1.42],[.42,.92,1.41],[.42,.91,1.4],[.42,.91,1.4],[.42,.91,1.4],[.42,.92,1.41],[.43,.93,1.42]];
 const cdf=z=>{const t=1/(1+.2316419*Math.abs(z)),d=.3989423*Math.exp(-z*z/2),p=d*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p};
 const zOf=(v,q,Z)=>{let i=0;while(i<q.length-2&&v>q[i+1])i++;return Z[i]+(v-q[i])*(Z[i+1]-Z[i])/(q[i+1]-q[i])};
 const row=(T,w,w0)=>{const x=Math.min(Math.max(w-w0,0),T.length-1),i=Math.min(Math.floor(x),T.length-2),f=x-i;return T[i].map((a,k)=>a+(T[i+1][k]-a)*f)};
 const res=(z,ok)=>({z,p:cdf(z)*100,ok});
 return{
  uta(pi,d){const m=1.39-.012*d+.0000198*d*d,sd=.272-.000259*d,z=(Math.log(pi)-m)/sd;return res(z,d>=77&&d<=287)},
  ua(pi,d){const w=d/7;return res(zOf(pi,row(UA,w,20),Z3),w>=20&&w<=42)},
  mca(pi,d){const w=d/7,m=-2.7317+.3335*w-.0058*w*w,sd=-.88005+.08182*w-.00133*w*w;return res((pi-m)/sd,d>=140&&d<=293)},
  cpr(r,d){const w=d/7,m=-4.0636+.383*w-.0059*w*w,sd=-.9664+.09027*w-.0014*w*w;return res((r-m)/sd,d>=140&&d<=293)},
  dv(pi,d){const w=d/7;return res((pi-(.903-.0116*w))/.1483,w>=20&&w<=40)},
  pfe(g,d,f){const w=d/7,p50=(3431.64-(f?103.056:0))*(2.991-.3185*w+.01094*w*w-.0001055*w*w*w),sd=p50*.14/1.28;return res((g-(69.906-.023*g)-p50)/sd,w>=24&&w<=44&&g>=200&&g<=6000)}}})();
const TOOLS=[
{id:'tfg',cat:'Nefrologia',name:'TFG (CKD-EPI 2021)',sub:'Função renal e estágio da DRC (KDIGO)',
 src:'Inker et al., NEJM 2021, NKF/ASN, KDIGO 2024; Sociedade Brasileira de Nefrologia 2026',
 form:()=>`<div class="form">${field('cr','Creatinina (mg/dL)','1.2')}${field('age','Idade (anos)','58')}${seg('sex',SEX)}</div>`,
 calc(){
  const cr=num('cr'),age=num('age'),s=segVal('sex');
  if(!(cr>0)||!(age>0))return falta();
  if(age<18)return out('warn','','','Fora da faixa','CKD-EPI 2021 é para adultos. Em pediatria, usar equação de Schwartz.');
  const k=s==='F'?0.7:0.9,a=s==='F'?-0.241:-0.302,r=cr/k;
  const g=142*Math.pow(Math.min(r,1),a)*Math.pow(Math.max(r,1),-1.2)*Math.pow(0.9938,age)*(s==='F'?1.012:1);
  const GC=[15,30,45,60,90],st=g>=90?['G1','ok']:g>=60?['G2','ok']:g>=45?['G3a','warn']:g>=30?['G3b','warn']:g>=15?['G4','bad']:['G5','bad'];
  const md=175*Math.pow(cr,-1.154)*Math.pow(age,-0.203)*(s==='F'?.742:1);
  out(st[1],fmtCut(g,GC,0,0),'mL/min/1,73 m²','KDIGO '+st[0],`Cr ${fmt(cr,2)} mg/dL, ${fmt(age,0)} anos, ${s==='F'?'feminino':'masculino'}`,[['CKD-EPI 2021',fmtCut(g,GC,0,0)],['MDRD (sem raça)',fmt(md,0)+(md>60?', impreciso &gt; 60':'')]]);
 },
 how:()=>`<p>Creatinina, sem coeficiente de raça.</p><p><code>142 × min(Cr/κ,1)^α × max(Cr/κ,1)^−1,200 × 0,9938^idade × 1,012 [se F]</code></p><p>κ = 0,7 (F) ou 0,9 (M). α = −0,241 (F) ou −0,302 (M).</p>
 ${table(['KDIGO','mL/min/1,73 m²'],[['G1','≥ 90'],['G2','60 a 89'],['G3a','45 a 59'],['G3b','30 a 44'],['G4','15 a 29'],['G5','&lt; 15']])}
 
 <p><b>MDRD (IDMS):</b> <code>175 × Cr^−1,154 × idade^−0,203 × 0,742 [se F]</code>, sem fator racial.</p>`},

{id:'ag',cat:'Laboratório',name:'Ânion gap',sub:'Investigação da acidose metabólica',
 src:'AG clássico; correção pela albumina: Figge et al., Crit Care Med 1998 (fator 2,5 por g/dL, albumina normal 4,0 g/dL), SBN, Acidose metabólica, 2021; consenso ADA/EASD 2024 (crises hiperglicêmicas)',
 form:()=>`<div class="form">${field('na','Na⁺ (mEq/L)','138')}${field('cl','Cl⁻ (mEq/L)','100')}${field('hco3','HCO₃⁻ (mEq/L)','14')}${field('alb','Albumina (g/dL)','2.5')}</div>`,
 calc(){
  const na=num('na'),cl=num('cl'),h=num('hco3'),alb=num('alb');
  if(!(na>0&&cl>0&&h>0))return falta();
  const ag=na-(cl+h);const rows=[['AG medido',fmt(ag,1)]];
  let big=ag,lab='AG';
  if(alb>0){const c=ag+2.5*(4-alb);rows.push(['AG corrigido (albumina)',fmt(c,1)]);big=c;lab='AG corrigido';}
  out('acc',fmt(big,1),'mEq/L',lab,(ag<0?'AG medido negativo: confira os valores digitados. ':'')+'Comparar com a faixa de referência do seu laboratório (varia com o método).',rows);
 },
 how:()=>`<p><code>AG = Na⁺ − (Cl⁻ + HCO₃⁻)</code></p><p><code>AG corrigido = AG + 2,5 × (4,0 − albumina g/dL)</code></p><p>Albumina normal de 4,0 g/dL, como na Sociedade Brasileira de Nefrologia (2021). Estudos que aplicam a equação de Figge usam 4,4 g/dL (44 g/L) e outras fontes 4,5 (Lentz, Emerg Med Clin North Am 2023): o AG corrigido fica cerca de 1 mEq/L maior.</p><p>Hipoalbuminemia reduz o AG e pode mascarar acidose com AG elevado.</p><p>Faixa normal depende do laboratório.</p><p><b>Cetoacidose (ADA/EASD 2024):</b> AG &gt; 12 é compatível, mas não é critério de primeira linha para diagnóstico nem para resolução. Preferir o β-hidroxibutirato no sangue.</p>`},

{id:'ca',cat:'Laboratório',name:'Cálcio corrigido',sub:'Cálcio real na hipoalbuminemia',
 src:'Correcting the calcium, BMJ 1977;1:598; Payne et al., BMJ 1973',
 form:()=>`<div class="form">${field('cat','Ca total (mg/dL)','7.8')}${field('alb2','Albumina (g/dL)','2.8')}</div>`,
 calc(){
  const c=num('cat'),a=num('alb2');
  if(!(c>0&&a>0))return falta();
  out('acc',fmt(c+0.8*(4-a),1),'mg/dL','Ca corrigido',`Ca ${fmt(c,1)}, albumina ${fmt(a,1)} g/dL`);
 },
 how:()=>`<p><code>Ca corrigido = Ca total + 0,8 × (4,0 − albumina g/dL)</code></p><p>Fator 0,8 e albumina de referência de 4,0 g/dL: BMJ 1977. Na equação original de Payne (1973), o fator é 1,0.</p><p>Impreciso em DRC, UTI e hipoalbuminemia grave. Cálcio iônico é mais preciso.</p>`},

{id:'nac',cat:'Laboratório',name:'Sódio corrigido',sub:'Sódio real na hiperglicemia',
 src:'Katz, NEJM 1973, Hillier et al., Am J Med 1999; consenso ADA/EASD 2024 (crises hiperglicêmicas)',
 form:()=>`<div class="form">${field('na2','Na⁺ medido (mEq/L)','128')}${field('gli','Glicemia (mg/dL)','600')}</div>`,
 calc(){
  const na=num('na2'),g=num('gli');
  if(!(na>0&&g>0))return falta();
  const d=Math.max(g-100,0)/100;const h=na+2.4*d,k=na+1.6*d;
  out('acc',fmt(h,1),'mEq/L','Hillier (2,4)',`Glicemia ${fmt(g,0)} mg/dL`,[['Hillier (fator 2,4)',fmt(h,1)],['Katz (fator 1,6)',fmt(k,1)]]);
 },
 how:()=>`<p><code>Na corrigido = Na + fator × (glicemia − 100) ÷ 100</code></p><p>Fator 1,6 (Katz) ou 2,4 (Hillier). Ambos exibidos.</p><p>Hillier 1999: até 400 mg/dL o fator 1,6 teve bom desempenho. Acima de 400 mg/dL, o fator 4,0 foi melhor.</p><p><b>ADA/EASD 2024:</b> a cada 100 mg/dL de queda da glicemia, o sódio sobe cerca de 1,6 mEq/L.</p>`},

{id:'ldl',cat:'Laboratório',name:'LDL-c estimado',sub:'LDL-c sem dosagem direta (SBC 2025)',
 src:'Diretriz Brasileira de Dislipidemias SBC 2025, Martin et al., JAMA 2013, Sampson et al., JAMA Cardiol 2020',
 form:()=>`<div class="form">${field('ct','Colesterol total (mg/dL)','')}${field('hdl','HDL-c (mg/dL)','')}${field('tg','Triglicerídeos (mg/dL)','')}</div>`,
 calc(){
  const ct=num('ct'),hdl=num('hdl'),tg=num('tg');
  if([ct,hdl,tg].some(isNaN))return falta();
  const nh=ct-hdl;if(nh<=0)return out('neu','','','Valores inválidos','HDL maior ou igual ao colesterol total.');
  const f=mhFactor(tg,nh),mh=nh-tg/f;
  const sam=ct/0.948-hdl/0.971-(tg/8.56+(tg*nh)/2140-(tg*tg)/16100)-9.44;
  const fr=nh-tg/5;
  const pv=v=>v>0?fmt(v,0):'inválido (resultado ≤ 0)';const rows=[['Não-HDL-c',fmt(nh,0)],['Martin/Hopkins',pv(mh)+` (fator\u00a0${fmt(f,1)})`],['Sampson',tg<800?pv(sam):'inválido (TG ≥ 800)'],['Friedewald',tg<400?pv(fr):'inválido (TG ≥ 400)']];
  if(tg>800)return out('warn',fmt(nh,0),'mg/dL','Usar não-HDL-c','TG &gt; 800 mg/dL: Martin pode subestimar o LDL-c. SBC 2025 usa o não-HDL-c nessa faixa.',rows);
  if(!(mh>0))return out('neu','','','Valores incoerentes','LDL-c estimado ≤ 0. Confira os valores digitados.',rows); out(tg>=400?'warn':'acc',fmt(mh,0),'mg/dL','Martin/Hopkins',tg>=400?'TG ≥ 400: estimativa menos precisa. O LDL direto é mais preciso.':'Método recomendado pela SBC 2025 para todos.',rows);
 },
 how:()=>`<p><b>Martin/Hopkins:</b> <code>LDL = CT − HDL − TG ÷ fator</code>. Fator por faixa de TG e não-HDL.</p>
 <p><b>SBC 2025:</b> Martin/Hopkins para todos. TG &gt; 800: não-HDL-c.</p>
 <p><b>Sampson:</b> <code>CT/0,948 − HDL/0,971 − (TG/8,56 + TG×não-HDL/2140 − TG²/16100) − 9,44</code>. Até TG 800.</p>
 <p><b>Friedewald:</b> <code>CT − HDL − TG/5</code>. Inválida com TG ≥ 400.</p>`},
{id:'qtc',cat:'Cardiologia',name:'QT corrigido',sub:'QT ajustado pela frequência cardíaca',
 src:'Samesima et al., Diretriz SBC de laudos de ECG, Arq Bras Cardiol 2022; AHA/ACCF/HRS 2009 (Rautaharju et al., Circulation)',
 form:()=>`<div class="form">${field('qt','QT (ms)','400')}${field('fc','FC (bpm)','90')}${seg('sex2',[['M','Masculino'],['F','Feminino']])}</div>`,
 calc(){
  const qt=num('qt'),fc=num('fc'),s=segVal('sex2');
  if(!(qt>0&&fc>0))return falta();
  const rr=60/fc,baz=qt/Math.sqrt(rr),fri=qt/Math.cbrt(rr),fra=qt+154*(1-rr),hod=qt+1.75*(fc-60);
  const lim=[s==='F'?470:450];
  const st=baz>=500?['QTc ≥ 500: alto risco','bad']:baz>lim[0]?['Prolongado','warn']:baz<340?['Curto','warn']:['Normal','ok'];
  out(st[1],fmtCut(baz,[340,lim,500],0,0),'ms (Bazett)',st[0],`RR ${fmt(rr,2)} s`+(fc>90||fc<60?', FC fora de 60 a 90: a SBC indica Framingham ou Hodges no lugar do Bazett':''),
   [['Bazett',fmtCut(baz,[340,lim,500],0,0)],['Fridericia',fmt(fri,0)],['Framingham',fra>0?fmt(fra,0):'inválido (resultado ≤ 0)'],['Hodges',fmt(hod,0)]]);
 },
 how:()=>`<p>RR em segundos = 60 ÷ FC.</p><p><code>Bazett = QT ÷ √RR</code><br><code>Fridericia = QT ÷ ³√RR</code><br><code>Framingham = QT + 154 × (1 − RR)</code><br><code>Hodges = QT + 1,75 × (FC − 60)</code></p>
 ${table(['QTc (ms)','Interpretação'],[['&gt; 450 (homem) / &gt; 470 (mulher)','Prolongado'],['≥ 500','Risco de torsades'],['&lt; 340','Curto']])}
 <p>Classificação aplicada ao Bazett. Bazett corrige em excesso na FC alta e de forma insuficiente na FC baixa: com FC abaixo de 60 ou acima de 90 bpm, a SBC 2022 indica fórmula linear (Framingham ou Hodges).</p><p>Criança (SBC 2022): limite superior de 460 ms.</p><p>QTc abaixo de 370 ms com menos de 120 ms entre o ponto J e o pico da onda T: suspeitar de síndrome do QT curto (SBC 2022).</p><p>A AHA 2009 usa ≥ 450 (homem), ≥ 460 (mulher) e ≤ 390 (curto).</p>`},

{id:'eixo',cat:'Cardiologia',name:'Eixo cardíaco',sub:'Desvio do eixo elétrico no ECG',
 src:'Normal: Samesima et al., Diretriz SBC de laudos de ECG, Arq Bras Cardiol 2022; desvios: sistema hexaxial, convenção usual',
 form:()=>`<p class="note">Em cada derivação: R − (Q + S), em mm.</p><div class="form">${field('d1','QRS em DI (mm)','6')}${field('avf','QRS em aVF (mm)','8')}</div>`,
 calc(){
  const i=num('d1'),f=num('avf');
  if(isNaN(i)||isNaN(f)||(i===0&&f===0))return falta();
  const ax=Math.round(Math.atan2(f,i)*180/Math.PI);
  const st=ax>=-30&&ax<=90?['Normal','ok']:ax<-30&&ax>=-90?['Desvio para a esquerda','warn']:ax>90&&ax<=180?['Desvio para a direita','warn']:['Desvio extremo','bad'];
  const sg=v=>(v>0?'+':'')+String(v).replace('.',',').replace('-','−');
  out(st[1],sg(ax)+'°','',st[0],`DI ${sg(i)} mm, aVF ${sg(f)} mm`);
 },
 how:()=>`<p><code>Eixo = arctan2(aVF, DI)</code> usando a amplitude líquida (R menos Q e S) de cada derivação.</p>
 ${table(['Eixo','Interpretação (adulto)'],[['−30° a +90°','Normal'],['−30° a −90°','Desvio à esquerda'],['+90° a +180°','Desvio à direita'],['−90° a ±180°','Desvio extremo']])}<p>SBC 2022: eixo normal habitualmente entre −30° e +90°. A diretriz não define faixas em graus para os desvios. As faixas de desvio da tabela são de uso comum.</p>
 <p>Em crianças, a faixa normal muda com a idade.</p>`},

{id:'imc',cat:'Antropometria',name:'IMC',sub:'Estado nutricional do adulto (OMS)',
 src:'OMS, Obesity: preventing and managing the global epidemic, Technical Report Series 894, 2000 (tabela 2.1); Diretriz Brasileira de Obesidade 2025',
 form:()=>`<div class="form">${field('wt','Peso (kg)','82')}${field('ht','Altura (cm)','170')}</div>`,
 calc(){
  const w=num('wt'),h=num('ht')/100;
  if(!(w>0&&h>0))return falta();
  const b=imc(w,h);
  const c=b<18.5?['Baixo peso','warn']:b<25?['Eutrofia','ok']:b<30?['Sobrepeso','warn']:b<35?['Obesidade grau I','bad']:b<40?['Obesidade grau II','bad']:['Obesidade grau III','bad'];
  out(c[1],fmtCut(b,[18.5,25,30,35,40]),'kg/m²',c[0],`${fmt(w,1)} kg, ${fmt(h*100,Math.round(h*1000)%10?1:0)} cm`);
 },
 how:()=>`<p><code>IMC = peso (kg) ÷ altura (m)²</code></p>${table(['IMC','Classificação'],[['&lt; 18,5','Baixo peso'],['18,5 a 24,9','Eutrofia'],['25 a 29,9','Sobrepeso'],['30 a 34,9','Obesidade I'],['35 a 39,9','Obesidade II'],['≥ 40','Obesidade III']])}<p>OMS 2000: os cortes valem para adultos de qualquer idade e para os dois sexos. O IMC não separa músculo de gordura, e a mesma faixa pode corresponder a gordura corporal diferente entre populações.</p><p>Crianças e adolescentes: usar curvas de IMC por idade (OMS).</p><p><b>Diretriz Brasileira 2025:</b> somar circunferência abdominal, relação cintura-quadril ou cintura-altura para achar gordura visceral, mesmo com IMC &lt; 30.</p>`},

{id:'gcs',cat:'Neurologia',name:'Escala de Coma de Glasgow',sub:'Nível de consciência e gravidade do TCE',
 src:'Teasdale & Jennett 1974, atualização Glasgow 2014, ECG-P 2018',
 form:()=>`<div class="stack">
  ${withNote(radios('o','Abertura ocular',[['4','Espontânea'],['3','Ao som'],['2','À pressão'],['1','Ausente'],['NT','Não testável']],'4'),'Observe antes de estimular. Depois, som: fale ou grite. Depois, pressão na ponta do dedo, no trapézio ou na incisura supraorbitária.')}
  ${withNote(radios('v','Resposta verbal',[['5','Orientada'],['4','Confusa'],['3','Palavras'],['2','Sons'],['1','Ausente'],['NT','Não testável']],'4'),'Orientada: diz o nome, o local e o mês ou o ano. Confusa: conversa, mas erra. Palavras: soltas, sem frase. Sons: gemidos.')}
  ${withNote(radios('m','Resposta motora',[['6','Obedece comandos'],['5','Localiza estímulo'],['4','Flexão normal'],['3','Flexão anormal (decorticação)'],['2','Extensão (descerebração)'],['1','Ausente'],['NT','Não testável']],'6'),'Peça um comando de 2 etapas. Sem resposta, pressione o trapézio ou a incisura supraorbitária. Localiza: a mão passa acima da clavícula. Flexão normal: rápida, afasta o braço. Anormal: lenta e estereotipada.')}
  ${radios('p','Pupilas [opcional]',[['X','Não avaliada',''],['0','Ambas reagem'],['1','Uma não reage'],['2','Nenhuma reage']]).replace('<fieldset>','<fieldset data-opt="1">').replace('</legend>','</legend><p class="note">Reflexo fotomotor de cada olho. O escore pupilar é subtraído do Glasgow (ECG-P).</p>')}</div>`,
 calc(){
  const v=n=>document.querySelector(`input[name="${n}"]:checked`).value;
  const O=v('o'),V=v('v'),M=v('m'),P=document.querySelector('input[name="p"]:checked')?.value||'X',comp=`O${O} V${V} M${M}`;
  if([O,V,M].includes('NT'))return out('acc','NT','','Incompleto',`${comp}, reportar componentes sem somar.`);
  const t=+O+ +V+ +M,g=t>=13?['Leve','ok']:t>=9?['Moderado','warn']:['Grave','bad'];
  out(g[1],t,'/ 15','TCE '+g[0],comp+(P==='X'?'':`, ECG-P ${t-(+P)}`));
 },
 how:()=>`<p><b>ECG = O + V + M</b> (3 a 15). Registrar componentes, ex.: <code>O4 V4 M6</code>.</p><p><b>ECG-P</b> = ECG − escore pupilar (0 a 2). Faixa 1 a 15.</p>${table(['ECG','Gravidade no TCE'],[['13 a 15','Leve'],['9 a 12','Moderado'],['3 a 8','Grave']])}<p>NT: componente não testável (intubação, edema palpebral). Não somar.</p>`},

{id:'qsofa',cat:'Terapia intensiva',name:'qSOFA',sub:'Risco de mau desfecho na infecção',
 src:'Sepsis-3 (Singer et al., JAMA 2016), Surviving Sepsis Campaign 2026 (Prescott et al., Crit Care Med 2026)',
 form:()=>`<fieldset><legend>Critérios</legend>${chk('q1','FR ≥ 22 irpm',1)}${chk('q2','Alteração do nível de consciência (ECG &lt; 15)')}${chk('q3','PAS ≤ 100 mmHg',1)}</fieldset>`,
 calc(){
  const t=pts(['q1','q2','q3']);
  out(t>=2?'bad':'ok',t,'/ 3',t>=2?'Positivo':'Negativo',t>=2?'≥ 2: maior risco de mortalidade.':'Negativo não exclui sepse.');
 },
 how:()=>`<p>1 ponto por critério. <b>≥ 2</b>: maior risco de desfecho desfavorável.</p><p><b>SSC 2026:</b> para triagem de sepse, usar NEWS, NEWS2, MEWS ou SIRS em vez do qSOFA como ferramenta única.</p><p>qSOFA é prognóstico. Não é critério diagnóstico de sepse.</p><p><b>ILAS:</b> triagem por SIRS ou disfunção orgânica.</p>`},

{id:'curb',cat:'Pneumologia',name:'CURB-65',sub:'Gravidade e local de tratamento da PAC',
 src:'Lim et al., Thorax 2003, SBPT (PAC 2018)',
 form:()=>`<fieldset><legend>Critérios</legend>${chk('c1',nt('Confusão mental','Mental Test Score ≤ 8 ou desorientação nova no tempo, espaço ou pessoa'))}${chk('c2','Ureia &gt; 50 mg/dL',1)}${chk('c3','R: FR ≥ 30 irpm')}${chk('c4','B: PAS &lt; 90 ou PAD ≤ 60 mmHg')}${chk('c5','Idade ≥ 65 anos',1)}</fieldset>`,
 calc(){
  const t=pts(['c1','c2','c3','c4','c5']),crb=pts(['c1','c3','c4','c5']);
  const g=t<=1?['Baixo risco','ok','Mortalidade em 30 dias de 1,5% no estudo original.']:t===2?['Risco intermediário','warn','Mortalidade em 30 dias de 9,2% no estudo original.']:['Alto risco','bad','Mortalidade em 30 dias de 22% no estudo original.'];
  out(g[1],t,'/ 5',g[0],g[2],[['CURB-65',t],['CRB-65 (sem ureia)',crb]]);
 },
 how:()=>`<p>1 ponto por critério</p><p>Ureia: a SBPT 2018 usa &gt; 50 mg/dL. O original (Lim 2003) usa &gt; 7 mmol/L, cerca de 42 mg/dL.</p><p>CRB-65 exclui a ureia (uso na atenção primária)</p>${table(['CURB-65','Risco','Mortalidade 30 dias'],[['0 a 1','Baixo','1,5%'],['2','Intermediário','9,2%'],['3 a 5','Alto','22%']])}<p>Lim 2003: 0 a 1 provável tratamento domiciliar. 2: considerar tratamento hospitalar. 3 a 5: tratar como PAC grave, avaliar UTI com 4 ou 5.</p><p>Não avalia hipoxemia, comorbidade nem condição social.</p>`},

{id:'heart',cat:'Cardiologia',name:'HEART',sub:'Risco de evento cardíaco na dor torácica',
 src:'Six et al., Neth Heart J 2008, Backus et al., Int J Cardiol 2013, Diretriz Brasileira de Dor Torácica na Emergência SBC 2025',
 form:()=>`<div class="stack">
  ${sel('h1','História',[['0','Pouco suspeita'],['1','Moderadamente suspeita'],['2','Muito suspeita']],1)}
  ${sel('h2','ECG',[['0','Normal'],['1','Repolarização inespecífica, BRE, HVE, marca-passo'],['2','Infra/supra de ST significativo']])}
  ${sel('h3','Idade',[['0','&lt; 45 anos'],['1','45 a 64 anos'],['2','≥ 65 anos']],1)}
  ${sel('h4',nt('Fatores de risco','HAS, DM, dislipidemia, tabagismo, obesidade, história familiar'),[['0','Nenhum'],['1','1 a 2 fatores'],['2','≥ 3 fatores ou aterosclerose conhecida']],1)}
  ${sel('h5','Troponina',[['0','≤ limite normal'],['1','1 a 3× o limite'],['2','&gt; 3× o limite']])}</div>`,
 calc(){
  const t=sumSel(['h1','h2','h3','h4','h5']);
  const g=t<=3?['Baixo risco','ok','MACE em 6 semanas de 1,7% na validação prospectiva.']:t<=6?['Risco moderado','warn','MACE em 6 semanas de 16,6% na validação prospectiva.']:['Alto risco','bad','MACE em 6 semanas de 50,1% na validação prospectiva.'];
  out(g[1],t,'/ 10',g[0],g[2]);
 },
 how:()=>`${table(['HEART','Risco de MACE'],[['0 a 3','Baixo: 1,7%'],['4 a 6','Moderado: 16,6%'],['7 a 10','Alto: 50,1%']])}<p>MACE em 6 semanas na validação prospectiva de 2.440 pacientes (Backus 2013).</p><p><b>Troponina:</b> pontos da SBC 2025. No artigo de 2008, 1 a 2 vezes o limite vale 1 e acima de 2 vezes vale 2.</p><p>SBC 2025: sem diagnóstico alternativo para a dor, considerar alta, especialmente com HEART &lt; 4 em paciente sem doença coronária prévia.</p>`},

{id:'timi',cat:'Cardiologia',name:'TIMI (AI/IAMSSST)',sub:'Risco em 14 dias na SCA sem supra de ST',
 src:'Antman et al., JAMA 2000; ACC/AHA 2025',
 form:()=>`<fieldset><legend>Critérios</legend>${chk('t1','Idade ≥ 65 anos',1)}${chk('t2',nt('≥ 3 fatores de risco para DAC','HAS, DM, dislipidemia, tabagismo atual, história familiar de DAC'),1)}${chk('t3','Estenose coronariana prévia ≥ 50%')}${chk('t4','Desvio de ST no ECG de admissão')}${chk('t5','≥ 2 episódios de angina em 24 h',1)}${chk('t6','Uso de AAS nos últimos 7 dias')}${chk('t7','Marcadores de necrose elevados')}</fieldset>`,
 calc(){
  const t=pts(['t1','t2','t3','t4','t5','t6','t7']);
  const r=t<=1?'4,7%':t===2?'8,3%':t===3?'13,2%':t===4?'19,9%':t===5?'26,2%':'40,9%';
  out(t<=2?'ok':t<=4?'warn':'bad',t,'/ 7',t<=2?'Baixo':t<=4?'Intermediário':'Alto',`Morte, IAM ou revascularização urgente em 14 dias: ${r}`);
 },
 how:()=>`<p>1 ponto por critério.</p>${table(['TIMI','Eventos em 14 dias'],[['0 a 1','4,7%'],['2','8,3%'],['3','13,2%'],['4','19,9%'],['5','26,2%'],['6 a 7','40,9%']])}<p><b>ACC/AHA 2025:</b> TIMI &lt; 2 é um dos sinais de menor risco. O escore estratifica risco, não faz diagnóstico.</p>`},

{id:'meld',cat:'Hepatologia',name:'MELD',sub:'Gravidade da cirrose e prioridade no transplante',
 src:'MELD: Kamath 2001, regra brasileira Portaria GM/MS 8.041/2025, MELD-Na: Kim et al., NEJM 2008 e política OPTN/UNOS 2016, MELD 3.0: Kim et al., Gastroenterology 2021, mortalidade: Wiesner et al., Gastroenterology 2003, benefício: Merion et al., Am J Transplant 2005',
 form:()=>`<div class="form">${field('bil','Bilirrubina (mg/dL)','')}${field('crm','Creatinina (mg/dL)','')}${field('inr','INR','')}${field('nam','Na⁺ para MELD-Na e 3.0 (mEq/L)','')}${field('albm','Albumina para MELD 3.0 (g/dL)','')}${seg('sexm',SEX,true,'Sexo (só para MELD 3.0)',true)}<div class="full">${chk0('dial','Diálise ≥ 2× na última semana (ou CVVHD 24 h)')}</div></div>`,
 calc(){
  let b=num('bil'),c=num('crm'),i=num('inr'),n=num('nam'),a=num('albm');
  if([b,c,i].some(isNaN))return falta();
  const dl=$('dial').checked;
  const b1=Math.max(b,1),i1=Math.max(i,1),c1=dl?4:Math.min(Math.max(c,1),4);
  const meld0=Math.round(10*(0.957*Math.log(c1)+0.378*Math.log(b1)+1.120*Math.log(i1)+0.643)),meld=Math.min(Math.max(meld0,6),40);
  const rows=[['MELD',meld]];
  if(!isNaN(n)){const mi=Math.round(10*(0.957*Math.log(c1)+0.378*Math.log(b1)+1.120*Math.log(i1)+0.643)),nn=Math.min(Math.max(n,125),137);
   rows.push(['MELD-Na (OPTN/EUA)',Math.min(Math.round(r9(mi>11?mi+1.32*(137-nn)-0.033*mi*(137-nn):mi)),40)])}else rows.push(['MELD-Na','informe Na']);
  if(!isNaN(n)&&!isNaN(a)&&!segVal('sexm'))rows.push(['MELD 3.0','informe o sexo']);
  else if(!isNaN(n)&&!isNaN(a)){
   const f=segVal('sexm')==='F'?1:0,c3=dl?3:Math.min(Math.max(c,1),3),n3=Math.min(Math.max(n,125),137),a3=Math.min(Math.max(a,1.5),3.5),lb=Math.log(b1),lc=Math.log(c3);
   let m=1.33*f+4.56*lb+0.82*(137-n3)-0.24*(137-n3)*lb+9.09*Math.log(i1)+11.14*lc+1.85*(3.5-a3)-1.83*(3.5-a3)*lc+6;
   rows.push(['MELD 3.0 (OPTN/EUA)',Math.min(Math.max(Math.round(m),6),40)]);
  }else rows.push(['MELD 3.0','informe Na e albumina']);
  const mt=meld<=9?'1,9%':meld<=19?'6,0%':meld<=29?'19,6%':meld<=39?'52,6%':'71,3%';
  out(meld<=9?'ok':meld<=19?'warn':'bad',meld,'','MELD',(meld0>40?`Valor calculado ${meld0}: limitado a 40. `:'')+`Mortalidade em 3 meses na faixa: ${mt} (Wiesner 2003). Brasil: a lista de fígado usa o MELD 3.0 a partir de 12 anos (Portaria GM/MS 8.041/2025).`,rows);
 },
 how:()=>`<p><b>MELD:</b> <code>10 × (0,957 × ln Cr + 0,378 × ln Bil + 1,120 × ln INR + 0,643)</code>. Valores &lt; 1 contam como 1. Cr máxima 4. Diálise ≥ 2×/semana: Cr 4. Faixa de 6 a 40.</p>
 <p><b>MELD-Na:</b> se MELD &gt; 11, <code>MELD + 1,32 × (137 − Na) − 0,033 × MELD × (137 − Na)</code>. Na 125 a 137. Máximo 40.</p><p><b>MELD 3.0:</b> <code>1,33×(mulher) + 4,56×ln Bil + 0,82×(137−Na) − 0,24×(137−Na)×ln Bil + 9,09×ln INR + 11,14×ln Cr + 1,85×(3,5−Alb) − 1,83×(3,5−Alb)×ln Cr + 6</code>. Cr máx. 3. Na 125 a 137. Alb 1,5 a 3,5. O sexo só entra no MELD 3.0 (Kim 2021); MELD e MELD-Na não usam.</p>
 ${table(['MELD','Mortalidade em 3 meses'],[['≤ 9','1,9%'],['10 a 19','6,0%'],['20 a 29','19,6%'],['30 a 39','52,6%'],['40','71,3%']])}<p>Candidatos em lista de transplante (Wiesner 2003). Vale para o MELD original.</p>
 <p><b>Benefício do transplante (Merion 2005):</b> menor mortalidade com transplante a partir de MELD 18 a 20. Em MELD 6 a 14, a mortalidade no 1º ano após o transplante foi maior que em lista.</p>
 <p><b>Brasil (Portaria GM/MS 8.041/2025):</b> a lista de fígado usa o MELD 3.0 a partir de 12 anos e o PELD abaixo de 12. Inscrição com MELD 3.0 ≥ 11; com 10 ou menos, o candidato fica semiativo, salvo Na ≤ 130 mEq/L, situação especial ou urgência. De 12 a 17 anos, o MELD 3.0 vale em dobro. A fórmula oficial é a publicada pela CGSNT.</p>`},
{id:'nihss',cat:'Neurologia',name:'NIHSS',sub:'Gravidade do AVC',
 src:'NIH Stroke Scale (Brott et al., Stroke 1989); AHA/ASA 2026',
 form:()=>`<div class="stack">
  ${sel('n1a',nt('1a. Nível de consciência','Chame e, se preciso, estimule. Pontue a melhor resposta.'),[['0','Alerta'],['1','Desperta com estímulo leve'],['2','Desperta só com estímulo intenso'],['3','Sem resposta ou só reflexa']])}
  ${sel('n1b',nt('1b. Perguntas (mês, idade)','Pergunte o mês atual e a idade. Só a primeira resposta conta. Afasia ou torpor: 2. Intubação, disartria grave ou barreira de língua: 1.'),[['0','Ambas corretas'],['1','Uma correta'],['2','Nenhuma correta']])}
  ${sel('n1c',nt('1c. Comandos (olhos, mão)','Peça para abrir e fechar os olhos e para apertar e soltar a mão não parética.'),[['0','Ambos corretos'],['1','Um correto'],['2','Nenhum correto']])}
  ${sel('n2',nt('2. Melhor olhar','Só o movimento horizontal dos olhos, voluntário ou oculocefálico.'),[['0','Normal'],['1','Paresia parcial'],['2','Desvio forçado']])}
  ${sel('n3',nt('3. Campos visuais','Confronte os 4 quadrantes, contando dedos ou com ameaça visual.'),[['0','Sem perda'],['1','Hemianopsia parcial'],['2','Hemianopsia completa'],['3','Hemianopsia bilateral / cegueira']],2)}
  ${sel('n4',nt('4. Paralisia facial','Peça para mostrar os dentes, levantar as sobrancelhas e fechar os olhos com força.'),[['0','Normal'],['1','Mínima'],['2','Parcial'],['3','Completa']],2)}
  ${['5a. Braço esquerdo','5b. Braço direito'].map((l,k)=>sel('n5'+'ab'[k],nt(l,'Braço estendido, palma para baixo: 90° sentado ou 45° deitado. Conte 10 s.'),[['0','Sem queda em 10 s'],['1','Queda parcial'],['2','Algum esforço contra gravidade'],['3','Sem esforço contra gravidade'],['4','Sem movimento'],['UN','Amputação / anquilose']],k?3:0)).join('')}
  ${['6a. Perna esquerda','6b. Perna direita'].map((l,k)=>sel('n6'+'ab'[k],nt(l,'Deitado, perna estendida a 30°. Conte 5 s.'),[['0','Sem queda em 5 s'],['1','Queda parcial'],['2','Algum esforço contra gravidade'],['3','Sem esforço contra gravidade'],['4','Sem movimento'],['UN','Amputação / anquilose']],k?2:0)).join('')}
  ${sel('n7',nt('7. Ataxia de membros','Índex-nariz e calcanhar-joelho, dos dois lados. Só pontua se desproporcional à fraqueza.'),[['0','Ausente'],['1','Em 1 membro'],['2','Em 2 membros'],['UN','Amputação / anquilose']])}
  ${sel('n8',nt('8. Sensibilidade','Agulha na face, no braço, no tronco e na perna. Compare os lados.'),[['0','Normal'],['1','Perda leve a moderada'],['2','Perda grave ou total']],1)}
  ${sel('n9',nt('9. Linguagem','Peça para descrever a figura, nomear os objetos e ler as frases do cartão da escala.'),[['0','Sem afasia'],['1','Afasia leve a moderada'],['2','Afasia grave'],['3','Mutismo / afasia global']],2)}
  ${sel('n10',nt('10. Disartria','Peça para ler ou repetir as palavras do cartão da escala.'),[['0','Normal'],['1','Leve a moderada'],['2','Grave'],['UN','Intubado / barreira física']],1)}
  ${sel('n11',nt('11. Extinção / desatenção','Estímulo dos dois lados ao mesmo tempo, visual e tátil. Observe negligência do espaço.'),[['0','Normal'],['1','Em 1 modalidade'],['2','Profunda ou &gt; 1 modalidade']])}</div>`,
 calc(){
  const ids=['n1a','n1b','n1c','n2','n3','n4','n5a','n5b','n6a','n6b','n7','n8','n9','n10','n11'];
  const t=sumSel(ids),un=ids.filter(i=>$(i).value==='UN').length;
  const g=t===0?['Sem déficit','ok']:t<=4?['AVC menor','ok']:t<=15?['Moderado','warn']:t<=20?['Moderado a grave','bad']:['Grave','bad'];
  out(g[1],t,'/ 42',g[0],un?un===1?'1 item UN não somado. Registrar como UN.':`${un} itens UN não somados. Registrar como UN.`:'');
 },
 how:()=>`<p>15 itens. Soma de 0 a 42.</p>${table(['NIHSS','Gravidade'],[['0','Sem sintomas'],['1 a 4','Menor'],['5 a 15','Moderado'],['16 a 20','Moderado a grave'],['21 a 42','Grave']])}<p>UN: não testável (amputação, anquilose, intubação). Não entra na soma.</p><p>Pontuar o que o paciente <b>faz</b>, não o que o examinador julga que ele consegue</p><p><b>AHA/ASA 2026:</b> trombectomia na oclusão de carótida interna ou M1 a partir de NIHSS 6 (ver ASPECTS).</p><p>NIHSS ≤ 3, não cardioembólico e sem trombólise: AAS + clopidogrel em até 24 h, por 21 dias.</p><p>Déficit leve não incapacitante: a trombólise não mostrou benefício.</p>`},

{id:'apgar',cat:'Neonatologia',name:'Apgar',sub:'Vitalidade do recém-nascido',
 src:'Apgar 1953; AAP e ACOG, Pediatrics 2015 (The Apgar Score); SBP, Reanimação do RN ≥ 34 semanas, Diretrizes 2026',
 form:()=>`<div class="stack">
  ${sel('a1','Frequência cardíaca',[['0','Ausente'],['1','&lt; 100 bpm'],['2','≥ 100 bpm']],2)}
  ${sel('a2','Respiração',[['0','Ausente'],['1','Irregular, choro fraco'],['2','Regular, choro forte']],1)}
  ${sel('a3','Tônus muscular',[['0','Flácido'],['1','Alguma flexão'],['2','Movimento ativo']],1)}
  ${sel('a4','Irritabilidade reflexa',[['0','Ausente'],['1','Careta'],['2','Choro, tosse, espirro']],2)}
  ${sel('a5','Cor',[['0','Cianose ou palidez'],['1','Extremidades cianóticas'],['2','Rosado']],1)}</div>`,
 calc(){
  const t=sumSel(['a1','a2','a3','a4','a5']);
  const g=t>=7?['Tranquilizador','ok']:t>=4?['Moderadamente anormal','warn']:['Baixo','bad'];
  out(g[1],t,'/ 10',g[0],'Avaliar no 1º e 5º minuto. Se &lt; 7 no 5º, repetir a cada 5 min até 20 min.');
 },
 how:()=>`${table(['Apgar','Interpretação'],[['7 a 10','Tranquilizador'],['4 a 6','Moderadamente anormal'],['0 a 3','Baixo']])}<p>Faixas para o 5º minuto, no RN a termo e pré-termo tardio (AAP e ACOG 2015).</p><p><b>Não usar para decidir reanimação.</b> Não prevê mortalidade nem desfecho neurológico individual. Apgar ≤ 5 no 5º minuto: colher gasometria arterial do cordão.</p>`},

{id:'ig',cat:'Obstetrícia',name:'IG e DPP',sub:'Idade gestacional e data provável do parto',
 src:'FEBRASGO, Femina 2025;53(6); CBR/FEBRASGO 2020 (USG antes de 7 semanas); comparação: ACOG Committee Opinion 700 (2017, reafirmado em 2022)',
 form:()=>{const t=new Date();return `<div class="form">${dateField('dum','DUM','')}${dateField('dref','Data de referência',isoDay(t))}</div>
  <fieldset><legend>USG${OPC}</legend><div class="form">${dateField('dus','Data do USG','')}</div><fieldset><legend>IG no USG</legend><div class="form">${field('usw','Semanas','7','min="4" max="42"')}${field('usd','Dias','3','min="0" max="6"')}</div></fieldset></fieldset>`},
 calc(){
  const dum=parseDay($('dum').value),ref=parseDay($('dref').value);
  if(!dum||!ref)return falta();
  const ig=daysBetween(dum,ref),dpp=addDays(dum,280);
  if(ig<0)return out('neu','','','Data inválida','DUM posterior à data de referência.');
  if(ig>315)return out('neu','','','Data inválida','IG pela DUM acima de 45 semanas. Confira a DUM.');
  const dus0=parseDay($('dus').value);if(dus0&&(daysBetween(dum,dus0)<0||daysBetween(dus0,ref)<0))return out('neu','','','Data inválida','USG deve estar entre a DUM e a data de referência.');
  const rows=[['IG pela DUM',sd(ig)],['DPP pela DUM',brDate(dpp)]];
  const dus=parseDay($('dus').value),w=num('usw'),d=num('usd')||0;
  if(!dus||!(w>0))return out('acc',sd(ig),'',`DPP ${brDate(dpp)}`,'Sem USG: datação pela DUM.',rows);
  const igUS=Math.round(w*7+d),igRefUS=igUS+daysBetween(dus,ref),dppUS=addDays(dus,280-igUS);
  const igDumAtUS=daysBetween(dum,dus),disc=Math.abs(igDumAtUS-igUS);
  const lim=igDumAtUS<63?5:igDumAtUS<112?7:igDumAtUS<154?10:igDumAtUS<196?14:21,nd=v=>v+(v===1?' dia':' dias');
  rows.push(['IG pelo USG',sd(igRefUS)],['DPP pelo USG',brDate(dppUS)],['Discrepância no dia do USG',nd(disc)]);
  if(igUS<49){const red=disc>5;
   return out(red?'warn':'ok',sd(red?igRefUS:ig),'',red?'Redatar pelo USG':'Manter DUM',`USG antes de 7 semanas: ${red?'discrepância &gt; 5 dias, usar USG':'discrepância ≤ 5 dias, manter DUM'}. DPP ${brDate(red?dppUS:dpp)}. Confirmar com CCN entre 7 e 12 semanas.`,rows)}
  rows.push(['Pelo ACOG',`${disc>lim?'usar USG':'manter DUM'} (limite ${lim} dias)`]);
  const t1=igUS<98,tard=igDumAtUS>=196||igUS>=196;
  out(disc>lim||tard?'warn':'ok',sd(igRefUS),'','Datar pelo USG',(t1?'Datação pelo CCN, com qualquer diferença da DUM.':'Só se for o primeiro USG. Com USG anterior, manter a datação dele.')+` DPP ${brDate(dppUS)}.`+(tard?' USG ≥ 28 semanas tem a menor precisão de datação.'+(igUS<igDumAtUS?' Feto menor que o esperado pode ser restrição de crescimento: não decidir só por este USG.':''):''),rows);
 },
 how:()=>`<p><b>DPP = DUM + 280 dias.</b> Gestação por FIV: usar idade do embrião e data da transferência.</p>${table(['USG','Datação'],[['&lt; 7s 0d','DUM; USG se discrepância &gt; 5 dias'],['7s 0d a 13s 6d','CCN (10 a 84 mm)'],['≥ 14s 0d, sem USG anterior','Circunferência cefálica + fêmur']])}<p><b>FEBRASGO 2025:</b> a DUM vale só enquanto não houver biometria pelo ultrassom, sem limite em dias. Com mais de um exame, usar o mais precoce entre 7 e 12 semanas. Depois de definida, não recalcular a IG.</p><p>Antes de 7 semanas, a FEBRASGO 2025 não dá regra: o limite é do CBR/FEBRASGO 2020, igual ao do ACOG.</p><p>A partir de 28 semanas, datar por um feto pequeno pode esconder restrição de crescimento: decidir pelo quadro clínico, com seguimento próximo (ACOG).</p><p><b>ACOG 700:</b> só troca a DUM acima de um limite. Faixa pela IG da DUM no dia do USG.</p>${table(['IG pela DUM','Usar USG se discrepância'],[['≤ 8s 6d','&gt; 5 dias'],['9s 0d a 15s 6d','&gt; 7 dias'],['16s 0d a 21s 6d','&gt; 10 dias'],['22s 0d a 27s 6d','&gt; 14 dias'],['≥ 28s 0d','&gt; 21 dias']])}`},

{id:'bishop',cat:'Obstetrícia',name:'Índice de Bishop',sub:'Chance de sucesso na indução do parto',
 src:'Bishop, Obstet Gynecol 1964, Ministério da Saúde (Manual de Gestação de Alto Risco 2022), ACOG Clinical Practice Guideline 9 (2025)',
 form:()=>`<div class="stack">
  ${sel('bi1','Dilatação',[['0','Fechado'],['1','1 a 2 cm'],['2','3 a 4 cm'],['3','≥ 5 cm']],1)}
  ${sel('bi2','Apagamento',[['0','0 a 30%'],['1','40 a 50%'],['2','60 a 70%'],['3','≥ 80%']],1)}
  ${sel('bi3','Altura da apresentação',[['0','−3'],['1','−2'],['2','−1 ou 0'],['3','+1 ou +2']],1)}
  ${sel('bi4','Consistência',[['0','Firme'],['1','Média'],['2','Amolecida']],1)}
  ${sel('bi5','Posição',[['0','Posterior'],['1','Intermediária'],['2','Anterior']])}</div>`,
 calc(){const t=sumSel(['bi1','bi2','bi3','bi4','bi5']);
  const n=t>=6?['Colo maduro (MS): iniciar a indução com ocitocina.']:['Colo não maduro (MS): preparo do colo antes da indução.'];
  out(t>=6?'ok':'warn',t,'/ 13',t>=6?'Favorável':'Desfavorável',n)},
 how:()=>`<p>Soma de 5 componentes.</p>${table(['Bishop','Interpretação (MS)','Conduta'],[['≥ 6','Colo maduro','Indução com ocitocina'],['&lt; 6','Colo não maduro','Preparo do colo antes']])}<p>ACOG 2025: não há definição universal de colo desfavorável; os estudos usaram cortes de 3 a 8.</p>`},

{id:'pecarnfi',cat:'Pediatria',name:'PECARN: lactente febril',sub:'Baixo risco de infecção bacteriana grave até 60 dias',
 src:'Kuppermann et al., JAMA Pediatr 2019; AAP 2021 (Pantell et al., Pediatrics); Yankova et al., Pediatrics 2025',
 form:()=>`<p class="note">Lactente febril de até 60 dias, previamente hígido. De 8 a 21 dias, a AAP 2021 indica investigação completa, antibiótico e internação, qualquer que seja o resultado.</p><div class="stack">${sel('pf1','Exame de urina',[['0','Negativo'],['1','Positivo']])}</div><div class="form">${field('pf2','Neutrófilos (/µL)')}${field('pf3','Procalcitonina (ng/mL)')}</div>`,
 calc(){const u=+$('pf1').value,a=num('pf2'),p=num('pf3');if(!(a>=0&&p>=0)||isNaN(a)||isNaN(p))return falta();
  const f=[];if(u)f.push('urina positiva');if(a>4090)f.push('neutrófilos &gt; 4.090/µL');if(p>1.71)f.push('procalcitonina &gt; 1,71 ng/mL');
  f.length?out('bad','','','Não é baixo risco',`Alterado: ${f.join(', ')}.`):p>.5||a>4000?out('warn','','','Baixo risco só pelo PECARN','Acima do corte da AAP 2021 (procalcitonina 0,5 ng/mL ou neutrófilos 4.000/µL): não é baixo risco pela AAP.'):out('ok','','','Baixo risco','Infecção bacteriana grave improvável (VPN 99,6% na validação). Não dispensa a internação de 8 a 21 dias (AAP 2021).')},
 how:()=>`${table(['Critério de baixo risco','Valor'],[['Exame de urina','Negativo'],['Neutrófilos','≤ 4.090/µL'],['Procalcitonina','≤ 1,71 ng/mL']])}<p>Baixo risco exige os 3. Validação: sensibilidade de 97,7% e VPN de 99,6% para ITU, bacteremia ou meningite bacteriana.</p><p><b>Cortes mais rígidos:</b> a AAP 2021 usa procalcitonina &gt; 0,5 ng/mL e neutrófilos &gt; 4.000/µL como alterados. Com procalcitonina entre 0,5 e 1,71, o baixo risco desta regra não vale pela AAP.</p><p><b>AAP 2021, marcadores alterados:</b> procalcitonina &gt; 0,5 ng/mL, PCR &gt; 20 mg/L, neutrófilos &gt; 4.000 a 5.200/µL ou temperatura &gt; 38,5 °C.</p><p>8 a 21 dias: urina, hemocultura, líquor, antibiótico e internação para todos.</p><p>29 a 60 dias, com urina negativa e marcadores normais: líquor dispensável e observação em casa, com reavaliação em 24 a 36 h.</p><p>Não vale para prematuro, primeira semana de vida, suspeita de herpes nem infecção focal.</p>`},

{id:'kocher',cat:'Pediatria',name:'Critérios de Kocher',sub:'Artrite séptica × sinovite transitória do quadril',
 src:'Kocher et al., J Bone Joint Surg Am 1999',
 form:()=>`<fieldset><legend>Critérios</legend>${chk('kc1','História de febre')}${chk('kc2','Não apoia o peso no membro')}${chk('kc3','VHS ≥ 40 mm/h')}${chk('kc4','Leucócitos &gt; 12.000/µL')}</fieldset>`,
 calc(){const t=pts(['kc1','kc2','kc3','kc4']),P=['&lt; 0,2%','3,0%','40,0%','93,1%','99,6%'];out(t>=3?'bad':t===2?'warn':'ok',t,'/ 4','Artrite séptica: '+P[t],'Probabilidade prevista no estudo original.')},
 how:()=>`${table(['Critérios','Probabilidade de artrite séptica'],[['0','&lt; 0,2%'],['1','3,0%'],['2','40,0%'],['3','93,1%'],['4','99,6%']])}`},

{id:'bms',cat:'Pediatria',name:'Bacterial Meningitis Score',sub:'Meningite bacteriana na criança com pleocitose',
 src:'Nigrovic et al., JAMA 2007; OMS 2025 (meningite)',
 form:()=>`<p class="note">29 dias a 19 anos, com pleocitose no líquor (≥ 10 leucócitos/µL) e sem antibiótico antes da punção.</p><fieldset><legend>Critérios</legend>${chk0('bm1','Gram do líquor positivo')}${chk0('bm2','Neutrófilos no líquor ≥ 1.000/µL')}${chk0('bm3','Proteína no líquor ≥ 80 mg/dL')}${chk0('bm4','Neutrófilos no sangue ≥ 10.000/µL')}${chk0('bm5','Convulsão antes ou na apresentação')}</fieldset>`,
 calc(){const t=['bm1','bm2','bm3','bm4','bm5'].filter(i=>$(i).checked).length;t?out('bad',t,'/ 5 critérios','Não é baixo risco','Tratar como possível meningite bacteriana.'):out('ok',0,'/ 5 critérios','Risco muito baixo','Meningite bacteriana em 0,1% na validação (VPN 99,9%).')},
 how:()=>`<p>Risco muito baixo só sem nenhum critério. Os 2 casos perdidos na validação tinham menos de 2 meses.</p><p><b>OMS 2025:</b> nenhum exame do líquor, sozinho, confirma ou exclui meningite. Antibiótico intravenoso o mais cedo possível.</p>`},

{id:'pedem',cat:'Pediatria',name:'Doses e TOT na PCR pediátrica',sub:'Peso, medicamentos e tubo na PCR pediátrica',
 src:'PALS 2025 (AHA), fórmulas APLS, ATLS 11ª ed.; TOT com cuff: ILCOR 2010 (Circulation 2010;122:S466) e Duracher et al., Paediatr Anaesth 2008',
 form:()=>`<fieldset><legend>Idade</legend><div class="form">${field('pa','Anos','3','min="0" max="17"')}${field('pm','Meses','0','min="0" max="11"')}</div></fieldset><div class="form"><div class="full">${field('pw','Peso medido (kg) [opcional]','')}</div></div>`,
 calc(){
  const a=num('pa')||0,mo=num('pm')||0,pw=num('pw');
  const tm=a*12+mo,sid=isNaN(num('pa'))&&isNaN(num('pm'));if(!(tm>=0)||(a===0&&mo===0&&!(pw>0)))return out('acc','','','','Informe idade ou peso.');
  let est=null;if(tm<12)est=.5*tm+4;else if(a<=5)est=2*a+8;else if(a<=12)est=3*a+7;
  const w=pw>0?pw:est;if(!w)return out('warn','','','Informe o peso','Fórmula APLS vale até 12 anos.');
  const f=(x,d=1)=>fmt(x,d),g=x=>fmt(x,x<10&&r9(x)%1?1:0);
  const adr=Math.min(.01*w,1),ami=Math.min(5*w,300);
  let tot;if(sid)tot='Informe a idade';else if(tm<12)tot='3,5 sem cuff, 3,0 com cuff (≥ 3,5 kg)';else if(a<2)tot=`${f(a/4+4,2)} sem cuff, 3,5 com cuff`;else if(a<=8)tot=`${f(a/4+4,2)} sem cuff, ${f(a/4+3.5,2)} com cuff`;else tot='Fórmula vale até 8 anos';
  out('acc',f(w,1),'kg',pw>0?'Peso medido':'Peso estimado (APLS)',pw>0?'':'Estimativa imprecisa. Preferir peso real ou fita por estatura.',[
   ['Adrenalina IV/IO (0,01 mg/kg)',`${fmtD(r9(adr))} mg = ${fmtD(r9(adr*10))} mL (0,1 mg/mL)`],
   ['Amiodarona (5 mg/kg)',`${g(ami)} mg; seguintes: ${g(Math.min(ami,150))} mg`],
   ['Lidocaína (1 mg/kg)',`${g(w)} mg`],
   ['Choque 1º (2 J/kg)',`${g(2*w)} J`],['Choque 2º (4 J/kg)',`${g(4*w)} J`],
   ['Choques seguintes',`≥ ${g(4*w)} J, máx. ${g(10*w)} J ou dose adulto`],
    ['Teto de qualquer choque','Dose adulta'],
   ['TOT (mm)',tot]]);
 },
 how:()=>`<p><b>Peso estimado (APLS):</b> &lt; 1 ano = 0,5 × meses + 4, 1 a 5 anos = 2 × idade + 8, 6 a 12 anos = 3 × idade + 7.</p>
 <p><b>TOT com cuff (ILCOR 2010):</b> 3,0 mm de 3,5 kg a menos de 1 ano, 3,5 mm de 1 a 2 anos, depois idade/4 + 3,5.</p>
 
 <p><b>TOT sem cuff (1 a 8 anos):</b> idade/4 + 4.</p><p><b>PALS 2025:</b> adrenalina 0,01 mg/kg IV/IO (máx. 1 mg) a cada 3 a 5 min. Amiodarona 5 mg/kg (máx. 300 mg), repetir até 3 doses (máx. 150 mg nas seguintes). Lidocaína 1 mg/kg. Choque 2 J/kg, depois 4, depois ≥ 4 J/kg (máx. 10 J/kg ou adulto).</p><p>Usar a dose adulta como teto também no 1º e no 2º choque (o PALS só cita esse teto nos seguintes).</p><p>A fórmula gera um valor exato; os tubos vêm de 0,5 em 0,5 mm. Se o tubo encontrar resistência, usar um 0,5 mm menor (ILCOR 2010).</p><p>O ATLS 11ª ed. prefere tubo com cuff em todas as idades na intubação de emergência.</p>`},

{id:'oms',cat:'Pediatria',name:'Curvas OMS',sub:'Crescimento de 0 a 19 anos (escore-z)',
 src:'OMS 2006 (0 a 5 a) e 2007 (5 a 19 a), tabelas LMS oficiais (WHO anthro), Ministério da Saúde',
 form:()=>{const t=new Date();return `<div class="form">${seg('osx',[['1','Masculino'],['2','Feminino']])}${dateField('obd','Nascimento','')}${dateField('odm','Data da medida',isoDay(t))}
  ${field('owt','Peso (kg)','12.5')}${field('oht','Comprimento/estatura (cm)','88')}${field('ohc','Perímetro cefálico (cm)','48.5')}
  <div class="full"><label>Medido</label><div class="seg" id="opos"><button type="button" data-v="L" aria-pressed="false">Deitado</button><button type="button" data-v="H" aria-pressed="false">Em pé</button></div></div></div>`},
 calc(){
  const sx=segVal('osx'),bd=parseDay($('obd').value),dm=parseDay($('odm').value);
  if(!bd||!dm)return falta();
  const days=daysBetween(bd,dm);if(days<0)return out('neu','','','Datas inválidas','Medida antes do nascimento.');
  const wt=num('owt'),ht0=num('oht'),hc=num('ohc'),pos=segVal('opos');
  const [y1,m1,d1]=$('obd').value.split('-').map(Number),[y2,m2,d2]=$('odm').value.split('-').map(Number),mo=(y2-y1)*12+(m2-m1)-(d2<d1?1:0),pm=n=>n===1?'1 mês':n+' meses';
  const ageTxt=mo<24?pm(mo):`${Math.floor(mo/12)} anos${mo%12?' e '+pm(mo%12):''}`;
  const rows=[],pc=z=>z==null?'sem dados':`z ${fmt(z,2)}, P${fmt(ncdf(z)*100,z>2.5||z<-2.5?1:0)}`;
  let main=null;
  if(days>6940)return out('warn','','','Fora da faixa','Curvas OMS até 19 anos.');
  if(days<=1826){
   let ht=ht0;if(ht>0){if(days<731&&pos==='H')ht+=.7;else if(days>=731&&pos==='L')ht-=.7}
   const zw=wt>0?zLMS(wt,lmsAt('wfa',sx,days),1):null;
   const zh=ht>0?zLMS(ht,lmsAt('lfa',sx,days),0):null;
   const zb=wt>0&&ht>0?zLMS(wt/((ht/100)**2),lmsAt('bfa',sx,days),1):null;
   const zc=hc>0?zLMS(hc,lmsAt('hca',sx,days),0):null;
   rows.push(['Peso/idade',pc(zw)+(zw==null?'':zw<-2?', baixo':zw>2?', elevado':'')],['Comprimento/estatura/idade',pc(zh)+(zh!=null&&zh<-2?', baixa':'')],['IMC/idade',pc(zb)],['PC/idade',pc(zc)]);
   main=zw??zh;
  }else{
   const mo=days/30.4375;
   const zh=ht0>0?zLMS(ht0,lmsAt('hfa7',sx,mo,1),0):null;
   const zb=wt>0&&ht0>0?zLMS(wt/((ht0/100)**2),lmsAt('bfa7',sx,mo,1),1):null;
   const p=mo<121&&wt>0?lmsAt('wfa7',sx,mo,1):null,zw=p?zLMS(wt,p,1):null;
   const cb=zb==null?'':zb<-2?', magreza':zb>2?', obesidade':zb>1?', sobrepeso':'';
   rows.push(['IMC/idade',pc(zb)+cb],['Estatura/idade',pc(zh)+(zh!=null&&zh<-2?', baixa':'')],['Peso/idade',mo<121?pc(zw):'só até 10 anos'],['PC/idade','só até 5 anos']);
   main=zb??zh;
  }
  const st=main==null?'acc':Math.abs(main)>2?'warn':'ok';
  out(st,main==null?'':fmt(main,2),'escore-z',days<=1826?'OMS 2006':'OMS 2007',`Idade: ${ageTxt} (${fmt(days,0)} ${days===1?'dia':'dias'})`,rows);
 },
 how:()=>`<p><code>z = ((medida ÷ M)^L − 1) ÷ (L × S)</code>. Peso e IMC além de ±3: correção oficial da OMS.</p>
 <p>0 a 5 anos: tabelas diárias OMS 2006. Menor de 2 anos medido em pé: +0,7 cm. 2 anos ou mais medido deitado: −0,7 cm.</p>
 <p>5 a 19 anos: OMS 2007, interpolação mensal. Peso/idade só até 10 anos.</p>
 ${table(['Indicador (MS)','Ponto de corte'],[['P/I &lt; 5 a','&lt; −2 baixo, &gt; +2 elevado'],['E/I','&lt; −2 baixa estatura'],['IMC/I 5 a 19 a','&lt; −2 magreza, +1 a +2 sobrepeso, &gt; +2 obesidade']])}`},

{id:'sc',cat:'Antropometria',name:'Superfície corporal',sub:'Superfície corporal para dose de medicamentos',
 src:'Mosteller, NEJM 1987, DuBois & DuBois 1916',
 form:()=>`<div class="form">${field('scw','Peso (kg)','70')}${field('sch','Altura (cm)','170')}</div>`,
 calc(){const w=num('scw'),h=num('sch');if(!(w>0&&h>0))return falta();
  const mo=Math.sqrt(w*h/3600),du=.007184*Math.pow(w,.425)*Math.pow(h,.725);
  out('acc',fmt(mo,2),'m²','Mosteller','',[['Mosteller',fmt(mo,2)+' m²'],['DuBois',fmt(du,2)+' m²']])},
 how:()=>`<p><code>Mosteller = √(altura cm × peso kg ÷ 3600)</code></p><p><code>DuBois = 0,007184 × peso^0,425 × altura^0,725</code></p><p>Mosteller é a mais usada.</p>`},

{id:'queim',cat:'Trauma',name:'Queimaduras',sub:'Área queimada e reposição volêmica',
 src:'Regra dos 9 (Wallace 1951), regra pediátrica da ANZBA (EMSB, 19ª ed., 2024), Lund & Browder, Surg Gynecol Obstet 1944, ATLS 11ª ed., Cartilha do Ministério da Saúde 2012, Coltro, Rev Bras Queimaduras 2025;24(1):2-3, ABA 2023',
 form:()=>{const segs=[['qh','Cabeça e pescoço'],['qma','Membro superior D'],['qmb','Membro superior E'],['qta','Tronco anterior'],['qtp','Tronco posterior'],['qia','Membro inferior D'],['qib','Membro inferior E'],['qp','Períneo']];
  const R=[['lh','Cabeça'],['ln','Pescoço'],['lta','Tronco anterior'],['ltp','Tronco posterior'],['lbd','Nádega D'],['lbe','Nádega E'],['lg','Genitália'],['lad','Braço D'],['lae','Braço E'],['lfd','Antebraço D'],['lfe','Antebraço E'],['lmd','Mão D'],['lme','Mão E'],['lcd','Coxa D'],['lce','Coxa E'],['lpd','Perna D'],['lpe','Perna E'],['lpdd','Pé D'],['lpee','Pé E']];
  const fr=[['0','Nada'],['0.25','¼'],['0.5','½'],['0.75','¾'],['1','Tudo']],frl=[['0','Nada'],['0.25','¼'],['0.5','½'],['0.75','¾'],['1','Tudo']];
  const d=QPRE==='l'?1:0;QPRE='';QAUTO=d?'l':'';
  return `<div class="form">${field('qw','Peso (kg)','70')}${field('qa','Idade (anos)','35')}<div class="full"><label>Tipo</label><div class="seg" id="qtype"><button type="button" data-v="T" aria-pressed="false">Térmica</button><button type="button" data-v="E" aria-pressed="false">Elétrica</button></div></div>
</div>
  ${segd('qmet','Como estimar a área',[['r','Regra dos 9'],['l','Lund-Browder']],d)}
  <div id="qrn"${d?' hidden':''}><div class="form">${segs.map((s,i)=>`<label>${s[1]}<select id="${s[0]}">${fr.map(f=>`<option value="${f[0]}" >${f[1]}</option>`).join('')}</select></label>`).join('')}</div></div>
  <div id="qlb"${d?'':' hidden'}><div class="form">${R.map(r=>`<label>${r[1]}<select id="${r[0]}" data-cfg="1">${frl.map(f=>`<option value="${f[0]}">${f[1]}</option>`).join('')}</select></label>`).join('')}</div></div>`},
 sync(){const ag=num('qa');if(!isNaN(ag)){const c=ag<9?'l':'r';if(c!==QAUTO){QAUTO=c;document.querySelectorAll('#qmet button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===c)))}}
  const m=segVal('qmet');$('qrn').hidden=m!=='r';$('qlb').hidden=m!=='l'},
 calc(){
  const w=num('qw'),age=num('qa'),type=segVal('qtype'),met=segVal('qmet');if(isNaN(age)||!met)return falta();
  let tb,rows;
  if(met==='l'){
   const col=age<1?0:age<5?1:age<10?2:age<15?3:age<16?4:5;
   const P={lh:[19,17,13,11,9,7][col],ln:2,lta:13,ltp:13,lbd:2.5,lbe:2.5,lg:1,lad:4,lae:4,lfd:3,lfe:3,lmd:2.5,lme:2.5,lcd:[5.5,6.5,8,8.5,9,9.5][col],lce:[5.5,6.5,8,8.5,9,9.5][col],lpd:[5,5,5.5,6,6.5,7][col],lpe:[5,5,5.5,6,6.5,7][col],lpdd:3.5,lpee:3.5};
   tb=Object.keys(P).reduce((s,k)=>s+P[k]*parseFloat($(k).value),0);
   if(!(tb>0))return out('acc','0','% SCQ','','Marque as regiões queimadas.');
   rows=[['Faixa da tabela',['&lt; 1 ano','1 a 4 anos','5 a 9 anos','10 a 14 anos','15 anos','Adulto'][col]]];
  }else{
   const child=age<9,yr=Math.floor(age),hd=18-yr,mi=14+.5*yr;
   const P=child?{qh:hd,qma:9,qmb:9,qta:18,qtp:18,qia:mi,qib:mi,qp:0}:{qh:9,qma:9,qmb:9,qta:18,qtp:18,qia:18,qib:18,qp:1};
   tb=Object.keys(P).reduce((s,k)=>s+P[k]*parseFloat($(k).value),0);
   if(!(tb>0))return out('acc','0','% SCQ','','Marque as áreas com queimadura de 2º e 3º grau.');
   rows=[['Regra usada',child?`Infantil (cabeça ${hd}, cada MI ${fmt(mi,1).replace(',0','')})`:'Adulto (≥ 9 anos)']];
  }
  const fat=type==='E'?4:(age>=13?2:3);
  const thr=20;
  if(w>0){const tot=fat*w*tb;rows.push([`Fator (${type==='E'?'elétrica':age>=13?'≥ 13 anos':'< 13 anos'})`,fat+' mL/kg/%SCQ'],['Volume estimado em 24 h',fmt(tot,0)+' mL'],['Taxa inicial RL',fmt(tot/16,0)+' mL/h'],['Diurese alvo',type==='E'?fmt(w,0)+' a '+fmt(1.5*w,0)+' mL/h (1 a 1,5 mL/kg/h até a urina clarear)':age>=13?fmt(.5*w,0)+' mL/h (0,5 mL/kg/h)':fmt(w,0)+' mL/h (1 mL/kg/h)']);if(type==='E'?age<13:w<=30)rows.push([type==='E'?'Criança < 13 anos':'Criança ≤ 30 kg','+ manutenção com glicose'])}
  out(tb>=thr?'bad':'warn',fmt(tb,1),'% SCQ',tb>=thr?'Acima do limiar':'Abaixo do limiar',`Reposição formal pelo ATLS a partir de ${thr}% SCQ, em qualquer idade.${met==='r'&&age<9?' Em crianças, o Lund-Browder ajusta melhor pela idade.':''}`,rows);
 },
 how:()=>`<p>Somar só 2º e 3º grau. 1º grau não entra. Palma do paciente com dedos ≈ 1%.</p><p>Método pela idade: Lund-Browder abaixo de 9 anos, Regra dos 9 a partir de 9 anos.</p><p><b>Criança (ANZBA):</b> a cada ano de idade, subtrair 1% da cabeça e somar 0,5% a cada membro inferior.</p><p>Entre 9 e 12 anos, a área usa a regra do adulto, mas a reposição segue o ATLS para criança (3 mL/kg/%SCQ).</p>${table(['Segmento','Adulto','&lt; 1 ano','5 anos'],[['Cabeça/pescoço','9','18','13'],['Cada MS','9','9','9'],['Tronco anterior','18','18','18'],['Tronco posterior','18','18','18'],['Cada MI','18','14','16,5'],['Períneo','1','-','-']])}
 <p><b>Lund-Browder:</b> melhor em criança, porque cabeça, coxa e perna mudam com a idade.</p>${table(['Região variável','&lt; 1','1 a 4','5 a 9','10 a 14','15','Adulto'],[['Cabeça','19','17','13','11','9','7'],['Cada coxa','5,5','6,5','8','8,5','9','9,5'],['Cada perna','5','5','5,5','6','6,5','7']])}<p>Fixas: pescoço 2, tronco anterior 13, posterior 13, cada nádega 2,5, genitália 1, cada braço 4, antebraço 3, mão 2,5, pé 3,5.</p><p><b>ATLS 11ª ed.:</b> reposição formal com SCQ ≥ 20%. ≥ 13 anos 2 mL × kg × %SCQ, < 13 anos 3 mL, elétrica 4 mL, em 24 h.</p><p>Taxa inicial = volume ÷ 16 (mL/h), depois ajustada pela diurese.</p><p>Antes de calcular a SCQ, se a queimadura parece ≥ 20%: iniciar RL a 125 mL/h até 5 anos, 250 mL/h de 6 a 12 anos e 500 mL/h a partir de 13 anos.</p><p>Diurese alvo: 0,5 mL/kg/h (30 a 50 mL/h) a partir de 13 anos, 1 mL/kg/h abaixo de 13 anos, 1 a 1,5 mL/kg/h na elétrica até a urina ficar sem pigmento.</p><p>Elétrica com urina de pigmento vermelho: meta de 100 mL/h no adulto e 2 mL/kg/h na criança.</p><p>Diurese abaixo do alvo → aumentar a taxa em 10% a 30%. Acima do alvo → reduzir 10% a 30%.</p><p><b>Brasil:</b> a Revista Brasileira de Queimaduras (2025) adota o ATLS 11: 2 mL × kg × %SCQ nas primeiras 16 h, reposição a partir de 20% SCQ e taxa inicial de 125 mL/h até 5 anos e 500 mL/h a partir de 13 anos.</p><p><b>Ministério da Saúde (Cartilha 2012):</b> Parkland 2 a 4 mL/kg/%SCQ em crianças e adultos; idosos, renais crônicos e com ICC começam com 2 a 3 mL. 50% do volume nas primeiras 8 h, contadas da hora da queimadura, e 50% nas 16 h seguintes. Diurese de 0,5 a 1 mL/kg/h.</p><p><b>ABA 2023:</b> usa 2 mL/kg/%SCQ em adultos ≥ 20%.</p>`},

{id:'snap',cat:'Psiquiatria',name:'SNAP-IV',sub:'Triagem de sintomas de TDAH',
 src:'MTA-SNAP-IV, versão brasileira (Mattos et al., 2006), ABDA',
 form:()=>{const it=['Não consegue prestar muita atenção a detalhes ou comete erros por descuido','Tem dificuldade de manter a atenção em tarefas ou atividades de lazer','Parece não estar ouvindo quando se fala diretamente com ele','Não segue instruções até o fim e não termina tarefas','Tem dificuldade para organizar tarefas e atividades','Evita ou não gosta de tarefas que exigem esforço mental prolongado','Perde coisas necessárias para atividades','Distrai-se com estímulos externos','É esquecido em atividades do dia a dia',
  'Mexe com as mãos ou pés ou se remexe na cadeira','Sai do lugar quando se espera que fique sentado','Corre de um lado para outro ou sobe demais nas coisas quando é inapropriado','Tem dificuldade em brincar ou em lazer de forma calma','Não para ou frequentemente está "a mil por hora"','Fala em excesso','Responde de forma precipitada antes de a pergunta terminar','Tem dificuldade de esperar sua vez','Interrompe os outros ou se intromete'];
  const op=[['0','Nem um pouco'],['1','Só um pouco'],['2','Bastante'],['3','Demais']];
  const ex=[2,2,3,2,2,1,2,3,2, 1,0,1,1,1,2,1,1,2];
  return `<fieldset><legend>Desatenção</legend><div class="stack">${it.slice(0,9).map((t,i)=>sel('sn'+i,`${i+1}. ${t}`,op,ex[i])).join('')}</div></fieldset>
  <fieldset><legend>Hiperatividade / impulsividade</legend><div class="stack">${it.slice(9).map((t,i)=>sel('sn'+(i+9),`${i+10}. ${t}`,op,ex[i+9])).join('')}</div></fieldset>`},
 calc(){
  const c=(a,b)=>{let n=0;for(let i=a;i<b;i++)if(+$('sn'+i).value>=2)n++;return n};
  const d=c(0,9),h=c(9,18),pd=d>=6,ph=h>=6;
  const lab=pd&&ph?'Combinado':pd?'Predomínio desatento':ph?'Predomínio hiperativo':'Abaixo do corte';
  out(pd||ph?'warn':'ok',`${d}, ${h}`,'',lab,'Contagem de itens "bastante" ou "demais". Triagem, não diagnóstico.',[['Desatenção (1 a 9)',`${d} de 9${pd?': ≥ 6':''}`],['Hiperatividade (10 a 18)',`${h} de 9${ph?': ≥ 6':''}`]]);
 },
 how:()=>`<p>Contar itens marcados como <b>bastante</b> ou <b>demais</b>.</p>${table(['Bloco','Sugestivo'],[['Itens 1 a 9','≥ 6: desatenção'],['Itens 10 a 18','≥ 6: hiperatividade e impulsividade']])}<p>Avalia só o critério A do DSM. Rastreio, não diagnóstico.</p><p>Itens de oposição (19 a 26) não incluídos nesta versão.</p>`},

{id:'itb',cat:'Vascular',name:'Índice tornozelo-braquial (ITB)',sub:'Doença arterial periférica dos membros inferiores',
 src:'Diretriz AHA/ACC de doença arterial periférica de membros inferiores 2024, Aboyans et al., Circulation 2012 (técnica)',
 form:()=>`<p class="note">Paciente deitado (decúbito dorsal), com cabeça e calcanhares apoiados, após 5 a 10 min de repouso.</p><fieldset class="full"><legend>PAS braquial</legend><div class="form">${field('itbbd','Braço direito (mmHg)')}${field('itbbe','Braço esquerdo (mmHg)')}</div></fieldset>
 <fieldset class="full"><legend>PAS no tornozelo direito</legend><div class="form">${field('itbtd','Tibial posterior (mmHg)')}${field('itbpd','Pediosa (mmHg)')}</div></fieldset>
 <fieldset class="full"><legend>PAS no tornozelo esquerdo</legend><div class="form">${field('itbte','Tibial posterior (mmHg)')}${field('itbpe','Pediosa (mmHg)')}</div></fieldset>`,
 calc(){const v=id=>{const x=num(id);return x>0?x:0},br=Math.max(v('itbbd'),v('itbbe'));
  if(!br)return falta();
  const L=[['direita',Math.max(v('itbtd'),v('itbpd'))],['esquerda',Math.max(v('itbte'),v('itbpe'))]].filter(x=>x[1]).map(x=>[x[0],Math.round(r9(x[1]/br*100))/100]);
  if(!L.length)return falta();
  const c=i=>i>1.4?['Não compressível','warn',2]:i>=1?['Normal','ok',0]:i>0.9?['Limítrofe','warn',1]:['Doença arterial periférica','bad',3];
  const w=L.reduce((a,b)=>c(b[1])[2]>c(a[1])[2]||(c(b[1])[2]===c(a[1])[2]&&b[1]<a[1])?b:a),g=c(w[1]);
  out(g[1],fmt(w[1],2),'',g[0],(L.length>1?`Pior perna: ${w[0]}. `:`Perna ${w[0]}. `)+(w[1]>1.4?'Artérias pouco compressíveis: o ITB não é confiável, usar o índice hálux-braquial.':''),L.map(x=>['Perna '+x[0],fmt(x[1],2)+' ('+c(x[1])[0].toLowerCase()+')']))},
 how:()=>`<p><code>ITB = maior PAS do tornozelo ÷ maior PAS braquial</code></p><p>Calcular cada perna com a maior pressão entre tibial posterior e pediosa daquele lado. O denominador é a maior PAS entre os dois braços.</p>${table(['ITB','Interpretação'],[['&gt; 1,40','Não compressível (calcificação)'],['1,00 a 1,40','Normal'],['0,91 a 0,99','Limítrofe'],['≤ 0,90','Doença arterial periférica']])}<p><b>Técnica (AHA):</b> decúbito dorsal após 5 a 10 min de repouso, cabeça e calcanhares apoiados. Manguito que cubra ao menos 40% da circunferência do membro, borda inferior 2 cm acima do maléolo medial. Doppler de 8 a 10 MHz, a 45° a 60° da pele. Manter sempre a mesma sequência de medidas.</p>`},

{id:'wellsp',cat:'Vascular',name:'Wells TEP',sub:'Probabilidade de embolia pulmonar',
 src:'Wells et al., Thromb Haemost 2000; AHA/ACC 2026 (TEP agudo)',
 form:()=>`<fieldset><legend>Critérios</legend>${chkw('wp1','Sinais clínicos de TVP',3)}${chkw('wp2','TEP é o diagnóstico mais provável',3,1)}${chkw('wp3','FC &gt; 100 bpm',1.5,1)}${chkw('wp4','Imobilização ≥ 3 dias ou cirurgia em 4 semanas',1.5)}${chkw('wp5','TVP ou TEP prévio',1.5)}${chkw('wp6','Hemoptise',1)}${chkw('wp7','Câncer ativo (tratamento &lt; 6 meses ou paliativo)',1)}</fieldset>`,
 calc(){const t=wsum(['wp1','wp2','wp3','wp4','wp5','wp6','wp7']);const l=t>4;
  out(l?'bad':'ok',fmt(t,1),'pontos',l?'TEP provável':'TEP improvável',t<2?'Aplicar o PERC. Se algum critério presente, D-dímero (AHA/ACC 2026).':t<=4?'D-dímero com YEARS ou corte por idade (AHA/ACC 2026).':t<=6?'Faixa moderada (2 a 6) no modelo de 3 níveis: D-dímero com YEARS. Se a probabilidade clínica passar de 50%, exame de imagem (AHA/ACC 2026).':'Probabilidade alta: exame de imagem, de preferência angio-TC (AHA/ACC 2026).')},
 how:()=>`${table(['Wells (2 níveis)','Probabilidade'],[['≤ 4','TEP improvável'],['&gt; 4','TEP provável']])}${table(['Wells (3 níveis)','Probabilidade','Próximo passo'],[['&lt; 2','Baixa','PERC'],['2 a 6','Moderada','D-dímero'],['&gt; 6','Alta','Exame de imagem']])}<p><b>D-dímero (AHA/ACC 2026), só fora da probabilidade alta e sem anticoagulante:</b></p><p>YEARS: sinais de TVP, hemoptise, TEP como diagnóstico mais provável.</p><p>Nenhum dos 3: exclui TEP com D-dímero &lt; 1.000 ng/mL.</p><p>1 ou mais: exclui com &lt; 500 ng/mL ou abaixo de idade × 10 ng/mL.</p><p>Acima do corte: exame de imagem.</p>`},

{id:'perc',cat:'Vascular',name:'PERC',sub:'Exclusão de TEP sem exames no baixo risco',
 src:'Kline et al., J Thromb Haemost 2004; AHA/ACC 2026 (TEP agudo)',
 form:()=>`<fieldset><legend>Algum presente?</legend>${chk('pe1','Idade ≥ 50 anos')}${chk('pe2','FC ≥ 100 bpm')}${chk('pe3','SpO₂ &lt; 95% em ar ambiente')}${chk('pe4','Edema unilateral de membro inferior')}${chk('pe5','Hemoptise')}${chk('pe6','Cirurgia ou trauma com internação em 4 semanas')}${chk('pe7','TEP ou TVP prévio')}${chk('pe8','Uso de estrogênio (ACO, TRH)')}</fieldset>`,
 calc(){const t=pts(['pe1','pe2','pe3','pe4','pe5','pe6','pe7','pe8']);
  out(t?'warn':'ok',t,'/ 8',t?'PERC positivo':'PERC negativo',t?'Regra não preenchida. Pedir D-dímero (AHA/ACC 2026).':'Com probabilidade pré-teste &lt; 15%, TEP muito improvável: não precisa de exame (AHA/ACC 2026).')},
 how:()=>`<p>Válido só com probabilidade clínica baixa (&lt; 15%, por exemplo Wells &lt; 2). Todos os 8 ausentes: regra preenchida.</p>`},

{id:'wellst',cat:'Vascular',name:'Wells TVP',sub:'Probabilidade de trombose venosa',
 src:'Wells et al., NEJM 2003 (2 níveis); NICE NG158',
 form:()=>`<fieldset><legend>Critérios</legend>${chkw('wt1','Câncer ativo (&lt; 6 meses ou paliativo)',1)}${chkw('wt2','Paralisia, paresia ou gesso recente em MI',1)}${chkw('wt3','Acamado ≥ 3 dias ou cirurgia maior em 12 semanas',1,1)}${chkw('wt4','Dor ao longo do sistema venoso profundo',1,1)}${chkw('wt5','Edema de toda a perna',1)}${chkw('wt6','Panturrilha ≥ 3 cm maior que a contralateral',1,1)}${chkw('wt7','Edema com cacifo só na perna sintomática',1)}${chkw('wt8','Veias colaterais superficiais (não varicosas)',1)}${chkw('wt9','TVP prévia documentada',1)}${chkw('wt10','Diagnóstico alternativo tão provável quanto TVP',-2)}</fieldset>`,
 calc(){const t=wsum(['wt1','wt2','wt3','wt4','wt5','wt6','wt7','wt8','wt9','wt10']);const l=t>=2;
  out(l?'bad':'ok',t,'pontos',l?'TVP provável':'TVP improvável',l?'Ultrassom venoso proximal em até 4 h. Se negativo, D-dímero (NICE NG158).':'D-dímero. Se positivo, ultrassom venoso proximal (NICE NG158).')},
 how:()=>`${table(['Wells TVP','Probabilidade'],[['≤ 1','TVP improvável'],['≥ 2','TVP provável']])}<p>Panturrilha medida 10 cm abaixo da tuberosidade tibial.</p><p><b>NICE NG158, TVP provável:</b> sem ultrassom em 4 h, colher D-dímero, anticoagular e fazer o ultrassom em 24 h. Ultrassom negativo com D-dímero positivo: repetir em 6 a 8 dias.</p><p><b>TVP improvável:</b> sem D-dímero em 4 h, anticoagular enquanto espera o resultado.</p>`},

{id:'cha',cat:'Cardiologia',name:'CHA₂DS₂-VA',sub:'Risco de AVC na FA',
 src:'Diretriz Brasileira de Fibrilação Atrial SBC 2025, ESC 2024',
 form:()=>`<fieldset><legend>Critérios</legend>${chkw('ch1','Insuficiência cardíaca',1)}${chkw('ch2','Hipertensão',1,1)}${chkw('ch3','Diabetes',1)}${chkw('ch4','AVC, AIT ou tromboembolismo prévio',2)}${chkw('ch5','Doença vascular (IAM, DAP, placa aórtica)',1)}</fieldset>
  ${radios('cha','Idade',[['0','&lt; 65 anos'],['1','65 a 74 anos'],['2','≥ 75 anos']],'1')}`,
 calc(){const t=wsum(['ch1','ch2','ch3','ch4','ch5'])+ +document.querySelector('input[name="cha"]:checked').value;
  out(t>=2?'bad':t===1?'warn':'ok',t,'/ 8',t>=2?'Alto risco':t===1?'Risco intermediário':'Baixo risco',t>=2?'SBC 2025: anticoagulação recomendada.':t===1?'SBC 2025: anticoagulação pode ser instituída, conforme benefício, risco de sangramento, forma da FA e preferência do paciente.':'SBC 2025: sem indicação de anticoagulação pelo escore.')},
 how:()=>`<p><b>SBC 2025</b> (e ESC 2024) adotam o CHA₂DS₂-VA: sexo feminino retirado.</p>${table(['CHA₂DS₂-VA','Risco'],[['0','Baixo'],['1','Intermediário'],['≥ 2','Alto']])}<p><b>Anticoagular sem depender do escore (SBC 2025):</b> cardiomiopatia hipertrófica, amiloidose cardíaca e hipertireoidismo.</p><p>Anticoagulante oral direto é preferível ao antagonista da vitamina K, exceto com prótese valvar mecânica ou estenose mitral moderada a grave.</p>`},

{id:'hasbled',cat:'Cardiologia',name:'HAS-BLED',sub:'Risco de sangramento em anticoagulação',
 src:'Diretriz Brasileira de Fibrilação Atrial SBC 2025 (Tabela 6); original: Pisters et al., Chest 2010',
 form:()=>`<fieldset><legend>Critérios</legend>${chk('hb1','H: PAS &gt; 160 mmHg',1)}${chk('hb2','A: função renal anormal (ClCr ≤ 50 mL/min, Cr ≥ 2,26 mg/dL, hemodiálise ou Tx)')}${chk('hb3','A: função hepática anormal (cirrose, bilirrubina ≥ 2× LSN + TGO/AST, TGP/ALT ou FA ≥ 3× LSN)')}${chk('hb4','S: AVC prévio')}${chk('hb5','B: sangramento prévio ou predisposição')}${chk('hb6','L: INR lábil (TTR &lt; 60%, só AVK)')}${chk('hb7','E: idade &gt; 65 anos',1)}${chk('hb8','D: antiplaquetário ou AINE')}${chk('hb9','D: álcool &gt; 20 U/semana')}</fieldset>`,
 calc(){const t=pts(['hb1','hb2','hb3','hb4','hb5','hb6','hb7','hb8','hb9']);
  out(t>=3?'bad':t>=1?'warn':'ok',t,'/ 9',t>=3?'Alto risco':t>=1?'Moderado':'Baixo','Risco de sangramento maior em 1 ano.'+(t>=3?' Não contraindica anticoagular: corrigir os fatores modificáveis.':''))},
 how:()=>`<p>1 ponto por item. <b>≥ 3</b> = alto risco de sangramento.</p><p>Modificáveis: PA, INR lábil, AINE/antiplaquetário, álcool.</p><p>Com 3 ou mais: controlar a PA, evitar AINE e álcool e trocar a varfarina por ACOD (SBC 2025).</p><p>Os itens seguem a SBC 2025, que não define a unidade de álcool. O original (Pisters 2010) não conta ClCr ≤ 50 mL/min e usa álcool ≥ 8 doses por semana.</p>`},

{id:'child',cat:'Hepatologia',name:'Child-Pugh',sub:'Gravidade e prognóstico da cirrose',
 src:'Pugh et al., Br J Surg 1973',
 form:()=>`<div class="stack">
  ${sel('cp1','Bilirrubina',[['1','&lt; 2 mg/dL'],['2','2 a 3 mg/dL'],['3','&gt; 3 mg/dL']],1)}
  ${sel('cp2','Albumina',[['1','&gt; 3,5 g/dL'],['2','2,8 a 3,5 g/dL'],['3','&lt; 2,8 g/dL']],1)}
  ${sel('cp3','INR',[['1','&lt; 1,7'],['2','1,7 a 2,3'],['3','&gt; 2,3']])}
  ${sel('cp4','Ascite',[['1','Ausente'],['2','Leve / controlada'],['3','Moderada a grave']],1)}
  ${sel('cp5','Encefalopatia',[['1','Ausente'],['2','Grau I-II'],['3','Grau III-IV']])}</div>`,
 calc(){const t=sumSel(['cp1','cp2','cp3','cp4','cp5']);const c=t<=6?['A','ok']:t<=9?['B','warn']:['C','bad'];
  out(c[1],t,'/ 15','Classe '+c[0],'')},
 how:()=>`${table(['Pontos','Classe'],[['5 a 6','A'],['7 a 9','B'],['10 a 15','C']])}<p>O artigo de 1973 usa o tempo de protrombina: 1 a 4 s acima do controle vale 1, 4 a 6 s vale 2 e &gt; 6 s vale 3. O INR é adaptação posterior.</p><p><b>Colangite biliar primária (Pugh 1973):</b> bilirrubina de 1 a 4 mg/dL vale 1, de 4 a 10 vale 2 e &gt; 10 vale 3.</p>`},

{id:'cg',cat:'Nefrologia',name:'Cockcroft-Gault',sub:'Função renal para ajuste de dose',
 src:'Cockcroft & Gault, Nephron 1976',
 form:()=>`<div class="form">${field('cga','Idade (anos)','72')}${field('cgw','Peso (kg)','68')}${field('cgc','Creatinina (mg/dL)','1.3')}${seg('cgs',SEX)}</div>`,
 calc(){const a=num('cga'),w=num('cgw'),c=num('cgc');if(!(a>0&&w>0&&c>0))return falta();
  const v=(140-a)*w/(72*c)*(segVal('cgs')==='F'?.85:1);
  out('acc',fmt(v,0),'mL/min','ClCr','Usado em bulas para ajuste de dose. Não normalizado por 1,73 m².')},
 how:()=>`<p><code>ClCr = (140 − idade) × peso ÷ (72 × Cr) × 0,85 [se F]</code></p><p>Obesidade: o peso real superestima o ClCr.</p>`},

{id:'osm',cat:'Laboratório',name:'Osmolaridade sérica',sub:'Osmolaridade e gap osmolar (álcoois tóxicos)',
 src:'Kraut & Kurtz, Clin J Am Soc Nephrol 2008 (fórmula com BUN ÷ 2,8; no app, ureia ÷ 6); consenso ADA/EASD 2024 (crises hiperglicêmicas)',
 form:()=>`<div class="form">${field('osn','Na⁺ (mEq/L)','140')}${field('osg','Glicose (mg/dL)','100')}${field('osu','Ureia (mg/dL)','30')}${field('osmm','Osm medida (mOsm/kg) [opcional]','')}</div>`,
 calc(){const n=num('osn'),g=num('osg'),u=num('osu'),m=num('osmm');if(!(n>0&&g>0&&u>=0))return falta();
  const c=2*n+g/18+u/6,gp=r9(m-c),rows=[['Calculada',fmt(c,0)]];if(m>0)rows.push(['Gap osmolar',fmtCut(gp,[-10,[10],[20]],0,0)]);
  out('acc',fmt(c,0),'mOsm/kg','Calculada',m>0?(gp>20?'Gap &gt; 20: sugere acúmulo de álcool tóxico (metanol, etilenoglicol).':gp>10?'Gap acima de 10: osmóis não medidos. Cetoacidose, acidose lática, insuficiência renal e hiponatremia no paciente grave também elevam o gap, em geral até 15 a 20.':gp< -10?'Gap muito negativo: confira os valores e as unidades.':'Gap até 10: sem sinal de osmóis não medidos.'):'',rows)},
 how:()=>`<p><code>Osm = 2 × Na + glicose ÷ 18 + ureia ÷ 6</code></p><p>Laudo com BUN em vez de ureia: BUN ÷ 2,8.</p><p><code>Gap = osm medida − calculada</code></p><p>Normal: medida até 10 acima da calculada.</p><p>Cetoacidose, acidose lática, insuficiência renal e hiponatremia no paciente grave também elevam o gap, em geral até 15 a 20.</p><p>Gap &gt; 20 indica acúmulo de um dos álcoois.</p><p>Gap normal não exclui intoxicação por álcool tóxico.</p><p><b>Estado hiperosmolar (ADA/EASD 2024):</b> na resolução, osmolalidade &lt; 300 mOsm/kg. Durante o tratamento, queda de no máximo 3 a 8 mOsm/kg por hora.</p>`},

{id:'adrogue',cat:'Laboratório',name:'Correção do sódio',sub:'Efeito de 1 L de solução no sódio',
 src:'Fórmula: Adrogué & Madias, NEJM 2000; limite de correção: Sociedade Brasileira de Nefrologia, Hiponatremia, 2021 (a diretriz europeia, Spasovski et al., Eur J Endocrinol 2014, aceita até 10)',
 form:()=>`<div class="form">${field('adn','Na⁺ sérico (mEq/L)','118')}${field('adw','Peso (kg)','60')}
  <div class="full">${sel('adf','Água corporal',[['0.6','Homem adulto / criança (0,6)'],['0.5','Mulher adulta / homem idoso (0,5)'],['0.45','Mulher idosa (0,45)']],1,1)}</div>
  <div class="full">${sel('ads','Solução',[['513','NaCl 3% (513)'],['154','NaCl 0,9% (154)'],['130','Ringer lactato (130 + K 4)'],['855','NaCl 5% (855)']],0,1)}</div>
  ${field('adk','K⁺ na solução (mEq/L)','0')}${field('adt','Alvo de subida (mEq/L)','6')}</div>`,
 calc(){const n=num('adn'),w=num('adw'),f=+$('adf').value,s=+$('ads').value,k=num('adk')||($('ads').value==='130'?4:0),t=num('adt');
  if(!(n>0&&w>0))return falta();
  const d=(s+k-n)/(f*w+1);if(!(d>0))return out('neu','','','Solução inadequada','Na da solução ≤ Na sérico: não eleva o sódio.');
  const rows=[['ΔNa por 1 L',fmt(d,1)+' mEq/L']];if(t>0)rows.push([`Volume para +${fmt(t,Number.isInteger(t)?0:1)} mEq/L`,fmt(t/d*1000,0)+' mL']);
  out(t>8?'bad':'acc',fmt(d,1),'mEq/L por litro','Estimativa',t>8?'Alvo acima de 8 mEq/L em 24 h: acima do limite da SBN, risco de desmielinização osmótica.':'Fórmula não considera diurese nem outras perdas.',rows)},
 how:()=>`<p><code>ΔNa = (Na sol + K sol − Na sérico) ÷ (água corporal + 1)</code></p><p>Água corporal = peso × fração.</p><p><b>Sociedade Brasileira de Nefrologia (2021):</b> na hiponatremia crônica ou de duração desconhecida (mais de 48 h), subir 4 a 6 mEq/L nas primeiras 24 h, com limite de 8 mEq/L em 24 h, sobretudo se risco alto de desmielinização osmótica. Na aguda (menos de 48 h), 4 a 6 mEq/L em 4 a 6 h. Natremia a cada 6 h.</p><p>A diretriz europeia 2014 aceita até 10 mEq/L nas primeiras 24 h e 8 mEq/L a cada 24 h seguintes. Vale o limite brasileiro.</p>`},

{id:'virsta',cat:'Infectologia',name:'VIRSTA',sub:'Risco de endocardite na bacteremia por S. aureus',
 src:'Tubiana et al., J Infect 2016 (estudo VIRSTA); ESC 2023 (endocardite)',
 form:()=>`<p class="note">Avaliar nas primeiras 48 h após o diagnóstico da bacteremia por <i>S. aureus</i>.</p><fieldset><legend>Critérios</legend>${chkw('vi1','Embolia cerebral ou periférica',5)}${chkw('vi2','Meningite',5)}${chkw('vi3','Dispositivo intracardíaco permanente (prótese valvar, marca-passo ou CDI) ou endocardite prévia',4)}${chkw('vi4','Uso de drogas injetáveis',4)}${chkw('vi5','Valvopatia nativa prévia',3)}${chkw('vi6','Bacteremia persistente (hemocultura positiva &gt; 48 h após a primeira positiva)',3)}${chkw('vi7','Osteomielite vertebral',2)}${chkw('vi8','Aquisição comunitária ou associada a cuidados de saúde não hospitalar',2)}${chkw('vi9','Sepse grave ou choque',1)}${chkw('vi10','PCR &gt; 190 mg/L',1)}</fieldset>`,
 calc(){const t=wsum(Array.from({length:10},(_,i)=>'vi'+(i+1)));
  t<=2?out('ok',t,'/ 30','Baixo risco','Endocardite em 1,1% no estudo original (VPN 98,8%). Recalcular se surgir complicação ou hemocultura positiva em 48 h. A indicação de ecocardiograma depende do contexto clínico.'):out('bad',t,'/ 30','Risco aumentado','Endocardite em 17,4% no estudo original. Ecocardiograma com urgência, de preferência transesofágico, e repetir se negativo.')},
 how:()=>`${table(['VIRSTA','Endocardite no estudo','Conduta proposta'],[['≤ 2','1,1% (VPN 98,8%)','Baixo risco. Recalcular se houver complicação ou hemocultura positiva em 48 h'],['≥ 3','17,4%','Ecocardiograma urgente, de preferência transesofágico. Repetir se negativo']])}<p>Bacteremia persistente: hemocultura positiva mais de 48 h após a primeira positiva. Dispositivo intracardíaco inclui prótese valvar, marca-passo e CDI. Cada um, isoladamente, já leva o escore a ≥ 3: embolia, meningite, dispositivo, endocardite prévia, valvopatia nativa, drogas injetáveis e bacteremia persistente. Escore desenvolvido em 2.008 pacientes de 8 hospitais franceses.</p><p>A ESC 2023 cita este escore para orientar quem precisa de ecocardiograma.</p>`},

{id:'dengue',cat:'Infectologia',name:'Dengue: classificação de risco',sub:'Grupos A, B, C e D do Ministério da Saúde',
 src:'Ministério da Saúde, Dengue: diagnóstico e manejo clínico, adulto e criança, 6ª ed., 2024',
 form:()=>`<fieldset><legend>Sinais de gravidade</legend>${chk0('dg1',nt('Choque','Taquicardia, extremidades frias, pulso fraco e filiforme, enchimento capilar &gt; 2 s, PA convergente &lt; 20 mmHg, taquipneia, oligúria &lt; 1,5 mL/kg/h, hipotensão ou cianose'))}${chk0('dg2','Sangramento grave')}${chk0('dg3','Disfunção grave de órgãos')}</fieldset>
 <fieldset><legend>Sinais de alarme</legend>${chk0('dg4','Dor abdominal intensa e contínua')}${chk0('dg5','Vômitos persistentes')}${chk0('dg6','Acúmulo de líquidos (ascite, derrame pleural ou pericárdico)')}${chk0('dg7','Hipotensão postural ou lipotimia')}${chk0('dg8','Hepatomegalia &gt; 2 cm abaixo do rebordo costal')}${chk0('dg9','Sangramento de mucosa')}${chk0('dg10','Letargia ou irritabilidade')}${chk0('dg11','Aumento progressivo do hematócrito')}</fieldset>
 <fieldset><legend>Sem sinais de alarme</legend>${chk0('dg12','Sangramento de pele espontâneo ou induzido (prova do laço positiva)')}${chk0('dg13',nt('Comorbidade, grupo de risco ou condição clínica especial','Lactente &lt; 24 meses, &gt; 65 anos, gestante, obesidade, asma, diabetes, hipertensão, entre outras'))}</fieldset>`,
 calc(){const c=id=>$(id).checked,any=a=>a.some(c);
  if(any(['dg1','dg2','dg3']))return out('bad','D','','Grupo D: emergência','Preferencialmente UTI, no mínimo 48 h.',[['Hidratação','SF 0,9% 20 mL/kg em até 20 min, até 3 vezes'],['Reavaliação','Clínica a cada 15 a 30 min, hematócrito a cada 2 h']]);
  if(any(['dg4','dg5','dg6','dg7','dg8','dg9','dg10','dg11']))return out('warn','C','','Grupo C: urgência','Leito de internação, no mínimo 48 h.',[['Hidratação','SF 0,9% 10 mL/kg na 1ª hora, depois 10 mL/kg/h na 2ª hora'],['Reavaliação','Clínica após a 1ª hora, hematócrito a cada 2 h'],['Com melhora','25 mL/kg em 6 h, depois 25 mL/kg em 8 h'],['Sem melhora','Repetir a expansão até 3 vezes, depois conduzir como grupo D']]);
  const hid='Adulto 60 mL/kg/dia (1/3 com SRO). Criança: até 10 kg 130, 10 a 20 kg 100, &gt; 20 kg 80 mL/kg/dia';
  if(any(['dg12','dg13']))return out('warn','B','','Grupo B: prioridade não urgente','Ambulatorial, em observação até o resultado do hemograma (obrigatório).',[['Hidratação oral',hid],['Reavaliação','Diária até 48 h após a queda da febre, imediata se sinal de alarme'],['Hematócrito alterado ou alarme','Conduzir como grupo C']]);
  out('ok','A','','Grupo A: atendimento por ordem de chegada','Domicílio, com orientações e cartão de acompanhamento.',[['Hidratação oral',hid],['Retorno','No dia da melhora da febre ou no 5º dia se a febre persistir'],['Sinais de alarme','Retorno imediato']])},
 how:()=>`${table(['Grupo','Critério','Local'],[['A','Sem alarme, sem sangramento, sem comorbidade ou risco','Domicílio'],['B','Sangramento de pele (espontâneo ou prova do laço) ou comorbidade, grupo de risco ou condição especial','Ambulatório, com hemograma'],['C','Pelo menos 1 sinal de alarme','Internação'],['D','Choque, sangramento grave ou disfunção grave de órgãos','UTI']])}<p>Reclassificar a cada avaliação. O agravamento na criança costuma ser súbito.</p>`},

{id:'duke',cat:'Infectologia',name:'Critérios de Duke-ISCVID',sub:'Diagnóstico de endocardite infecciosa',
 src:'Fowler et al., Clin Infect Dis 2023 (Duke-ISCVID); AHA 2026 (endocardite): mantém estes critérios',
 form:()=>`<fieldset><legend>Critério patológico</legend>${chk0('dk1','Histopatologia de endocardite ou microrganismo identificado com sinais de endocardite ativa')}</fieldset>
 <fieldset><legend>Critérios maiores</legend>${chk0('dk2',nt('Microbiológico','Hemoculturas positivas para microrganismo típico em ≥ 2 amostras ou não típico em ≥ 3, ou PCR/sorologia para Coxiella, Bartonella ou Tropheryma'))}${chk0('dk3',nt('Imagem','Ecocardiograma ou TC cardíaca com vegetação, perfuração ou aneurisma valvar, abscesso, pseudoaneurisma ou fístula. Regurgitação nova significativa. Deiscência nova de prótese. PET-CT com atividade anormal em valva, prótese (≥ 3 meses do implante), enxerto aórtico ou cabos de dispositivo'))}${chk0('dk4',nt('Cirúrgico','Evidência de endocardite na inspeção durante a cirurgia cardíaca'))}</fieldset>
 <fieldset><legend>Critérios menores</legend>${chk0('dk5',nt('Predisposição','Endocardite prévia, prótese ou reparo valvar, cardiopatia congênita, regurgitação ou estenose mais que leve, dispositivo eletrônico intracardíaco, cardiomiopatia hipertrófica obstrutiva, uso de drogas injetáveis'))}${chk0('dk6','Febre &gt; 38,0 °C')}${chk0('dk7',nt('Fenômenos vasculares','Embolia arterial, infarto pulmonar séptico, abscesso cerebral ou esplênico, aneurisma micótico, hemorragia intracraniana, hemorragia conjuntival, lesões de Janeway, púrpura purulenta'))}${chk0('dk8',nt('Fenômenos imunológicos','Glomerulonefrite, nódulos de Osler, manchas de Roth, fator reumatoide'))}${chk0('dk9',nt('Microbiológico sem critério maior','Hemocultura ou PCR de sítio estéril com microrganismo compatível'))}${chk0('dk10',nt('Imagem','PET-CT com atividade anormal em prótese com &lt; 3 meses do implante'))}${chk0('dk11',nt('Exame físico','Sopro regurgitante novo, se não houver ecocardiograma'))}</fieldset>
 <fieldset><legend>Exclusão</legend>${chk0('dk12','Diagnóstico alternativo firme')}${chk0('dk13','Resolução com &lt; 4 dias de antibiótico')}${chk0('dk14','Sem evidência patológica em cirurgia ou necropsia após &lt; 4 dias de antibiótico')}</fieldset>`,
 calc(){const c=id=>$(id).checked,M=['dk2','dk3','dk4'].filter(c).length,m=['dk5','dk6','dk7','dk8','dk9','dk10','dk11'].filter(c).length,rows=[['Critérios maiores',M],['Critérios menores',m]];
  if(c('dk1')||M>=2||M>=1&&m>=3||m>=5)return out('bad','','','Endocardite definida',c('dk1')?'Critério patológico presente.':'',rows);
  if(['dk12','dk13','dk14'].some(c))return out('ok','','','Endocardite rejeitada','Critério de exclusão presente.',rows);
  if(M>=1&&m>=1||m>=3)return out('warn','','','Endocardite possível','',rows);
  out('ok','','','Endocardite rejeitada','Não preenche critérios de endocardite possível.',rows)},
 how:()=>`${table(['Classificação','Critérios'],[['Definida','Patológico, ou 2 maiores, ou 1 maior + 3 menores, ou 5 menores'],['Possível','1 maior + 1 menor, ou 3 menores'],['Rejeitada','Diagnóstico alternativo firme, resolução com &lt; 4 dias de antibiótico, sem evidência em cirurgia ou necropsia após &lt; 4 dias, ou não preenche possível']])}<p><b>Microrganismos típicos (≥ 2 hemoculturas):</b> S. aureus, S. lugdunensis, E. faecalis, todos os estreptococos exceto S. pneumoniae e S. pyogenes, Granulicatella, Abiotrophia, Gemella e grupo HACEK (Haemophilus spp., A. actinomycetemcomitans, C. hominis, E. corrodens e K. kingae).</p><p><b>Típicos só com material protético intracardíaco:</b> estafilococos coagulase-negativos, C. striatum, C. jeikeium, S. marcescens, P. aeruginosa, C. acnes, micobactérias não tuberculosas (especialmente M. chimaerae) e Candida spp.</p><p><b>Outros critérios microbiológicos maiores:</b> PCR ou sequenciamento no sangue para Coxiella burnetii, Bartonella spp. ou Tropheryma whipplei. Coxiella: IgG fase I &gt; 1:800 ou isolamento em uma hemocultura. Bartonella: IgG ≥ 1:800 por imunofluorescência.</p>`},

{id:'handoc',cat:'Infectologia',name:'HANDOC',sub:'Endocardite na bacteremia por estreptococo não β-hemolítico',
 src:'Sunnerhagen et al., Clin Infect Dis 2018; ESC 2023 (endocardite)',
 form:()=>`<div class="stack">${sel('hd2','A. Grupo do estreptococo',[['1','S. mutans, S. bovis ou S. sanguinis'],['0','S. mitis, S. salivarius ou outro'],['-1','S. anginosus']])}</div><fieldset><legend>Critérios</legend>${chk('hd1','H: sopro cardíaco ou valvopatia (incluindo prótese)')}${chk('hd3','N: ≥ 2 hemoculturas positivas')}${chk('hd4','D: sintomas há ≥ 7 dias')}${chk('hd5','O: só uma espécie nas hemoculturas')}${chk('hd6','C: aquisição comunitária')}</fieldset>`,
 calc(){const t=pts(['hd1','hd3','hd4','hd5','hd6'])+(+$('hd2').value);
  t>=3?out('bad',fmt(t,0),'/ 6','Ecocardiograma indicado','≥ 3 pontos: risco de endocardite.'):out('ok',fmt(t,0),'/ 6','Baixo risco','≤ 2 pontos: ecocardiograma pode ser dispensado se não houver outra suspeita.')},
 how:()=>`<p>Total de −1 a 6. Corte ≥ 3: sensibilidade de 100% nas coortes de derivação e validação.</p><p>Êmbolos sépticos indicam ecocardiograma independentemente do escore.</p><p>A ESC 2023 cita este escore para orientar quem precisa de ecocardiograma.</p>`},

{id:'denova',cat:'Infectologia',name:'DENOVA',sub:'Endocardite na bacteremia por E. faecalis',
 src:'Berge et al., Infection 2019; ESC 2023 (endocardite)',
 form:()=>`<p class="note">Bacteremia monomicrobiana por Enterococcus faecalis.</p><fieldset><legend>Critérios</legend>${chk('dn1','D: sintomas há ≥ 7 dias')}${chk('dn2','E: embolização (clínica ou imagem)')}${chk('dn3','N: ≥ 2 hemoculturas positivas')}${chk('dn4','O: origem da infecção desconhecida')}${chk('dn5','V: valvopatia predisponente (nativa, prótese ou endocardite prévia)')}${chk('dn6','A: sopro à ausculta')}</fieldset>`,
 calc(){const t=pts(['dn1','dn2','dn3','dn4','dn5','dn6']);t>=3?out('bad',t,'/ 6','Ecocardiograma transesofágico indicado','≥ 3 critérios: risco de endocardite.'):out('ok',t,'/ 6','Baixo risco','&lt; 3 critérios: ecocardiograma transesofágico pode ser dispensado.')},
 how:()=>`<p>Corte ≥ 3: sensibilidade de 100% e especificidade de 83 a 85% no estudo original.</p><p>A ESC 2023 cita este escore para orientar quem precisa de ecocardiograma.</p>`},

{id:'lrinec',cat:'Infectologia',name:'LRINEC',sub:'Suspeita de fasciíte necrosante',
 src:'Wong et al., Crit Care Med 2004, Fernando et al., Ann Surg 2019; WSES 2022',
 form:()=>`<div class="form">${field('lr1','PCR (mg/L)')}${field('lr2','Leucócitos (/µL)')}${field('lr3','Hemoglobina (g/dL)')}${field('lr4','Sódio (mEq/L)')}${field('lr5','Creatinina (mg/dL)')}${field('lr6','Glicose (mg/dL)')}</div>`,
 calc(){const v=['lr1','lr2','lr3','lr4','lr5','lr6'].map(num);if(v.some(x=>!(x>0)))return falta();
  const[pcr,wbc,hb,na,cr,gl]=v,w=wbc/1000;
  const p=[pcr>=150?4:0,w>25?2:w>=15?1:0,hb<11?2:hb<=13.5?1:0,na<135?2:0,cr>1.6?2:0,gl>180?1:0],t=p.reduce((a,b)=>a+b,0);
  const g=t>=8?['Alta suspeita','bad']:t>=6?['Suspeita','warn']:['Abaixo do corte','ok'];
  out(g[1],t,'/ 13',g[0],'Não exclui fasciíte necrosante: na dúvida clínica, avaliação cirúrgica.',[['PCR',p[0]],['Leucócitos',p[1]],['Hemoglobina',p[2]],['Sódio',p[3]],['Creatinina',p[4]],['Glicose',p[5]]])},
 how:()=>`${table(['Exame','Pontos'],[['PCR ≥ 150 mg/L','4'],['Leucócitos 15.000 a 25.000 / &gt; 25.000','1 / 2'],['Hb 11 a 13,5 / &lt; 11 g/dL','1 / 2'],['Na &lt; 135 mEq/L','2'],['Creatinina &gt; 1,6 mg/dL (141 µmol/L)','2'],['Glicose &gt; 180 mg/dL','1']])}<p>Corte original ≥ 6. Metanálise (Fernando 2019): ≥ 6 com sensibilidade de 68% e ≥ 8 com 41%. Não usar para excluir.</p>`},

{id:'pitt',cat:'Infectologia',name:'Pitt bacteremia score',sub:'Gravidade e mortalidade na bacteremia',
 src:'Paterson et al., Ann Intern Med 2004, Henderson et al., Clin Infect Dis 2020',
 form:()=>`<div class="stack">${sel('pt1','Temperatura',[['0','36,1 a 38,9 °C'],['1','35,1 a 36,0 ou 39,0 a 39,9 °C'],['2','≤ 35,0 ou ≥ 40,0 °C']])}${sel('pt2','Estado mental',[['0','Alerta'],['1','Desorientado'],['2','Torporoso'],['4','Comatoso']])}</div><fieldset><legend>Critérios</legend>${chkw('pt3','Hipotensão (queda aguda ou uso de vasopressor)',2)}${chkw('pt4','Ventilação mecânica',2)}${chkw('pt5','Parada cardíaca',4)}</fieldset>`,
 calc(){const t=sumSel(['pt1','pt2'])+wsum(['pt3','pt4','pt5']);t>=4?out('bad',t,'/ 14','Alto risco','≥ 4: associado a maior mortalidade em 14 dias.'):out('ok',t,'/ 14','Menor risco','')},
 how:()=>`<p>Usar o pior valor no momento da hemocultura positiva.</p><p>≥ 4 se associou a maior mortalidade em 14 dias, inclusive em infecções sem bacteremia (Henderson 2020).</p>`},

{id:'centor',cat:'Infectologia',name:'Centor / McIsaac',sub:'Probabilidade de faringite estreptocócica',
 src:'McIsaac et al., CMAJ 1998 e JAMA 2004, Fine et al., Arch Intern Med 2012, protocolo de faringoamigdalite SMSA-BH 2021, IDSA 2025',
 form:()=>`<fieldset><legend>Critérios</legend>${chk('ce1','Temperatura &gt; 38 °C',1)}${chk('ce2','Ausência de tosse',1)}${chk('ce3','Linfonodos cervicais anteriores dolorosos ou aumentados')}${chk('ce4','Exsudato ou edema tonsilar',1)}</fieldset>${radios('cea','Idade',[['1','3 a 14 anos'],['0','15 a 44 anos'],['-1','≥ 45 anos']],'0')}`,
 calc(){const t=pts(['ce1','ce2','ce3','ce4'])+ +document.querySelector('input[name="cea"]:checked').value;
  const P=['1 a 2,5%','5 a 10%','11 a 17%','28 a 35%','51 a 53%'],i=Math.max(0,Math.min(4,t));
  const g=t<=1?['Baixa probabilidade','ok']:t<=3?['Probabilidade intermediária','warn']:['Alta probabilidade','bad'];
  out(g[1],t,'pontos',g[0],'Probabilidade de estreptococo do grupo A: '+P[i]+'.')},
 how:()=>`${table(['Pontos','Estreptococo (McIsaac 2004)','Validação (Fine 2012)'],[['≤ 0','1 a 2,5%','8%'],['1','5 a 10%','14%'],['2','11 a 17%','23%'],['3','28 a 35%','37%'],['≥ 4','51 a 53%','55%']])}<p><b>Centor original:</b> os 4 critérios, sem a idade, para ≥ 15 anos.</p><p><b>IDSA 2025:</b> usar o escore para decidir quem testar e poupar do teste quem tem baixa probabilidade. Não vale para &lt; 3 anos.</p>`},

{id:'alvarado',cat:'Cirurgia',name:'Alvarado',sub:'Probabilidade de apendicite aguda',
 src:'Alvarado, Ann Emerg Med 1986; diretriz sueca de apendicite (BJS Open 2025)',
 form:()=>`<fieldset><legend>MANTRELS</legend>${chkw('av1','Migração da dor para FID',1,1)}${chkw('av2','Anorexia',1,1)}${chkw('av3','Náusea ou vômito',1)}${chkw('av4','Dor à palpação em FID',2,1)}${chkw('av5','Descompressão dolorosa',1)}${chkw('av6','Temperatura ≥ 37,3 °C',1)}${chkw('av7','Leucocitose &gt; 10.000/mm³',2)}${chkw('av8','Desvio à esquerda (neutrófilos &gt; 75%)',1)}</fieldset>`,
 calc(){const t=wsum(['av1','av2','av3','av4','av5','av6','av7','av8']);
  const g=t<=4?['Improvável','ok']:t<=6?['Compatível','warn']:t<=8?['Provável','bad']:['Muito provável','bad'];
  out(g[1],t,'/ 10',g[0],'Probabilidade de apendicite pelo escore.')},
 how:()=>`${table(['Alvarado','Interpretação'],[['≤ 4','Improvável'],['5 a 6','Compatível'],['7 a 8','Provável'],['9 a 10','Muito provável']])}<p>Pior desempenho em mulheres em idade fértil.</p><p><b>WSES 2020:</b> útil para excluir, não para confirmar. Preferir <b>AIR</b> ou AAS.</p><p><b>Diretriz sueca 2025:</b> o AIR teve desempenho melhor que o Alvarado em 9 estudos.</p>`},

{id:'gaso',cat:'Laboratório',name:'Gasometria',sub:'Interpretação do distúrbio ácido-base',
 src:'Acidose, ânion gap e delta-delta: SBN, Acidose metabólica, 2021; Kraut & Madias, Clin J Am Soc Nephrol 2007; Figge et al., Crit Care Med 1998; Wrenn, Ann Emerg Med 1990; Rastegar, J Am Soc Nephrol 2007; Batlle et al., Am J Kidney Dis 2017. Compensação metabólica: Albert, Dell & Winters, Ann Intern Med 1967; Javaheri et al., Chest 1982; Yee et al., Kidney360 2022; Feldman et al., Clin Nephrol 2012; Marano et al., Int Urol Nephrol 2015 (hemodiálise). Compensação respiratória: Brackett et al., N Engl J Med 1965; Arbus et al., N Engl J Med 1969; González et al., Kidney Int Rep 2018; Krapf et al., N Engl J Med 1991; Forster et al., J Appl Physiol 1975. Revisões: Berend et al., N Engl J Med 2014; Palmer & Clegg, Am J Kidney Dis 2025 e Nephrol Dial Transplant 2024; Emmett, Clin J Am Soc Nephrol 2020; Narins & Emmett, Medicine 1980; Manual MSD 2025. Gravidade: SRLF/SFMU, Ann Intensive Care 2019; Do et al., Am J Kidney Dis 2022; BICARICU-2, JAMA 2025; Anderson & Henrich, South Med J 1987; Gur et al., J Clin Med 2024. Conferência dos valores: Yee et al., Kidney360 2022; Andrade et al., J Bras Nefrol 2020. Amostra venosa: Batlle et al., Kidney360 2026; Cochrane 2025; Kelly, Emerg Med Australas 2010 e Emerg Med J 2016; Schütz et al., Open Access Emerg Med 2019; Sociedade Brasileira de Diabetes, Cetoacidose diabética; ADA/EASD 2024; AGREE, Eur J Trauma Emerg Surg 2021',
 form:()=>`<div class="form">${segd('gam','Amostra',[['a','Arterial'],['v','Venosa']],0)}${field('gph','pH','7.28')}${field('gpc','pCO₂ (mmHg)','30')}${field('ghc','HCO₃⁻ (mEq/L)','14')}${field('gna','Na⁺ (mEq/L) [opcional]','138')}${field('gcl','Cl⁻ (mEq/L) [opcional]','104')}${field('gal','Albumina (g/dL) [opcional]','4')}</div>`,
 calc(){
  const ph=num('gph'),pc=num('gpc'),hc=num('ghc'),na=num('gna'),cl=num('gcl'),al=num('gal');
  if(!(ph>6.5&&pc>0&&hc>0))return falta();
  const rows=[];let dx,st='warn',agx=0;
  const met=()=>{const e=r9(1.5*hc+8);rows.push(['pCO₂ esperada (Winter)',`${fmt(e-2,1)} a ${fmt(e+2,1)}`]);return pc>e+2?' + acidose respiratória':pc<e-2?' + alcalose respiratória':' compensada'};
  /* Teto: o maior entre 0,7 × HCO₃⁻ + 25 (Yee 2022) e HCO₃⁻ + 15 (Berend 2014); acima de 55, MSD 2025 */
  const alk=()=>{const lo=r9(.7*hc+15),hi=r9(Math.max(.7*hc+25,hc+15));rows.push(['pCO₂ esperada',`${fmt(lo,1)} a ${fmt(hi,1)}`]);if(pc>55&&pc<=hi)rows.push(['pCO₂ acima de 55','compensação isolada é incomum: avaliar causa respiratória']);return pc>hi?' + acidose respiratória':pc<lo?' + alcalose respiratória':pc>55?' + possível acidose respiratória':' compensada'};
  /* Faixas de 95% do HCO₃⁻ na resposta aguda: Arbus 1969, Tabela 1 (pCO₂ 15 a 35) e Brackett 1965, Tabela 3 (40 a 90) */
  const AG95=[[15,15.3,20.5],[20,17.7,22.8],[25,19.6,24.4],[30,21,25.6],[35,22.2,26.5],[40,22.8,26.8],[50,24.1,27.5],[60,25.1,27.9],[70,25.7,28.5],[80,26.2,28.9],[90,26.5,29.2]];
  const agudo=()=>{const x=Math.min(90,Math.max(15,pc)),i=Math.max(1,AG95.findIndex(k=>k[0]>=x)),A=AG95[i-1],B=AG95[i],f=(x-A[0])/(B[0]-A[0]);return[1,2].map(k=>r9(Math.round((A[k]+f*(B[k]-A[k]))*10)/10))};
  /* Alcalose respiratória crônica: 24 − 5 por 10 mmHg (revisões) até 0,41 × pCO₂ + 9,1, com limite de 95% de cerca de 1,1 (Krapf 1991, Figura 3) */
  const resp=(acid)=>{const d=Math.abs(pc-40)/10,a=r9(acid?24+d:24-2*d),[a0,a1]=agudo(),c=r9(acid?24+5*d:24-5*d),c0=acid?r9(Math.min(24+3.5*d,c-2)):c,k=r9(.41*pc+9.1),c1=r9(acid?c+2:k+1.1);rows.push(['HCO₃⁻ esperado agudo',`${fmt(a0,1)} a ${fmt(a1,1)}`],['HCO₃⁻ esperado crônico',`${fmt(c0,1)} a ${fmt(c1,1)}`]);
    if(acid&&pc>70)rows.push(['pCO₂ acima de 70','estimativa crônica não validada nessa faixa']);
    const lo=acid?a0:c,hi=acid?Math.max(a1,c1):a1;if(hc<lo)return ' + acidose metabólica';if(hc>hi)return ' + alcalose metabólica';const da=Math.abs(hc-a),dc=acid?(hc<c0?9:Math.max(0,24+3.5*d-hc,hc-c)):Math.max(0,r9(hc-k)),ac=hc>=a0&&hc<=a1;if(!acid&&ac&&hc<=c1)rows.push(['Aguda ou crônica','as faixas se sobrepõem: definir pela história']);return ac&&(da<=dc||!acid&&dc>1.1)?' aguda':dc<=(acid?2:1.1)?' crônica':' (entre aguda e crônica: crônica agudizada ou em compensação)'};
  const ven=segVal('gam')==='v',av=[];
  if(ven){
    /* Conversão para arterial: Batlle 2026, Fórmulas 1, 2 e 4 */
    const p=r9(1.023*ph-.1224),pa=r9(.9224*pc-3.642),h=r9(.0307*pa*10**(p-6.095)),hi=pc>45;
    rows.push(['pH arterial estimado',fmt(p,2)+' (±0,05)'],['HCO₃⁻ arterial estimado',fmt(h,1)+' (±2,3)'],['pCO₂ arterial estimada',fmt(pa,0)+' (±6)'],['pCO₂ venosa',hi?'acima de 45: não confirma nem afasta hipercapnia':'até 45: hipercapnia arterial improvável']);
    if(p<7.35)dx=h<22?'Sugere acidose metabólica'+(hi?' + possível acidose respiratória':''):hi?'Sugere acidose respiratória':'Acidemia sem padrão claro';
    else if(p>7.45)dx=h>26?'Sugere alcalose metabólica'+(pc<35?' + possível alcalose respiratória':''):'Sugere alcalose respiratória';
    else if(h<22)dx='HCO₃⁻ baixo com pH normal';
    else if(h>28)dx='HCO₃⁻ alto com pH normal';
    else{dx='Triagem sem alteração evidente';st='acc'}
    av.push(dx.startsWith('Triagem')?'Colher gasometria arterial se a suspeita continuar: a amostra venosa não exclui distúrbio.':'Colher gasometria arterial para confirmar o distúrbio e avaliar a compensação.','Em choque ou trauma, preferir a amostra arterial.');
  }else if(ph<7.35){
    if(hc<22&&pc>45){dx='Acidose mista (metabólica + respiratória)';st='bad'}
    else if(hc<22)dx='Acidose metabólica'+met();
    else if(pc>45)dx='Acidose respiratória'+resp(true);
    else dx='Acidemia sem padrão claro';
  }else if(ph>7.45){
    if(hc>26&&pc<35){dx='Alcalose mista (metabólica + respiratória)';st='bad'}
    else if(hc>26)dx='Alcalose metabólica'+alk();
    else if(pc<35)dx='Alcalose respiratória'+resp(false);
    else dx='Alcalemia sem padrão claro';
  }else{
    if(hc<22&&pc<35)dx='pH normal: acidose metabólica + alcalose respiratória';
    else if(hc>28&&pc>45){const m=resp(true);dx=m!==' + alcalose metabólica'?'Acidose respiratória (pH ainda normal)'+m:alk()===' compensada'?'Alcalose metabólica (pH ainda normal) compensada ou com acidose respiratória associada':'pH normal: possível alcalose metabólica + acidose respiratória'}
    else if(hc<22)dx='Acidose metabólica (pH ainda normal)'+met();
    else if(hc>28)dx='Alcalose metabólica (pH ainda normal)'+alk();
    else if(pc<35)dx='Alcalose respiratória (pH ainda normal)'+resp(false);
    else if(pc>45)dx='Acidose respiratória (pH ainda normal)'+resp(true);
    else{dx='Sem distúrbio evidente';st='ok'}
  }
  if(na>0&&cl>0){const ag0=r9(na-(cl+hc)),ag=al>0?r9(ag0+2.5*(4-al)):ag0,cls=v=>v>12?' (elevado)':v<3?' (baixo)':' (normal)';rows.push(['Ânion gap',fmt(ag0,1)+(al>0?'':cls(ag0))]);if(al>0)rows.push(['AG corrigido (albumina)',fmt(ag,1)+cls(ag)]);
   if(ag<=12&&/^(Sugere a|A)cidose metabólica/.test(dx))rows.push(['AG normal','acidose hiperclorêmica: o AG urinário separa perda digestiva (negativo) de ATR (positivo)']);
   if(ag>15&&hc>=24&&r9(ag+hc-40)>6&&!/^(Sugere a|A)cidose respiratória/.test(dx)){rows.push(['Delta gap (ΔAG − ΔHCO₃⁻)',fmt(ag+hc-40,1)],['Delta gap indica','HCO₃⁻ não caiu: acidose de AG elevado + alcalose metabólica']);if(dx==='Sem distúrbio evidente'){dx='pH normal: acidose de AG elevado + alcalose metabólica';st='warn'}}
   if(ag>12&&hc<24){const r=(ag-10)/(24-hc);rows.push(['Delta-delta (ΔAG ÷ ΔHCO₃⁻)',fmt(r,2)],['Delta-delta indica',r<1?'acidose de AG elevado + acidose de AG normal':r<=1.6?'acidose de AG elevado como único distúrbio metabólico':r<=2?'faixa de 1,6 a 2, sem classificação definida':'acidose de AG elevado + alcalose metabólica'])}
   if(ag>14&&!/^Acidose (metabólica|mista)|acidose (metabólica|de AG)/.test(dx)){agx=1;st='warn';
    if(/^(Sem distúrbio|Triagem)/.test(dx))dx='AG elevado com pH'+(ven?'':', pCO₂')+' e HCO₃⁻ na faixa: possível acidose metabólica';
    else{if(dx.startsWith('Alcalose respiratória')){dx=dx.replace(/ (aguda|crônica|\(entre aguda.*)$/,'');if(!rows.some(x=>x[0]==='Aguda ou crônica'))rows.push(['Aguda ou crônica','definir pela história: a acidose também reduz o HCO₃⁻'])}
     dx+=' + possível acidose metabólica de AG elevado'}}
   if(ag>14&&r9(ag+hc-40)>6&&(hc>=24||(ag-10)/(24-hc)>2)&&!/alcalose (metabólica|mista)/i.test(dx)&&!/^(Sugere a|A)cidose respiratória/.test(dx))dx+=' + possível alcalose metabólica'}
  let lb=dx.startsWith('pH normal:')?'Distúrbio misto':dx.split(' + ')[0].split(' (')[0].split(' compensada')[0].split(' aguda')[0].split(' crônica')[0];
  if(agx)lb=dx.startsWith('AG elevado')?'AG elevado':lb+' + AG elevado';
  /* Gravidade: ≤ 7,20 (Jung 2019); ≥ 7,55 com alcalose metabólica (Do 2022); ≥ 7,60 na respiratória (Anderson 1987). Venosa: pelo pH arterial estimado */
  const pg=ven?r9(1.023*ph-.1224):ph,ga=/alcalose (metabólica|mista)/i.test(dx)?7.55:7.6,gr=pg<=7.2?'acidemia grave (pH até 7,20)':pg>=ga?`alcalemia grave (pH de ${fmt(ga,2)} ou mais)`:'';
  if(gr){st='bad';av.unshift(`Avaliar com urgência: ${gr}${ven?', pelo pH arterial estimado':''}.`);
   if(pg>=ga)rows.push(['Mecanismo da alcalemia',/alcalose (metabólica|mista)/i.test(dx)?'metabólico: maior mortalidade que o respiratório':'respiratório: menor mortalidade que o metabólico, sem afastar gravidade'])}
  const hk=24*pc/10**(9-ph);
  if(Math.abs(r9(hc/hk-1))>.1){if(st==='ok')st='warn';av.unshift(`Conferir os valores: com esse pH e essa pCO₂, o HCO₃⁻ calculado é ${fmt(hk,1)}. ${Math.abs(r9(hc-hk))>4?'Pode ser erro de digitação ou HCO₃⁻ de outra amostra.':'Diferença de até 4 mEq/L pode ocorrer com o HCO₃⁻ da bioquímica.'}`)}
  out(st,fmt(ph,2),ven?'pH venoso':'pH',lb,[...av.filter(x=>/^(Conferir|Avaliar)/.test(x)),dx===lb?'':dx,...av.filter(x=>!/^(Conferir|Avaliar)/.test(x))],rows);
 },
 how:()=>`<p class="sec">Referência arterial</p>
 <p>pH 7,35 a 7,45, pCO₂ 35 a 45 mmHg, HCO₃⁻ 22 a 26 mEq/L, ânion gap 3 a 12 mEq/L (SBN 2021). O ânion gap varia com o laboratório.</p>
 <p class="sec">Compensação esperada</p>
 ${table(['Distúrbio','Esperado'],[['Acidose metabólica','pCO₂ = 1,5 × HCO₃⁻ + 8 (±2)'],['Alcalose metabólica','pCO₂ = 0,7 × HCO₃⁻ + 15 a + 25'],['Acidose respiratória aguda','HCO₃⁻ +1 a cada 10 mmHg'],['Acidose respiratória crônica','HCO₃⁻ +3,5 a +5 a cada 10 mmHg'],['Alcalose respiratória aguda','HCO₃⁻ −2 a cada 10 mmHg'],['Alcalose respiratória crônica','HCO₃⁻ −4 a −5 a cada 10 mmHg']])}
 <p>Fora da faixa: segundo distúrbio associado. Dentro da faixa: distúrbio misto não está excluído.</p>
 <p><b>Fase aguda:</b> o resultado usa faixas de 95% medidas com pCO₂ de 40 a 90 (Brackett 1965) e de 15 a 45 (Arbus 1969). Fora desses limites, vale a faixa do extremo.</p>
 <p><b>Acidose respiratória crônica:</b> de +3,5 (Palmer e Clegg 2025) a +5, mais 2 mEq/L (González 2018, pCO₂ de até 70). Só com +3,5, o retentor crônico compensado pode parecer ter alcalose metabólica.</p>
 <p><b>Alcalose respiratória crônica:</b> de −5 (Palmer e Clegg 2025; o Manual MSD 2025 e Berend 2014 usam −4 a −5) até 0,41 × pCO₂ + 9,1, mais 1,1 mEq/L (Krapf 1991). A equação vem de 4 voluntários com pCO₂ de 30 a 41 (Krapf 1991). Em 7 homens a 4.300 m, a pCO₂ caiu 14 mmHg e o HCO₃⁻ caiu de 5 a 7 mEq/L, o que equivale a 0,36 a 0,50 por mmHg (Forster 1975), perto de 0,41 e com pCO₂ de cerca de 26. Com pCO₂ perto de 30, as faixas aguda e crônica se sobrepõem: definir pela história.</p>
 <p><b>Alcalose metabólica:</b> a resposta varia muito. A fórmula clássica é 0,7 × HCO₃⁻ + 20 (Javaheri 1982), aqui com margem de 5. Com HCO₃⁻ acima de 33, o limite superior passa a ser HCO₃⁻ + 15 (Berend 2014), que é maior. Em 52 pacientes, a pCO₂ subiu 1,2 mmHg por mEq/L, mais que o 0,7 clássico (Feldman 2012). Palmer e Clegg 2024 aceitam só 2 a 3 mmHg de diferença.</p>
 <p><b>Alcalose metabólica com pCO₂ acima de 55:</b> possível acidose respiratória associada (Manual MSD 2025).</p>
 <p><b>Hemodiálise com HCO₃⁻ de 12 ou mais:</b> pCO₂ = HCO₃⁻ + 15 tem erro menor que a fórmula de Winter (Marano 2015).</p>
 <p class="sec">pH normal</p>
 <p>HCO₃⁻ abaixo de 22 ou acima de 28, ou pCO₂ fora de 35 a 45: distúrbio leve, compensado ou misto. O corte de 28 é do Manual MSD 2025; Emmett 2020 usa 30. Com pH acima de 7,45, HCO₃⁻ acima de 26 já define componente metabólico.</p>
 <p>Com pCO₂ e HCO₃⁻ altos: dentro da faixa crônica, acidose respiratória crônica compensada. Acima dela, alcalose metabólica, simples ou associada.</p>
 <p class="sec">Gravidade</p>
 ${table(['pH','Leitura'],[['≤ 7,20','Acidemia grave'],['≥ 7,55 com alcalose metabólica','Alcalemia grave'],['≥ 7,60 com alcalose respiratória','Alcalemia grave']])}
 <p>Cortes: SRLF/SFMU 2019 (7,20), Do 2022 (7,55 na alcalose metabólica) e Anderson 1987 (7,60).</p>
 <p>Em 409 pacientes com pH acima de 7,48, a mortalidade foi de 27,9%, e de 48,5% com pH acima de 7,60 (Anderson 1987).</p>
 <p><b>Entre alcalêmicos, o mecanismo pesa mais que o grau:</b> em 2.440 pacientes com pH de 7,55 ou mais, a mortalidade em 30 dias foi de 21,1% na alcalemia metabólica e de 4,7% na respiratória, e o grau do pH não se associou ao desfecho (Gur 2024).</p>
 <p>O alerta vale nos dois mecanismos: na série de 1987, a alcalose respiratória pura era 61,9% dos casos.</p>
 <p>pH fora desses cortes não exclui gravidade: o pH isolado não identifica o paciente crítico (SRLF/SFMU 2019).</p>
 <p><b>Bicarbonato de sódio na acidose lática:</b> a SBN 2021 indica com pH menor que 7,10, ou menor que 7,20 com lesão renal aguda KDIGO 2 ou 3. Na lesão renal, o estudo de 2025 com 627 pacientes não mostrou redução de mortalidade, só menos diálise, de 50% para 35% (BICARICU-2).</p>
 <p><b>Bicarbonato na cetoacidose diabética:</b> só com pH abaixo de 6,9 (Sociedade Brasileira de Diabetes, recomendação fraca; SBN 2021).</p>
 <p class="sec">Ânion gap</p>
 <p><code>AG = Na⁺ − (Cl⁻ + HCO₃⁻)</code><br><code>AG corrigido = AG + 2,5 × (4 − albumina)</code></p>
 <p>Com albumina informada, todos os cálculos usam o AG corrigido.</p>
 <p><b>Acima de 14 sem acidose metabólica evidente:</b> possível acidose metabólica associada, mesmo com pH normal ou alto (Palmer e Clegg 2025). A alcalose metabólica também pode elevar o AG (Kraut e Madias 2007).</p>
 <p><b>AG normal com HCO₃⁻ baixo:</b> o AG urinário (Na⁺ + K⁺ − Cl⁻) é negativo na perda digestiva e positivo na acidose tubular renal (SBN 2021). Também é positivo na alcalose respiratória crônica (Batlle 2017).</p>
 <p class="sec">Delta-delta e delta gap</p>
 ${table(['Delta-delta (SBN 2021)','Leitura'],[['&lt; 1,0','AG elevado + acidose de AG normal'],['1,0 a 1,6','AG elevado como único distúrbio metabólico'],['1,6 a 2,0','Sem classificação definida'],['&gt; 2,0','AG elevado + alcalose metabólica']])}
 <p><code>Delta-delta = (AG − 10) ÷ (24 − HCO₃⁻)</code></p>
 <p>Usado com AG acima de 12 e HCO₃⁻ abaixo de 24. Acima de 2 também pode ser HCO₃⁻ basal alto, como na hipercapnia crônica.</p>
 <p><code>Delta gap = (AG − 15) − (25 − HCO₃⁻)</code></p>
 <p>Acima de 6, sugere alcalose metabólica associada (Wrenn 1990). Usado com AG acima de 15 e HCO₃⁻ de 24 ou mais. Não vale na acidose respiratória, em que o HCO₃⁻ já sobe pela compensação.</p>
 <p>Os dois são indícios, não diagnóstico isolado (Rastegar 2007).</p>
 <p class="sec">Conferência dos valores</p>
 <p><code>HCO₃⁻ calculado = 24 × pCO₂ ÷ [H⁺]</code></p>
 <p>Diferença maior que 10% gera aviso, sem mudar o diagnóstico. A margem cobre o erro usual do aparelho, de 0,01 no pH e 2 mmHg na pCO₂ (Yee 2022), com pCO₂ de 26 ou mais.</p>
 <p>HCO₃⁻ da bioquímica pode diferir do calculado. Acima de 4 mEq/L, investigar (Yee 2022). Em 51 pacientes em hemodiálise no Brasil, a diferença média foi de 1,15 mEq/L, com limites de −4,75 a 7,07 (J Bras Nefrol 2020).</p>
 <p class="sec">Amostra venosa: só triagem</p>
 <p><code>pH arterial = 1,023 × pH venoso − 0,1224</code><br><code>pCO₂ arterial = 0,9224 × pCO₂ venosa − 3,642</code></p>
 <p>HCO₃⁻ recalculado com os dois valores estimados (Batlle 2026, 5.419 pares). O estudo excluiu os pares mais discordantes, e o erro real pode ser maior.</p>
 <p><b>Distúrbio metabólico:</b> evidência insuficiente para diagnosticar, com sensibilidade de 43 a 89% (Cochrane 2025). Kelly 2010 aceita pH e HCO₃⁻ venosos fora do choque. Em 50 intubados, pH, HCO₃⁻, base e lactato venosos serviram como substitutos, e a pCO₂ venosa só para triagem e tendência (Schütz 2019).</p>
 <p><b>Hipercapnia:</b> improvável com pCO₂ venosa até 45 (Kelly 2016). Sensibilidade de 98% e especificidade de 54%, com baixa certeza (Cochrane 2025).</p>
 <p><b>Cetoacidose diabética:</b> a diretriz da Sociedade Brasileira de Diabetes define a acidose da CAD por pH venoso abaixo de 7,3 ou bicarbonato abaixo de 15 mEq/L, e classifica a gravidade pelo pH venoso. O consenso ADA/EASD 2024 também usa gasometria venosa na avaliação inicial e no controle.</p>
 <p><b>Trauma:</b> pH e base venosos fora do limite aceitável em cerca de 1 em cada 4 casos (AGREE 2021).</p>`},

{id:'infusao',cat:'Terapia intensiva',name:'Infusão contínua',sub:'Vazão ou dose de medicamentos em infusão',
 src:'Cálculo de concentração (sem diluições pré-definidas)',
 form:()=>{const b=(v,t)=>`<button type="button" data-v="${v}" aria-pressed="false">${t}</button>`;
  return `<p class="sec">1. Solução</p><div class="form">${field('ifm','Quantidade do medicamento (mg)','')}${field('ifv','Volume total (mL)','')}</div>
  <p class="sec">2. Dose e vazão</p><div class="full"><label>Unidade da dose</label><div class="seg" id="ifu">${b('ugkgmin','µg/kg/min')}${b('ugmin','µg/min')}${b('mgkgh','mg/kg/h')}${b('mgh','mg/h')}</div></div>
  <div class="form"><label id="ifwl">${unitLab('Peso (kg)')}${numIn('ifw')}</label><label><span id="ifxl">Dose</span>${numIn('ifx')}</label>${field('ifr','Vazão (mL/h)','')}</div>
  <p class="note">Preencha a dose para calcular a vazão, ou a vazão para calcular a dose.</p>`},
 calc(){
  const u=segVal('ifu'),kg=!!u&&u.includes('kg');
  const U={ugkgmin:'µg/kg/min',ugmin:'µg/min',mgkgh:'mg/kg/h',mgh:'mg/h'}[u]||'';
  $('ifxl').innerHTML=unitLab(`Dose${U?' ('+U+')':''}`);$('ifwl').style.display=kg?'':'none';
  const mg=num('ifm'),ml=num('ifv'),w=num('ifw'),x=num('ifx'),q=num('ifr');
  if(!(mg>0&&ml>0))return falta();
  const c=mg/ml,rows=[['Concentração',`${fmt(c*1000,1)} µg/mL (${fmt(c,3)} mg/mL)`]];
  if(kg&&!(w>0))return out('acc','','','Faltam itens','Preencha os itens que faltam.',rows);
  const dose=!(q>0)||(IFL==='x'&&x>0);
  if(dose&&!(x>0))return out('acc','','','','Informe a dose ou a vazão.',rows);
  const toMgH={ugkgmin:d=>d*w*60/1000,ugmin:d=>d*60/1000,mgkgh:d=>d*w,mgh:d=>d}[u];
  const fromMgH={ugkgmin:m=>m*1000/(60*w),ugmin:m=>m*1000/60,mgkgh:m=>m/w,mgh:m=>m}[u];
  const dur=r=>{const m=Math.round(ml/r*60),h=Math.floor(m/60);rows.push(['Duração da solução',m<1?'menos de 1 min':(h?`${fmt(h,0)} h`:'')+(h&&m%60?' ':'')+(m%60?`${m%60} min`:'')])};
  if(dose){const r=toMgH(x)/c;dur(r);out('acc',fmtD(r9(r)),'mL/h','Vazão',`Para ${x.toLocaleString('pt-BR',{maximumFractionDigits:3})} ${U}.`,rows)}
  else{const d=fromMgH(q*c);dur(q);out('acc',d<.01?fmtD(d):fmt(d,d<1?3:2),U,'Dose',`Com ${q.toLocaleString('pt-BR',{maximumFractionDigits:2})} mL/h.`,rows)}
 },
 how:()=>`<p><code>Concentração = mg do medicamento ÷ volume total (mL)</code></p><p><code>mL/h = dose (em mg/h) ÷ concentração (mg/mL)</code></p><p><code>Duração da solução = volume total (mL) ÷ vazão (mL/h)</code></p><p>De µg/kg/min para mg/h: × peso × 60 ÷ 1000.</p><p>Noradrenalina: conferir se o rótulo expressa sal ou base.</p>`},

{id:'vm',cat:'Terapia intensiva',name:'Ventilação mecânica',sub:'Volume corrente protetor pelo peso predito',
 src:'ARDS Network, NEJM 2000, protocolo de ventilação da ARDSNet',
 form:()=>`<div class="form">${field('vmh','Altura (cm)','170')}${seg('vms',SEX)}</div>`,
 calc(){const h=num('vmh'),s=segVal('vms');if(!(h>100))return falta();
  const p=(s==='F'?45.5:50)+.91*(h-152.4);if(!(p>0))return out('acc','','','','Altura baixa demais para a fórmula, que é de adultos.');
  out('acc',fmt(p,1),'kg','Peso predito','Usar peso predito, não o peso real.',[['VC 4 mL/kg',fmt(4*p,0)+' mL'],['VC 6 mL/kg (alvo)',fmt(6*p,0)+' mL'],['VC 8 mL/kg',fmt(8*p,0)+' mL'],['Platô','≤ 30 cmH₂O'],['Oxigenação','SpO₂ 88 a 95%, PaO₂ 55 a 80 mmHg']])},
 how:()=>`<p><code>Homem = 50 + 0,91 × (altura − 152,4)</code><br><code>Mulher = 45,5 + 0,91 × (altura − 152,4)</code></p><p>SDRA: VC 6 mL/kg de peso predito (faixa 4 a 8). Platô ≤ 30 cmH₂O.</p>`},

{id:'lra',cat:'Nefrologia',name:'LRA (KDIGO)',sub:'Diagnóstico e estágio da lesão renal aguda',
 src:'KDIGO AKI 2012 (revisão KDIGO em rascunho para consulta pública, mar/2026, ainda não final)',
 form:()=>`<div class="form">${field('lrb','Cr basal (mg/dL)','0.9')}${field('lra','Cr atual (mg/dL)','2.0')}${field('lrd','Diurese (mL/kg/h)','0.4')}${field('lrh','Por quanto tempo (h)','8')}<div class="full">${chk('lrt','Em terapia renal substitutiva')}${chk('lr48','Aumento ≥ 0,3 mg/dL em 48 h',1)}${chk('lran','Anúria ≥ 12 h')}</div></div>`,
 calc(){
  const b=num('lrb'),a=num('lra'),d=num('lrd'),h=num('lrh');
  let sc=0;const r=b>0&&a>0?r9(a/b):0;
  if(r>=3||(a>=4&&(r>=1.5||$('lr48').checked)))sc=3;else if(r>=2)sc=2;else if(r>=1.5||$('lr48').checked)sc=1;
  let su=0;if($('lran').checked||(d<.3&&h>=24))su=3;else if(d<.5&&h>=12)su=2;else if(d<.5&&h>=6)su=1;
  let s=Math.max(sc,su);if($('lrt').checked)s=3;
  out(s?['','warn','bad','bad'][s]:'ok',s?'Estágio '+s:'Sem LRA','',s?'KDIGO '+s:'Critérios ausentes','O estágio final é o maior entre creatinina e diurese.',[['Razão Cr atual/basal',r?fmtCut(r,[1.5,2,3],0,2)+'×':'não informado'],['Estágio por creatinina',sc||'sem critério'],['Estágio por diurese',su||(isNaN(d)&&!$('lran').checked?'não informado':'sem critério')]]);
 },
 how:()=>`${table(['Estágio','Creatinina','Diurese'],[['1','1,5 a 1,9× basal ou ↑ ≥ 0,3 mg/dL em 48 h','&lt; 0,5 mL/kg/h por 6 a 12 h'],['2','2,0 a 2,9× basal','&lt; 0,5 mL/kg/h por ≥ 12 h'],['3','≥ 3× basal, Cr ≥ 4,0 (se já preenche LRA por creatinina) ou TRS','&lt; 0,3 mL/kg/h por ≥ 24 h ou anúria ≥ 12 h']])}<p>Diagnóstico: ↑ ≥ 0,3 mg/dL em 48 h, ou ≥ 1,5× basal em 7 dias, ou diurese &lt; 0,5 mL/kg/h por 6 h.</p><p><b>Rascunho KDIGO (mar/2026, não final):</b> mantém os mesmos cortes de creatinina e diurese. Acrescenta cistatina C ≥ 1,5× basal em 7 dias, diurese pelo peso ideal, biomarcador de lesão renal como critério e LRA transitória (≤ 48 h) ou persistente (&gt; 48 h). O cálculo segue o KDIGO 2012.</p>`},

{id:'fe',cat:'Nefrologia',name:'Fração de excreção',sub:'Causa pré-renal ou renal na LRA',
 src:'Espinel, JAMA 1976 (FENa); Carvounis et al., Kidney Int 2002 (FEureia)',
 form:()=>`<div class="form"><div class="full">${sel('fes','Substância',[['Na','Sódio'],['Ur','Ureia'],['K','Potássio'],['P','Fósforo']],0,1)}</div></div><fieldset><legend>Urina</legend><div class="form">${field('feu','Substância','20')}${field('feuc','Creatinina (mg/dL)','80')}</div></fieldset><fieldset><legend>Plasma</legend><div class="form">${field('fep','Substância','138')}${field('fepc','Creatinina (mg/dL)','2')}</div></fieldset>`,
 calc(){const s=$('fes').value,u=num('feu'),p=num('fep'),uc=num('feuc'),pc=num('fepc');
  if(!(u>=0&&p>0&&uc>0&&pc>0))return falta();
  const f=r9(u*pc/(p*uc)*100);let lab='FE'+s,note='Usar mesma unidade na urina e no plasma.',st='acc';
  if(s==='Na'){if(f<1){lab='Sugere pré-renal';st='ok'}else if(f>3){lab='Compatível com NTA';st='warn'}else lab='Indeterminado';note='Diurético eleva a FENa: preferir FEureia.'}
  if(s==='Ur'){if(f<=35){lab='Sugere pré-renal';st='ok'}else if(f>50){lab='Compatível com NTA';st='warn'}else lab='Indeterminado';note='Útil em uso de diurético.'}
  out(st,fmtCut(f,s==='Na'?[1,[3]]:s==='Ur'?[[35],[50]]:[],0,2),'%',lab,note)},
 how:()=>`<p><code>FE = (U × Pcr) ÷ (P × Ucr) × 100</code></p>${table(['Índice','Pré-renal','NTA'],[['FENa','&lt; 1%','&gt; 3%'],['FEureia','≤ 35%','&gt; 50%']])}<p>FENa: estudo em LRA na fase oligúrica (Espinel 1976).</p><p>FEureia: no estudo, ≤ 35% foi mais útil que a FENa em quem usava diurético (Carvounis 2002).</p><p>FENa &lt; 1% também ocorre em cirrose, IC, contraste, GN e sepse.</p>`},

{id:'ttkg',cat:'Nefrologia',name:'TTKG',sub:'Causa renal de hipo ou hipercalemia',
 src:'Ethier et al., Am J Kidney Dis 1990, Choi & Ziyadeh 2008, Halperin, Afr J Nephrol 2017',
 form:()=>`<div class="form">${field('tku','K⁺ urinário (mEq/L)','40')}${field('tkp','K⁺ plasmático (mEq/L)','6.2')}${field('tkuo','Osm urinária (mOsm/kg)','450')}${field('tkpo','Osm plasmática (mOsm/kg)','290')}${field('tkna','Na⁺ urinário (mEq/L)','60')}</div>`,
 calc(){const uk=num('tku'),pk=num('tkp'),uo=num('tkuo'),po=num('tkpo'),una=num('tkna');
  if(!(uk>0&&pk>0&&uo>0&&po>0))return falta();
  const t=r9(uk*po/(pk*uo));const inval=uo<po||(una>0&&una<=25);
  let lab='',st='acc';if(pk>5){lab=t<6?'Baixo para hipercalemia':t<10?'Indeterminado':'Resposta renal adequada';st=t<6?'warn':t<10?'acc':'ok'}else if(pk<3.5){lab=t>3?'Perda renal de K':'Perda extrarrenal provável';st=t>3?'warn':'ok'}else lab='K⁺ plasmático normal'
  out(inval?'warn':st,fmtCut(t,pk>5?[6,10]:pk<3.5?[[3]]:[]),'',inval?'Inválido':lab,inval?'Válido só com Osm urinária igual ou maior que a plasmática e Na urinário &gt; 25 mEq/L.':'TTKG normal ≈ 8 a 9 em dieta habitual.')},
 how:()=>`<p><code>TTKG = (K urina × Osm plasma) ÷ (K plasma × Osm urina)</code></p>${table(['Situação','Esperado'],[['Hipercalemia','≥ 10. Abaixo de 6 sugere falta de aldosterona ou resistência a ela'],['Hipocalemia','&lt; 2,5. Acima de 3 sugere perda renal']])}<p>Na hipercalemia, de 6 a 10 não separa bem as causas (Choi 2008).</p><p>Na hipocalemia por falta de potássio na dieta, nenhum voluntário passou de 3 (Ethier 1990). Choi 2008 já aponta perda renal acima de 2.</p><p><b>Em desuso:</b> Halperin, um dos criadores, deixou de usar o TTKG em 2017, porque a reabsorção de ureia invalida o cálculo. Ele indica a relação K⁺/creatinina na urina isolada (mmol/mmol): &lt; 1,5 é a resposta esperada na hipocalemia de causa não renal e &gt; 20 na hipercalemia.</p>`},

{id:'lus',cat:'Terapia intensiva',name:'LUS (escore de ultrassom pulmonar)',sub:'Perda de aeração pulmonar e risco no desmame',
 src:'Bouhemad et al., Am J Respir Crit Care Med 2011; Soummer et al., Crit Care Med 2012;40(7):2064-72; consenso internacional de ultrassom pulmonar (Volpicelli et al., Intensive Care Med 2026); ESICM/ESPNIC 2025',
 form:()=>`<p class="note">Em cada região, vale o pior padrão entre os espaços intercostais. 0 = aeração normal. 1 = linhas B múltiplas e separadas. 2 = linhas B coalescentes. 3 = consolidação.</p>${LUS_G.map(([k,n])=>`<fieldset class="mrcg"><legend>${n}</legend>${['d','e'].map(l=>`<div class="mrow"><label><span class="vh">${n} </span>${l==='d'?'Direito':'Esquerdo'}</label><div class="seg g4" id="ls${k}${l}">${[0,1,2,3].map(v=>`<button type="button" data-v="${v}" aria-pressed="false">${v}</button>`).join('')}</div></div>`).join('')}</fieldset>`).join('')}${segd('lsm','Momento da medida',[['o','Outro'],['t','Fim do TRE de 60 min bem-sucedido']],0)}`,
 calc(){const g=l=>LUS_G.map(([k])=>parseInt(segVal('ls'+k+l))),d=g('d'),e=g('e');if(d.concat(e).some(isNaN))return falta();
  const sd=d.reduce((a,x)=>a+x,0),se=e.reduce((a,x)=>a+x,0),t=sd+se,rows=[['Hemitórax direito',sd+' / 18'],['Hemitórax esquerdo',se+' / 18']];
  if(segVal('lsm')!=='t')return out('acc',t,'/ 36','LUS '+t,'Maior escore, maior perda de aeração.',rows);
  const r=t<13?['ok','Baixo risco de desconforto pós-extubação','9%','0,20']:t<=17?['warn','Faixa inconclusiva','32%','0,91']:['bad','Alto risco de desconforto pós-extubação','85%','11,8'];
  out(r[0],t,'/ 36',r[1],`Desconforto pós-extubação no estudo: ${r[2]} (razão de verossimilhança ${r[3]}).`,rows)},
 how:()=>`${table(['Pontos','Padrão','Aeração'],[['0','Deslizamento pleural com linhas A, ou menos de 2 linhas B isoladas','Normal'],['1','Linhas B múltiplas e bem definidas','Perda moderada'],['2','Linhas B múltiplas e coalescentes','Perda grave'],['3','Consolidação: padrão de tecido com broncograma aéreo dinâmico','Perda completa']])}<p>6 regiões por lado: anterior, lateral e posterior, separadas pelo esterno e pelas linhas axilares anterior e posterior, cada uma dividida em superior e inferior.</p><p>Em cada região, vale o pior padrão. Soma de 0 a 36.</p><p>Maior escore, maior perda de aeração.</p><p>Consensos de 2025 e 2026: até 2 linhas B ainda é padrão 0.</p><p>Alternativa para separar 1 de 2 no adulto: linhas B em até 50% da pleura visível = 1, em mais de 50% = 2, separadas ou coalescentes.</p><p>Serve para acompanhar a aeração ao longo do tempo, não para diagnóstico (consenso 2026).</p>${table(['LUS no fim do TRE','Desconforto pós-extubação','Razão de verossimilhança'],[['&lt; 13','9%','0,20'],['13 a 17','32%','0,91'],['&gt; 17','85%','11,8']])}<p>Desconforto pós-extubação: reintubação ou VNI de resgate em até 48 h.</p><p>Vale só para quem passou no TRE de 60 min. Estudo de 100 pacientes em 2 UTIs, sem validação prospectiva.</p><p>O melhor corte para prever falha do desmame ainda não está definido. Integrar com a clínica (consenso 2026).</p>`},
{id:'sofa',cat:'Terapia intensiva',name:'SOFA',sub:'Disfunção orgânica e critério de sepse',
 src:'Vincent et al., Intensive Care Med 1996; Singer et al., JAMA 2016 (Sepsis-3, Tabela 1)',
 form:()=>`<div class="stack">
  ${sel('so1','Respiratório: PaO₂/FiO₂',[['0','≥ 400'],['1','&lt; 400'],['2','&lt; 300'],['3','&lt; 200 com suporte ventilatório'],['4','&lt; 100 com suporte ventilatório']],2)}
  ${sel('so2','Coagulação: plaquetas (×10³/µL)',[['0','≥ 150'],['1','&lt; 150'],['2','&lt; 100'],['3','&lt; 50'],['4','&lt; 20']],1)}
  ${sel('so3','Fígado: bilirrubina (mg/dL)',[['0','&lt; 1,2'],['1','1,2 a 1,9'],['2','2,0 a 5,9'],['3','6,0 a 11,9'],['4','&gt; 12,0']])}
  ${sel('so4','Cardiovascular',[['0','PAM ≥ 70'],['1','PAM &lt; 70'],['2','Dopamina &lt; 5 ou dobutamina (qualquer dose)'],['3','Dopamina 5,1 a 15 ou noradrenalina/adrenalina ≤ 0,1'],['4','Dopamina &gt; 15 ou noradrenalina/adrenalina &gt; 0,1']],3)}
  ${sel('so5','SNC: Glasgow',[['0','15'],['1','13 a 14'],['2','10 a 12'],['3','6 a 9'],['4','&lt; 6']])}
  ${sel('so6','Renal: creatinina ou diurese',[['0','Cr &lt; 1,2'],['1','Cr 1,2 a 1,9'],['2','Cr 2,0 a 3,4'],['3','Cr 3,5 a 4,9 ou diurese &lt; 500 mL/dia'],['4','Cr &gt; 5,0 ou diurese &lt; 200 mL/dia']],1)}</div>`,
 calc(){const t=sumSel(['so1','so2','so3','so4','so5','so6']);
  out(t>=2?'bad':'ok',t,'/ 24','SOFA','Sepse = infecção + aumento agudo ≥ 2 pontos do SOFA basal.')},
 how:()=>`<p>Seis sistemas, 0 a 4 pontos cada. Vasopressores em µg/kg/min por ≥ 1 h.</p><p><b>Sepse (Sepsis-3):</b> aumento ≥ 2 pontos. Basal presumido 0 sem disfunção prévia.</p>`},

{id:'light',cat:'Pneumologia',name:'Critérios de Light',sub:'Exsudato ou transudato no derrame pleural',
 src:'Light et al., Ann Intern Med 1972; versão com 2/3 do limite superior da LDH: Light, N Engl J Med 2002; ERS 2024 (derrame pleural benigno)',
 form:()=>`<div class="form">${field('lpp','Proteína pleural (g/dL)','3.8')}${field('lps','Proteína sérica (g/dL)','6.5')}${field('llp','LDH pleural (U/L)','260')}${field('lls','LDH sérica (U/L)','220')}${field('lln','LSN da LDH sérica (U/L)','240')}</div>`,
 calc(){const pp=num('lpp'),ps=num('lps'),lp=num('llp'),ls=num('lls'),ln=num('lln');
  if(!(pp>0&&ps>0&&lp>0&&ls>0))return falta();
  const p1=r9(pp/ps),p2=r9(lp/ls),c1=p1>.5,c2=p2>.6,c3=ln>0&&r9(3*lp)>r9(2*ln),ex=c1||c2||c3;
  out(ex?'warn':'ok',ex?'Exsudato':'Transudato','',(c1+c2+c3)+' de 3 critérios','Basta 1 critério para exsudato.',[['Proteína P/S',fmtCut(p1,[[.5]],0,2)+(c1?' &gt; 0,5':'')],['LDH P/S',fmtCut(p2,[[.6]],0,2)+(c2?' &gt; 0,6':'')],['LDH &gt; 2/3 LSN',ln>0?(c3?'sim':'não'):'-']])},
 how:()=>`<p>Exsudato se ≥ 1:</p>${table(['Critério','Corte'],[['Proteína pleural/sérica','&gt; 0,5'],['LDH pleural/sérica','&gt; 0,6'],['LDH pleural','&gt; 2/3 do LSN sérico']])}<p>No artigo original de 1972, o critério da LDH pleural era &gt; 200 UI (limite superior sérico do laboratório: 300 UI). A versão atual usa 2/3 do limite superior da LDH sérica de cada laboratório.</p><p>Em uso de diurético, pode classificar transudatos como exsudato.</p><p><b>ERS 2024:</b> sensibilidade de 98% e especificidade de 72%. Cerca de 25% dos transudatos são classificados como exsudato.</p><p>Se a suspeita é insuficiência cardíaca ou cirrose e o resultado é exsudato: albumina sérica − pleural &gt; 1,2 g/dL reclassifica como transudato.</p>`},

{id:'psi',cat:'Pneumologia',name:'PSI / PORT',sub:'Mortalidade e local de tratamento da PAC',
 src:'Fine et al., NEJM 1997; ATS/IDSA 2019',
 form:()=>`<div class="form">${field('psa','Idade (anos)','72')}${seg('pss',[['M','Masculino'],['F','Feminino']])}</div>
  <fieldset><legend>Comorbidades</legend>${chkw('ps1','Residente em instituição de longa permanência',10)}${chkw('ps2','Neoplasia',30)}${chkw('ps3','Doença hepática',20)}${chkw('ps4','Insuficiência cardíaca',10,1)}${chkw('ps5','Doença cerebrovascular',10)}${chkw('ps6','Doença renal',10)}</fieldset>
  <fieldset><legend>Exame físico</legend>${chkw('ps7','Alteração do estado mental',20)}${chkw('ps8','FR ≥ 30 irpm',20,1)}${chkw('ps9','PAS &lt; 90 mmHg',20)}${chkw('ps10','T &lt; 35 °C ou ≥ 40 °C',15)}${chkw('ps11','FC ≥ 125 bpm',10)}</fieldset>
  <fieldset><legend>Exames</legend>${chkw('ps12','pH &lt; 7,35',30)}${chkw('ps13','BUN ≥ 30 mg/dL (ureia ≥ 64)',20)}${chkw('ps14','Na &lt; 130',20)}${chkw('ps15','Glicose ≥ 250',10)}${chkw('ps16','Hematócrito &lt; 30%',10)}${chkw('ps17','PaO₂ &lt; 60 mmHg',10)}${chkw('ps18','Derrame pleural',10)}</fieldset>`,
 calc(){const a=num('psa');if(!(a>0))return falta();
  const ids=Array.from({length:18},(_,i)=>'ps'+(i+1));const t=a-(segVal('pss')==='F'?10:0)+wsum(ids);
  const c=(a<=50&&wsum(ids.slice(1,11))===0)?['I','0,1%','ok']:t<=70?['II','0,6%','ok']:t<=90?['III','0,9%','warn']:t<=130?['IV','9,3%','bad']:['V','27,0%','bad'];
  out(c[2],t,'pontos','Classe '+c[0],`Mortalidade em 30 dias ${c[1]}.`)},
 how:()=>`<p>Idade em anos (mulher − 10) + pontos dos itens.</p>${table(['Classe','Pontos','Mortalidade 30 d'],[['I','≤ 50 anos, sem neoplasia, doença hepática, cardíaca, cerebrovascular ou renal e sem alteração no exame físico','0,1%'],['II','≤ 70','0,6%'],['III','71 a 90','0,9%'],['IV','91 a 130','9,3%'],['V','&gt; 130','27,0%']])}<p>BUN = ureia ÷ 2,14.</p><p><b>ATS/IDSA 2019:</b> prefere o PSI ao CURB-65 para decidir internação, junto com o julgamento clínico. Pode subestimar a gravidade em jovens. A atualização de 2025 da ATS não tratou deste ponto.</p>`},

{id:'fib4',cat:'Hepatologia',name:'FIB-4',sub:'Fibrose hepática avançada sem biópsia',
 src:'Sterling et al., Hepatology 2006 (fórmula), Shah et al., Clin Gastroenterol Hepatol 2009 (cortes na esteatose), McPherson et al., Am J Gastroenterol 2017 (≥ 65 anos); EASL-EASD-EASO 2024 (conduta)',
 form:()=>`<div class="form">${field('fba','Idade (anos)','56')}${field('fbs','TGO/AST (U/L)','48')}${field('fbl','TGP/ALT (U/L)','40')}${field('fbp','Plaquetas (×10³/µL)','180')}</div>`,
 calc(){const a=num('fba'),s=num('fbs'),l=num('fbl'),p=num('fbp');if(!(a>0&&s>0&&l>0&&p>0))return falta();
  const f=r9(a*s/(p*Math.sqrt(l))),lo=a>65?2:1.3;
  const g=f<lo?['Baixo risco','ok','Reavaliar em 1 a 3 anos.']:f>2.67?['Alto risco','bad','Encaminhar à hepatologia.']:['Indeterminado','warn','Elastografia, ou tratar comorbidades e repetir em até 1 ano.'];
  out(g[1],fmtCut(f,[lo,[2.67]],0,2),'',g[0],`${g[2]} Corte inferior ${String(lo).replace('.',',')}${a>65?' (&gt; 65 anos)':''}. Corte superior 2,67.`)},
 how:()=>`<p><code>FIB-4 = idade × TGO ÷ (plaquetas × √TGP)</code></p>${table(['FIB-4','Até 65 anos','&gt; 65 anos'],[['Baixo','&lt; 1,30','&lt; 2,00'],['Indeterminado','1,30 a 2,67','2,00 a 2,67'],['Alto','&gt; 2,67','&gt; 2,67']])}<p>Cortes para fibrose avançada na doença hepática esteatótica: ≤ 1,30 com VPN de 90% e ≥ 2,67 com VPP de 80% (Shah 2009).</p><p>McPherson 2017 propõe corte inferior de 2,0 a partir dos 65 anos. Aqui ele vale acima de 65: aos 65 exatos fica 1,30, que perde menos casos.</p><p>Estudo original, em coinfecção HIV/HCV: &lt; 1,45 e &gt; 3,25 (Sterling 2006).</p><p><b>EASL 2024 (doença esteatótica):</b></p><p>Baixo: repetir o FIB-4 em 1 a 3 anos.</p><p>Indeterminado: elastografia de imediato, ou tratar comorbidades e repetir em até 1 ano. Se seguir ≥ 1,3, elastografia. Com ≥ 8,0 kPa, hepatologia.</p><p>Alto: hepatologia.</p><p>Impreciso antes dos 35 anos, no idoso e no diabetes tipo 2.</p>`},

{id:'ranson',cat:'Gastroenterologia',name:'Ranson',sub:'Gravidade da pancreatite aguda em 48 h',
 src:'Ranson et al., Surg Gynecol Obstet 1974; Ranson, Ann Surg 1979; IAP 2025 (pancreatite aguda)',
 form:()=>`<fieldset><legend>Admissão</legend>${chk('ra1','Idade &gt; 55 anos',1)}${chk('ra2','Leucócitos &gt; 16.000',1)}${chk('ra3','Glicose &gt; 200 mg/dL')}${chk('ra4','LDH &gt; 350 U/L')}${chk('ra5','TGO/AST &gt; 250 U/L')}</fieldset>
  <fieldset><legend>Em 48 h</legend>${chk('ra6','Queda do hematócrito &gt; 10 pontos')}${chk('ra7','Aumento do BUN &gt; 5 mg/dL')}${chk('ra8','Cálcio &lt; 8 mg/dL')}${chk('ra9','PaO₂ &lt; 60 mmHg')}${chk('ra10','Déficit de base &gt; 4 mEq/L')}${chk('ra11','Sequestro de líquido &gt; 6 L')}</fieldset>`,
 calc(){const t=pts(Array.from({length:11},(_,i)=>'ra'+(i+1)));
  out(t>=3?'bad':'ok',t,'/ 11',t>=3?'Pancreatite grave':'Pancreatite leve','O escore só se completa em 48 h.')},
 how:()=>`${table(['Ranson','Classificação'],[['0 a 2','Leve'],['≥ 3','Grave']])}<p>Versão não biliar.</p><p>No original, a TGO/AST está em unidades Sigma-Frankel/100 mL; aqui, em U/L.</p><p>Para pancreatite biliar, Ranson (1979) propôs outros cortes: idade &gt; 70, leucócitos &gt; 18.000, glicose &gt; 220, LDH &gt; 400, TGO/AST &gt; 500 (Sigma-Frankel), queda do hematócrito &gt; 10, aumento do BUN &gt; 2, cálcio &lt; 8, déficit de base &gt; 5 e sequestro &gt; 4 L, sem PaO₂.</p><p><b>IAP 2025:</b> para prever pancreatite grave, recomenda SIRS na admissão e SIRS persistente em 48 h do início da dor, sozinha ou com PCR ou IL-6 altas.</p>`},

{id:'bisap',cat:'Gastroenterologia',name:'BISAP',sub:'Mortalidade na pancreatite aguda em 24 h',
 src:'Wu et al., Gut 2008; IAP 2025 (pancreatite aguda)',
 form:()=>`<fieldset><legend>Critérios</legend>${chk('bs1','BUN &gt; 25 mg/dL (ureia &gt; 53)')}${chk('bs2',nt('I: alteração do estado mental','Desorientação, letargia, sonolência, estupor ou coma'))}${chk('bs3',nt('SIRS (≥ 2 critérios)','T &lt; 36 ou &gt; 38 °C, FR &gt; 20 ou PaCO₂ &lt; 32, FC &gt; 90, leucócitos &lt; 4.000 ou &gt; 12.000 ou &gt; 10% bastões'),1)}${chk('bs4','A: idade &gt; 60 anos',1)}${chk('bs5','P: derrame pleural (radiografia ou TC)')}</fieldset>`,
 calc(){const t=pts(['bs1','bs2','bs3','bs4','bs5']);out(t>=3?'bad':'ok',t,'/ 5',t>=3?'Alto risco':'Baixo risco',t>=3?'No estudo original, mortalidade de 5% a 20%.':t===2?'No estudo original, mortalidade de cerca de 2%.':'No estudo original, mortalidade abaixo de 1%.')},
 how:()=>`<p>1 ponto por critério, nas primeiras 24 h.</p>${table(['BISAP','Mortalidade (Wu 2008)'],[['0 a 1','&lt; 1%'],['2','Cerca de 2%'],['3 a 5','5% a 20%']])}<p>Mortalidade sobe de forma acentuada a partir de 3 pontos.</p><p><b>IAP 2025:</b> para prever pancreatite grave, recomenda SIRS na admissão e SIRS persistente em 48 h do início da dor, sozinha ou com PCR ou IL-6 altas.</p>`},

{id:'marshall',cat:'Gastroenterologia',name:'Marshall modificado',sub:'Falência orgânica na pancreatite aguda (Atlanta 2012)',
 src:'Marshall et al., Crit Care Med 1995; Banks et al., Gut 2013 (classificação de Atlanta revisada)',
 form:()=>`${segd('mscv','Cardiovascular (sem inotrópico)',[['0','PAS &gt; 90 mmHg'],['1','PAS &lt; 90, responde a volume'],['2','PAS &lt; 90, não responde a volume'],['3','PAS &lt; 90 e pH &lt; 7,3'],['4','PAS &lt; 90 e pH &lt; 7,2']])}<div class="form">${field('msp','PaO₂ (mmHg)','')}${field('msf','FiO₂ (%)','')}${field('msc','Creatinina (mg/dL)','')}</div>`,
 calc(){const p=num('msp'),f=num('msf'),c=num('msc'),cv=+segVal('mscv');if(!(p>0&&f>0&&c>0))return falta();
  if(p>f/100*713)return out('neu','','','Valores incoerentes','PaO₂ acima do possível para essa FiO₂. Confira os valores.');
  const r=r9(p/(f/100)),sr=r>400?0:r>300?1:r>200?2:r>101?3:4,sc=c<1.4?0:c<1.9?1:c<=3.6?2:c<=4.9?3:4;
  const S=[['Respiratório',sr,'respiratória'],['Renal',sc,'renal'],['Cardiovascular',cv,'cardiovascular']],fo=S.filter(s=>s[1]>=2).map(s=>s[2]);
  const rows=[['PaO₂/FiO₂',fmtCut(r,[[400],[300],[200],[101]],0,0)],...S.map(s=>[s[0],s[1]])];
  out(fo.length?'bad':'ok',fo.length,fo.length===1?'sistema':'sistemas',fo.length?'Falência orgânica':'Sem falência orgânica',fo.length?`Falência ${fo.join(', ')}. Persistente se durar mais de 48 h.`:'Nenhum sistema com 2 pontos ou mais.',rows)},
 how:()=>`${table(['Pontos','PaO₂/FiO₂','Creatinina (mg/dL)'],[['0','&gt; 400','&lt; 1,4'],['1','301 a 400','1,4 a 1,8'],['2','201 a 300','1,9 a 3,6'],['3','101 a 200','3,6 a 4,9'],['4','≤ 101','&gt; 4,9']])}<p>Falência orgânica: 2 pontos ou mais em qualquer sistema.</p><p>Creatinina de 3,6 aparece em duas faixas na fonte: conta 2 pontos.</p><p>Na doença renal crônica, pontuar pela piora em relação à creatinina basal.</p><p>FiO₂ sem ventilação mecânica: ar ambiente 21%, 2 L/min 25%, 4 L/min 30%, 6 a 8 L/min 40%, 9 a 10 L/min 50%.</p><p><b>Atlanta 2012:</b> leve sem falência orgânica nem complicações.</p><p>Moderadamente grave com falência transitória (&lt; 48 h) ou complicações locais ou sistêmicas.</p><p>Grave com falência persistente (&gt; 48 h).</p>`},

{id:'katz',cat:'Geriatria',name:'Índice de Katz',sub:'Independência nas atividades básicas',
 src:'Katz et al., JAMA 1963; versão brasileira: Lino et al., Cad Saúde Pública 2008',
 form:()=>`<fieldset><legend>Independente em</legend>${chk0('kz1','Tomar banho (ajuda só para lavar uma parte do corpo)')}${chk0('kz2','Vestir-se (ajuda só para amarrar os sapatos)')}${chk0('kz3','Uso do vaso sanitário (vai, limpa-se e ajeita as roupas)')}${chk0('kz4','Transferência da cama e da cadeira (pode usar bengala ou andador)')}${chk0('kz5','Continência (controla toda a micção e a evacuação)')}${chk0('kz6','Alimentação (ajuda só para cortar carne ou passar manteiga)')}</fieldset>`,
 calc(){const N=['banho','vestir-se','vaso sanitário','transferência','continência','alimentação'],d=N.filter((_,i)=>!$('kz'+(i+1)).checked);
  out(d.length===0?'ok':d.length===6?'bad':'warn',d.length,'/ 6',d.length===0?'Independente nas 6 funções':`Dependente em ${d.length} de 6`,d.length?`Dependente em: ${d.join(', ')}.`:'Comparar com avaliação basal.')},
 how:()=>`<p>Marque só o que a pessoa faz sem ajuda. Ajuda inclui supervisão, orientação ou auxílio pessoal.</p><p>Vale o que a pessoa faz, não o que seria capaz de fazer. Quem se recusa a fazer conta como dependente.</p><p>Resultado: número de funções dependentes, de 0 (independente em todas) a 6 (dependente em todas).</p>`},

{id:'lawton',cat:'Geriatria',name:'Escala de Lawton e Brody',sub:'Independência nas atividades instrumentais',
 src:'Lawton & Brody, Gerontologist 1969, versão do Ministério da Saúde (Cadernos de Atenção Básica nº 19, 2006)',
 form:()=>`<p class="note">Pergunte se a pessoa consegue fazer cada atividade.</p><div class="stack">${LAWTON.map((q,k)=>sel('lw'+(k+1),`${k+1}. ${q[0]}`,[['3','Sem ajuda'],['2','Com ajuda parcial'],['1','Não consegue']])).join('')}</div>`,
 calc(){const v=LAWTON.map((_,k)=>+$('lw'+(k+1)).value),t=v.reduce((a,b)=>a+b,0),dep=LAWTON.filter((_,k)=>v[k]<3).map(q=>q[1]);
  if(!dep.length)return out('ok',t,'/ 27','Independente nas AIVD','Comparar com avaliações anteriores.');
  out(v.includes(1)?'bad':'warn',t,'/ 27',`Dependente em ${dep.length} de 9`,`Precisa de ajuda ou não consegue: ${dep.join(', ')}.`)},
 how:()=>`${table(['Resposta','Pontos'],[['Sem ajuda','3'],['Com ajuda parcial','2'],['Não consegue','1']])}<p>Total de 9 a 27. 27: independente nas atividades instrumentais. A literatura usa cortes diferentes para dependência parcial e total. Acompanhar a evolução e quais atividades foram perdidas.</p><p>Itens domésticos (refeições, arrumar a casa, lavar roupa, reparos) podem ser adaptados aos hábitos da pessoa, por exemplo subir escadas ou cuidar do jardim.</p>`},

{id:'tug',cat:'Geriatria',name:'Timed Up and Go (TUG)',sub:'Mobilidade e risco de quedas no idoso',
 src:'Podsiadlo & Richardson, J Am Geriatr Soc 1991, CDC STEADI; World Falls Guidelines 2022',
 form:()=>{if(TUG){clearInterval(TUG.i);TUG=null}return `<p class="note">Levantar da cadeira com braços, andar 3 m em ritmo habitual, virar, voltar e sentar. Calçado e auxílio de marcha habituais.</p><div class="btns one"><button type="button" class="primary" id="tugb">Iniciar cronômetro</button></div><div class="form">${field('tugs','Tempo (s)')}</div>`},
 calc(){const t=num('tugs');if(!(t>0))return falta();
  const m=t<10?'Mobilidade normal.':t<20?'Boa mobilidade: sai sozinho, sem auxílio de marcha.':t<30?'Mobilidade limitada: não sai sozinho, precisa de auxílio de marcha.':'Mobilidade muito limitada.';
  out(t<12?'ok':t<20?'warn':'bad',fmtCut(t,[10,12,20,30]),'s',t>=12?'Risco de quedas':'Abaixo do corte de quedas',m)},
 how:()=>`${table(['Tempo','Mobilidade'],[['&lt; 10 s','Normal'],['10 a 19 s','Boa, sai sozinho sem auxílio de marcha'],['20 a 29 s','Limitada, não sai sozinho, precisa de auxílio'],['≥ 30 s','Muito limitada']])}<p><b>Quedas:</b> ≥ 12 s indica risco de quedas no idoso (CDC STEADI). Outros estudos usam cortes de 13,5 a 14 s.</p><p>Observar marcha lenta, perda de equilíbrio, passos curtos, pouco balanço dos braços, apoio em paredes, arrastar os pés e giro em bloco.</p><p><b>World Falls Guidelines 2022:</b> preferir a velocidade de marcha. O TUG é alternativa, com corte &gt; 15 s e evidência menos consistente.</p>`},

{id:'barthel',cat:'Geriatria',name:'Índice de Barthel',sub:'Grau de dependência funcional',
 src:'Mahoney & Barthel 1965; validação brasileira: Minosso et al., Acta Paul Enferm 2010; classificação: Serviço Andaluz de Saúde',
 form:()=>`<div class="stack">
  ${sel('bt1','Alimentação',[['10','Independente'],['5','Ajuda para cortar, passar manteiga'],['0','Dependente']])}
  ${sel('bt2','Banho',[['5','Independente'],['0','Dependente']],1)}
  ${sel('bt3','Vestir-se',[['10','Independente'],['5','Ajuda, faz metade'],['0','Dependente']],1)}
  ${sel('bt4','Higiene pessoal',[['5','Independente'],['0','Dependente']])}
  ${sel('bt5','Evacuação',[['10','Continente'],['5','Acidente ocasional'],['0','Incontinente']])}
  ${sel('bt6','Micção',[['10','Continente'],['5','Acidente ocasional'],['0','Incontinente']],1)}
  ${sel('bt7','Uso do vaso sanitário',[['10','Independente'],['5','Ajuda no equilíbrio ou para se limpar'],['0','Dependente']],1)}
  ${sel('bt8','Transferência cama/cadeira',[['15','Independente'],['10','Mínima ajuda'],['5','Grande ajuda'],['0','Dependente']],1)}
  ${sel('bt9','Deambulação',[['15','Anda 50 m sem ajuda (pode usar bengala ou andador)'],['10','Anda 50 m com ajuda ou supervisão'],['5','Cadeira de rodas sozinho'],['0','Dependente']],1)}
  ${sel('bt10','Escadas',[['10','Independente'],['5','Ajuda ou supervisão'],['0','Dependente']],2)}</div>`,
 calc(){const t=sumSel(Array.from({length:10},(_,i)=>'bt'+(i+1)));
  const g=t===100?['Independente','ok']:t>=91?['Dependência leve','ok']:t>=61?['Dependência moderada','warn']:t>=21?['Dependência grave','bad']:['Dependência total','bad'];
  out(g[1],t,'/ 100',g[0],'')},
 how:()=>`${table(['Barthel','Dependência'],[['100','Independente'],['91 a 99','Leve'],['61 a 90','Moderada'],['21 a 60','Grave'],['0 a 20','Total']])}`},

{id:'news2',cat:'Terapia intensiva',name:'NEWS2',sub:'Alerta precoce de deterioração',
 src:'Royal College of Physicians, NEWS2, 2017 (Charts 1, 2 e 4)',
 form:()=>`<div class="form">${field('nfr','FR (irpm)','')}${field('nsp','SpO₂ (%)','')}
  <div class="full"><label>Escala de SpO₂</label><div class="seg" id="nesc"><button type="button" data-v="1" aria-pressed="false">Escala 1 (padrão)</button><button type="button" data-v="2" aria-pressed="false">Escala 2 (alvo 88 a 92%)</button></div></div>
  <div class="full"><label>Oxigênio</label><div class="seg" id="no2"><button type="button" data-v="0" aria-pressed="false">Ar ambiente</button><button type="button" data-v="1" aria-pressed="false">O₂ suplementar</button></div></div>
  ${field('npa','PAS (mmHg)','')}${field('nfc','FC (bpm)','')}${field('nt','Temperatura (°C)','')}
  <div class="full"><label>Consciência</label><div class="seg" id="ncon"><button type="button" data-v="A" aria-pressed="false">Alerta</button><button type="button" data-v="C" aria-pressed="false">Confusão nova, V, P ou U</button></div></div></div>`,
 calc(){const fr=num('nfr'),sp=num('nsp'),pa=num('npa'),fc=num('nfc'),t=num('nt'),esc=segVal('nesc'),o2=segVal('no2')==='1',con=segVal('ncon');
  if([fr,sp,pa,fc,t].some(x=>isNaN(x)))return falta();
  const pfr=fr<=8?3:fr<=11?1:fr<=20?0:fr<=24?2:3;
  let psp;if(esc==='1')psp=sp>=96?0:sp>=94?1:sp>=92?2:3;
  else psp=sp<=83?3:sp<=85?2:sp<=87?1:sp<=92?0:!o2?0:sp<=94?1:sp<=96?2:3;
  const ppa=pa<=90?3:pa<=100?2:pa<=110?1:pa<=219?0:3,pfc=fc<=40?3:fc<=50?1:fc<=90?0:fc<=110?1:fc<=130?2:3;
  const pt=t<=35?3:t<=36?1:t<=38?0:t<=39?1:2,po=o2?2:0,pc=con==='C'?3:0;
  const parts=[pfr,psp,po,ppa,pfc,pc,pt],s=parts.reduce((a,b)=>a+b,0),three=parts.some(x=>x===3);
  const g=s>=7?['Alto','bad','Avaliação de emergência por equipe com competência em cuidados críticos, em geral com transferência para unidade de maior complexidade. Monitorização contínua.']:s>=5?['Médio','warn','Avaliação urgente por médico com competência em paciente agudo, que decide se escala para equipe de cuidados críticos. Monitorizar no mínimo a cada 1 h.']:three?['Baixo-médio','warn','3 pontos em um parâmetro: avaliação médica urgente. Monitorizar no mínimo a cada 1 h.']:s>=1?['Baixo','ok','Avaliação pela enfermagem, que decide se muda a frequência de monitorização ou escala o cuidado. Monitorizar no mínimo a cada 4 a 6 h.']:['Baixo','ok','Monitorizar no mínimo a cada 12 h.'];
  out(g[1],s,'pontos','Risco '+g[0],g[2],[['FR',pfr],['SpO₂',psp],['O₂',po],['PAS',ppa],['FC',pfc],['Consciência',pc],['Temperatura',pt]])},
 how:()=>`${((P,R)=>table(['Pontos',...R.map(r=>r[0])],P.map((p,i)=>[p,...R.map(r=>r[i+1])])))(['3','2','1','0','1','2','3'],[['FR','≤ 8','','9 a 11','12 a 20','','21 a 24','≥ 25'],['SpO₂ esc. 1','≤ 91','92 a 93','94 a 95','≥ 96','','',''],['PAS','≤ 90','91 a 100','101 a 110','111 a 219','','','≥ 220'],['FC','≤ 40','','41 a 50','51 a 90','91 a 110','111 a 130','≥ 131'],['Temp','≤ 35,0','','35,1 a 36,0','36,1 a 38,0','38,1 a 39,0','≥ 39,1','']])}
 <p>O₂ suplementar: +2. Confusão nova, V, P ou U: +3.</p>${table(['NEWS2','Risco','Monitorização mínima'],[['0','Baixo','A cada 12 h'],['1 a 4','Baixo','A cada 4 a 6 h'],['3 em um parâmetro','Baixo-médio','A cada 1 h'],['5 a 6','Médio','A cada 1 h'],['≥ 7','Alto','Contínua']])}<p><b>Escala 2</b> (só com alvo 88 a 92% definido, ex.: DPOC com hipercapnia): 88 a 92% = 0, 86 a 87 = 1, 84 a 85 = 2, ≤ 83 = 3. Em O₂: 93 a 94 = 1, 95 a 96 = 2, ≥ 97 = 3.</p>`},

{id:'blatch',cat:'Gastroenterologia',name:'Glasgow-Blatchford',sub:'Necessidade de intervenção na HDA',
 src:'Blatchford et al., Lancet 2000, ESGE 2026 e ACG 2021 (corte para alta)',
 form:()=>`<div class="form">${field('bur','Ureia (mg/dL)','')}${field('bhb','Hemoglobina (g/dL)','')}${field('bpa','PAS (mmHg)','')}${seg('bsx',SEX)}</div>
  <fieldset><legend>Outros</legend>${chkw('bb1','FC ≥ 100 bpm',1)}${chkw('bb2','Melena',1)}${chkw('bb3','Síncope',2)}${chkw('bb4','Doença hepática',2)}${chkw('bb5','Insuficiência cardíaca',2)}</fieldset>`,
 calc(){const u=num('bur'),hb=num('bhb'),pa=num('bpa'),f=segVal('bsx')==='F';
  if([u,hb,pa].some(isNaN))return falta();
  const um=r9(u/6.006),pu=um<6.5?0:um<8?2:um<10?3:um<25?4:6;
  const ph=f?(hb>=12?0:hb>=10?1:6):(hb>=13?0:hb>=12?1:hb>=10?3:6);
  const pp=pa>=110?0:pa>=100?1:pa>=90?2:3;
  const s=pu+ph+pp+wsum(['bb1','bb2','bb3','bb4','bb5']);
  out(s<=1?'ok':s>=6?'bad':'warn',s,'pontos',s<=1?'Risco muito baixo':s>=6?'Alto risco':'Risco não baixo',s<=1?'≤ 1: pode ter alta com endoscopia ambulatorial (ESGE 2026 e ACG 2021).':s>=6?'≥ 6: risco &gt; 50% de precisar de intervenção.':'Risco de precisar de intervenção não é baixo.',[['Ureia',`${fmt(um,1)} mmol/L: ${pu}`],['Hemoglobina',ph],['PAS',pp]])},
 how:()=>`${table(['Ureia (mmol/L)','Pontos'],[['6,5 a 8,0','2'],['8,0 a 10,0','3'],['10,0 a 24,9','4'],['≥ 25','6']])}<p>Ureia em mg/dL ÷ 6 = mmol/L.</p>${table(['Hb (g/dL)','Homem','Mulher'],[['12,0 a 12,9','1','-'],['10,0 a 11,9','3','1'],['&lt; 10,0','6','6']])}<p>PAS 100 a 109 = 1, 90 a 99 = 2, &lt; 90 = 3. FC ≥ 100 e melena = 1. Síncope, hepatopatia e IC = 2.</p><p>O artigo de 2000 só considerava baixo risco o escore 0.</p><p><b>ESGE 2026, condições para alta com ≤ 1:</b> endoscopia ambulatorial rápida, acesso à emergência e capacidade de reconhecer novo sangramento. O escore não substitui o julgamento clínico.</p><p>Internado: endoscopia em até 24 h, depois da reposição volêmica. Em até 12 h, só se continuar instável.</p>`},

{id:'abcd2',cat:'Neurologia',name:'ABCD²',sub:'Risco de AVC após AIT',
 src:'Johnston et al., Lancet 2007; ESO 2021; AHA/ASA 2026',
 form:()=>`<div class="stack">${sel('ab1','Idade',[['0','&lt; 60 anos'],['1','≥ 60 anos']])}${sel('ab2','PA na avaliação',[['0','&lt; 140/90'],['1','≥ 140/90']])}${sel('ab3','Clínica',[['0','Outros sintomas'],['1','Distúrbio de fala sem fraqueza'],['2','Fraqueza unilateral']])}${sel('ab4','Duração',[['0','&lt; 10 min'],['1','10 a 59 min'],['2','≥ 60 min']])}${sel('ab5','Diabetes',[['0','Não'],['1','Sim']])}</div>`,
 calc(){const t=sumSel(['ab1','ab2','ab3','ab4','ab5']);const g=t<=3?['Baixo','ok','1,0%']:t<=5?['Moderado','warn','4,1%']:['Alto','bad','8,1%'];out(g[1],t,'/ 7','Risco '+g[0],`Risco de AVC em 2 dias: ${g[2]}.`+(t>=4?' AIT não cardioembólico: AAS + clopidogrel nas primeiras 24 h, por 21 dias (AHA/ASA 2026).':''))},
 how:()=>`${table(['ABCD²','AVC em 2 dias'],[['0 a 3','1,0%'],['4 a 5','4,1%'],['6 a 7','8,1%']])}<p><b>ESO 2021:</b> não usar isolado. Escore ≤ 3 pode não identificar AIT de alto risco.</p><p><b>AHA/ASA 2026, ABCD² ≥ 4 e AIT não cardioembólico:</b> AAS + clopidogrel com dose de ataque, iniciar em até 24 h e manter 21 dias. Depois, um só antiagregante.</p>`},

{id:'cchr',cat:'Trauma',name:'Canadian CT Head',sub:'Indicação de TC no TCE leve do adulto',
 src:'Stiell et al., Lancet 2001; ACEP 2023',
 form:()=>`<p class="note">Aplicar se: ≥ 16 anos, Glasgow 13 a 15, trauma &lt; 24 h com perda de consciência, amnésia ou desorientação presenciada. Não usar em quem toma anticoagulante ou antiplaquetário (exceto AAS).</p>
  <fieldset><legend>Alto risco</legend>${chk('cc1','Glasgow &lt; 15 duas horas após o trauma')}${chk('cc2','Suspeita de fratura aberta ou com afundamento')}${chk('cc3','Sinal de fratura de base de crânio')}${chk('cc4','≥ 2 episódios de vômito')}${chk('cc5','Idade ≥ 65 anos')}</fieldset>
  <fieldset><legend>Médio risco</legend>${chk('cc6','Amnésia de eventos antes do impacto &gt; 30 min')}${chk('cc7','Mecanismo perigoso (atropelamento, ejeção do veículo, queda &gt; 0,9 m ou 5 degraus)')}</fieldset>`,
 calc(){const h=pts(['cc1','cc2','cc3','cc4','cc5']),m=pts(['cc6','cc7']);
  out(h?'bad':m?'warn':'ok','','',h?'Alto risco':m?'Médio risco':'Nenhum critério',h?'Risco de intervenção neurocirúrgica.':m?'Risco de lesão cerebral na TC.':'Baixo risco pela regra.')},
 how:()=>`<p>Alto risco: chance de intervenção neurocirúrgica. Médio risco: chance de lesão na TC. Nenhum critério: baixo risco pela regra original.</p><p><b>ACEP 2023:</b> regra preferida para decidir a TC no TCE leve do adulto. Nenhuma regra exclui a TC com segurança em quem usa anticoagulante ou antiplaquetário que não seja o AAS.</p>`},

{id:'nexus',cat:'Trauma',name:'NEXUS',sub:'Dispensa de imagem da coluna cervical',
 src:'Hoffman et al., NEJM 2000; ATLS 11ª ed. (Figura 7-18)',
 form:()=>`<fieldset><legend>Algum presente?</legend>${chk('nx1','Dor à palpação da linha média cervical')}${chk('nx2','Déficit neurológico focal')}${chk('nx3',nt('Alteração do nível de alerta','Glasgow ≤ 14, desorientação, não lembra 3 objetos em 5 min ou resposta lenta ou inadequada'))}${chk('nx4',nt('Intoxicação','História recente de uso, sinais no exame (hálito alcoólico, fala arrastada, ataxia) ou exame toxicológico positivo'))}${chk('nx5','Lesão dolorosa que distrai')}</fieldset>`,
 calc(){const t=pts(['nx1','nx2','nx3','nx4','nx5']);out(t?'warn':'ok','','',t?'NEXUS positivo':'Baixo risco',t?'A regra não classifica como baixo risco de lesão cervical.':'Todos ausentes: baixo risco de lesão cervical pela regra.')},
 how:()=>`<p>Trauma contuso. Todos os 5 critérios ausentes: baixo risco de lesão cervical.</p><p>Cautela em idosos: poucos foram incluídos no estudo original.</p><p>O ATLS 11ª ed. não usa NEXUS nem a regra canadense em crianças e em idosos: os dados são poucos e o desempenho foi variável.</p>`},

{id:'pecarn',cat:'Trauma',name:'PECARN (TCE)',sub:'Indicação de TC no TCE da criança',
 src:'Kuppermann et al., Lancet 2009',
 form:()=>`<div class="full"><label>Idade</label><div class="seg" id="pcage"><button type="button" data-v="0" aria-pressed="false">&lt; 2 anos</button><button type="button" data-v="2" aria-pressed="false">≥ 2 anos</button></div></div>
  <div id="pcw" hidden><fieldset><legend>Alto risco</legend>${chk0('pc1','Glasgow 14')}${chk0('pc2','Alteração do estado mental')}${chk0('pc3','<span class="pa0">Fratura de crânio palpável</span><span class="pa2">Sinais de fratura de base do crânio</span>')}</fieldset>
  <fieldset><legend>Risco intermediário</legend>${chk0('pc4','<span class="pa0">Hematoma de couro cabeludo não frontal</span><span class="pa2">Vômito</span>')}${chk0('pc5','<span class="pa0">Perda de consciência ≥ 5 s</span><span class="pa2">Perda de consciência</span>')}${chk0('pc6',nt('Mecanismo grave','Acidente de veículo com ejeção, morte de outro ocupante ou capotamento, pedestre ou ciclista sem capacete atingido por veículo, objeto de alto impacto na cabeça, <span class="pa0">queda &gt; 0,9&nbsp;m</span><span class="pa2">queda &gt; 1,5&nbsp;m</span>'))}${chk0('pc7','<span class="pa0">Comportamento anormal segundo os pais</span><span class="pa2">Cefaleia intensa</span>')}</fieldset></div>`,
 sync(){const a=segVal('pcage');$('pcw').hidden=!a;$('pcw').querySelectorAll('.pa0').forEach(e=>e.hidden=a!=='0');$('pcw').querySelectorAll('.pa2').forEach(e=>e.hidden=a!=='2')},
 calc(){const h=pts(['pc1','pc2','pc3']),m=pts(['pc4','pc5','pc6','pc7']),u2=segVal('pcage')==='0';
  if(h)return out('bad','','','Alto risco',`Risco de TCE clinicamente importante ${u2?'4,4%':'4,3%'}.`);
  if(m)return out('warn','','','Risco intermediário',`Risco de TCE clinicamente importante 0,9%.`);
  out('ok','','','Muito baixo risco',`Risco de TCE clinicamente importante ${u2?'&lt; 0,02%':'&lt; 0,05%'} na coorte original.`)},
 how:()=>`${table(['Grupo','&lt; 2 anos','≥ 2 anos'],[['Alto','4,4%','4,3%'],['Intermediário','0,9%','0,9%'],['Muito baixo','&lt; 0,02%','&lt; 0,05%']])}<p>Vale para menores de 18 anos com Glasgow 14 ou 15, nas primeiras 24 h do trauma.</p>`},

{id:'rass',cat:'Terapia intensiva',name:'RASS',sub:'Nível de agitação e sedação',
 src:'Sessler et al., Am J Respir Crit Care Med 2002; versão em português: Nassar Jr et al., São Paulo Med J 2008',
 form:()=>withNote(radios('rs','Escolha o nível',[['4','Combativo: violento, perigo para a equipe','+4'],['3','Muito agitado: puxa tubos, agressivo','+3'],['2','Agitado: movimentos sem propósito, briga com ventilador','+2'],['1','Inquieto: ansioso, sem agressividade','+1'],['0','Alerta e calmo','0'],['-1','Sonolento: acorda &gt; 10 s com contato visual à voz','−1'],['-2','Sedação leve: acorda &lt; 10 s à voz','−2'],['-3','Sedação moderada: movimento à voz, sem contato visual','−3'],['-4','Sedação intensa: só responde a estímulo físico','−4'],['-5','Não desperta: sem resposta à voz nem ao estímulo físico','−5']]),'1. Observe 30 s sem falar. Alerta, inquieto ou agitado: 0 a +4. 2. Se não alerta, chame pelo nome e peça para abrir os olhos e olhar para você: −1 a −3, pelo tempo de contato visual. 3. Sem resposta à voz, sacuda o ombro ou esfregue o esterno: −4 ou −5.'),
 calc(){const v=+document.querySelector('input[name="rs"]:checked').value;out(v===0?'ok':Math.abs(v)>=3?'bad':'warn',(v>0?'+':'')+String(v).replace('-','−'),'RASS',v>0?'Agitação':v<0?'Sedação':'Alvo usual',v<=-4?'RASS −4 ou −5: CAM-ICU não aplicável. Reavaliar depois.':'Seguir com CAM-ICU para rastrear delirium.')},
 how:()=>`<p>Escala de +4 a −5. Avaliar antes do CAM-ICU.</p>`},

{id:'camicu',cat:'Terapia intensiva',name:'CAM-ICU',sub:'Delirium na UTI',
 src:'Ely et al., JAMA 2001; validação brasileira: Gusmão-Flores et al., Clinics 2011; fluxograma CAM-ICU (Ely, Vanderbilt University 2002)',
 form:()=>`<div class="full"><label>1. Início agudo ou curso flutuante</label><div class="seg" id="cm1"><button type="button" data-v="1" aria-pressed="false">Sim</button><button type="button" data-v="0" aria-pressed="false">Não</button></div></div>
  <fieldset><legend>2. Teste das letras</legend><p class="note">Leia as letras. Toque em cada erro: não apertar no A ou apertar em outra letra.</p>${errs('cm2',['S','A','V','E','A','H','A','A','R','T'])}</fieldset>
  ${sel('cm3','3. RASS atual',[['4','+4'],['3','+3'],['2','+2'],['1','+1'],['0','0'],['-1','−1'],['-2','−2'],['-3','−3'],['-4','−4'],['-5','−5']],0,0,1)}
  <fieldset><legend>4. Pensamento</legend><p class="note">Toque em cada resposta errada.</p>${errs('cm4',['Pedra flutua na água?','Há peixes no mar?','1 kg pesa mais que 2 kg?','Martelo serve para pregar prego?','Comando: mostrar 2 dedos e repetir com a outra mão'])}</fieldset>`,
 calc(){const f1=segVal('cm1')==='1',e2=errVal('cm2'),r=+$('cm3').value,e4=errVal('cm4');
  if(r<=-4)return out('acc','','','Não avaliável','RASS −4 ou −5: reavaliar quando mais desperto.');
  if(!f1)return out('ok','Negativo','','Sem delirium','Sem início agudo nem curso flutuante.');
  if(isNaN(e2))return falta();
  if(e2<=2)return out('ok','Negativo','','Sem delirium','Desatenção ausente (≤ 2 erros).');
  if(r!==0)return out('bad','Positivo','','Delirium','Características 1 + 2 + 3 (RASS ≠ 0).');
  if(isNaN(e4))return falta();
  out(e4>1?'bad':'ok',e4>1?'Positivo':'Negativo','',e4>1?'Delirium':'Sem delirium',e4>1?'Características 1 + 2 + 4.':'Pensamento organizado (≤ 1 erro).')},
 how:()=>`<p><b>Positivo</b> = 1 + 2 + (3 ou 4).</p><p><b>Letras:</b> ler S A V E A H A A R T. Erro: não apertar no A ou apertar em outra letra. &gt; 2 erros = desatenção.</p><p><b>Pensamento:</b> 4 perguntas (pedra flutua? há peixes no mar? 1 kg pesa mais que 2? martelo prega prego?) + comando dos dedos. &gt; 1 erro = positivo.</p>`},

{id:'braden',cat:'Enfermagem',name:'Escala de Braden',sub:'Risco de lesão por pressão',
 src:'Bergstrom et al. 1987, versão brasileira Paranhos & Santos 1999; diretriz internacional EPUAP/NPIAP/PPPIA (avaliação de risco)',
 form:()=>`<div class="stack">${sel('br1','Percepção sensorial',[['1','Totalmente limitado'],['2','Muito limitado'],['3','Levemente limitado'],['4','Nenhuma limitação']])}${sel('br2','Umidade',[['1','Completamente molhado'],['2','Muito molhado'],['3','Ocasionalmente molhado'],['4','Raramente molhado']])}${sel('br3','Atividade',[['1','Acamado'],['2','Confinado à cadeira'],['3','Anda ocasionalmente'],['4','Anda frequentemente']])}${sel('br4','Mobilidade',[['1','Totalmente imóvel'],['2','Bastante limitado'],['3','Levemente limitado'],['4','Sem limitação']])}${sel('br5','Nutrição',[['1','Muito pobre'],['2','Provavelmente inadequada'],['3','Adequada'],['4','Excelente']])}${sel('br6','Fricção e cisalhamento',[['1','Problema'],['2','Problema potencial'],['3','Sem problema aparente']])}</div>`,
 calc(){const t=sumSel(['br1','br2','br3','br4','br5','br6']);const g=t<=9?['Risco muito alto','bad']:t<=12?['Risco alto','bad']:t<=14?['Risco moderado','warn']:t<=18?['Em risco','warn']:['Sem risco aumentado','ok'];out(g[1],t,'/ 23',g[0],'Quanto menor, maior o risco. Mobilidade ou atividade reduzida já indica risco, mesmo com escore acima do corte.')},
 how:()=>`${table(['Braden','Risco'],[['≤ 9','Muito alto'],['10 a 12','Alto'],['13 a 14','Moderado'],['15 a 16 adulto, 17 a 18 idoso','Em risco']])}<p><b>Diretriz internacional EPUAP, NPIAP e PPPIA:</b> não planejar a prevenção só pelo escore total. Usar os itens alterados. Mobilidade ou atividade reduzida já indica risco, mesmo com escore acima do corte.</p>`},

{id:'morse',cat:'Enfermagem',name:'Escala de Morse',sub:'Risco de queda no adulto internado',
 src:'Morse 1989; versão brasileira: Urbanetto et al., Rev Esc Enferm USP 2013; POP EBSERH HU-UFGD; NICE NG249 2025; World Falls Guidelines 2022',
 form:()=>`<div class="stack">${sel('mo1','Histórico de quedas (3 meses)',[['0','Não'],['25','Sim']])}${sel('mo2','Diagnóstico secundário',[['0','Não'],['15','Sim']])}${sel('mo3','Auxílio na deambulação',[['0','Nenhum, acamado ou com profissional'],['15','Muletas, bengala ou andador'],['30','Apoia-se em móveis ou paredes']])}${sel('mo4','Terapia endovenosa ou acesso venoso salinizado ou heparinizado',[['0','Não'],['20','Sim']])}${sel('mo5','Marcha',[['0','Normal, sem deambulação ou cadeira de rodas'],['10','Fraca'],['20','Comprometida ou cambaleante']])}${sel('mo6','Estado mental',[['0','Orientado e ciente das limitações'],['15','Superestima capacidade ou esquece limitações']])}</div>`,
 calc(){const t=sumSel(['mo1','mo2','mo3','mo4','mo5','mo6']);const g=t>=45?['Risco alto','bad']:t>=25?['Risco médio','warn']:['Risco baixo','ok'];out(g[1],t,'/ 125',g[0],t<45?'Escore baixo não afasta o risco. No idoso internado, avaliar os fatores de risco em todos (NICE 2025).':'')},
 how:()=>`${table(['Morse','Risco'],[['0 a 24','Baixo'],['25 a 44','Médio'],['≥ 45','Alto']])}<p>Não se aplica a quem não pode cair (comatoso, sedado, tetraplégico).</p><p><b>NICE 2025:</b> não usar escore para prever queda. No idoso internado, fazer avaliação completa dos fatores de risco em todos.</p><p><b>World Falls Guidelines 2022:</b> mesma orientação para internados com mais de 65 anos.</p>`},

{id:'padua',cat:'Vascular',name:'Padua',sub:'Risco de TEV no paciente clínico',
 src:'Barbar et al., J Thromb Haemost 2010',
 form:()=>`<fieldset><legend>Fatores</legend>${chkw('pd1','Câncer ativo',3)}${chkw('pd2','TEV prévio',3)}${chkw('pd3','Mobilidade reduzida (leito ≥ 3 dias)',3)}${chkw('pd4','Trombofilia conhecida',3)}${chkw('pd5','Trauma ou cirurgia no último mês',2)}${chkw('pd6','Idade ≥ 70 anos',1)}${chkw('pd7','Insuficiência cardíaca ou respiratória',1)}${chkw('pd8','IAM ou AVC isquêmico',1)}${chkw('pd9','Infecção aguda ou doença reumatológica',1)}${chkw('pd10','Obesidade (IMC ≥ 30)',1)}${chkw('pd11','Terapia hormonal',1)}</fieldset>`,
 calc(){const t=wsum(Array.from({length:11},(_,i)=>'pd'+(i+1)));out(t>=4?'bad':'ok',t,'/ 20',t>=4?'Alto risco':'Baixo risco',t>=4?'No estudo original, TEV em 90 dias de 11,0% sem profilaxia e 2,2% com profilaxia.':'No estudo original, TEV em 90 dias de 0,3%.')},
 how:()=>`<p><b>≥ 4</b> = alto risco de TEV.</p><p>Não avalia risco de sangramento (ver IMPROVE).</p>`},

{id:'caprini',cat:'Vascular',name:'Caprini',sub:'Risco de TEV no paciente cirúrgico',
 src:'Caprini, Dis Mon 2005 (formulário); faixas de risco: Gould et al., Chest 2012 (ACCP, 9ª ed.)',
 form:()=>`${radios('cpa','Idade',[['0','≤ 40 anos'],['1','41 a 60 anos','+1'],['2','61 a 74 anos','+2'],['3','≥ 75 anos','+3']])}
  <fieldset><legend>1 ponto</legend>${['Cirurgia menor planejada','Cirurgia maior há &lt; 1 mês','Edema de MMII atual','Varizes','IMC &gt; 25','IAM','IC há &lt; 1 mês','Sepse há &lt; 1 mês','Doença pulmonar grave ou pneumonia há &lt; 1 mês','DPOC','Paciente clínico acamado','Doença inflamatória intestinal','ACO ou TRH','Gestação ou puerpério','História obstétrica adversa'].map((l,i)=>chkw('k1_'+i,l,1)).join('')}</fieldset>
  <fieldset><legend>2 pontos</legend>${['Cirurgia maior &gt; 45 min','Laparoscopia &gt; 45 min','Artroscopia','Neoplasia (atual ou prévia)','Acamado &gt; 72 h','Imobilização gessada há &lt; 1 mês','Acesso venoso central'].map((l,i)=>chkw('k2_'+i,l,2)).join('')}</fieldset>
  <fieldset><legend>3 pontos</legend>${['TVP/TEP prévia','História familiar de trombose','Fator V de Leiden','Protrombina 20210A','Anticoagulante lúpico','Anticardiolipina','Homocisteína elevada','TIH','Outra trombofilia'].map((l,i)=>chkw('k3_'+i,l,3)).join('')}</fieldset>
  <fieldset><legend>5 pontos</legend>${['AVC há &lt; 1 mês','Artroplastia eletiva de quadril ou joelho','Fratura de quadril, pelve ou perna há &lt; 1 mês','Lesão medular aguda há &lt; 1 mês','Politrauma há &lt; 1 mês'].map((l,i)=>chkw('k5_'+i,l,5)).join('')}</fieldset>`,
 calc(){const ids=[...$('app').querySelectorAll('input[type=checkbox][id^="k"]')].map(i=>i.id);const t=wsum(ids)+ +document.querySelector('input[name="cpa"]:checked').value;
  const g=t===0?['Muito baixo','ok']:t<=2?['Baixo','ok']:t<=4?['Moderado','warn']:['Alto','bad'];out(g[1],t,'pontos','Risco '+g[0],'')},
 how:()=>`${table(['Caprini','Risco (ACCP 2012)','TEV sintomático'],[['0','Muito baixo','0%'],['1 a 2','Baixo','0,7%'],['3 a 4','Moderado','1,0%'],['≥ 5','Alto','1,9%']])}<p>TEV sintomático observado em cirurgia geral, digestiva, urológica, vascular, de mama e de tireoide (ACCP 2012). No artigo de 2005, as faixas eram outras: 0 a 1 baixo, 2 moderado, 3 a 4 alto, ≥ 5 muito alto.</p>`},

{id:'ciwa',cat:'Psiquiatria',name:'CIWA-Ar',sub:'Gravidade da abstinência alcoólica',
 src:'Sullivan et al., Br J Addict 1989; faixas de gravidade: ASAM, J Addict Med 2020 (Alcohol Withdrawal Management)',
 form:()=>{const o7=(a)=>[0,1,2,3,4,5,6,7].map(n=>[String(n),a[n]||'']);
  return `<div class="stack">${sel('cw1',nt('Náusea e vômito','Pergunte: sente enjoo? Vomitou?'),o7({0:'Ausente',4:'Náusea intermitente com ânsia',7:'Náusea constante, vômitos'}))}${sel('cw2',nt('Tremor','Braços estendidos e dedos afastados. Observe.'),o7({0:'Ausente',1:'Só sentido nos dedos',4:'Moderado com braços estendidos',7:'Intenso em repouso'}))}${sel('cw3',nt('Sudorese paroxística','Observe.'),o7({0:'Ausente',1:'Palmas úmidas',4:'Gotas na testa',7:'Encharcado'}))}${sel('cw4',nt('Ansiedade','Pergunte: está nervoso? Observe.'),o7({0:'Tranquilo',4:'Moderadamente ansioso',7:'Pânico'}))}${sel('cw5',nt('Agitação','Observe.'),o7({0:'Normal',4:'Moderadamente inquieto',7:'Anda ou se debate sem parar'}))}${sel('cw6',nt('Distúrbio tátil','Pergunte: coceira, formigamento, queimação, dormência ou sensação de bichos na pele?'),o7({0:'Ausente',1:'Prurido ou parestesia leve',4:'Alucinação moderada',7:'Alucinação contínua'}))}${sel('cw7',nt('Distúrbio auditivo','Pergunte: os sons estão mais altos ou assustam? Ouve coisas que sabe que não existem?'),o7({0:'Ausente',1:'Sensibilidade leve',4:'Alucinação moderada',7:'Alucinação contínua'}))}${sel('cw8',nt('Distúrbio visual','Pergunte: a luz está forte ou com outra cor? Vê coisas que sabe que não existem?'),o7({0:'Ausente',1:'Sensibilidade leve à luz',4:'Alucinação moderada',7:'Alucinação contínua'}))}${sel('cw9',nt('Cefaleia','Pergunte: a cabeça está diferente, como uma faixa apertando? Não pontue tontura.'),o7({0:'Ausente',7:'Extremamente intensa'}))}${sel('cw10',nt('Orientação','Pergunte que dia é hoje, onde está e quem é você. Peça para somar em série.'),[['0','Orientado, soma em série'],['1','Não soma ou incerto da data'],['2','Erra a data em até 2 dias'],['3','Erra a data em &gt; 2 dias'],['4','Desorientado em lugar ou pessoa']])}</div>`},
 calc(){const t=sumSel(Array.from({length:10},(_,i)=>'cw'+(i+1)));const g=t<10?['Leve','ok']:t<19?['Moderada','warn']:['Grave','bad'];out(g[1],t,'/ 67','Abstinência '+g[0],t>=10?'ASAM 2020: indicado tratamento farmacológico.':'Geralmente sem necessidade de medicação.')},
 how:()=>`${table(['CIWA-Ar','Gravidade (ASAM 2020)'],[['&lt; 10','Leve'],['10 a 18','Moderada'],['≥ 19','Grave']])}<p>ASAM 2020: moderada ou grave, tratamento farmacológico. Grave com convulsão ou delirium é abstinência complicada.</p><p>Sullivan 1989: abaixo de 10, medicação não indicada.</p>`},

{id:'agualivre',cat:'Laboratório',name:'Déficit de água livre',sub:'Água para corrigir a hipernatremia',
 src:'UCSF Hospital Handbook, Adrogué & Madias, NEJM 2000 (velocidade de correção)',
 form:()=>`<div class="form">${field('awn','Na⁺ atual (mEq/L)','')}${field('awt','Na⁺ alvo (mEq/L)','')}${field('aww','Peso (kg)','')}<div class="full">${sel('awf','Água corporal',[['_0.6','Homem adulto ou criança (0,6)'],['_0.5','Mulher adulta ou homem idoso (0,5)'],['_0.45','Mulher idosa (0,45)']])}</div></div>`,
 calc(){const n=num('awn'),t=num('awt'),w=num('aww'),f=+$('awf').value.slice(1);if([n,t,w].some(isNaN))return falta();
  if(t>=n)return out('neu','','','Alvo inválido','Na alvo deve ser menor que o atual.');
  const d=f*w*(n/t-1);const vz=d*1000/24;out(r9(n-t)>10?'bad':'acc',d<1?fmtD(r9(d)):fmt(d,1),'L','Déficit',r9(n-t)>10?'Queda &gt; 10 mEq/L em 24 h: risco de edema cerebral.':`≈ ${fmt(vz,vz<10?1:0)} mL/h em 24 h, além das perdas.`)},
 how:()=>`<p><code>Déficit = água corporal × (Na atual ÷ Na alvo − 1)</code></p><p>Velocidade: até 10 mEq/L por dia. Hipernatremia instalada em horas pode ser corrigida em até 1 mEq/L por hora. Em hipernatremia de duração longa ou desconhecida, no máximo 0,5 mEq/L por hora.</p><p>AAFP 2023: até 12 mEq/L em 24 h.</p><p>Adrogué e Madias escrevem a fórmula como água corporal × (1 − 140 ÷ Na atual), que dá um valor um pouco menor.</p><p>Não considera perdas em curso. Subestima o déficit na perda de líquido hipotônico e não serve com reposição de Na⁺ e K⁺ (Adrogué e Madias 2000): usar a Correção do sódio.</p>`},

{id:'silverman',cat:'Neonatologia',name:'Silverman-Andersen',sub:'Desconforto respiratório do RN',
 src:'Silverman & Andersen, Pediatrics 1956, Ministério da Saúde (Atenção à Saúde do Recém-Nascido, 2014)',
 form:()=>`<div class="stack">${sel('sv1','Movimento tórax-abdome',[['0','Sincronizado'],['1','Atraso na inspiração'],['2','Balancim (gangorra)']])}${sel('sv2','Tiragem intercostal',[['0','Ausente'],['1','Pouco visível'],['2','Acentuada']])}${sel('sv3','Retração xifoide',[['0','Ausente'],['1','Pouco visível'],['2','Acentuada']])}${sel('sv4','Batimento de asa nasal',[['0','Ausente'],['1','Mínimo'],['2','Acentuado']])}${sel('sv5','Gemido expiratório',[['0','Ausente'],['1','Só com estetoscópio'],['2','Audível sem estetoscópio']])}</div>`,
 calc(){const t=sumSel(['sv1','sv2','sv3','sv4','sv5']);const g=t===0?['Sem desconforto','ok']:t<5?['Leve','ok']:['Moderado a grave','bad'];out(g[1],t,'/ 10',g[0],(t===10?'Grau máximo de dispneia. ':'')+'Ao contrário do Apgar: maior = pior. Avaliar a tendência.')},
 how:()=>`${table(['Silverman','Desconforto'],[['0','Ausente'],['1 a 4','Leve'],['5 a 10','Moderado a grave']])}<p><b>Ministério da Saúde:</b> soma inferior a 5 indica dificuldade respiratória leve e 10 é o grau máximo de dispneia.</p><p>Outras fontes usam 1 a 3 leve, 4 a 6 moderado e 7 a 10 grave.</p>`},

{id:'capurro',cat:'Neonatologia',name:'Capurro somático',sub:'Idade gestacional pelo exame do RN',
 src:'Capurro et al., J Pediatr 1978; Ministério da Saúde, Atenção à Saúde do Recém-Nascido, vol. 1 (Quadro 11)',
 form:()=>`<div class="stack">${sel('cpu1','Forma da orelha',[['0','Chata, disforme, pavilhão não encurvado'],['8','Pavilhão parcialmente encurvado na borda superior'],['16','Pavilhão encurvado em toda a borda superior'],['24','Pavilhão totalmente encurvado']])}${sel('cpu2','Tamanho da glândula mamária',[['0','Não palpável'],['5','Palpável, &lt; 5 mm'],['10','Palpável, 5 a 10 mm'],['15','Palpável, &gt; 10 mm']])}${sel('cpu3','Formação da aréola mamária',[['0','Apenas visível'],['5','Diâmetro &lt; 7,5 mm, aréola lisa e chata'],['10','Diâmetro &gt; 7,5 mm, aréola pontiaguda, borda não elevada'],['15','Diâmetro &gt; 7,5 mm, aréola pontiaguda, borda elevada']])}${sel('cpu4','Textura da pele',[['0','Muito fina, gelatinosa'],['5','Fina e lisa'],['10','Algo mais grossa, descamação superficial discreta'],['15','Grossa, marcas superficiais, descamação de mãos e pés'],['20','Grossa, enrugada, com marcas profundas']])}${sel('cpu5','Pregas plantares',[['0','Sem pregas'],['5','Marcas mal definidas na metade anterior'],['10','Marcas bem definidas na metade anterior e sulcos no terço anterior'],['15','Sulcos na metade anterior'],['20','Sulcos em mais da metade anterior']])}</div>`,
 calc(){const s=sumSel(['cpu1','cpu2','cpu3','cpu4','cpu5']),d=s+204,w=Math.floor(d/7),r=d%7;out(w<37?'warn':w>=42?'warn':'ok',`${w}s ${r}d`,'',w<37?'Pré-termo':w>=42?'Pós-termo':'Termo',`Soma ${s} + 204 = ${d} dias.`)},
 how:()=>`<p><code>IG (dias) = soma + 204</code>, ÷ 7 = semanas.</p><p>Adequado a partir de 29 semanas de gestação.</p>`},

{id:'rcri',cat:'Cirurgia',name:'Lee (RCRI)',sub:'Risco cardíaco em cirurgia não cardíaca',
 src:'Diretriz SBC de Avaliação Cardiovascular Perioperatória 2024, Lee et al., Circulation 1999',
 form:()=>`<fieldset><legend>Preditores</legend>${chk('lc1','Cirurgia de alto risco (intraperitoneal, intratorácica, vascular suprainguinal)')}${chk('lc2','Doença isquêmica do coração')}${chk('lc3','Insuficiência cardíaca')}${chk('lc4','AVC ou AIT prévio')}${chk('lc5','Diabetes em uso de insulina')}${chk('lc6','Creatinina pré-operatória &gt; 2,0 mg/dL')}</fieldset>`,
 calc(){const t=pts(['lc1','lc2','lc3','lc4','lc5','lc6']);const c=t<=1?['Baixo','ok']:t===2?['Intermediário','warn']:['Alto','bad'];out(c[1],t,'/ 6','Risco '+c[0],'Classificação SBC 2024 (semiquantitativa). Cirurgia vascular arterial: preferir VSG-CRI.')},
 how:()=>`${table(['RCRI','Risco (SBC 2024)'],[['0 a 1','Baixo'],['2','Intermediário'],['3 a 6','Alto']])}<p>Desfechos em 30 dias: IAM, edema agudo de pulmão, BAV total, PCR.</p><p>SBC 2024 não usa percentuais absolutos. Subestima risco em cirurgia vascular.</p>`},

{id:'asa',cat:'Cirurgia',name:'Classificação ASA',sub:'Estado físico pré-anestésico',
 src:'American Society of Anesthesiologists, Statement on ASA Physical Status (revisão de 15/10/2025)',
 form:()=>`${radios('asa','Classe',[['1','Saudável, não fumante, álcool mínimo','I'],['2','Doença sistêmica leve: tabagismo, gestação, IMC 30 a 40, DM/HAS controlados','II'],['3','Doença sistêmica grave: DM/HAS mal controlados, DPOC, IMC ≥ 40, diálise, IAM/AVC &gt; 3 meses','III'],['4','Ameaça constante à vida: IAM/AVC &lt; 3 meses, isquemia ativa, choque, sepse, FE muito reduzida','IV'],['5','Moribundo, sem sobrevida sem a cirurgia','V'],['6','Morte encefálica, doação de órgãos','VI']])}<fieldset><legend>Modificador</legend>${chk('asae','Cirurgia de emergência (E)')}</fieldset>`,
 calc(){const v=+document.querySelector('input[name="asa"]:checked').value,R=['','I','II','III','IV','V','VI'];out(v<=2?'ok':v===3?'warn':'bad','ASA '+R[v]+($('asae').checked?'E':''),'','Estado físico','Classificação final é decisão do anestesiologista.')},
 how:()=>`<p>E = atraso aumentaria significativamente a ameaça à vida ou a um órgão.</p>${table(['Classe','Outros exemplos (ASA 2025)'],[['II','IC NYHA I, disfunção cognitiva leve, apneia do sono leve a moderada em uso de CPAP'],['III','IC NYHA II ou III, FE moderadamente reduzida, marca-passo, cirrose compensada, hepatite ativa, dependência de álcool, disfunção cognitiva importante, apneia do sono grave ou sem adesão ao CPAP'],['IV','IC NYHA IV, cirrose descompensada, valvopatia grave, CIVD, SDRA, doença renal terminal sem diálise regular, disfunção cognitiva grave']])}`},

{id:'apfel',cat:'Cirurgia',name:'Apfel',sub:'Risco de náusea e vômito pós-operatório',
 src:'Apfel et al., Anesthesiology 1999; 5º consenso de NVPO, Anesth Analg 2026',
 form:()=>`<fieldset><legend>Fatores</legend>${chk('ap1','Sexo feminino')}${chk('ap2','Não fumante')}${chk('ap3','NVPO ou cinetose prévia')}${chk('ap4','Opioide pós-operatório previsto')}</fieldset>`,
 calc(){const t=pts(['ap1','ap2','ap3','ap4']),r=['10%','21%','39%','61%','79%'][t];out(t<=1?'ok':t===2?'warn':'bad',t,'/ 4',`Risco ≈ ${r}`,'Risco de NVPO em 24 h.')},
 how:()=>`${table(['Fatores','Risco de NVPO'],[['0','10%'],['1','21%'],['2','39%'],['3','61%'],['4','79%']])}<p>Com 2 ou mais fatores, o estudo original sugere considerar profilaxia antiemética.</p><p><b>5º consenso (2026):</b> 0 fator é risco baixo, 1 a 2 médio e ≥ 3 alto. No adulto, 2 antieméticos com 1 a 2 fatores.</p>`},

{id:'sofa2',cat:'Terapia intensiva',name:'SOFA-2',sub:'Disfunção orgânica (versão 2025)',
 src:'Ranzani et al., JAMA 2025 (SOFA-2)',
 form:()=>`<div class="stack">
  ${sel('s21',nt('Cérebro: Glasgow','Sedado: último Glasgow antes da sedação. Delirium tratado com medicação vale 1, mesmo com Glasgow 15'),[['0','15'],['1','13 a 14, ou delirium em tratamento'],['2','9 a 12'],['3','6 a 8'],['4','3 a 5']])}
  ${sel('s22',nt('Respiratório','3 e 4 exigem suporte avançado (CNAF, CPAP, BiPAP, VNI ou VM). S/F só sem gasometria e com SpO₂ &lt; 98%'),[['0','P/F &gt; 300'],['1','P/F ≤ 300 ou S/F ≤ 300'],['2','P/F ≤ 225 ou S/F ≤ 250'],['3','P/F ≤ 150 ou S/F ≤ 200 + suporte avançado'],['4','P/F ≤ 75 ou S/F ≤ 120 + suporte avançado, ou ECMO']])}
  ${sel('s23',nt('Cardiovascular','Noradrenalina + adrenalina em µg/kg/min (base), infusão contínua por ≥ 1 h'),[['0','PAM ≥ 70 sem vasoativo'],['1','PAM &lt; 70 sem vasoativo'],['2','Noradrenalina + adrenalina ≤ 0,2, ou outro vasoativo'],['3','Noradrenalina + adrenalina &gt; 0,2 a 0,4, ou ≤ 0,2 + outro'],['4','Noradrenalina + adrenalina &gt; 0,4, ou &gt; 0,2 a 0,4 + outro, ou suporte mecânico']])}
  ${sel('s24','Fígado: bilirrubina (mg/dL)',[['0','≤ 1,2'],['1','&gt; 1,2 a 3,0'],['2','&gt; 3,0 a 6,0'],['3','&gt; 6,0 a 12,0'],['4','&gt; 12,0']])}
  ${sel('s25',nt('Rim','TRS só por causa renal'),[['0','Cr ≤ 1,2'],['1','Cr &gt; 1,2 a 2,0, ou diurese &lt; 0,5 mL/kg/h por 6 a 12 h'],['2','Cr &gt; 2,0 a 3,5, ou &lt; 0,5 mL/kg/h por ≥ 12 h'],['3','Cr &gt; 3,5, ou &lt; 0,3 mL/kg/h por ≥ 24 h, ou anúria ≥ 12 h'],['4','Em TRS ou com critério para TRS']])}
  ${sel('s26','Hemostasia: plaquetas (×10³/µL)',[['0','&gt; 150'],['1','≤ 150'],['2','≤ 100'],['3','≤ 80'],['4','≤ 50']])}</div>`,
 calc(){const t=sumSel(['s21','s22','s23','s24','s25','s26']);out(t>=2?'bad':'ok',t,'/ 24','SOFA-2','Pior valor de cada sistema em 24 h.')},
 how:()=>`<p>6 sistemas de 0 a 4. Usar o pior valor de cada sistema em 24 h.</p><p><b>Cardiovascular só com dopamina:</b> ≤ 20 = 2, &gt; 20 a 40 = 3, &gt; 40 = 4.</p><p><b>Cardiovascular sem vasoativo disponível:</b> PAM 60 a 69 = 1, 50 a 59 = 2, 40 a 49 = 3, &lt; 40 = 4.</p><p><b>Respiratório sem suporte avançado disponível</b> ou por limite terapêutico: pontuar só pela razão.</p><p><b>Critério para TRS</b> (sem TRS em curso): Cr &gt; 1,2 ou diurese &lt; 0,3 mL/kg/h por mais de 6 h, + K⁺ ≥ 6,0 ou pH ≤ 7,20 com HCO₃⁻ ≤ 12. TRS intermitente: 4 também nos dias sem sessão.</p><p>Dado ausente no 1º dia vale 0; nos dias seguintes, repetir o último valor.</p>`},

{id:'vanco',cat:'Farmacologia',name:'AUC de vancomicina',sub:'Exposição à vancomicina por 2 dosagens séricas',
 src:'Método de Sawchuk-Zaske, Pai et al., Adv Drug Deliv Rev 2014, consenso ASHP/IDSA (Rybak et al., Am J Health Syst Pharm 2020)',
 form:()=>`<div class="form">${field('vti','Tempo de infusão (h)','')}${field('vtau','Intervalo entre doses (h)','')}${field('vc1','Nível 1 (mg/L)','')}${field('vt1','Do fim da infusão ao nível 1 (h)','')}${field('vc2','Nível 2 (mg/L)','')}${field('vdt','Entre nível 1 e nível 2 (h)','')}</div>`,
 calc(){const ti=num('vti'),tau=num('vtau'),c1=num('vc1'),t1=num('vt1'),c2=num('vc2'),dt=num('vdt');
  if([ti,tau,c1,t1,c2,dt].some(isNaN))return falta();
  if(c2>=c1)return out('neu','','','Níveis inválidos','O nível 2 deve ser menor que o nível 1.');
  if(t1+dt+ti>tau)return out('neu','','','Tempos inválidos','Coletas fora do intervalo entre doses.');
  const k=Math.log(c1/c2)/dt,cmax=c1*Math.exp(k*t1),cmin=cmax*Math.exp(-k*(tau-ti));
  const auc=(ti*(cmax+cmin)/2+(cmax-cmin)/k)*(24/tau);
  out(auc<400?'warn':auc>600?'bad':'ok',fmtCut(auc,[400,[600]],0,0),'mg·h/L',auc<400?'Abaixo do alvo':auc>600?'Acima do alvo':'No alvo','Alvo 400 a 600 (MIC 1). Exige estado de equilíbrio.',[['Kel',fmt(k,3)+' h⁻¹'],['Meia-vida',fmt(Math.log(2)/k,1)+' h'],['Cmax extrapolado',fmt(cmax,1)+' mg/L'],['Cmin extrapolado',fmt(cmin,1)+' mg/L']])},
 how:()=>`<p>Duas coletas após a infusão, no mesmo intervalo</p><p><code>Kel = ln(C1 ÷ C2) ÷ Δt</code></p><p><code>Cmax = C1 × e^(Kel × t1)</code>, <code>Cmin = Cmax × e^(−Kel × (τ − Tinf))</code></p><p><code>AUC24 = [Tinf × (Cmax + Cmin) ÷ 2 + (Cmax − Cmin) ÷ Kel] × 24 ÷ τ</code></p><p>Modelo de 1 compartimento, que tende a subestimar a AUC</p>`},

{id:'grace',cat:'Cardiologia',name:'GRACE',sub:'Mortalidade intra-hospitalar na SCA',
 src:'Granger et al., Arch Intern Med 2003 (nomograma); escore validado na diretriz ACC/AHA de SCA 2025; faixas sem supra: Diretriz SBC 2021; faixas com supra: registro GRACE',
 form:()=>`<div class="full"><label>Tipo de SCA</label><div class="seg" id="grt"><button type="button" data-v="N" aria-pressed="false">Sem supra de ST</button><button type="button" data-v="S" aria-pressed="false">Com supra de ST</button></div></div>
  <div class="form">${field('gage','Idade (anos)','')}${field('ghr','FC (bpm)','')}${field('gsbp','PAS (mmHg)','')}${field('gcr','Creatinina (mg/dL)','')}</div>
  ${sel('gkil','Classe Killip',[['0','I: sem IC'],['20','II: estertores, B3, turgência jugular'],['39','III: edema agudo de pulmão'],['59','IV: choque cardiogênico']])}
  <fieldset><legend>Na admissão</legend>${chkw('gca','Parada cardíaca',39)}${chkw('gst','Desvio do segmento ST',28)}${chkw('gen','Marcadores de necrose elevados',14)}</fieldset>`,
 calc(){const a=num('gage'),hr=num('ghr'),s=num('gsbp'),c=num('gcr');if([a,hr,s,c].some(isNaN))return falta();
  const pa=a<30?0:a<40?8:a<50?25:a<60?41:a<70?58:a<80?75:a<90?91:100;
  const ph=hr<50?0:hr<70?3:hr<90?9:hr<110?15:hr<150?24:hr<200?38:46;
  const ps=s<80?58:s<100?53:s<120?43:s<140?34:s<160?24:s<200?10:0;
  const pc=c<.4?1:c<.8?4:c<1.2?7:c<1.6?10:c<2?13:c<4?21:28;
  const t=pa+ph+ps+pc+ +$('gkil').value+wsum(['gca','gst','gen']);
  const P=[[60,'≤ 0,2%'],[70,'0,3%'],[80,'0,4%'],[90,'0,6%'],[100,'0,8%'],[110,'1,1%'],[120,'1,6%'],[130,'2,1%'],[140,'2,9%'],[150,'3,9%'],[160,'5,4%'],[170,'7,3%'],[180,'9,8%'],[190,'13%'],[200,'18%'],[210,'23%'],[220,'29%'],[230,'36%'],[240,'44%'],[250,'≥ 52%']];
  const k=P.findIndex(x=>x[0]>=t),n=v=>v.replace(/[≤≥] /,''),prob=k<0?P[P.length-1][1]:k===0||P[k][0]===t?P[k][1]:`entre ${n(P[k-1][1])} e ${n(P[k][1])}`;
  const st=segVal('grt')==='S';const g=st?(t<126?['Baixo','ok']:t<=154?['Intermediário','warn']:['Alto','bad']):(t<109?['Baixo','ok']:t<=140?['Intermediário','warn']:['Alto','bad']);
  out(g[1],t,'pontos','Risco '+g[0],`Morte intra-hospitalar estimada ${/^[≤≥e]/.test(prob)?'':'≈ '}${prob}.`+(st?'':t>140?' Angiografia em até 24 h (ACC/AHA 2025).':t>=109?' Angiografia antes da alta, em até 72 h (ACC/AHA 2025).':' Estratégia invasiva de rotina ou seletiva (ACC/AHA 2025).'),[['Idade',pa],['FC',ph],['PAS',ps],['Creatinina',pc],['Killip',$('gkil').value]])},
 how:()=>`${table(['SCA','Baixo','Intermediário','Alto'],[['Sem supra (intra-hosp.)','≤ 108 (morte ≤ 1%)','109 a 140 (1% a 3%)','&gt; 140 (&gt; 3%)'],['Com supra (intra-hosp.)','&lt; 126','126 a 154','&gt; 154']])}<p>Mortalidade pela tabela do GRACE original, com valores a cada 10 pontos. Escore entre dois pontos da tabela: vale a faixa entre os dois valores.</p><p>Não é o GRACE 2.0.</p><p><b>SCA sem supra (ACC/AHA 2025):</b></p><p>&gt; 140: angiografia em até 24 h.</p><p>109 a 140: antes da alta, em até 72 h.</p><p>&lt; 109: estratégia invasiva de rotina ou seletiva.</p><p>Com qualquer escore, estratégia imediata, em até 2 h: choque, insuficiência cardíaca, angina refratária ou instabilidade hemodinâmica ou elétrica.</p>`},

{id:'air',cat:'Cirurgia',name:'AIR',sub:'Probabilidade de apendicite aguda (WSES)',
 src:'Andersson & Andersson, World J Surg 2008, faixas: Andersson et al., World J Surg 2021, WSES Jerusalem 2020 e 2025 (Podda et al., JAMA Surg 2026)',
 form:()=>`<fieldset><legend>Clínica</legend>${chkw('ai1','Vômitos',1)}${chkw('ai2','Dor em fossa ilíaca direita',1)}${chkw('ai3','Temperatura ≥ 38,5 °C',1)}</fieldset>
  ${sel('ai4','Descompressão dolorosa ou defesa',[['0','Ausente'],['1','Leve'],['2','Moderada'],['3','Intensa']])}
  <div class="form">${field('ai5','Leucócitos (×10³/µL)','')}${field('ai6','Neutrófilos (%)','')}${field('ai7','PCR (mg/L)','')}</div>`,
 calc(){const l=num('ai5'),n=num('ai6'),c=num('ai7');if([l,n,c].some(isNaN))return falta();
  const t=wsum(['ai1','ai2','ai3'])+ +$('ai4').value+(l>=15?2:l>=10?1:0)+(n>=85?2:n>=70?1:0)+(c>=50?2:c>=10?1:0);
  const g=t<=3?['Baixo','ok','Baixa probabilidade de apendicite.']:t<=8?['Intermediário','warn','Probabilidade intermediária de apendicite.']:['Alto','bad','Alta probabilidade de apendicite.'];
  out(g[1],t,'/ 12','Risco '+g[0],g[2])},
 how:()=>`${table(['Item','Pontos'],[['Vômitos','1'],['Dor em FID','1'],['Descompressão leve / moderada / intensa','1 / 2 / 3'],['T ≥ 38,5 °C','1'],['Neutrófilos 70 a 84% / ≥ 85%','1 / 2'],['Leucócitos 10 a 14,9 / ≥ 15 mil','1 / 2'],['PCR 10 a 49 / ≥ 50 mg/L','1 / 2']])}${table(['AIR','Risco'],[['0 a 3','Baixo'],['4 a 8','Intermediário'],['9 a 12','Alto']])}<p><b>WSES 2020:</b> AIR e AAS têm o melhor desempenho em adultos.</p><p>Faixas da revisão do próprio autor em 2021. No artigo de 2008, baixo risco ia de 0 a 4.</p><p><b>WSES 2025:</b> recomenda escores validados (AIR, AAS e, na criança, PAS) para guiar a avaliação inicial e reduzir apendicectomias desnecessárias.</p>`},

{id:'vsg',cat:'Cirurgia',name:'VSG-CRI',sub:'Risco cardíaco em cirurgia vascular arterial',
 src:'Diretriz SBC de Avaliação Cardiovascular Perioperatória 2024',
 form:()=>`${radios('vsa','Idade',[['0','&lt; 60 anos'],['2','60 a 69 anos','+2'],['3','70 a 79 anos','+3'],['4','≥ 80 anos','+4']])}
  <fieldset><legend>Fatores</legend>${chkw('vs1','Doença arterial coronariana',2)}${chkw('vs2','Insuficiência cardíaca',2)}${chkw('vs3','DPOC',2)}${chkw('vs4','Creatinina &gt; 1,8 mg/dL',2)}${chkw('vs5','Tabagismo',1)}${chkw('vs6','Diabetes em uso de insulina',1)}${chkw('vs7','Uso crônico de betabloqueador',1)}${chkw('vs8','Revascularização miocárdica prévia',-1)}</fieldset>`,
 calc(){const t=+document.querySelector('input[name="vsa"]:checked').value+wsum(['vs1','vs2','vs3','vs4','vs5','vs6','vs7','vs8']);const g=t<=4?['Baixo','ok']:t<=6?['Intermediário','warn']:['Alto','bad'];out(g[1],t,'pontos','Risco '+g[0],'SBC 2024: preferir ao RCRI em cirurgia vascular arterial.')},
 how:()=>`${table(['VSG-CRI','Risco'],[['0 a 4','Baixo'],['5 a 6','Intermediário'],['≥ 7','Alto']])}`},

{id:'aub',cat:'Cirurgia',name:'AUB-HAS2',sub:'Risco cardiovascular em cirurgia não cardíaca',
 src:'Diretriz SBC de Avaliação Cardiovascular Perioperatória 2024',
 form:()=>`<fieldset><legend>Fatores</legend>${chk('au1','História de doença cardíaca (IAM, revascularização, IC, FA, valvopatia moderada a grave)')}${chk('au2','Angina ou dispneia')}${chk('au3','Idade ≥ 75 anos')}${chk('au4','Hemoglobina &lt; 12 g/dL')}${chk('au5','Cirurgia vascular arterial')}${chk('au6','Cirurgia de emergência')}</fieldset>`,
 calc(){const t=pts(['au1','au2','au3','au4','au5','au6']);const g=t<=1?['Baixo','ok']:t<=3?['Intermediário','warn']:['Alto','bad'];out(g[1],t,'/ 6','Risco '+g[0],'Ainda não validado na população brasileira (SBC 2024).')},
 how:()=>`${table(['AUB-HAS2','Risco'],[['0 a 1','Baixo'],['2 a 3','Intermediário'],['4 a 6','Alto']])}<p>Sigla em inglês: H de History e Hemoglobin, A de Angina e Age, S de Surgery vascular e de emergência (HAS2). AUB: American University of Beirut.</p><p>Desfechos em 30 dias: IAM, AVC ou óbito.</p>`},

{id:'ilas',cat:'Infectologia',name:'Sepse (ILAS)',sub:'Triagem de sepse e abertura de protocolo',
 src:'ILAS, Protocolo clínico de atendimento ao paciente adulto com sepse ou choque séptico (revisão de julho de 2026); choque séptico também pela Sepsis-3, JAMA 2016',
 form:()=>`<fieldset><legend>SIRS</legend>${chk('il1',nt('T axilar &gt; 37,8 °C ou &lt; 35 °C','Central: &gt; 38,3 °C ou &lt; 36 °C'))}${chk('il2','FC &gt; 90 bpm')}${chk('il3','FR &gt; 20 irpm ou PaCO₂ &lt; 32 mmHg')}${chk('il4','Leucócitos &gt; 12.000 ou &lt; 4.000 ou &gt; 10% de formas jovens')}</fieldset>
  <fieldset><legend>Disfunção orgânica</legend>${chk('id1','PAS &lt; 90 mmHg, PAM &lt; 65 mmHg ou PAS abaixo da basal conhecida')}${chk('id2','PaO₂/FiO₂ &lt; 300 ou necessidade de O₂ para manter SpO₂ &gt; 90%')}${chk('id3','Rebaixamento da consciência, agitação ou delirium')}${chk('id4','Diurese ≤ 0,5 mL/kg/h')}${chk('id5','Creatinina &gt; 2,0 mg/dL')}${chk('id6','Bilirrubina &gt; 2 vezes o valor de referência')}${chk('id7',nt('Lactato acima do valor de referência','Referência: 2 mmol/L (18 mg/dL)'))}${chk('id8','Plaquetas &lt; 100.000/mm³ ou queda de 50% em 3 dias')}</fieldset>`,
 calc(){const s=pts(['il1','il2','il3','il4']),d=pts(['id1','id2','id3','id4','id5','id6','id7','id8']);
  if(d)return out('bad','Sepse','',d===1?'1 disfunção':`${d} disfunções`,'Suspeita de infecção + disfunção orgânica preenche o critério de sepse do ILAS.');
  if(s>=2)return out('warn','Alerta','',`SIRS ${s}/4`,'SIRS ≥ 2: critério de alerta para sepse no ILAS.');
  out('ok','Sem critério','',`SIRS ${s}/4`,'Sem critério de alerta no momento.')},
 how:()=>`<p><b>ILAS:</b> mantém SIRS para triagem (alerta com ≥ 2 critérios). Sepse = infecção suspeita + disfunção orgânica. O qSOFA não deve ser usado para triagem.</p><p>INR &gt; 1,5 e TTPA &gt; 60 s estavam em documentos anteriores do ILAS (2019 e 2023) e não estão na lista de disfunções de 2026.</p><p><b>Choque séptico (ILAS):</b> hipotensão que persiste após a reposição volêmica inicial e exige vasopressor, independentemente do lactato.</p><p><b>Choque séptico (Sepsis-3):</b> vasopressor para manter PAM ≥ 65 mmHg + lactato &gt; 2 mmol/L (18 mg/dL), sem hipovolemia.</p>`},

{id:'got',cat:'Farmacologia',name:'Gotejamento do soro',sub:'Gotas por minuto e mL/h',
 src:'Fórmulas de enfermagem: 1 mL = 20 gotas = 60 microgotas',
 form:()=>`<div class="form">${field('gtv','Volume (mL)','')}</div>${segd('gtu','Tempo em',[['h','Horas'],['m','Minutos']],0)}<div id="gtw1"><div class="form">${field('gtt','Tempo (h)','')}</div></div><div id="gtw2" hidden><div class="form">${field('gtm','Tempo (min)','')}</div></div>`,
 sync(){const m=segVal('gtu')==='m';$('gtw1').hidden=m;$('gtw2').hidden=!m},
 calc(){const mi=segVal('gtu')==='m',v=num('gtv'),x=num(mi?'gtm':'gtt'),t=mi?x/60:x;if(!(v>0&&x>0))return falta();
  const g=r9(v/(t*3)),m=r9(v/t),lo=Math.round(g)<1;
  out(lo?'warn':'acc',lo?fmtD(g):fmt(g,0),'gotas/min',lo?'Menos de 1 gota/min':'Macrogotas',(lo?'Vazão baixa demais para macrogotas. ':'')+`${v.toLocaleString('pt-BR',{maximumFractionDigits:1})} mL em ${x.toLocaleString('pt-BR',{maximumFractionDigits:2})} ${mi?'min':'h'}.`,[['Microgotas',fmt(m,m<10&&m%1?1:0)+' microgotas/min'],['Bomba de infusão',fmtD(m)+' mL/h'],['Gotas exatas',(lo?fmtD(g):fmt(g,1))+' gotas/min']])},
 how:()=>`<p><code>Gotas/min = V ÷ (T × 3)</code><br><code>Microgotas/min = V ÷ T</code><br><code>mL/h = V ÷ T</code></p><p>V em mL, T em horas (minutos ÷ 60). Microgotas por minuto têm o mesmo número que mL/h.</p>`},

{id:'dosekg',cat:'Farmacologia',name:'Dose por peso',sub:'Dose em mg e mL a partir do peso',
 src:'Cálculo aritmético (dose = peso × dose por kg). Não sugere dose',
 form:()=>`${segd('dkb','A dose da bula é',[['d','mg/kg por dose'],['p','mg/kg por dia']])}<div id="dkwf" hidden>${segd('dkf','Doses por dia',[['1','1'],['2','2'],['3','3'],['4','4'],['6','6']],-1,'g5')}</div><div class="form">${field('dkw','Peso (kg)','')}${field('dkd','Dose (mg/kg)','')}<div class="full">${field('dkm','Dose máxima da bula (mg) [opcional]','')}</div></div><fieldset><legend>Apresentação${OPC}</legend><p class="note">Copie do rótulo, por exemplo 250 mg em 5 mL</p><div class="form">${field('dkq','Quantidade (mg)','')}${field('dkv','Volume (mL)','')}</div></fieldset>`,
 sync(){const b=segVal('dkb');$('dkwf').hidden=b!=='p';const u=document.querySelector('#dkd')?.closest('label')?.querySelector('.u');if(u)u.textContent=b==='p'?'(mg/kg/dia)':b==='d'?'(mg/kg/dose)':'(mg/kg)';const m=document.querySelector('#dkm')?.closest('label')?.querySelector('.u');if(m)m.textContent=b==='p'?'(mg/dia)':b==='d'?'(mg/dose)':'(mg)'},
 calc(){const w=num('dkw'),d=num('dkd'),q=num('dkq'),v=num('dkv'),mx=num('dkm'),b=segVal('dkb'),f=b==='p'?+segVal('dkf'):1;
  if(!b||(b==='p'&&!f))return falta();
  if(!(w>0&&d>0))return falta();
  if((q>0)!==(v>0))return out('acc','','','','Informe a quantidade e o volume da apresentação, ou deixe os dois vazios.');
  const t=w*d,pd=t/f,r=[],W=w.toLocaleString('pt-BR',{maximumFractionDigits:3}),D=d.toLocaleString('pt-BR',{maximumFractionDigits:4}),Q=x=>x<1?x.toLocaleString('pt-BR',{maximumFractionDigits:4}):fmt(x,x<10?2:1),L=x=>x.toLocaleString('pt-BR',{maximumFractionDigits:4});
  const ac=mx>0&&r9(t)>r9(mx),un=b==='p'?'mg/dia':'mg/dose',av=ac?`Acima da dose máxima informada (${L(mx)} ${un}).`:'';
  if(b==='p')r.push(['Total por dia',Q(t)+' mg'],['Intervalo',`${24/f} em ${24/f} h`]);
  if(q>0)r.push([(b==='p'?'Volume por dose':'Volume')+` (${L(q)} mg em ${L(v)} mL)`,(pd*v/q<.1?fmtD(r9(pd*v/q)):fmt(pd*v/q,2))+' mL']);
  if(b==='p')return out(ac?'warn':'acc',Q(pd),'mg','Por dose',[`${D} mg/kg/dia × ${W} kg = ${Q(t)} mg/dia, em ${f} ${f>1?'doses':'dose'}.`,av].filter(Boolean),r);
  out(ac?'warn':'acc',Q(t),'mg','Dose total',[`${D} mg/kg × ${W} kg.`,av].filter(Boolean),r.length?r:null)},
 how:()=>`<p><code>Dose total (mg) = peso (kg) × dose (mg/kg)</code><br><code>Volume (mL) = dose (mg) × volume da apresentação (mL) ÷ quantidade da apresentação (mg)</code></p><p><code>Dose por tomada = dose diária ÷ número de doses</code></p><p>Não sugere dose. O aviso de dose máxima usa só o valor informado.</p>`},

{id:'gotas',cat:'Farmacologia',name:'Dose em gotas',sub:'Número de gotas pelo rótulo do produto',
 src:'Cálculo aritmético com os dados do rótulo (gotas por mL declaradas pelo fabricante). Não sugere dose',
 form:()=>`<p class="note">O tamanho da gota muda com o tipo de líquido (aquosa, oleosa, alcoólica, suspensão) e com o frasco. Usar as gotas por mL do rótulo.</p>${segd('gou','Unidade da dose',[['mg','mg'],['ui','UI']],0)}${segd('gob','O rótulo informa',[['c','mg por mL'],['g','mg por gota']],0)}<div id="gow1"><div class="form">${field('goc','Concentração (mg/mL)','')}${field('gon','Gotas por mL','')}</div></div><div id="gow2" hidden><div class="form">${field('gog','Quantidade por gota (mg/gota)','')}</div></div><div class="form">${field('god','Dose desejada (mg)','')}</div>`,
 sync(){const b=segVal('gob'),U=segVal('gou')==='ui'?'UI':'mg';$('gow1').hidden=b!=='c';$('gow2').hidden=b!=='g';document.querySelectorAll('#gob button').forEach(x=>{x.textContent=U+(x.dataset.v==='c'?' por mL':' por gota')});
  [['goc','('+U+'/mL)'],['gog','('+U+'/gota)'],['god','('+U+')']].forEach(([id,t])=>{const e=document.querySelector('#'+id)?.closest('label')?.querySelector('.u');if(e)e.textContent=t})},
 calc(){const U=segVal('gou')==='ui'?'UI':'mg',b=segVal('gob'),x=num('god');if(!b||!segVal('gou'))return falta();
  let pg,vg;if(b==='c'){const c=num('goc'),n=num('gon');if(!(c>0&&n>0))return falta();pg=c/n;vg=1/n}
  else{pg=num('gog');if(!(pg>0))return falta()}
  if(!(x>0))return falta();
  const g=r9(x/pg),gi=Math.round(g),Q=v=>v<.1?fmtD(r9(v)):fmt(v,v>=100?0:v>=10?1:2),r=[['Cálculo exato',(g<.1?fmtD(r9(g)):fmt(g,g<1?2:1))+' gotas'],['Cada gota',Q(pg)+' '+U]];
  if(vg)r.push(['Volume',(g*vg<.1?fmtD(r9(g*vg)):fmt(g*vg,2))+' mL']);
  if(gi<1)return out('warn',g<.1?fmtD(r9(g)):fmt(g,2),'gota','Menos de 1 gota','A dose é menor que 1 gota deste produto. Confira a dose ou use outra apresentação.',r);
  r.push(['Dose com '+fmt(gi,0)+(gi===1?' gota':' gotas'),Q(gi*pg)+' '+U]);
  out('acc',fmt(gi,0),gi===1?'gota':'gotas','Gotas por dose',`${Q(x)} ${U} por dose. Arredondado para a gota inteira mais próxima.`,r)},
 how:()=>`<p><code>Quantidade por gota = concentração (por mL) ÷ gotas por mL</code><br><code>Gotas = dose ÷ quantidade por gota</code></p><p>O tamanho da gota muda com o frasco e a formulação: usar as gotas por mL do rótulo, nunca 20 gotas por mL como regra. Suspensão: agitar antes.</p><p>Não sugere dose.</p>`},

{id:'dil',cat:'Farmacologia',name:'Diluição',sub:'Concentração final e volume a aspirar',
 src:'Cálculo aritmético (concentração = quantidade ÷ volume final). Não sugere dose',
 form:()=>`<div class="form">${field('dlq','Quantidade total do medicamento (mg)','')}${field('dlv','Volume final (mL)','')}${field('dld','Dose a aspirar (mg) [opcional]','')}</div>`,
 calc(){const q=num('dlq'),v=num('dlv'),d=num('dld');if(!(q>0&&v>0))return falta();
  const c=q/v,u=c*1000,r=[c<1?['Em mg/mL',fmt(c,4).replace(/0+$/,'')+' mg/mL']:['Em µg/mL',fmt(u,u<10?2:0)+' µg/mL'],['Em mg por 100 mL',fmt(c*100,2)+' mg']];
  if(d>0)r.push(['Volume para '+fmt(d,d%1?2:0)+' mg',d>q?'Maior que o total diluído':(d/c<.1?fmtD(r9(d/c)):fmt(d/c,2))+' mL']);
  c<1?out('acc',fmt(u,u<10?2:1),'µg/mL','Concentração final','O volume final inclui o volume do próprio medicamento.',r):out('acc',fmt(c,2),'mg/mL','Concentração final','O volume final inclui o volume do próprio medicamento.',r)},
 how:()=>`<p><code>Concentração (mg/mL) = quantidade (mg) ÷ volume final (mL)</code><br><code>Volume a aspirar (mL) = dose (mg) ÷ concentração (mg/mL)</code></p><p>Volume final: volume total depois de misturar.</p><p>Não sugere dose, diluente nem concentração máxima.</p>`},

{id:'meq',cat:'Farmacologia',name:'Ampolas de eletrólitos',sub:'mEq, mL e mg por apresentação',
 src:'Apresentações registradas na CMED/ANVISA; rótulos (gliconato de cálcio: Fresenius Kabi e Isofarma 0,465 mEq/mL; Blau 0,496 mEq/mL); massa molar (IUPAC). Não sugere dose',
 form:()=>`${segd('mqs','Eletrólito',AMPG.map((g,i)=>[i,g[0].replace(/ \(.*| [\d,]+%$/,'').replace('Outra concentração','Outra')]))}${AMPG.map((g,i)=>g[1].length>1?`<div id="mqw${i}" hidden>${segd('mqp'+i,'Concentração',g[1].map(k=>[k,AMP[k][0].split(' ').pop()]),-1,g[1].length>2?'g3':'')}</div>`:'').join('')}<div id="mqw" hidden><div class="form">${field('mqc','Concentração do rótulo (mEq/mL)','')}</div></div><div class="form">${field('mqe','Dose (mEq)','')}${field('mql','Volume (mL)','')}<label id="mqgl">${unitLab('Massa do sal (mg)')}${numIn('mqg')}</label></div><p class="note">Preencha um dos valores para ver os outros.</p>`,
 sync(){const v=segVal('mqs'),gi=v!=null?+v:-1;AMPG.forEach((g,i)=>{const w=$('mqw'+i);if(w)w.hidden=i!==gi});$('mqw').hidden=!(gi>=0&&AMPG[gi][1][0]===AMP.length-1);const a=mqPick(),nm=!!a&&!a[2];$('mqgl').style.display=nm?'none':'';if(nm)$('mqg').value=''},
 calc(){const a=mqPick();if(!a)return falta();
  const k=a[1]??num('mqc');if(!(k>0))return falta();
  const V={e:num('mqe'),v:num('mql'),m:a[2]?num('mqg'):NaN},ok=Object.keys(V).filter(q=>V[q]>0);
  if(!ok.length)return out('acc','','','',a[2]?'Informe a dose, o volume ou a massa do sal.':'Informe a dose ou o volume.');
  const d=ok.includes(MQL)?MQL:ok[0],x=V[d];
  const ml=d==='e'?x/k:d==='v'?x:x/a[2],eq=ml*k,r=[['Concentração',fmt(k,k<1?3:2)+' mEq/mL'+(a[3]?' de '+a[3]:'')]];
  if(a[2])r.push(['Massa do sal',fmt(ml*a[2],ml*a[2]>=100?0:1)+' mg']);
  if(a[4])r.push([a[4][0],fmt(ml*a[4][1],2)+' '+a[4][2]]);
  const nm=a[0];const nt2=a[5]?' '+a[5]:'';d==='e'?out('acc',fmt(ml,ml<1?3:ml<10?2:1),'mL',nm,`Volume com ${fmt(x,x%1?1:0)} mEq${a[3]?' de '+a[3]:''}.`+nt2,r):out('acc',fmt(eq,eq<1?3:eq<10?2:1),'mEq',nm,`${a[3]||'Eletrólito'} em ${fmt(ml,ml%1?2:0)} mL.`+nt2,d==='m'?[['Volume',fmt(ml,2)+' mL']].concat(r):r)},
 how:()=>`<p><code>Volume (mL) = dose (mEq) ÷ concentração (mEq/mL)</code><br><code>mEq/mL = mg/mL × valência ÷ massa molar</code><br><code>Solução a X% = X × 10 mg/mL</code></p>${table(['Apresentação','mEq/mL','Origem'],AMP.slice(0,-1).map(a=>[a[0],fmt(a[1],a[1]<1?3:2)+' de '+a[3],a[6]])).replace('class="tbl"','class="tbl nohy"')}<p>Conferir o rótulo do produto em uso.</p><p>Não sugere dose, diluição nem velocidade de infusão.</p>`},

{id:'holl',cat:'Pediatria',name:'Holliday-Segar',sub:'Hidratação venosa de manutenção',
 src:'Holliday & Segar, Pediatrics 1957, AAP (Feld et al., Pediatrics 2018), SBP (PRONAP XXVII nº 1, 2025; não é diretriz formal); ESPNIC 2022 (Intensive Care Med)',
 form:()=>`<div class="form">${field('hsw','Peso (kg)','')}</div>`,
 calc(){const w=num('hsw');if(!(w>0))return falta();
  const d=w<=10?100*w:w<=20?1000+50*(w-10):1500+20*(w-20);
  const h=w<=10?4*w:w<=20?40+2*(w-10):60+(w-20);
  out(d>2000?'warn':'acc',fmt(d,0),'mL/dia','Manutenção',d>2000?'Manutenção acima de 100 mL/h, ou de 2.500 mL/dia (masculino) e 2.000 mL/dia (feminino), raramente é necessária (SBP).':'Volume de manutenção em 24 h.',[['Por hora (4-2-1)',fmt(h,h<10&&r9(h)%1?1:0)+' mL/h'],['Por dia ÷ 24',fmt(d/24,1)+' mL/h']])},
 how:()=>`${table(['Peso','mL/dia','mL/h'],[['Até 10 kg','100 por kg','4 por kg'],['10 a 20 kg','1.000 + 50 por kg acima de 10','40 + 2 por kg acima de 10'],['Acima de 20 kg','1.500 + 20 por kg acima de 20','60 + 1 por kg acima de 20']])}<p>Não inclui déficit nem perdas em curso.</p><p><b>Teto (SBP, PRONAP 2025, não é diretriz formal):</b> raramente é necessário mais de 100 mL/h, ou de 2.500 mL/dia no masculino e 2.000 mL/dia no feminino.</p><p><b>Tipo de solução (AAP 2018):</b> de 28 dias a 18 anos, usar solução isotônica com KCl e glicose adequados, porque reduz o risco de hiponatremia.</p><p>A recomendação exclui: neonatos &lt; 28 dias ou em UTI neonatal, doença neurocirúrgica, cardiopatia, hepatopatia, câncer, disfunção renal, diabetes insípido, diarreia aquosa volumosa e grandes queimados.</p><p><b>Criança com doença aguda ou grave (ESPNIC 2022):</b> com risco de aumento do ADH, considerar 65% a 80% do volume calculado. Com insuficiência cardíaca, renal ou hepática, considerar 50% a 60%.</p>`},

{id:'manutad',cat:'Nefrologia',name:'Manutenção venosa do adulto',sub:'Água, eletrólitos e glicose no internado',
 src:'NICE CG174 (Intravenous fluid therapy in adults in hospital, 2013, atualizada em 2017)',
 form:()=>`<div class="form">${field('hvw','Peso (kg)','')}</div><fieldset><legend>Reduzir o volume (qualquer um)</legend>${chk0('hva','Idoso ou frágil')}${chk0('hvr','Insuficiência renal ou cardíaca')}${chk0('hvn','Desnutrido com risco de síndrome de realimentação')}</fieldset><fieldset><legend>Ajustes pelo peso</legend>${chk0('hvo',nt('Obesidade','Informe o peso ideal (ferramenta Peso ideal e ajustado)'))}${chk0('hvi','IMC acima de 40 kg/m²')}</fieldset>`,
 calc(){const w=num('hvw');if(!(w>0))return falta();
  const red=$('hva').checked||$('hvr').checked||$('hvn').checked,lo=red?20:25,hi=red?25:30,a=lo*w,b=hi*w,ob=$('hvo').checked||$('hvi').checked;
  const n=[];
  if(b>2500)n.push('Mais de 2,5 L por dia aumenta o risco de hiponatremia.');
  if(ob)n.push('Obesidade: usar o peso ideal e a faixa inferior por kg, e raramente ultrapassar 3 L por dia.');
  if($('hvi').checked)n.push('IMC acima de 40 kg/m²: solicitar avaliação especializada.');
  n.push('Potássio: arredondar para as apresentações comerciais disponíveis; o NICE orienta não adicioná-lo às bolsas, pelo risco.');
  n.push('Só para manutenção isolada, sem déficit, perdas em curso nem redistribuição. Reavaliar a clínica, os exames e o balanço hídrico.');
  const Lt=v=>fmt(v/1000,Math.round(v/10)%10?2:Math.round(v/100)%10?1:0);
  out(b>2500?'warn':'acc',Lt(a)+' a '+Lt(b),'L/dia','Água de manutenção',n,[['Água',fmt(lo,0)+' a '+fmt(hi,0)+' mL/kg/dia'],['Em mL','<span class="nw">'+fmt(a,0)+' a '+fmt(b,0)+' mL/dia</span>'],['Por hora',fmt(a/24,0)+' a '+fmt(b/24,0)+' mL/h'],['Na⁺, K⁺ e Cl⁻ (cada)','<span class="nw">cerca de '+fmt(w,w%1?1:0)+' mmol/dia</span>'],['Glicose','50 a 100 g/dia']])},
 how:()=>`<p><code>Água = 25 a 30 mL/kg/dia</code></p><p>Reduzir para 20 a 25 mL/kg/dia em idoso ou frágil, insuficiência renal ou cardíaca, e desnutrido com risco de síndrome de realimentação.</p><p><code>Sódio, potássio e cloreto = cerca de 1 mmol/kg/dia, de cada</code></p><p><code>Glicose = 50 a 100 g/dia</code>, para limitar a cetose de jejum. Não cobre a necessidade nutricional.</p><p>Vale para internado com 16 anos ou mais, só para manutenção isolada. Ressuscitação, reposição e redistribuição seguem outros algoritmos da diretriz. Em criança, usar o Holliday-Segar.</p><p>A diretriz completa exclui gestante, doença hepática ou renal grave, diabetes, queimados, uso de inotrópicos e monitorização intensiva.</p><p>Exemplo da diretriz para o 1º dia: cloreto de sódio 0,18% em glicose 4% com potássio 27 mmol/L. Mais de 2,5 L por dia aumenta o risco de hiponatremia.</p><p>Obesidade: ajustar ao peso ideal, com a faixa inferior por kg. IMC acima de 40 kg/m²: solicitar avaliação especializada.</p><p>Prescrição inicial; ajustar pela monitorização.</p>`},

{id:'ferroped',cat:'Pediatria',name:'Suplementação de ferro',sub:'Profilaxia e tratamento da deficiência de ferro no lactente',
 src:'SBP 2026 (Recomendações para o tratamento e prevenção da deficiência de ferro e anemia ferropriva em lactentes), Ministério da Saúde (PNSF)',
 form:()=>`<div class="stack">${sel('frs','Situação',[['_T','Profilaxia: termo, peso adequado'],['_P','Profilaxia: prematuro ou baixo peso'],['_D','Tratamento da anemia ferropriva']])}</div><div class="form"><div id="frwa" hidden>${field('fri','Idade (meses)')}</div><div id="frwp" hidden>${field('frp','Peso atual (kg)')}</div><div id="frwn" hidden>${field('frn','Peso ao nascer (g)')}</div></div><div id="frwd" hidden><fieldset><legend>Gravidade</legend>${chk0('frd','Desnutrição grave')}</fieldset></div>`,
 sync(){const m=$('frs').value;$('frwa').hidden=!(m==='_T'||m==='_P');$('frwp').hidden=!(m==='_P'||m==='_D');$('frwn').hidden=m!=='_P';$('frwd').hidden=m!=='_D'},
 calc(){const m=$('frs').value;if(!m)return falta();
  const a=num('fri'),w=num('frp'),n=num('frn');
  if(m==='_T'){if(!(a>=0))return falta();
   const R=[['1º ciclo','6 a 9 meses'],['Pausa','9 a 12 meses'],['2º ciclo','12 a 15 meses']];
   const DF='10 a 12,5',uso='Uso diário por 3 meses. Ferro elementar, dose fixa independente do peso.';
   if(a<6)return out('acc','','','Ainda não indicado','Iniciar aos 6 meses. Se usa leite de vaca, a diretriz admite iniciar aos 4 meses.',[['Dose',DF+' mg/dia de ferro elementar, dose fixa']].concat(R));
   if(a>=24)return out('acc','','','Fora da faixa','A suplementação profilática vai dos 6 aos 24 meses.',R);
   if(a<9)return out('ok',DF,'mg/dia','1º ciclo (6 a 9 meses)',uso,R.slice(1));
   if(a<12)return out('warn','','','Pausa (9 a 12 meses)','Pausa de 3 meses na suplementação. O 2º ciclo começa aos 12 meses.',[['Próximo ciclo','12 a 15 meses, '+DF+' mg/dia']]);
   if(a<15)return out('ok',DF,'mg/dia','2º ciclo (12 a 15 meses)',uso);
   return out('acc','','','Dois ciclos previstos concluídos','Dois ciclos de 3 meses, iniciados aos 6 e aos 12 meses.')}
  if(m==='_P'){if(!(a>=0&&w>0&&n>0))return falta();
   if(n>=2500)return out('warn','','','Fora da tabela','A diretriz só define dose para peso ao nascer < 2.500 g. Individualizar.');
   if(a<1)return out('acc','','','Ainda não indicado','Iniciar aos 30 dias de vida.');
   if(a>=24)return out('acc','','','Fora da faixa','O esquema vai até os 24 meses.');
   if(n===1500&&a<12)return out('warn','','','Limite não definido','A SBP usa 1.500 g nas duas faixas. Individualizar entre 2 e 3 mg/kg/dia.',[['2 mg/kg/dia',fmt(2*w,1)+' mg/dia'],['3 mg/kg/dia',fmt(3*w,1)+' mg/dia']]);
   const k=a>=12?1:n<1000?4:n<1500?3:2,t=a>=12?'12 a 24 meses, contínuo':'1º ano, a partir de 30 dias';
   return out('ok',fmt(k*w,1),'mg/dia',k+' mg/kg/dia',`${t}. Com fórmula infantil, descontar o ferro da dieta no cálculo.`,[['Dose por kg',k+' mg/kg/dia'],['Peso usado',fmt(w,2)+' kg (atual)']])}
  if(!(w>0))return falta();
  const g=$('frd').checked,r=[['Esquema','Dose única ou fracionada'],['Duração','3 a 6 meses, até normalizar Hb e estoques'],['Hemograma','30 a 45 dias após o início'],['Resposta esperada','Hb ≥ 1,0 g/dL acima da inicial']];
  if(g)return out('warn',fmt(3*w,0),'mg/dia','3 mg/kg/dia','Desnutrição grave: iniciar com 3 mg/kg/dia de ferro elementar na fase de reabilitação.',r);
  out('ok',fmt(3*w,0)+' a '+fmt(6*w,0),'mg/dia','3 a 6 mg/kg/dia','Ferro elementar. A diretriz não define dose máxima.',r)},
 how:()=>`${table(['Situação','Conduta'],[['Termo, peso adequado','10 a 12,5 mg/dia (dose fixa) em 2 ciclos de 3 meses, aos 6 e aos 12 meses, com pausa de 3 meses'],['Prematuro ou baixo peso, 1º ano','A partir de 30 dias: 2 mg/kg/dia (1.500 a &lt; 2.500 g), 3 mg/kg/dia (1.000 a &lt; 1.500 g), 4 mg/kg/dia (&lt; 1.000 g)'],['Prematuro ou baixo peso, 12 a 24 meses','1 mg/kg/dia contínuo, pelo peso atual'],['Tratamento','3 a 6 mg/kg/dia de ferro elementar por 3 a 6 meses']])}<p>A SBP 2026 substituiu o esquema de 1 mg/kg/dia contínuo e se alinhou ao Programa Nacional de Suplementação de Ferro.</p><p>Doses em mg de ferro elementar, não do sal. Conferir a concentração na bula.</p><p>Sem rastreio laboratorial de rotina em lactente saudável. Em risco (prematuridade, baixo peso, falha da suplementação, alimentação ou crescimento inadequados): hemograma, ferritina e PCR, de preferência entre 9 e 12 meses.</p><p>Com 1.500 g exatos, que a diretriz inclui nas duas faixas, as duas doses são mostradas. Peso usado no 1º ano: o atual.</p>`},

{id:'cort',cat:'Farmacologia',name:'Corticoides',sub:'Conversão de dose entre corticoides',
 src:'Liu et al., Allergy Asthma Clin Immunol 2013 (Tabela 3); ESE/Endocrine Society 2024',
 form:()=>`<div class="stack">${sel('cod','Corticoide em uso',[['_25','Cortisona'],['_20','Hidrocortisona'],['_5','Prednisona'],['_5p','Prednisolona'],['_4','Metilprednisolona'],['_0.75','Dexametasona'],['_0.6','Betametasona']])}<div class="form">${field('cdd','Dose (mg)','')}</div></div>`,
 calc(){const e=parseFloat($('cod').value.slice(1)),d=num('cdd');if(!(e>0))return falta();if(!(d>0))return falta();
  const u=d/e;const L=[['Cortisona',25],['Hidrocortisona',20],['Prednisona',5],['Prednisolona',5],['Metilprednisolona',4],['Dexametasona',0.75],['Betametasona',0.6]];
  out('acc',fmt(u*5,1),'mg','Prednisona equivalente','Dexametasona e betametasona: a diretriz ESE/Endocrine Society 2024 usa 0,5 mg como equivalente a 5 mg de prednisona. Aqui: 0,75 e 0,6 mg.',L.map(([n,q])=>[n,fmt(u*q,q<1?2:1)+' mg']))},
 how:()=>`${table(['Corticoide','Dose equivalente','Meia-vida biológica'],[['Cortisona','25 mg','Curta (8 a 12 h)'],['Hidrocor&shy;tisona','20 mg','Curta (8 a 12 h)'],['Prednisona','5 mg','Interme&shy;diária (12 a 36 h)'],['Prednisolona','5 mg','Interme&shy;diária (12 a 36 h)'],['Metilpredni&shy;solona','4 mg','Interme&shy;diária (12 a 36 h)'],['Dexameta&shy;sona','0,75 mg','Longa (36 a 72 h)'],['Betame&shy;tasona','0,6 mg','Longa (36 a 72 h)']])}<p>Doses equivalentes por via oral ou intravenosa.</p><p>Equivale só o efeito glicocorticoide. Hidrocortisona tem efeito mineralocorticoide relevante. Dexametasona quase nenhum.</p><p><b>ESE/Endocrine Society 2024:</b> mesmas doses, exceto dexametasona e betametasona, ambas com 0,5 mg. São estimativas.</p><p><b>Desmame:</b> uso por menos de 3 a 4 semanas pode ser suspenso sem reduzir aos poucos. Há risco de insuficiência adrenal com 3 a 4 semanas ou mais e dose acima de 4 a 6 mg por dia de prednisona.</p>`},

{id:'pam',cat:'Cardiologia',name:'PAM',sub:'Pressão de perfusão e alvo no choque',
 src:'Fórmula clássica, alvo em choque séptico: Surviving Sepsis Campaign 2026 (Prescott et al., Crit Care Med 2026), ILAS',
 form:()=>`<div class="form">${field('pms','PAS (mmHg)','')}${field('pmd','PAD (mmHg)','')}</div>`,
 calc(){const s=num('pms'),d=num('pmd');if(!(s>0&&d>0))return falta();if(d>=s)return out('neu','','','Valores incoerentes','PAD deve ser menor que PAS.');
  const p=r9((s+2*d)/3);out(p<65?'bad':'ok',fmtCut(p,[65],0,0),'mmHg',p<65?'Abaixo de 65':'≥ 65',`Pressão de pulso ${fmt(s-d,0)} mmHg`)},
 how:()=>`<p><code>PAM = (PAS + 2 × PAD) ÷ 3</code></p><p>Choque séptico: alvo inicial de PAM ≥ 65 mmHg.</p>`},

{id:'pid',cat:'Antropometria',name:'Peso ideal e ajustado',sub:'Peso para dose de medicamentos e ventilação',
 src:'Devine 1974, peso ajustado com fator 0,4',
 form:()=>`<div class="form">${field('pih','Altura (cm)','')}${field('piw','Peso real (kg)','')}${seg('pis',SEX)}</div>`,
 calc(){const h=num('pih'),w=num('piw'),s=segVal('pis');if(!(h>0&&w>0))return falta();
  const i=(s==='F'?45.5:50)+.91*(h-152.4);if(!(i>0))return out('neu','','','Fora da faixa','Altura baixa demais para a fórmula, que é de adultos.');const a=i+.4*(w-i);const r=r9(w/i*100);
  out('acc',fmt(i,1),'kg','Peso ideal',[h<152.4?'Fórmula de Devine definida a partir de 152,4 cm (5 pés)':'',r>=120?'Peso real ≥ 120% do ideal':''].filter(Boolean),[['Peso ajustado',fmt(a,1)+' kg'],['Peso real / ideal',fmt(r,0)+'%']])},
 how:()=>`<p><code>Homem = 50 + 0,91 × (altura − 152,4)</code><br><code>Mulher = 45,5 + 0,91 × (altura − 152,4)</code><br><code>Ajustado = ideal + 0,4 × (real − ideal)</code></p><p>Válido para altura ≥ 152 cm. Usado em doses de aminoglicosídeos, anestésicos e ventilação.</p>`},

{id:'cl24',cat:'Nefrologia',name:'ClCr urina 24 h',sub:'Função renal medida na urina de 24 h',
 src:'Fórmula clássica de depuração',
 form:()=>`<div class="form">${field('cuc','Creatinina urinária (mg/dL)','')}${field('cuv','Volume urinário 24 h (mL)','')}${field('cpc','Creatinina sérica (mg/dL)','')}</div>`,
 calc(){const u=num('cuc'),v=num('cuv'),p=num('cpc');if(!(u>0&&v>0&&p>0))return falta();
  const c=r9(u*v/(p*1440));out(c<60?'warn':'ok',fmtCut(c,[60],0,0),'mL/min','Clearance medido','Confirmar coleta completa de 24 h.',[['Creatinina excretada',fmt(u*v/100,0)+' mg/24 h']])},
 how:()=>`<p><code>ClCr = (Cr urinária × volume) ÷ (Cr sérica × 1.440)</code></p><p>Creatinina excretada esperada: cerca de 15 a 20 mg/kg/dia na mulher e 20 a 25 no homem. Valor muito abaixo sugere coleta incompleta.</p>`},

{id:'rac',cat:'Nefrologia',name:'Albuminúria (RAC)',sub:'Albuminúria e estágio A da DRC',
 src:'KDIGO 2012 e KDIGO 2024 (DRC)',
 form:()=>`<div class="form">${field('raa','Albumina urinária (mg/L)','')}${field('rac2','Creatinina urinária (mg/dL)','')}</div>`,
 calc(){const a=num('raa'),c=num('rac2');if(!(a>=0&&c>0))return falta();
  const r=r9(a/c*100);const g=r<30?['A1','ok','Normal a levemente aumentada']:r<=300?['A2','warn','Moderadamente aumentada']:['A3','bad','Gravemente aumentada'];
  out(g[1],fmtCut(r,[30,[300]],0,0),'mg/g',g[0],g[2])},
 how:()=>`<p><code>RAC (mg/g) = albumina (mg/L) ÷ creatinina (mg/dL) × 100</code></p>${table(['Categoria','RAC (mg/g)'],[['A1','&lt; 30'],['A2','30 a 300'],['A3','&gt; 300']])}<p>KDIGO 2024: confirmar RAC ≥ 30 mg/g com nova amostra da primeira urina da manhã. DRC exige alteração por mais de 3 meses.</p>`},

{id:'homa',cat:'Endocrinologia',name:'HOMA-IR e HOMA-β',sub:'Resistência insulínica e função da célula β',
 src:'Matthews et al., Diabetologia 1985; corte brasileiro: Geloneze et al., Arq Bras Endocrinol Metab 2009 (BRAMS)',
 form:()=>`<div class="form">${field('hog','Glicemia de jejum (mg/dL)','')}${field('hoi','Insulina de jejum (µU/mL)','')}</div>`,
 calc(){const g=num('hog'),i=num('hoi');if(!(g>0&&i>0))return falta();
  const r=g*i/405;const b=g>63?360*i/(g-63):NaN;
  out('acc',fmt(r,2),'','HOMA-IR','Ponto de corte varia com população e método.',[['HOMA-β',isNaN(b)?'Não calculável':fmt(b,0)+'%']])},
 how:()=>`<p><code>HOMA-IR = glicemia (mg/dL) × insulina ÷ 405</code><br><code>HOMA-β = 360 × insulina ÷ (glicemia − 63)</code></p><p>Não usar em quem usa insulina. Não há corte universal.</p><p><b>Brasil (BRAMS 2009), 18 a 78 anos sem diabetes:</b> HOMA-IR &gt; 2,7 indica resistência à insulina.</p>`},

{id:'ganz',cat:'Farmacologia',name:'Ferro (Ganzoni)',sub:'Dose total de ferro intravenoso',
 src:'Ganzoni, Schweiz Med Wochenschr 1970, PCDT Anemia por Deficiência de Ferro (MS, Portaria SAS/MS 1.247/2014)',
 form:()=>`<div class="form">${field('gzw','Peso (kg)','')}${field('gza','Hb atual (g/dL)','')}${field('gzt','Hb alvo (g/dL)','')}</div>`,
 calc(){const w=num('gzw'),a=num('gza'),t=num('gzt');if(!(w>0&&a>0&&t>0))return falta();if(t<=a)return out('neu','','','Alvo inválido','Hb alvo deve ser maior que a atual.');
  const st=w>=35?500:15*w;const d=w*(t-a)*2.4+st;
  out('acc',fmt(d,0),'mg','Ferro elementar total','Dividir conforme dose máxima do produto.',[['Hemoglobina',fmt(w*(t-a)*2.4,0)+' mg'],['Estoque',fmt(st,0)+' mg']])},
 how:()=>`<p><code>Déficit = peso × (Hb alvo − Hb atual) × 2,4 + estoque</code></p><p>Estoque: 500 mg se ≥ 35 kg. 15 mg/kg se &lt; 35 kg. Alvo usual: 15 g/dL (≥ 35 kg) e 13 g/dL (&lt; 35 kg).</p><p><b>PCDT (MS):</b> mesma fórmula, com 500 mg de estoque. Sacarato de hidróxido férrico: máx. 300 mg por aplicação, 1 a 3 vezes por semana, intervalo mínimo de 48 h.</p>`},

{id:'phq9',cat:'Psiquiatria',name:'PHQ-9',sub:'Rastreio e gravidade de depressão',
 src:'Kroenke et al., J Gen Intern Med 2001, validação brasileira Santos et al., Cad Saúde Pública 2013; USPSTF 2023',
 form:()=>{const o=[['0','Nenhuma vez'],['1','Vários dias'],['2','Mais da metade dos dias'],['3','Quase todos os dias']];
  const it=['Pouco interesse ou prazer nas coisas','Desânimo, tristeza ou falta de esperança','Dificuldade para dormir ou dormir demais','Cansaço ou pouca energia','Falta de apetite ou comer demais','Sentir-se mal consigo ou um fracasso','Dificuldade de concentração','Lentidão ou agitação percebida por outros','Pensar em se ferir ou que seria melhor estar morto'];
  return `<p class="note">Nas últimas 2 semanas, com que frequência:</p><div class="stack">${it.map((t,i)=>sel('pq'+(i+1),(i+1)+'. '+t,o)).join('')}</div>`},
 calc(){const t=sumSel(Array.from({length:9},(_,i)=>'pq'+(i+1)));const s9=+$('pq9').value>0;
  const g=t<=4?['Mínima','ok']:t<=9?['Leve','ok']:t<=14?['Moderada','warn']:t<=19?['Moderadamente grave','bad']:['Grave','bad'];
  out(s9?'bad':t===9?'warn':g[1],t,'/ 27',g[0],(s9?'Item 9 positivo (pensamentos de morte ou autolesão). ':'')+(t>=10?'≥ 10: rastreio positivo pelo corte original. ':t===9?'9: positivo pelo corte brasileiro (≥ 9). ':''))},
 how:()=>`${table(['PHQ-9','Gravidade'],[['0 a 4','Mínima'],['5 a 9','Leve'],['10 a 14','Moderada'],['15 a 19','Moderadamente grave'],['20 a 27','Grave']])}<p><b>Corte:</b> ≥ 10 no estudo original. Validação brasileira (Santos 2013): ≥ 9.</p><p>Rastreio, não diagnóstico. Item 9 positivo exige avaliação de risco.</p><p><b>USPSTF 2023:</b> rastrear depressão em todo adulto, inclusive gestante, puérpera e idoso. Rastreio positivo exige avaliação diagnóstica.</p>`},

{id:'gad7',cat:'Psiquiatria',name:'GAD-7',sub:'Rastreio de ansiedade',
 src:'Spitzer et al., Arch Intern Med 2006; USPSTF 2023',
 form:()=>{const o=[['0','Nenhuma vez'],['1','Vários dias'],['2','Mais da metade dos dias'],['3','Quase todos os dias']];
  const it=['Nervosismo, ansiedade ou tensão','Não conseguir parar ou controlar a preocupação','Preocupação excessiva com várias coisas','Dificuldade para relaxar','Inquietação, difícil ficar parado','Irritação fácil','Medo de que algo horrível aconteça'];
  return `<p class="note">Nas últimas 2 semanas, com que frequência:</p><div class="stack">${it.map((t,i)=>sel('ga'+(i+1),(i+1)+'. '+t,o)).join('')}</div>`},
 calc(){const t=sumSel(Array.from({length:7},(_,i)=>'ga'+(i+1)));
  const g=t<=4?['Mínima','ok']:t<=9?['Leve','ok']:t<=14?['Moderada','warn']:['Grave','bad'];
  out(g[1],t,'/ 21',g[0],t>=10?'≥ 10: rastreio positivo para ansiedade.':'')},
 how:()=>`${table(['GAD-7','Ansiedade'],[['0 a 4','Mínima'],['5 a 9','Leve'],['10 a 14','Moderada'],['15 a 21','Grave']])}<p>Rastreio, não diagnóstico.</p><p><b>USPSTF 2023:</b> rastrear ansiedade até 64 anos, inclusive gestante e puérpera. A partir de 65 anos, evidência insuficiente.</p>`},

{id:'fager',cat:'Psiquiatria',name:'Fagerström',sub:'Dependência de nicotina',
 src:'Heatherton et al., Br J Addict 1991, SBC (Diretriz de Prevenção Cardiovascular 2019); PCDT do Tabagismo (Ministério da Saúde 2020)',
 form:()=>`<div class="stack">
  ${sel('fg1','Tempo até o 1º cigarro ao acordar',[['3','Até 5 min'],['2','6 a 30 min'],['1','31 a 60 min'],['0','Mais de 60 min']])}
  ${sel('fg2','Difícil não fumar em locais proibidos?',[['1','Sim'],['0','Não']])}
  ${sel('fg3','Cigarro que traz mais satisfação',[['1','O primeiro da manhã'],['0','Outros']])}
  ${sel('fg4','Cigarros por dia',[['0','Até 10'],['1','11 a 20'],['2','21 a 30'],['3','31 ou mais']])}
  ${sel('fg5','Fuma mais pela manhã?',[['1','Sim'],['0','Não']])}
  ${sel('fg6','Fuma mesmo doente, acamado?',[['1','Sim'],['0','Não']])}</div>`,
 calc(){const t=sumSel(['fg1','fg2','fg3','fg4','fg5','fg6']);
  const g=t<=2?['Muito baixa','ok']:t<=4?['Baixa','ok']:t===5?['Média','warn']:t<=7?['Elevada','bad']:['Muito elevada','bad'];
  out(g[1],t,'/ 10',g[0],t>=6?'Dependência alta: maior chance de abstinência intensa.':'')},
 how:()=>`${table(['Pontos','Dependência'],[['0 a 2','Muito baixa'],['3 a 4','Baixa'],['5','Média'],['6 a 7','Elevada'],['8 a 10','Muito elevada']])}<p><b>PCDT do Tabagismo 2020:</b> escore ≤ 4 é um dos critérios para aconselhamento estruturado sem medicamento. Os outros: sem sintomas de abstinência, até 5 cigarros por dia ou 1º cigarro 1 hora ou mais após acordar.</p>`},

{id:'findrisc',cat:'Endocrinologia',name:'FINDRISC',sub:'Risco de DM2 em 10 anos',
 src:'Lindström & Tuomilehto, Diabetes Care 2003; formulário da Finnish Diabetes Association (0 a 26 pontos); SBD 2025 (rastreamento do diabetes)',
 form:()=>`<div class="form">${field('fda','Idade (anos)','')}${field('fdw','Peso (kg)','')}${field('fdh','Altura (cm)','')}${field('fdc','Cintura (cm)','')}${seg('fds',SEX)}</div>
  <div class="stack">${sel('fd1','Atividade física ≥ 30 min por dia',[['0','Sim'],['2','Não']])}
  ${sel('fd2','Come verduras ou frutas todo dia',[['0','Sim'],['1','Não']])}
  ${sel('fd3','Usa remédio para pressão',[['0','Não'],['2','Sim']])}
  ${sel('fd4','Já teve glicemia alta',[['0','Não'],['5','Sim']])}
  ${sel('fd5','Familiar com diabetes',[['0','Não'],['3','Avô, tio ou primo'],['5','Pai, mãe, irmão ou filho']])}</div>`,
 calc(){const a=num('fda'),w=num('fdw'),h=num('fdh')/100,c=num('fdc'),s=segVal('fds');if(!(a>0&&w>0&&h>0&&c>0))return falta();
  const b=imc(w,h);const pa=a<45?0:a<55?2:a<65?3:4;const pb=b<25?0:b<=30?1:3;
  const pc=s==='M'?(c<94?0:c<=102?3:4):(c<80?0:c<=88?3:4);
  const t=pa+pb+pc+sumSel(['fd1','fd2','fd3','fd4','fd5']);
  const g=t<7?['Baixo','ok','cerca de 1 em 100']:t<=11?['Levemente elevado','ok','cerca de 1 em 25']:t<=14?['Moderado','warn','cerca de 1 em 6']:t<=20?['Alto','bad','cerca de 1 em 3']:['Muito alto','bad','cerca de 1 em 2'];
  out(g[1],t,'/ 26',g[0],`Risco de DM2 em 10 anos: ${g[2]}.`,[['IMC',fmtCut(b,[25,30],true)+' kg/m²']])},
 how:()=>`${table(['Item','Pontos'],[['Idade 45 a 54 / 55 a 64 / &gt; 64','2 / 3 / 4'],['IMC 25 a 30 / &gt; 30','1 / 3'],['Cintura H 94 a 102 / &gt; 102','3 / 4'],['Cintura M 80 a 88 / &gt; 88','3 / 4'],['Sem atividade física diária','2'],['Sem verduras ou frutas diárias','1'],['Anti-hipertensivo','2'],['Glicemia alta prévia','5'],['Familiar 2º / 1º grau','3 / 5']])}${table(['Total','Risco','10 anos'],[['&lt; 7','Baixo','1%'],['7 a 11','Levemente elevado','4%'],['12 a 14','Moderado','17%'],['15 a 20','Alto','33%'],['&gt; 20','Muito alto','50%']])}<p><b>SBD 2025:</b> FINDRISC ≥ 15 (alto ou muito alto) indica rastrear diabetes com exame, inclusive de 18 a 34 anos. A partir de 35 anos, rastrear todos.</p>`},

{id:'meem',cat:'Geriatria',name:'MEEM',sub:'Rastreio de declínio cognitivo',
 src:'Folstein et al. 1975, versão brasileira e notas de Brucki et al., Arq Neuropsiquiatr 2003; cortes da Academia Brasileira de Neurologia 2022',
 form:()=>`<p class="note">Marque cada acerto. 1 ponto por item, sem dicas. Rastreio, não diagnóstico.</p>
  ${radios('mesc','Escolaridade',[['_20','Analfabeto'],['_25','1 a 4 anos'],['_26.5','5 a 8 anos'],['_28','9 a 11 anos'],['_29','Mais de 11 anos']])}
  <fieldset><legend>Orientação temporal</legend><p class="note">Pergunte o dia da semana, o dia do mês, o mês, o ano e a hora. Hora: aceitar até 1 h de diferença.</p>${chk('mt1','Dia da semana')}${chk('mt2','Dia do mês')}${chk('mt3','Mês')}${chk('mt4','Ano')}${chk('mt5','Hora aproximada')}</fieldset>
  <fieldset><legend>Orientação espacial</legend><p class="note">Pergunte onde está: o local, a instituição, o bairro ou rua próxima, a cidade e o estado.</p>${chk('ms1','Local específico (sala, consultório)')}${chk('ms2','Instituição (hospital, clínica, casa)')}${chk('ms3','Bairro ou rua próxima')}${chk('ms4','Cidade')}${chk('ms5','Estado')}</fieldset>
  <fieldset><legend>Registro</legend><p class="note">Diga carro, vaso e tijolo, uma por segundo. Logo em seguida, peça para repetir. Avise que vai perguntar de novo mais tarde. Conta só a primeira tentativa. Pode repetir até 3 vezes para aprender, sem pontuar.</p>${chk('mr1','Carro')}${chk('mr2','Vaso')}${chk('mr3','Tijolo')}</fieldset>
  <fieldset><legend>Cálculo: 100 − 7</legend><p class="note">Peça para subtrair 7 de 100 e continuar subtraindo 7, cinco vezes. 1 ponto por resposta certa.</p>${chk('mc1','93')}${chk('mc2','86')}${chk('mc3','79')}${chk('mc4','72')}${chk('mc5','65')}</fieldset>
  <fieldset><legend>Evocação</legend><p class="note">Logo após o cálculo, peça as 3 palavras do registro, sem dar dicas.</p>${chk('mv1','Carro')}${chk('mv2','Vaso')}${chk('mv3','Tijolo')}</fieldset>
  <fieldset><legend>Linguagem</legend><p class="note">Mostre um relógio e uma caneta e peça o nome. Peça para repetir a frase. Dê o comando de uma vez: pegue o papel com a mão direita, dobre ao meio e coloque no chão. Mostre "FECHE OS OLHOS" para ler e fazer. Peça para escrever uma frase. Peça para copiar o desenho.</p>${chk('ml1','Nomeia relógio')}${chk('ml2','Nomeia caneta')}${chk('ml3','Repete "nem aqui, nem ali, nem lá"')}${chk('ml4','Pega o papel com a mão direita')}${chk('ml5','Dobra ao meio')}${chk('ml6','Coloca no chão')}${chk('ml7','Lê e obedece "feche os olhos"')}${chk('ml8','Escreve uma frase com sentido')}${chk('ml9','Copia o desenho')}<p class="note">Escrita: erros de grafia não contam. Desenho: 2 pentágonos com interseção de 4 lados.</p></fieldset>
  <div class="pac"><span class="note">Mostrar ao paciente</span><p class="pac1">FECHE OS OLHOS</p><svg viewBox="0 0 124 80" class="pent" role="img" aria-label="Dois pentágonos que se cruzam"><g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"><polygon points="70,40 49.3,68.5 15.7,57.6 15.7,22.4 49.3,11.5"/><polygon points="54,40 74.7,11.5 108.3,22.4 108.3,57.6 74.7,68.5"/></g></svg></div>`,
 calc(){const D=[['Orientação temporal','mt',5],['Orientação espacial','ms',5],['Registro','mr',3],['Cálculo','mc',5],['Evocação','mv',3],['Linguagem','ml',9]];
  const sc=D.map(([n,p,k])=>[n,pts(Array.from({length:k},(_,i)=>p+(i+1))),k]);const t=sc.reduce((a,x)=>a+x[1],0);
  const rows=sc.map(([n,v,k])=>[n,`${v} / ${k}`]);const e=document.querySelector('input[name="mesc"]:checked').value;
  const c=parseFloat(e.slice(1));const low=t<c;
  out(low?'warn':'ok',t,'/ 30',low?'Abaixo da referência':'Dentro da referência',`Mediana para a escolaridade: ${fmt(c,c%1?1:0)}.`,rows)},
 how:()=>`${table(['Escolaridade','Mediana (Brucki 2003)'],[['Analfabeto','20'],['1 a 4 anos','25'],['5 a 8 anos','26,5'],['9 a 11 anos','28'],['Mais de 11 anos','29']])}<p><b>Academia Brasileira de Neurologia 2022</b> sugere investigar com: analfabeto ≤ 19, 1 a 4 anos ≤ 24, 5 a 8 anos ≤ 26, 9 a 11 anos ≤ 27 e 12 anos ou mais ≤ 28. São os mesmos limites usados aqui.</p>`},

{id:'spesi',cat:'Vascular',name:'sPESI',sub:'Mortalidade em 30 dias no TEP',
 src:'Jiménez et al., Arch Intern Med 2010, ESC 2019 e AHA/ACC 2026 (TEP agudo)',
 form:()=>`<fieldset><legend>Critérios</legend>${chk('sp1','Idade &gt; 80 anos')}${chk('sp2','Câncer')}${chk('sp3','Doença cardiopulmonar crônica (IC ou pneumopatia)')}${chk('sp4','FC ≥ 110 bpm')}${chk('sp5','PAS &lt; 100 mmHg')}${chk('sp6','SpO₂ &lt; 90%')}</fieldset>`,
 calc(){const t=pts(['sp1','sp2','sp3','sp4','sp5','sp6']);
  out(t?'bad':'ok',t,'pontos',t?'Alto risco':'Baixo risco',t?'Mortalidade em 30 dias de 10,9% na derivação e 8,9% na validação. Internar e dosar troponina ou BNP e lactato (AHA/ACC 2026).':'Mortalidade em 30 dias de 1,0% na derivação e 1,1% na validação. Tratamento ambulatorial ou alta precoce são opções (AHA/ACC 2026).')},
 how:()=>`<p>1 ponto por critério. 0 = baixo risco. ≥ 1 = alto risco de mortalidade em 30 dias.</p><p>Não usar em TEP com instabilidade hemodinâmica, que já é alto risco.</p><p><b>AHA/ACC 2026, TEP sintomático:</b></p><p>sPESI 0 é categoria B, em geral com alta precoce. Para tratar em casa: acesso imediato ao anticoagulante e seguimento rápido garantido.</p><p>sPESI ≥ 1 é categoria C: internar. Categorias D e E: falência cardiopulmonar iminente ou instalada.</p>`},

{id:'westley',cat:'Pediatria',name:'Westley',sub:'Gravidade do crupe',
 src:'Westley et al., Am J Dis Child 1978; faixas: Cutrera et al., Ital J Pediatr 2017',
 form:()=>`<div class="stack">
  ${sel('wy1','Nível de consciência',[['0','Normal'],['5','Desorientado']])}
  ${sel('wy2','Cianose',[['0','Ausente'],['4','Com agitação'],['5','Em repouso']])}
  ${sel('wy3','Estridor',[['0','Ausente'],['1','Com agitação'],['2','Em repouso']])}
  ${sel('wy4','Entrada de ar',[['0','Normal'],['1','Diminuída'],['2','Muito diminuída']])}
  ${sel('wy5','Retrações',[['0','Ausentes'],['1','Leves'],['2','Moderadas'],['3','Graves']])}</div>`,
 calc(){const t=sumSel(['wy1','wy2','wy3','wy4','wy5']);
  const g=t<=2?['Leve','ok']:t<=5?['Moderado','warn']:t<=11?['Grave','bad']:['Insuficiência respiratória iminente','bad'];
  out(g[1],t,'/ 17',g[0],'')},
 how:()=>`${table(['Westley','Gravidade'],[['≤ 2','Leve'],['3 a 5','Moderado'],['6 a 11','Grave'],['≥ 12','Insuficiência respiratória iminente']])}<p>As faixas não estão no artigo original e variam entre as fontes.</p><p>A Sociedade Canadense de Pediatria (2026) classifica a gravidade pela clínica, sem pontos.</p>`},

{id:'ich',cat:'Neurologia',name:'ICH Score',sub:'Mortalidade na hemorragia intracerebral',
 src:'Hemphill et al., Stroke 2001; ESO/EANS 2025 (hemorragia intracerebral); AHA/ASA 2026',
 form:()=>`<div class="stack">
  ${sel('ih1','Glasgow',[['2','3 a 4'],['1','5 a 12'],['0','13 a 15']])}
  ${sel('ih2','Volume do hematoma',[['1','≥ 30 mL'],['0','&lt; 30 mL']])}
  ${sel('ih5','Idade',[['1','≥ 80 anos'],['0','&lt; 80 anos']])}
  <fieldset><legend>Na TC</legend>${chk('ih3','Inundação ventricular')}${chk('ih4','Origem infratentorial')}</fieldset></div>`,
 calc(){const t=sumSel(['ih1','ih2','ih5'])+pts(['ih3','ih4']);const m=['0%','13%','26%','72%','97%','100%'][t]||'sem dados (nenhum caso na coorte)';
  out(t<=1?'ok':t<=2?'warn':'bad',t,'/ 6',`Mortalidade em 30 dias: ${m}`,'Dado da coorte original. Não limitar tratamento só pelo escore. Sem limitação prévia documentada, manter tratamento agressivo por pelo menos 48 h (AHA/ASA 2026).')},
 how:()=>`<p>Volume (ABC/2): A × B × C ÷ 2, em cm, na TC.</p>${table(['ICH','Mortalidade 30 dias'],[['0','0%'],['1','13%'],['2','26%'],['3','72%'],['4','97%'],['5','100%']])}<p>Nenhum paciente com 6 pontos na coorte original.</p><p><b>AHA/ASA 2026:</b> medir a gravidade na avaliação inicial. Não usar o escore como única base para prognóstico nem para limitar suporte de vida.</p><p><b>ESO/EANS 2025:</b> não limitar tratamento de rotina nas primeiras 24 h.</p>`},

{id:'hunt',cat:'Neurologia',name:'Hunt-Hess',sub:'Gravidade clínica da hemorragia subaracnóidea',
 src:'Hunt & Hess, J Neurosurg 1968; AHA/ASA 2023',
 form:()=>radios('hh','Quadro clínico',[['1','Assintomático ou cefaleia leve e leve rigidez de nuca','I'],['2','Cefaleia moderada a grave, rigidez de nuca, sem déficit além de par craniano','II'],['3','Sonolência, confusão ou déficit focal leve','III'],['4','Torpor, hemiparesia moderada a grave','IV'],['5','Coma profundo, descerebração, aspecto moribundo','V']]),
 calc(){const v=+document.querySelector('input[name="hh"]:checked').value;
  out(v<=2?'ok':v===3?'warn':'bad',['','I','II','III','IV','V'][v],'','Grau '+['','I','II','III','IV','V'][v],'Doença sistêmica grave ou vasoespasmo importante: somar 1 grau.')},
 how:()=>`<p>Graus I a V. Maior grau, pior prognóstico. Somar 1 grau se houver doença sistêmica grave (HAS, DM, DPOC) ou vasoespasmo grave na angiografia.</p><p><b>AHA/ASA 2023:</b> recomenda Hunt-Hess ou WFNS para definir a gravidade inicial e prever o desfecho. Graus 4 e 5 são alto grau: tratar o aneurisma ainda é razoável, depois de discutir o prognóstico com a família.</p>`},

{id:'rankin',cat:'Neurologia',name:'Rankin modificada',sub:'Incapacidade após AVC',
 src:'van Swieten et al., Stroke 1988',
 form:()=>radios('rk','Situação atual',[['0','Sem sintomas','0'],['1','Sintomas sem incapacidade. Faz todas as atividades habituais','1'],['2','Incapacidade leve. Cuida de si sem ajuda, mas não faz tudo o que fazia','2'],['3','Incapacidade moderada. Precisa de alguma ajuda, anda sem auxílio','3'],['4','Incapacidade moderada a grave. Não anda sem ajuda nem cuida de si','4'],['5','Incapacidade grave. Acamado, incontinente, cuidado constante','5'],['6','Óbito','6']]),
 calc(){const v=+document.querySelector('input[name="rk"]:checked').value;
  out(v<=2?'ok':v<=3?'warn':'bad',v,'/ 6',v<=2?'Independente':v<=5?'Dependente':'Óbito','mRS 0 a 2 costuma ser usado como desfecho favorável.')},
 how:()=>`${table(['mRS','Descrição'],[['0','Sem sintomas'],['1','Sem incapacidade significativa'],['2','Incapacidade leve'],['3','Incapacidade moderada'],['4','Moderada a grave'],['5','Grave'],['6','Óbito']])}`},

{id:'killip',cat:'Cardiologia',name:'Killip',sub:'Gravidade da IC e mortalidade no IAM',
 src:'Killip & Kimball, Am J Cardiol 1967; ACC/AHA 2025',
 form:()=>radios('kl','Exame clínico',[['1','Sem sinais de IC','I'],['2','Estertores em bases, B3 ou turgência jugular','II'],['3','Edema agudo de pulmão','III'],['4','Choque cardiogênico','IV']]),
 calc(){const v=+document.querySelector('input[name="kl"]:checked').value;
  out(v===1?'ok':v===2?'warn':'bad',['','I','II','III','IV'][v],'','Killip '+['','I','II','III','IV'][v],`Mortalidade hospitalar na série original: ${['','6%','17%','38%','81%'][v]}.`)},
 how:()=>`${table(['Classe','Achado','Mortalidade (1967)'],[['I','Sem IC','6%'],['II','Estertores, B3, turgência jugular','17%'],['III','Edema agudo de pulmão','38%'],['IV','Choque cardiogênico','81%']])}<p>Mortalidade atual é menor com reperfusão. A classe segue como marcador prognóstico.</p>`},

{id:'stopbang',cat:'Cirurgia',name:'STOP-Bang',sub:'Rastreio de apneia do sono',
 src:'Chung et al., Anesthesiology 2008 e Chest 2016',
 form:()=>`<fieldset><legend>Critérios</legend>${chk('sb1','Ronco alto')}${chk('sb2','Cansaço ou sonolência durante o dia')}${chk('sb3','Alguém viu parar de respirar dormindo')}${chk('sb4','Pressão alta tratada')}${chk('sb5','IMC &gt; 35')}${chk('sb6','Idade &gt; 50 anos')}${chk('sb7','Pescoço &gt; 40 cm')}${chk('sb8','Sexo masculino')}</fieldset>`,
 calc(){const t=pts(['sb1','sb2','sb3','sb4','sb5','sb6','sb7','sb8']);
  const c=t<5&&pts(['sb1','sb2','sb3','sb4'])>=2&&pts(['sb5','sb7','sb8'])>0;
  const g=t<=2?['Baixo risco','ok']:t<=4&&!c?['Risco intermediário','warn']:['Alto risco','bad'];
  out(g[1],t,'/ 8',g[0],c?'Alto risco pela combinação: ≥ 2 dos 4 primeiros itens + sexo masculino, IMC &gt; 35 ou pescoço &gt; 40 cm.':'')},
 how:()=>`${table(['Pontos','Risco de AOS moderada a grave'],[['0 a 2','Baixo'],['3 a 4','Intermediário'],['5 a 8','Alto']])}<p><b>Também é alto risco:</b> ≥ 2 dos 4 primeiros itens + sexo masculino, IMC &gt; 35 ou pescoço &gt; 40 cm.</p>`},

{id:'cage',cat:'Psiquiatria',name:'CAGE',sub:'Rastreio de uso problemático de álcool',
 src:'Ewing, JAMA 1984, versão brasileira Masur & Monteiro 1983; diretriz canadense 2026 (CMAJ)',
 form:()=>`<fieldset><legend>Perguntas</legend>${chk('cg1','Já sentiu que devia diminuir a bebida?')}${chk('cg2','Já se irritou com críticas ao seu modo de beber?')}${chk('cg3','Já se sentiu culpado pela maneira de beber?')}${chk('cg4','Já bebeu pela manhã para diminuir o nervosismo ou a ressaca?')}</fieldset>`,
 calc(){const t=pts(['cg1','cg2','cg3','cg4']);out(t>=2?'bad':'ok',t,'/ 4',t>=2?'Positivo':'Negativo',t>=2?'≥ 2: rastreio positivo.':'')},
 how:()=>`<p>≥ 2 respostas positivas sugerem uso problemático ou dependência.</p><p>Mesmo 1 resposta positiva pede investigação (Ewing 1984).</p><p><b>Diretriz canadense 2026:</b> deixou de recomendar CAGE e AUDIT-C no rastreio. Propõe perguntar o consumo e, se houver problema com a bebida, ir direto à entrevista pelos critérios do DSM-5.</p>`},

{id:'fois',cat:'Fonoaudiologia',name:'FOIS',sub:'Nível de ingestão oral funcional',
 src:'Crary et al., Arch Phys Med Rehabil 2005;86:1516-20 (tradução do app)',
 form:()=>radios('fo','Alimentação atual',[['1','Nada por via oral','1'],['2','Dependente de sonda, com tentativas mínimas de alimento ou líquido por via oral','2'],['3','Dependente de sonda, com ingestão oral consistente de alimento ou líquido','3'],['4','Dieta oral total de uma única consistência','4'],['5','Dieta oral total com múltiplas consistências, mas com preparo especial ou compensações','5'],['6','Dieta oral total com múltiplas consistências sem preparo especial, mas com restrição de alguns alimentos','6'],['7','Dieta oral total sem restrições','7']]),
 calc(){const v=+document.querySelector('input[name="fo"]:checked').value;out(v<=3?'bad':v<=6?'warn':'ok',v,'/ 7','FOIS '+v,v<=3?'Níveis 1 a 3: dependência de sonda.':v<=6?'Níveis 4 a 6: dieta oral total com restrições.':'Nível 7: dieta oral total sem restrições.')},
 how:()=>`${table(['Nível','Ingestão'],[['1','Nada por via oral'],['2','Sonda, com tentativas mínimas por via oral'],['3','Sonda, com ingestão oral consistente'],['4','Via oral total, uma consistência'],['5','Via oral total, várias consistências, com preparo ou compensações'],['6','Via oral total, sem preparo especial, com restrição de alguns alimentos'],['7','Via oral total, sem restrições']])}<p>Escala de 7 níveis criada para registrar a mudança da ingestão oral no AVC.</p><p>Níveis 1 a 3: dependência de sonda. Níveis 4 a 7: dieta oral total.</p>`},

{id:'pas',cat:'Fonoaudiologia',name:'Penetração-aspiração (PAS)',sub:'Profundidade da penetração ou aspiração na deglutição',
 src:'Rosenbek et al., Dysphagia 1996;11:93-8 (tradução do app)',
 form:()=>radios('pa','Evento na deglutição',[['1','O material não entra na via aérea','1'],['2','O material entra na via aérea, permanece acima das pregas vocais e é expelido','2'],['3','O material entra na via aérea, permanece acima das pregas vocais e não é expelido','3'],['4','O material entra na via aérea, contata as pregas vocais e é expelido','4'],['5','O material entra na via aérea, contata as pregas vocais e não é expelido','5'],['6','O material entra na via aérea, passa abaixo das pregas vocais e é expelido para a laringe ou para fora da via aérea','6'],['7','O material entra na via aérea, passa abaixo das pregas vocais e não é expelido da traqueia, apesar do esforço','7'],['8','O material entra na via aérea, passa abaixo das pregas vocais e não há esforço para expelir','8']]),
 calc(){const v=+document.querySelector('input[name="pa"]:checked').value;out(v===1?'ok':v<=5?'warn':'bad',v,'/ 8',v===1?'Sem entrada na via aérea':v<=5?'Penetração':'Aspiração','O escore vem da profundidade que o material atinge na via aérea e de ele ser ou não expelido.')},
 how:()=>`${table(['Escore','Achado'],[['1','Não entra na via aérea'],['2','Acima das pregas vocais, expelido'],['3','Acima das pregas vocais, não expelido'],['4','Contata as pregas vocais, expelido'],['5','Contata as pregas vocais, não expelido'],['6','Abaixo das pregas vocais, expelido para a laringe ou para fora'],['7','Abaixo das pregas vocais, não expelido apesar do esforço'],['8','Abaixo das pregas vocais, sem esforço para expelir']])}<p>Escala de 8 pontos aplicada às imagens da videofluoroscopia ou da nasofibroscopia da deglutição.</p><p>Penetração: o material para acima das pregas vocais ou em contato com elas. Aspiração: o material passa abaixo das pregas vocais.</p>`},

{id:'eat10',cat:'Fonoaudiologia',name:'EAT-10',sub:'Autoavaliação de risco de disfagia',
 src:'Belafsky et al., Ann Otol Rhinol Laryngol 2008; versão brasileira: Gonçalves, Remaili e Behlau, CoDAS 2013; ESO/ESSD 2021',
 form:()=>{const Q=['Meu problema para engolir me faz perder peso.','Meu problema para engolir não me deixa comer fora de casa.','Preciso fazer força para beber líquidos.','Preciso fazer força para engolir comida (sólidos).','Preciso fazer força para engolir remédios.','Dói para engolir.','Meu problema para engolir me tira o prazer de comer.','Fico com comida presa/entalada na garganta.','Eu tusso quando como.','Engolir me deixa estressado.'],O=[['0','0'],['1','1'],['2','2'],['3','3'],['4','4']];
  return `<p class="note">O quanto essas situações são um problema para você? 0 = não é um problema, 4 = é um problema muito grande.</p>${Q.map((q,i)=>segd('ea'+(i+1),(i+1)+'. '+q,O,-1,'g5')).join('')}`},
 calc(){const t=Array.from({length:10},(_,i)=>+segVal('ea'+(i+1))).reduce((a,b)=>a+b,0);
  out(t>=3?'warn':'ok',t,'/ 40',t>=3?'Risco de disfagia':'Abaixo do corte',t>=3?'Encaminhar para avaliação fonoaudiológica da deglutição.':'Escore abaixo de 3.')},
 how:()=>`<p>10 perguntas respondidas pelo paciente, de 0 a 4 pontos cada (total de 0 a 40).</p><p>Escore ≥ 3 indica risco de disfagia: encaminhar para avaliação fonoaudiológica da deglutição.</p>`},
{id:'ohis',cat:'Odontologia',name:'IHO-S',sub:'Índice de higiene oral simplificado',
 src:'Greene & Vermillion, J Am Dent Assoc 1964;68:7-13 (tradução do app)',
 form:()=>{const S=[['Molar superior direito','vestibular'],['Incisivo central superior direito','vestibular'],['Molar superior esquerdo','vestibular'],['Molar inferior esquerdo','lingual'],['Incisivo central inferior esquerdo','vestibular'],['Molar inferior direito','lingual']],O=[['x','Aus.'],['0','0'],['1','1'],['2','2'],['3','3']];
  return `<p class="note">Escolha Aus. na superfície não examinada, por dente ausente. É preciso examinar ao menos 2 das 6 superfícies.</p>${S.map(([t,f],i)=>`<fieldset><legend>${t}</legend><p class="note">Face ${f}.</p>${segd('oh'+i+'d','Debris',O,0,'g5')}${segd('oh'+i+'c','Cálculo',O,0,'g5')}</fieldset>`).join('')}`},
 calc(){const A=k=>[0,1,2,3,4,5].map(i=>segVal('oh'+i+k)).filter(v=>v!=='x').map(Number),d=A('d'),c=A('c');
  if(d.length<2||c.length<2)return out('acc','','','','Marque ao menos 2 superfícies de debris e 2 de cálculo.');
  const di=d.reduce((a,b)=>a+b,0)/d.length,ci=c.reduce((a,b)=>a+b,0)/c.length;
  out('acc',fmt(di+ci,2),'/ 6','DI-S + CI-S',`Debris em ${d.length} e cálculo em ${c.length} superfícies.`,[['DI-S (debris)',fmt(di,2)],['CI-S (cálculo)',fmt(ci,2)]])},
 how:()=>`${table(['Escore','Debris'],[['0','Sem debris nem mancha'],['1','Debris mole em até 1/3 da superfície, ou mancha extrínseca sem debris'],['2','Debris mole em mais de 1/3 e até 2/3'],['3','Debris mole em mais de 2/3']])}${table(['Escore','Cálculo'],[['0','Sem cálculo'],['1','Supragengival em até 1/3 da superfície'],['2','Supragengival em mais de 1/3 e até 2/3, ou pontos isolados de cálculo subgengival na região cervical'],['3','Supragengival em mais de 2/3, ou faixa contínua e espessa de cálculo subgengival na região cervical']])}<p><code>DI-S = soma dos escores de debris ÷ superfícies examinadas</code><br><code>CI-S = soma dos escores de cálculo ÷ superfícies examinadas</code><br><code>IHO-S = DI-S + CI-S</code></p><p>DI-S e CI-S vão de 0 a 3. O IHO-S vai de 0 a 6.</p><p>Superfícies: vestibular dos molares superiores, lingual dos molares inferiores e vestibular dos incisivos centrais superior direito e inferior esquerdo.</p><p>Molar é o primeiro dente totalmente irrompido depois do segundo pré-molar. Incisivo ausente: usar o central do lado oposto. Dente com coroa total ou superfície reduzida por cárie ou trauma não é pontuado: examinar outro dente.</p><p>Sem classificação em bom, regular ou ruim.</p><p><b>No AVC agudo (ESO/ESSD 2021):</b> triar disfagia em todos, o mais cedo possível após a admissão. Se a triagem falhar ou houver fator de risco, avaliar a deglutição, de preferência com videoendoscopia.</p>`},

{id:'cpod',cat:'Odontologia',name:'CPO-D e ceo-d',sub:'Índice de cárie dentária',
 src:'Klein & Palmer 1937; critérios da OMS usados no SB Brasil (Ministério da Saúde)',
 form:()=>`${segd('cpt','Dentição',[['p','Permanente (CPO-D)'],['d','Decídua (ceo-d)']])}<div id="cpw1" hidden><div class="form">${field('cpoc','Cariados (dentes)','')}${field('cpop','Perdidos por cárie (dentes)','')}${field('cpoo','Obturados (dentes)','')}</div></div><div id="cpw2" hidden><div class="form">${field('ceoc','Cariados (dentes)','')}${field('ceoe','Extração indicada (dentes)','')}${field('ceoo','Obturados (dentes)','')}</div></div>`,
 sync(){const t=segVal('cpt');$('cpw1').hidden=t!=='p';$('cpw2').hidden=t!=='d'},
 calc(){const t=segVal('cpt');if(!t)return falta();
  const v=(t==='p'?['cpoc','cpop','cpoo']:['ceoc','ceoe','ceoo']).map(num);
  if(v.some(x=>isNaN(x)))return out('acc','','','','Informe os três valores (use 0 quando não houver).');
  const s=v[0]+v[1]+v[2],mx=t==='p'?32:20;
  if(s>mx)return out('warn','','','','A soma passa de '+mx+' dentes '+(t==='p'?'permanentes':'decíduos')+'.');
  out('acc',fmt(s,0),'/ '+mx,t==='p'?'CPO-D':'ceo-d','',t==='p'?[['Cariados (C)',fmt(v[0],0)],['Perdidos (P)',fmt(v[1],0)],['Obturados (O)',fmt(v[2],0)]]:[['Cariados (c)',fmt(v[0],0)],['Extração indicada (e)',fmt(v[1],0)],['Obturados (o)',fmt(v[2],0)]])},
 how:()=>`<p><code>CPO-D = cariados + perdidos + obturados (dentes permanentes)</code><br><code>ceo-d = cariados + extração indicada + obturados (dentes decíduos)</code></p><p>No indivíduo, o índice vai de 0 a 32 nos permanentes e de 0 a 20 nos decíduos.</p><p>Em grupo, o índice é a média dos valores individuais. Como a cárie aumenta com a idade, calcular por faixa etária.</p><p>Sem classificação de gravidade.</p>`},

{id:'auditc',cat:'Psiquiatria',name:'AUDIT-C',sub:'Consumo de álcool de risco',
 src:'Bush et al., Arch Intern Med 1998, cortes de Bradley et al. 2007; diretriz canadense 2026 (CMAJ)',
 form:()=>`<div class="stack">
  ${sel('au1','Com que frequência toma bebida alcoólica?',[['0','Nunca'],['1','Mensal ou menos'],['2','2 a 4 vezes por mês'],['3','2 a 3 vezes por semana'],['4','4 ou mais vezes por semana']])}
  ${sel('au2','Quantas doses num dia típico?',[['0','1 ou 2'],['1','3 ou 4'],['2','5 ou 6'],['3','7 a 9'],['4','10 ou mais']])}
  ${sel('au3','Com que frequência toma 6 ou mais doses de uma vez?',[['0','Nunca'],['1','Menos que mensal'],['2','Mensal'],['3','Semanal'],['4','Diária ou quase']])}
  </div><div class="form">${seg('aus',SEX)}</div>`,
 calc(){const t=sumSel(['au1','au2','au3']);const s=segVal('aus');const c=s==='M'?4:3;
  out(t>=c?'bad':'ok',t,'/ 12',t>=c?'Consumo de risco':'Abaixo do corte',`Corte: ≥ ${c} para ${s==='M'?'homens':'mulheres'}.`)},
 how:()=>`<p>3 primeiras perguntas do AUDIT. Corte ≥ 4 em homens e ≥ 3 em mulheres. Rastreio, não diagnóstico.</p><p>1 dose ≈ 14 g de álcool (1 lata de cerveja, 1 taça de vinho, 1 dose de destilado): é a dose dos Estados Unidos, de onde vêm os cortes. O Ministério da Saúde define dose-padrão de 10 g.</p><p><b>Diretriz canadense 2026:</b> deixou de recomendar CAGE e AUDIT-C no rastreio. Propõe perguntar o consumo e, se houver problema com a bebida, ir direto à entrevista pelos critérios do DSM-5.</p>`},

{id:'audit',cat:'Psiquiatria',name:'AUDIT',sub:'Rastreio de uso de risco de álcool (OMS)',
 src:'Babor et al., OMS 2001 (AUDIT), versão brasileira Lima et al. 2005; dose-padrão: Ministério da Saúde, Nota Técnica Conjunta 263/2024',
 form:()=>`<p class="note">Perguntas 1 a 8: últimos 12 meses. 1 dose = 10 g de álcool. Lata de cerveja de 350 mL = 1,4 dose. Taça de vinho de 150 mL = 1,5 dose. Copo pequeno de destilado de 50 mL = 1,6 dose.</p><div class="stack">
  ${sel('ad1','1. Com que frequência toma bebida alcoólica?',[['0','Nunca'],['1','Mensal ou menos'],['2','2 a 4 vezes por mês'],['3','2 a 3 vezes por semana'],['4','4 ou mais vezes por semana']])}
  ${sel('ad2','2. Quantas doses num dia típico?',[['0','1 ou 2'],['1','3 ou 4'],['2','5 ou 6'],['3','7 a 9'],['4','10 ou mais']])}
  ${sel('ad3','3. Com que frequência toma 6 ou mais doses de uma vez?',[['0','Nunca'],['1','Menos que mensal'],['2','Mensal'],['3','Semanal'],['4','Diária ou quase']])}
  ${sel('ad4','4. Com que frequência não conseguiu parar de beber depois de começar?',[['0','Nunca'],['1','Menos que mensal'],['2','Mensal'],['3','Semanal'],['4','Diária ou quase']])}
  ${sel('ad5','5. Com que frequência deixou de fazer o que era esperado por causa da bebida?',[['0','Nunca'],['1','Menos que mensal'],['2','Mensal'],['3','Semanal'],['4','Diária ou quase']])}
  ${sel('ad6','6. Com que frequência precisou beber pela manhã para se sentir bem depois de ter bebido muito?',[['0','Nunca'],['1','Menos que mensal'],['2','Mensal'],['3','Semanal'],['4','Diária ou quase']])}
  ${sel('ad7','7. Com que frequência sentiu culpa ou remorso depois de beber?',[['0','Nunca'],['1','Menos que mensal'],['2','Mensal'],['3','Semanal'],['4','Diária ou quase']])}
  ${sel('ad8','8. Com que frequência não lembrou o que aconteceu na noite anterior por causa da bebida?',[['0','Nunca'],['1','Menos que mensal'],['2','Mensal'],['3','Semanal'],['4','Diária ou quase']])}
  ${sel('ad9','9. Você ou outra pessoa já se machucou por causa da sua bebida?',[['0','Não'],['2','Sim, mas não no último ano'],['4','Sim, no último ano']])}
  ${sel('ad10','10. Parente, amigo ou profissional de saúde já se preocupou com seu modo de beber ou sugeriu que diminuísse?',[['0','Não'],['2','Sim, mas não no último ano'],['4','Sim, no último ano']])}</div>`,
 calc(){const t=sumSel(Array.from({length:10},(_,i)=>'ad'+(i+1)));
  const z=t<=7?['Zona I: baixo risco','ok']:t<=15?['Zona II: uso de risco','warn']:t<=19?['Zona III: uso nocivo','bad']:['Zona IV: provável dependência','bad'];
  out(z[1],t,'/ 40',z[0],'Rastreio, não diagnóstico.')},
 how:()=>`${table(['AUDIT','Zona'],[['0 a 7','I: baixo risco'],['8 a 15','II: uso de risco'],['16 a 19','III: uso nocivo'],['20 a 40','IV: provável dependência']])}<p>Perguntas 1 a 8: 0 a 4 pontos. Perguntas 9 e 10: 0, 2 ou 4.</p><p>OMS 2001: em mulheres e em maiores de 65 anos, o corte pode baixar de 8 para 7.</p>`},

{id:'tace',cat:'Obstetrícia',name:'T-ACE',sub:'Rastreio de álcool na gestação',
 src:'Sokol et al., Am J Obstet Gynecol 1989; versão brasileira: Fabbri et al., Rev Saúde Pública 2007',
 form:()=>`<div class="stack">${sel('ta1','T. Qual a quantidade que você precisa beber para se sentir desinibida ou "mais alegre"?',[['0','Não bebe'],['1','Até 2 doses'],['2','3 ou mais doses']])}</div>
  <fieldset><legend>Perguntas</legend>${chk('ta2','A. Alguém tem lhe incomodado por criticar o seu modo de beber?')}${chk('ta3','C. Você tem percebido que deve diminuir seu consumo de bebida?')}${chk('ta4','E. Já bebeu pela manhã para se sentir bem ou aliviar a ressaca?')}</fieldset>`,
 calc(){const t=sumSel(['ta1'])+pts(['ta2','ta3','ta4']);out(t>=2?'bad':'ok',t,'/ 5',t>=2?'Rastreio positivo':'Rastreio negativo','Corte: ≥ 2 pontos.')},
 how:()=>`<p>Tolerância: não bebe 0, até 2 doses 1, 3 ou mais doses 2 (versão brasileira validada). A, C e E: 1 ponto cada. <b>≥ 2:</b> rastreio positivo para consumo de risco na gestação.</p>`},

{id:'hsi',cat:'Psiquiatria',name:'HSI',sub:'Dependência de nicotina (versão curta)',
 src:'Heatherton et al., Br J Addict 1989',
 form:()=>`<div class="stack">
  ${sel('hs1','Tempo até o 1º cigarro ao acordar',[['3','Até 5 min'],['2','6 a 30 min'],['1','31 a 60 min'],['0','Mais de 60 min']])}
  ${sel('hs2','Cigarros por dia',[['0','Até 10'],['1','11 a 20'],['2','21 a 30'],['3','31 ou mais']])}</div>`,
 calc(){const t=sumSel(['hs1','hs2']);const g=t<=2?['Dependência baixa','ok']:t<=4?['Dependência moderada','warn']:['Dependência alta','bad'];out(g[1],t,'/ 6',g[0],'')},
 how:()=>`<p>Versão curta do Fagerström, com as 2 perguntas de maior peso.</p>${table(['HSI','Dependência'],[['0 a 2','Baixa'],['3 a 4','Moderada'],['5 a 6','Alta']])}<p>O artigo de 1989 define os pontos, não as faixas. Há estudos que usam ≥ 4 como dependência alta.</p>`},

{id:'anosmaco',cat:'Pneumologia',name:'Carga tabágica',sub:'Exposição acumulada ao tabaco',
 src:'Cálculo padrão: maços por dia × anos de tabagismo (1 maço = 20 cigarros). Risco por tipo de cigarro: Tanner et al., JAMA Intern Med 2019 (NLST)',
 form:()=>`<div class="form">${field('am1','Cigarros por dia')}${field('am2','Anos fumando')}</div>`,
 calc(){const c=num('am1'),y=num('am2');if(!(c>0&&y>0))return falta();
  const m=c/20;out('acc',fmt(m*y,1),'anos-maço','Carga tabágica','',[['Maços por dia',fmt(m,2)]])},
 how:()=>`<p><code>Anos-maço = (cigarros por dia ÷ 20) × anos fumando</code></p><p>Em quem parou, usar o tempo total em que fumou.</p><p>O tipo de cigarro não entra no cálculo. Sem filtro: risco maior de câncer de pulmão para a mesma carga (NLST, HR 1,37 para incidência e 1,96 para mortalidade). Light e ultralight: não reduzem a mortalidade.</p>`},

{id:'brugada',cat:'Cardiologia',name:'Critérios de Brugada',sub:'TV ou TSV na taquicardia de QRS largo',
 src:'Brugada et al., Circulation 1991',
 form:()=>`<p class="note">Responda em ordem. Basta 1 critério para TV.</p>${[['Nenhuma derivação precordial com complexo RS'],['Intervalo RS &gt; 100 ms em alguma precordial'],['Dissociação atrioventricular'],['Morfologia de TV em V1-V2 e V6']].map(([l],n)=>withNote(radios('bg'+(n+1),'Passo '+(n+1),[['s','Sim',''],['n','Não','']]).replace('<fieldset>',`<fieldset data-opt="1" id="bgf${n+1}">`),l)).join('')}`,
 sync(){let ok=true;for(let n=1;n<=4;n++){const f=$('bgf'+n),v=document.querySelector(`input[name="bg${n}"]:checked`)?.value;f.disabled=!ok;if(!ok)f.querySelectorAll('input').forEach(r=>r.checked=false);ok=ok&&v==='n'}},
 calc(){const v=[1,2,3,4].map(n=>document.querySelector(`input[name="bg${n}"]:checked`)?.value),f=v.indexOf('s');
  if(f>=0)return out('bad','','','Taquicardia ventricular',`Critério ${f+1} positivo.`+(f<3?' Os passos seguintes não precisam ser avaliados.':''));
  const k=v.indexOf(undefined);if(k>=0)return falta();
  out('warn','','','TSV com aberrância','Nenhum critério de TV presente.')},
 how:()=>`${table(['Passo','Critério','Se sim'],[['1','Ausência de RS em todas as precordiais','TV'],['2','RS &gt; 100 ms (início do R ao nadir do S) em alguma precordial','TV'],['3','Dissociação AV','TV'],['4','Morfologia de TV em V1-V2 e V6','TV']])}<p>Nenhum positivo: TSV com condução aberrante. Na série original: sensibilidade 98,7% e especificidade 96,5%.</p>`},

{id:'steurer',cat:'Cardiologia',name:'Critérios de Steurer',sub:'TV ou taquicardia pré-excitada no QRS largo',
 src:'Steurer et al., Clin Cardiol 1994',
 form:()=>`<p class="note">Para taquicardia regular com QRS ≥ 120 ms e suspeita de pré-excitação. Responda em ordem. Basta 1 critério para TV.</p>${[['QRS predominantemente negativo em V4 a V6'],['Complexo QR em uma ou mais derivações de V2 a V6'],['Relação AV diferente de 1:1 (mais QRS que ondas P)']].map(([l],n)=>withNote(radios('st'+(n+1),'Passo '+(n+1),[['s','Sim',''],['n','Não','']]).replace('<fieldset>',`<fieldset data-opt="1" id="stf${n+1}">`),l)).join('')}`,
 sync(){let ok=true;for(let n=1;n<=3;n++){const f=$('stf'+n),v=document.querySelector(`input[name="st${n}"]:checked`)?.value;f.disabled=!ok;if(!ok)f.querySelectorAll('input').forEach(r=>r.checked=false);ok=ok&&v==='n'}},
 calc(){const v=[1,2,3].map(n=>document.querySelector(`input[name="st${n}"]:checked`)?.value),f=v.indexOf('s');
  if(f>=0)return out('bad','','','Taquicardia ventricular',`Critério ${f+1} positivo.`+(f<2?' Os passos seguintes não precisam ser avaliados.':''));
  const k=v.indexOf(undefined);if(k>=0)return falta();
  out('warn','','','Taquicardia pré-excitada','Nenhum critério de TV presente.')},
 how:()=>`${table(['Passo','Critério','Se sim'],[['1','QRS predominantemente negativo em V4 a V6','TV'],['2','Complexo QR em uma ou mais de V2 a V6','TV'],['3','Relação AV diferente de 1:1','TV']])}<p>Nenhum positivo: taquicardia pré-excitada.</p><p>Série original (267 casos com estudo eletrofisiológico): sensibilidade 75% e especificidade 100% para TV.</p><p>Validada só em TV com doença coronariana (89% com infarto antigo) e em pré-excitadas sem cardiopatia estrutural. Fibrilação atrial pré-excitada não foi incluída.</p>`},

{id:'mascc',cat:'Infectologia',name:'MASCC',sub:'Risco de complicação na neutropenia febril',
 src:'Klastersky et al., J Clin Oncol 2000; MASCC 2026 (neutropenia febril)',
 form:()=>`<div class="stack">
  ${sel('ma1','Carga de sintomas',[['5','Nenhum ou leves'],['3','Moderados'],['0','Graves']])}
  ${sel('ma2','Hipotensão (PAS &lt; 90)',[['5','Não'],['0','Sim']])}
  ${sel('ma3','DPOC ativa',[['4','Não'],['0','Sim']])}
  ${sel('ma4','Tipo de câncer',[['4','Tumor sólido ou hematológico sem infecção fúngica prévia'],['0','Hematológico com infecção fúngica prévia']])}
  ${sel('ma5','Desidratação com necessidade de soro',[['3','Não'],['0','Sim']])}
  ${sel('ma6','Local no início da febre',[['3','Ambulatorial'],['0','Internado']])}
  ${sel('ma7','Idade',[['2','&lt; 60 anos'],['0','≥ 60 anos']])}</div>`,
 calc(){const t=sumSel(['ma1','ma2','ma3','ma4','ma5','ma6','ma7']);
  out(t>=21?'ok':'bad',t,'/ 26',t>=21?'Baixo risco':'Alto risco',t>=21?'Baixo risco de complicações graves.':'Alto risco de complicações graves.')},
 how:()=>`<p>≥ 21 pontos: baixo risco de complicações graves. &lt; 21: alto risco.</p><p><b>MASCC 2026:</b> com ≥ 21, considerar tratamento ambulatorial, junto com julgamento clínico, suporte em casa e distância do hospital. Não validado em quimioterapia combinada com imunoterapia.</p>`},

{id:'idcor',cat:'Pediatria',name:'Idade corrigida',sub:'Idade para avaliar o prematuro',
 src:'Cálculo padrão: idade cronológica menos as semanas que faltaram para 40',
 form:()=>`<fieldset><legend>IG ao nascer</legend><div class="form">${field('icg','Semanas','')}${field('icd','Dias','')}</div></fieldset><div class="form"><div class="full">${field('icw','Idade cronológica (semanas)','')}</div></div>`,
 calc(){const g=num('icg'),d=num('icd')||0,c=num('icw');if(isNaN(g)||isNaN(c))return falta();
  const ig=g+d/7;if(ig>=37)return out('ok','','','A termo','Nasceu com ≥ 37 semanas. Não precisa corrigir.');
  const desc=40-ig,cor=c-desc;
  if(cor<0)return out('acc',fmt(ig+c,1),'semanas','Idade pós-menstrual',`Ainda não chegou a 40 semanas. Faltam ${fmt(-cor,1)} semanas.`);
  out('acc',fmt(cor,1),'semanas','Idade corrigida',`≈ ${fmt(cor/4.345,1)} meses`,[['Semanas descontadas',fmt(desc,1)]])},
 how:()=>`<p><code>Idade corrigida = idade cronológica − (40 − IG ao nascer)</code></p><p>Usar para avaliar crescimento e desenvolvimento, em geral até 2 anos. Vacinas seguem a idade cronológica.</p>`},

{id:'cfs',cat:'Geriatria',name:'Fragilidade clínica (CFS)',sub:'Grau de fragilidade do idoso',
 src:'Rockwood et al., CMAJ 2005, versão 2.0 (2020); SBC 2024 (avaliação perioperatória)',
 form:()=>radios('cf','Estado nas últimas 2 semanas',[['1','Muito em forma. Ativo, faz exercício regular','1'],['2','Em forma. Sem doença ativa, menos ativo que o nível 1','2'],['3','Bem controlado. Problemas de saúde controlados, sem atividade regular além de caminhar','3'],['4','Fragilidade muito leve. Independente, mas sintomas limitam atividades','4'],['5','Fragilidade leve. Precisa de ajuda em atividades instrumentais (finanças, transporte, casa)','5'],['6','Fragilidade moderada. Precisa de ajuda em todas as atividades externas e em parte das de casa e do banho','6'],['7','Fragilidade grave. Totalmente dependente para cuidados pessoais, mas estável','7'],['8','Fragilidade muito grave. Totalmente dependente, perto do fim da vida','8'],['9','Doente terminal. Expectativa de vida &lt; 6 meses, sem outra fragilidade evidente','9']]),
 calc(){const v=+document.querySelector('input[name="cf"]:checked').value;
  out(v<=3?'ok':v<=4?'warn':'bad',v,'/ 9',v<=3?'Não frágil':v===4?'Fragilidade muito leve':'Frágil','Avaliar como estava 2 semanas antes da doença aguda.')},
 how:()=>`<p><b>SBC 2024 (perioperatório):</b> 1 a 3 robusto, 4 pré-frágil, ≥ 5 frágil.</p><p>≥ 5: frágil. Não validada em &lt; 65 anos nem em incapacidade estável (por exemplo, paralisia cerebral).</p>`},

{id:'painad',cat:'Geriatria',name:'PAINAD',sub:'Dor na demência avançada',
 src:'Warden et al., J Am Med Dir Assoc 2003; versão brasileira: Valera et al., Rev Esc Enferm USP 2014',
 form:()=>`<div class="stack">
  ${sel('pn1','Respiração (independente da vocalização)',[['0','Normal'],['1','Dificuldade ocasional para respirar, curto período de hiperventilação'],['2','Respiração ruidosa e com dificuldade, longo período de hiperventilação, respiração de Cheyne-Stokes']])}
  ${sel('pn2','Vocalização negativa',[['0','Nenhuma'],['1','Resmungos ou gemidos ocasionais, fala baixa ou em tom baixo, de conteúdo desaprovador ou negativo'],['2','Chamados perturbadores repetitivos, resmungos ou gemidos altos, choro']])}
  ${sel('pn3','Expressão facial',[['0','Sorrindo ou inexpressiva'],['1','Triste, assustada, franzida'],['2','Careta']])}
  ${sel('pn4','Linguagem corporal',[['0','Relaxada'],['1','Tensa, andar angustiado ou aflito de um lado para o outro, inquietação'],['2','Rígida, punhos cerrados, joelhos encolhidos, puxar ou empurrar para longe, comportamento agressivo']])}
  ${sel('pn5','Consolabilidade',[['0','Sem necessidade de consolar'],['1','Distraído ou tranquilizado por voz ou toque'],['2','Incapaz de ser consolado, distraído ou tranquilizado']])}</div>`,
 calc(){const t=sumSel(['pn1','pn2','pn3','pn4','pn5']);const g=t===0?['Sem sinais de dor','ok']:t<=3?['Dor leve','ok']:t<=6?['Dor moderada','warn']:['Dor intensa','bad'];
  out(g[1],t,'/ 10',g[0],'Faixas citadas na versão brasileira, sem validação própria. Reavaliar após a analgesia.')},
 how:()=>`<p>5 itens, de 0 a 2 pontos cada.</p><p>Para quem não consegue relatar a dor.</p><p>Quanto maior o escore, maior a intensidade da dor.</p>${table(['PAINAD','Dor'],[['1 a 3','Leve'],['4 a 6','Moderada'],['7 a 10','Intensa']])}<p>Faixas da versão brasileira, baseadas na escala de dor de 0 a 10, sem comprovação para a PAINAD (Valera 2014). Observar por 5 minutos antes de pontuar.</p>`},

{id:'frail',cat:'Geriatria',name:'Escala FRAIL',sub:'Rastreio de fragilidade no idoso',
 src:'Morley et al., J Nutr Health Aging 2012; Aprahamian et al., J Am Med Dir Assoc 2017; SBD e SBGG 2025',
 form:()=>`<fieldset><legend>Critérios</legend>${chk('fr1',nt('Fadiga','Cansado todo o tempo ou a maior parte do tempo nas últimas 4 semanas'))}${chk('fr2',nt('Resistência','Dificuldade para subir 10 degraus sem descansar, sozinho e sem apoio'))}${chk('fr3',nt('Deambulação','Dificuldade para andar várias centenas de metros, sozinho e sem apoio'))}${chk('fr4',nt('Perda de peso','≥ 5% do peso em 12 meses'))}</fieldset><fieldset><legend>Doenças diagnosticadas por médico</legend>${FRAIL_D.map((d,i)=>chk0('frd'+i,d)).join('')}</fieldset>`,
 calc(){const n=FRAIL_D.filter((_,i)=>$('frd'+i).checked).length,d=n>=5?1:0,t=pts(['fr1','fr2','fr3','fr4'])+d;
  out(t>=3?'bad':t>=1?'warn':'ok',t,'/ 5',t>=3?'Frágil':t>=1?'Pré-frágil':'Robusto',`Doenças: ${n} de 11${d?' (pontua a partir de 5)':''}.`)},
 how:()=>`<p>1 ponto por componente: fadiga, resistência, deambulação, doenças e perda de peso.</p><p>Doenças: 1 ponto com 5 ou mais das 11 da lista.</p>${table(['FRAIL','Classificação'],[['0','Robusto'],['1 a 2','Pré-frágil'],['3 a 5','Frágil']])}<p>A diretriz brasileira de diabetes no idoso sugere a FRAIL e classifica ≥ 3 como frágil.</p>`},

{id:'tkcole',cat:'Gastroenterologia',name:'Tokyo: colecistite aguda',sub:'Diagnóstico e gravidade da colecistite (TG18)',
 src:'Yokoe et al., Tokyo Guidelines 2018, J Hepatobiliary Pancreat Sci 2018',
 form:()=>`<fieldset><legend>A. Sinais locais</legend>${chk0('tc1','Murphy positivo')}${chk0('tc2','Massa, dor ou defesa em hipocôndrio direito')}</fieldset>
  <fieldset><legend>B. Sinais sistêmicos</legend>${chk0('tc3','Febre')}${chk0('tc4','PCR elevada')}${chk0('tc5','Leucocitose')}</fieldset>
  <fieldset><legend>C. Imagem</legend>${chk0('tc6','Achado de imagem compatível com colecistite')}</fieldset>
  <fieldset><legend>Grau II (moderado)</legend>${chk0('tc7','Leucócitos &gt; 18.000/mm³')}${chk0('tc8','Massa palpável em hipocôndrio direito')}${chk0('tc9','Sintomas há mais de 72 h')}${chk0('tc10','Inflamação local importante (gangrena, abscesso, enfisema, peritonite biliar)')}</fieldset>
  <fieldset><legend>Grau III (grave)</legend>${chk0('tc11','Hipotensão com dopamina ≥ 5 µg/kg/min ou noradrenalina')}${chk0('tc12','Alteração do nível de consciência')}${chk0('tc13','P/F &lt; 300')}${chk0('tc14','Oligúria ou creatinina &gt; 2,0 mg/dL')}${chk0('tc15','INR &gt; 1,5')}${chk0('tc16','Plaquetas &lt; 100.000/mm³')}</fieldset>`,
 calc(){const c=i=>$(i).checked,A=c('tc1')||c('tc2'),B=c('tc3')||c('tc4')||c('tc5'),C=c('tc6');
  const dx=A&&B&&C?'Diagnóstico definitivo':A&&B?'Suspeita diagnóstica':'Critérios diagnósticos não preenchidos';
  const g3=['tc11','tc12','tc13','tc14','tc15','tc16'].some(c),g2=['tc7','tc8','tc9','tc10'].some(c);
  const g=g3?['Grau III (grave)','bad']:g2?['Grau II (moderado)','warn']:['Grau I (leve)','ok'];
  out(A&&B?g[1]:'acc','','',dx,A&&B?g[0]+'.':'Suspeita exige 1 item de A + 1 de B. Definitivo exige também C.')},
 how:()=>`<p><b>Suspeita:</b> 1 item de A + 1 item de B. <b>Definitivo:</b> A + B + C.</p><p><b>Grau III:</b> qualquer disfunção orgânica. <b>Grau II:</b> qualquer critério de grau II, sem disfunção. <b>Grau I:</b> nenhum dos anteriores.</p>`},

{id:'tkcolang',cat:'Gastroenterologia',name:'Tokyo: colangite aguda',sub:'Diagnóstico e gravidade da colangite (TG18)',
 src:'Kiriyama et al., Tokyo Guidelines 2018, J Hepatobiliary Pancreat Sci 2018',
 form:()=>`<fieldset><legend>A. Inflamação sistêmica</legend>${chk0('tg1','Febre &gt; 38 °C ou calafrios')}${chk0('tg2','Leucócitos &lt; 4.000 ou &gt; 10.000/µL, ou PCR ≥ 1 mg/dL')}</fieldset>
  <fieldset><legend>B. Colestase</legend>${chk0('tg3','Icterícia (bilirrubina total ≥ 2 mg/dL)')}${chk0('tg4','FA, GGT, TGO/AST ou TGP/ALT &gt; 1,5× o limite superior')}</fieldset>
  <fieldset><legend>C. Imagem</legend>${chk0('tg5','Dilatação biliar')}${chk0('tg6','Causa visível na imagem (cálculo, estenose, prótese)')}</fieldset>
  <fieldset><legend>Grau II (moderado): 2 ou mais</legend>${chk0('tg7','Leucócitos &gt; 12.000 ou &lt; 4.000/µL')}${chk0('tg8','Febre ≥ 39 °C')}${chk0('tg9','Idade ≥ 75 anos')}${chk0('tg10','Bilirrubina total ≥ 5 mg/dL')}${chk0('tg11','Albumina &lt; 0,7× o limite inferior')}</fieldset>
  <fieldset><legend>Grau III (grave)</legend>${chk0('tg12','Hipotensão com dopamina ≥ 5 µg/kg/min ou noradrenalina')}${chk0('tg13','Alteração do nível de consciência')}${chk0('tg14','P/F &lt; 300')}${chk0('tg15','Oligúria ou creatinina &gt; 2,0 mg/dL')}${chk0('tg16','INR &gt; 1,5')}${chk0('tg17','Plaquetas &lt; 100.000/mm³')}</fieldset>`,
 calc(){const c=i=>$(i).checked,A=c('tg1')||c('tg2'),B=c('tg3')||c('tg4'),C=c('tg5')||c('tg6');
  const dx=A&&B&&C?'Diagnóstico definitivo':A&&(B||C)?'Suspeita diagnóstica':'Critérios diagnósticos não preenchidos';
  const g3=['tg12','tg13','tg14','tg15','tg16','tg17'].some(c),n2=['tg7','tg8','tg9','tg10','tg11'].filter(c).length;
  const g=g3?['Grau III (grave)','bad']:n2>=2?['Grau II (moderado)','warn']:['Grau I (leve)','ok'];
  out(A&&(B||C)?g[1]:'acc','','',dx,A&&(B||C)?g[0]+'.':'Suspeita exige 1 item de A + 1 de B ou C. Definitivo exige A + B + C.')},
 how:()=>`<p><b>Suspeita:</b> 1 item de A + 1 item de B ou C. <b>Definitivo:</b> A + B + C.</p><p><b>Grau III:</b> qualquer disfunção orgânica. <b>Grau II:</b> 2 ou mais critérios de grau II, sem disfunção. <b>Grau I:</b> nenhum dos anteriores.</p>`},

{id:'pf',cat:'Terapia intensiva',name:'Relação P/F e S/F',sub:'Oxigenação e gravidade da SDRA',
 src:'ARDS Definition Task Force, JAMA 2012 (Berlim), Matthay et al., AJRCCM 2024 (definição global)',
 form:()=>`<div class="form">${field('pfp','PaO₂ (mmHg)','')}${field('pff','FiO₂ (%)','')}${field('pfs','SpO₂ (%) [opcional]','')}${field('pfe','PEEP (cmH₂O) [opcional]','')}</div>`,
 calc(){const pa=num('pfp'),fi=num('pff'),sp=num('pfs'),pe=num('pfe');if(!(fi>0))return falta();
  const f=fi/100,rows=[];
  if(pa>f*713)return out('neu','','','Valores incoerentes','PaO₂ acima do possível para essa FiO₂. Confira os valores.');
  if(!(pa>0)&&!(sp>0))return falta();
  if(sp>0){rows.push(['S/F',sp<=97?fmtCut(r9(sp/f),[315],1,0):'SpO₂ &gt; 97%: não usar']);}
  if(!(pa>0))return out('acc',sp<=97?fmtCut(sp/f,[315],1,0):'','','S/F',sp<=97?(r9(sp/f)<=315?'S/F ≤ 315: critério de oxigenação da definição global de SDRA.':'S/F &gt; 315.'):'S/F só é válida com SpO₂ ≤ 97%.');
  const r=r9(pa/f),peep=isNaN(pe)?'':pe>=5?'':' PEEP &lt; 5: classificação de Berlim não se aplica.';
  const g=r>300?['Acima de 300','ok','Fora da faixa de SDRA de Berlim.']:r>200?['SDRA leve (Berlim)','warn','200 &lt; P/F ≤ 300.']:r>100?['SDRA moderada (Berlim)','bad','100 &lt; P/F ≤ 200.']:['SDRA grave (Berlim)','bad','P/F ≤ 100.'];
  out(g[1],fmtCut(r,[100,200,300],1,0),'mmHg','P/F: '+g[0],g[2]+peep+' Exige também opacidades bilaterais e causa não cardiogênica.',rows.length?rows:undefined)},
 how:()=>`<p><code>P/F = PaO₂ ÷ FiO₂</code> (FiO₂ em fração: 40% = 0,40)</p>${table(['Berlim (PEEP ≥ 5)','P/F'],[['Leve','201 a 300'],['Moderada','101 a 200'],['Grave','≤ 100']])}<p><b>Definição global 2024:</b> aceita S/F ≤ 315 com SpO₂ ≤ 97%. Sem intubação, exige cateter nasal de alto fluxo ≥ 30 L/min ou VNI/CPAP com PEEP ≥ 5 cmH₂O.</p><p>No intubado, S/F leve de 236 a 315, moderada de 149 a 235 e grave ≤ 148.</p>`},

{id:'bps',cat:'Terapia intensiva',name:'Escala BPS',sub:'Dor no paciente em ventilação mecânica',
 src:'Payen et al., Crit Care Med 2001, versão brasileira Azevedo-Santos et al., Braz J Anesthesiol 2017',
 form:()=>`<div class="stack">
  ${sel('bp1','Expressão facial',[['1','Relaxada'],['2','Parcialmente contraída (sobrancelhas)'],['3','Totalmente contraída (pálpebras fechadas)'],['4','Careta']])}
  ${sel('bp2','Membros superiores',[['1','Sem movimento'],['2','Parcialmente fletidos'],['3','Totalmente fletidos, com flexão dos dedos'],['4','Retraídos permanentemente']])}
  ${sel('bp3','Adaptação ao ventilador',[['1','Tolera movimentos'],['2','Tosse, mas tolera a maior parte do tempo'],['3','Briga com o ventilador'],['4','Impossível controlar a ventilação']])}</div>`,
 calc(){const t=sumSel(['bp1','bp2','bp3']);out(t>5?'bad':'ok',t,'/ 12',t>5?'Dor presente':'Sem dor relevante','BPS &gt; 5 indica dor.')},
 how:()=>`<p>3 itens de 1 a 4. Total de 3 (sem dor) a 12 (dor máxima). <b>&gt; 5:</b> dor.</p>`},

{id:'wfns',cat:'Neurologia',name:'WFNS',sub:'Gravidade clínica da hemorragia subaracnóidea',
 src:'Teasdale et al., J Neurol Neurosurg Psychiatry 1988 (World Federation of Neurosurgical Societies); AHA/ASA 2023',
 form:()=>`<div class="stack">${sel('wf1','Glasgow',[['_15','15'],['_13','13 a 14'],['_7','7 a 12'],['_3','3 a 6']])}${sel('wf2','Déficit motor',[['_0','Ausente'],['_1','Presente']])}</div>`,
 calc(){const g=+$('wf1').value.slice(1),d=+$('wf2').value.slice(1);
  const r=g===15?(d?null:'I'):g===13?(d?'III':'II'):g===7?'IV':'V';
  if(!r)return out('acc','','','Não classificável','Glasgow 15 com déficit motor não tem grau definido na escala.');
  out(r==='I'||r==='II'?'ok':r==='III'?'warn':'bad',r,'','WFNS '+r,'')},
 how:()=>`${table(['Grau','Glasgow','Déficit motor'],[['I','15','Ausente'],['II','13 a 14','Ausente'],['III','13 a 14','Presente'],['IV','7 a 12','Ausente ou presente'],['V','3 a 6','Ausente ou presente']])}<p><b>AHA/ASA 2023:</b> recomenda Hunt-Hess ou WFNS para definir a gravidade inicial e prever o desfecho. Graus 4 e 5 são alto grau: tratar o aneurisma ainda é razoável, depois de discutir o prognóstico com a família.</p>`},

{id:'fisher',cat:'Neurologia',name:'Fisher modificada',sub:'Risco de vasoespasmo na HSA pela TC',
 src:'Frontera et al., Neurosurgery 2006',
 form:()=>radios('fm','Achado na TC',[['0','Sem sangue subaracnóideo nem intraventricular','0'],['1','Sangue fino, sem hemorragia intraventricular','1'],['2','Sangue fino, com hemorragia intraventricular','2'],['3','Sangue espesso, sem hemorragia intraventricular','3'],['4','Sangue espesso, com hemorragia intraventricular','4']]),
 calc(){const v=+document.querySelector('input[name="fm"]:checked').value;
  out(v<=1?'ok':v<=3?'warn':'bad',v,'/ 4','Grau '+v,`Vasoespasmo sintomático no estudo original: ${['0%','24%','33%','33%','40%'][v]}.`)},
 how:()=>`<p>Sangue espesso: &gt; 1 mm de espessura em cisterna ou fissura.</p>${table(['Grau','Vasoespasmo sintomático'],[['0','0%'],['1','24%'],['2','33%'],['3','33%'],['4','40%']])}`},

{id:'phoenix',cat:'Pediatria',name:'Phoenix',sub:'Critério de sepse e choque na criança',
 src:'Schlapbach et al., JAMA 2024 (Phoenix Sepsis Criteria, SCCM); Surviving Sepsis Campaign pediátrica 2026',
 form:()=>`<div class="stack">${sel('px0','Idade',[['_0','&lt; 1 mês'],['_1','1 a 11 meses'],['_2','1 ano'],['_3','2 a 4 anos'],['_4','5 a 11 anos'],['_5','12 a 17 anos']])}</div>
  <p class="sec">Respiratório</p><div class="stack">${sel('px1','Suporte',[['_0','Nenhum'],['_1','Suporte sem ventilação invasiva'],['_2','Ventilação mecânica invasiva']])}</div>
  <div class="form">${field('pxp','PaO₂ (mmHg)','')}${field('pxs','SpO₂ se sem gasometria (%)','')}${field('pxf','FiO₂ (%)','')}</div>
  <p class="sec">Cardiovascular</p><div class="stack">${sel('px2','Drogas vasoativas',[['0','Nenhuma'],['1','1 droga'],['2','2 ou mais']])}</div>
  <div class="form">${field('pxl','Lactato (mmol/L)','')}${field('pxm','PAM (mmHg)','')}</div>
  <fieldset><legend>Coagulação</legend>${chk0('pxc1','Plaquetas &lt; 100.000/µL')}${chk0('pxc2','INR &gt; 1,3')}${chk0('pxc3','D-dímero &gt; 2 mg/L FEU')}${chk0('pxc4','Fibrinogênio &lt; 100 mg/dL')}</fieldset>
  <div class="stack">${sel('px3','Neurológico',[['0','Glasgow ≥ 11'],['1','Glasgow ≤ 10'],['2','Pupilas fixas bilaterais']])}</div>
  <fieldset><legend>Infecção</legend>${chk0('pxi','Infecção suspeita ou confirmada')}</fieldset>`,
 calc(){const ag=+$('px0').value.slice(1),sup=+$('px1').value.slice(1),pa=num('pxp'),sp=num('pxs'),fi=num('pxf'),lac=num('pxl'),map=num('pxm');
  let r=0;const f=fi/100;
  if(pa>0&&f>0&&pa>f*713)return out('neu','','','Valores incoerentes','PaO₂ acima do possível para essa FiO₂. Confira os valores.');
  if(sup>0&&f>0){const pf=pa>0?r9(pa/f):NaN,sf=!(pa>0)&&sp>0&&sp<=97?r9(sp/f):NaN;
   const lv=!isNaN(pf)?(pf<100?3:pf<=200?2:pf<400?1:0):!isNaN(sf)?(sf<148?3:sf<=220?2:sf<292?1:0):0;
   r=sup===2?lv:Math.min(lv,1)}
  const cut=[[31,17],[39,25],[44,31],[45,32],[49,36],[52,38]][ag];
  const pm=isNaN(map)?0:map<cut[1]?2:map<cut[0]?1:0,pl=isNaN(lac)?0:lac>=11?2:lac>=5?1:0;
  const cv=+$('px2').value+pl+pm,co=Math.min(2,['pxc1','pxc2','pxc3','pxc4'].filter(i=>$(i).checked).length),ne=+$('px3').value;
  const t=r+cv+co+ne,inf=$('pxi').checked;
  const g=inf&&t>=2?(cv>=1?['Choque séptico','bad']:['Sepse','bad']):inf?['Não preenche sepse','ok']:['Sem infecção marcada','acc'];
  out(g[1],t,'pontos',g[0],inf?'Sepse: infecção + escore ≥ 2. Choque séptico: sepse + cardiovascular ≥ 1.':'Os critérios exigem infecção suspeita ou confirmada.',[['Respiratório',r],['Cardiovascular',cv],['Coagulação',co],['Neurológico',ne]])},
 how:()=>`<p><b>Respiratório (0 a 3):</b> P/F &lt; 400 ou S/F &lt; 292 com qualquer suporte = 1. Com ventilação invasiva: P/F 100 a 200 ou S/F 148 a 220 = 2. P/F &lt; 100 ou S/F &lt; 148 = 3. S/F só com SpO₂ ≤ 97%.</p>
  <p><b>Cardiovascular (0 a 6):</b> 1 droga vasoativa = 1, ≥ 2 = 2. Lactato 5 a 10,9 = 1, ≥ 11 = 2. PAM por idade:</p>
  ${table(['Idade','1 ponto','2 pontos'],[['&lt; 1 mês','17 a 30','&lt; 17'],['1 a 11 meses','25 a 38','&lt; 25'],['1 ano','31 a 43','&lt; 31'],['2 a 4 anos','32 a 44','&lt; 32'],['5 a 11 anos','36 a 48','&lt; 36'],['12 a 17 anos','38 a 51','&lt; 38']])}
  <p><b>Coagulação (0 a 2):</b> 1 ponto por item, máximo 2. <b>Neurológico (0 a 2):</b> Glasgow ≤ 10 = 1, pupilas fixas bilaterais = 2.</p><p>Usar o pior valor das primeiras 24 h. Dado ausente vale 0.</p><p>Não vale na internação do nascimento, com idade pós-concepcional &lt; 37 semanas ou a partir de 18 anos.</p><p><b>Surviving Sepsis 2026 (criança):</b> dosar lactato na avaliação inicial. Antibiótico de preferência em até 1 h no choque séptico suspeito e em até 3 h na sepse provável sem choque. Lactato abaixo de 5 mmol/L ainda pode indicar má perfusão.</p>`},

{id:'pbf',cat:'Obstetrícia',name:'Perfil biofísico fetal',sub:'Vitalidade fetal pelo ultrassom',
 src:'Manning et al., Am J Obstet Gynecol 1980 e 1990, Ministério da Saúde (Manual de Gestação de Alto Risco 2022), ACOG Practice Bulletin 229 (2021)',
 form:()=>`<div class="stack">
  ${sel('pb1','Movimentos respiratórios',[['2','≥ 1 episódio ≥ 30 s em 30 min'],['0','Ausentes ou insuficientes']])}
  ${sel('pb2','Movimentos corporais',[['2','≥ 3 movimentos em 30 min'],['0','&lt; 3 movimentos']])}
  ${sel('pb3','Tônus',[['2','≥ 1 episódio de extensão e flexão'],['0','Ausente']])}
  ${sel('pb4','Líquido amniótico',[['2','Maior bolsão &gt; 2 cm'],['0','Maior bolsão ≤ 2 cm']])}
  ${sel('pb5','Cardiotocografia',[['2','Reativa'],['0','Não reativa'],['_n','Não realizada']])}</div>`,
 calc(){const v=['pb1','pb2','pb3','pb4','pb5'].map(i=>$(i).value),ctg=v[4]!=='_n';const t=v.reduce((a,x)=>a+(x[0]==='_'?0:+x),0),max=ctg?10:8;
  const oli=v[3]==='0';let g;
  if(!ctg)g=t===8?['Normal','ok','Baixo risco de hipóxia ou asfixia fetal.']:['Fazer a cardiotocografia','warn','O ACOG só dispensa a cardiotocografia se os quatro itens do ultrassom forem normais.'+(oli?' Oligoidrâmnio presente.':'')];
  else if(t>=8)g=oli?['Oligoidrâmnio','bad','8/10 com oligoidrâmnio: provável hipóxia fetal crônica.']:['Normal','ok','Baixo risco de hipóxia ou asfixia fetal.'];
  else if(t===6)g=oli?['Alterado','bad','6/10 com oligoidrâmnio: provável asfixia fetal.']:['Duvidoso','warn','6/10 com líquido normal: possível asfixia fetal ou falso positivo.'];
  else g=['Alterado','bad',t===4?'Alta probabilidade de asfixia fetal.':'Asfixia fetal.'];
  out(g[1],t,'/ '+max,g[0],g[2])},
 how:()=>`<p>5 parâmetros, 2 ou 0 pontos cada, em até 30 min de observação.</p>${table(['Pontos','Interpretação'],[['10/10 ou 8/10 com líquido normal','Baixo risco de hipóxia ou asfixia'],['8/8 sem cardiotocografia','Baixo risco de hipóxia ou asfixia'],['8/10 com oligoidrâmnio','Provável hipóxia fetal crônica'],['6/10 com líquido normal','Possível asfixia ou falso positivo'],['6/10 com oligoidrâmnio','Provável asfixia fetal'],['4/10','Alta probabilidade de asfixia'],['2/10 ou 0/10','Asfixia fetal']])}<p>Líquido normal: maior bolsão &gt; 2 cm.</p><p>ACOG 2021: escore 8 ou 10 é normal, 6 é duvidoso e ≤ 4 é anormal. Oligoidrâmnio (maior bolsão ≤ 2 cm) pede avaliação adicional com qualquer total.</p><p>A cardiotocografia pode ser omitida se os quatro itens do ultrassom forem normais (ACOG).</p><p>Interpretação: Ministério da Saúde, a partir de Manning 1990.</p>`},

{id:'ila',cat:'Obstetrícia',name:'Líquido amniótico (ILA)',sub:'Volume de líquido amniótico',
 src:'Phelan et al. 1987, FEBRASGO 2025 (ultrassonografia do 3º trimestre), SMFM 2018 (reafirmado em 2024)',
 form:()=>`<div class="form">${field('il1','Quadrante 1 (cm)','')}${field('il2','Quadrante 2 (cm)','')}${field('il3','Quadrante 3 (cm)','')}${field('il4','Quadrante 4 (cm)','')}${field('ilb','Maior bolsão vertical (cm) [opcional]','')}</div>`,
 calc(){const q=['il1','il2','il3','il4'].map(num),b=num('ilb');
  if(q.some(isNaN)&&isNaN(b))return out('acc','','','','Informe os 4 quadrantes ou o maior bolsão.');
  const rows=[];if(!isNaN(b))rows.push(['Maior bolsão',fmtCut(b,[2,8])+' cm: '+(b<2?'oligoidrâmnio':b>=8?'polidrâmnio':'normal')]);
  if(q.some(isNaN))return out(b<2||b>=8?'bad':'ok',fmtCut(b,[2,8]),'cm','Maior bolsão vertical',b<2?'Oligoidrâmnio.':b>=8?'Polidrâmnio.':'Normal.');
  const t=r9(q.reduce((a,x)=>a+x,0));const g=t<5?['Oligoidrâmnio','bad']:t>=24?['Polidrâmnio','bad']:['Normal','ok'];
  const cb=isNaN(b)?null:b<2?'Oligoidrâmnio':b>=8?'Polidrâmnio':'Normal',dis=cb&&cb!==g[0];
  out(dis?'warn':g[1],fmtCut(t,[5,24]),'cm','ILA: '+g[0],dis?'ILA e maior bolsão discordam. A FEBRASGO prefere o maior bolsão.':'',rows.length?rows:undefined)},
 how:()=>`<p><code>ILA = soma do maior bolsão vertical de cada um dos 4 quadrantes</code></p>${table(['Medida','Oligoidrâm&shy;nio','Polidrâm&shy;nio'],[['ILA','&lt; 5 cm','≥ 24 cm'],['Maior bolsão','&lt; 2 cm','≥ 8 cm']])}<p>Cortes do 3º trimestre (FEBRASGO 2025), iguais aos da SMFM para polidrâmnio.</p><p>A FEBRASGO prefere o maior bolsão, pela técnica mais simples.</p><p>No perfil biofísico (MS, ACOG), o líquido só é normal com maior bolsão acima de 2 cm.</p><p>2º trimestre (FEBRASGO 2025, morfológico): oligoidrâmnio com ILA &lt; 5 cm ou maior bolsão ≤ 2 cm; polidrâmnio com ILA &gt; 25 cm ou maior bolsão &gt; 8 cm.</p>`},

{id:'gpg',cat:'Obstetrícia',name:'Ganho de peso gestacional',sub:'Meta de ganho de peso na gestação',
 src:'Kac et al., PLoS One 2021, Ministério da Saúde (Caderneta da Gestante), FEBRASGO 2023',
 form:()=>`<div class="form">${field('gwp','Peso pré-gestacional (kg)','')}${field('gwh','Altura (cm)','')}${field('gwa','Peso atual (kg) [opcional]','')}</div>`,
 calc(){const w=num('gwp'),h=num('gwh')/100,a=num('gwa');if(!(w>0&&h>0))return falta();
  const b=imc(w,h);const c=b<18.5?['Baixo peso','9,7 a 12,2']:b<25?['Eutrofia','8,0 a 12,0']:b<30?['Sobrepeso','7,0 a 9,0']:['Obesidade','5,0 a 7,2'];
  const rows=[['IMC pré-gestacional',fmtCut(b,[18.5,25,30])+' kg/m²']];if(a>0)rows.push([a>=w?'Ganho até agora':'Perda até agora',fmt(Math.abs(a-w),1)+' kg']);
  out('acc',c[1],'kg',c[0],'Ganho total recomendado até 40 semanas.',rows)},
 how:()=>`${table(['IMC pré-gestacional','Categoria','Ganho total (kg)'],[['&lt; 18,5','Baixo peso','9,7 a 12,2'],['18,5 a 24,9','Eutrofia','8,0 a 12,0'],['25 a 29,9','Sobrepeso','7,0 a 9,0'],['≥ 30','Obesidade','5,0 a 7,2']])}<p>Curvas brasileiras de ganho de peso (Kac 2021), adotadas pelo Ministério da Saúde. Gestação única, adulta.</p>`},

{id:'hadlock',cat:'Obstetrícia',name:'Peso fetal estimado',sub:'Peso fetal pelo ultrassom',
 src:'Hadlock et al., Am J Obstet Gynecol 1985 (fórmula com cabeça, abdome e fêmur), FEBRASGO 2025',
 form:()=>`<div class="form">${field('hdc','Circ. cefálica (mm)','')}${field('hda','Circ. abdominal (mm)','')}${field('hdf','Fêmur (mm)','')}</div>`,
 calc(){const[c,a,f]=['hdc','hda','hdf'].map(i=>num(i)/10);if([c,a,f].some(x=>!(x>0)))return falta();
  const l=1.326-0.00326*a*f+0.0107*c+0.0438*a+0.158*f;const p=10**l;
  out('acc',fmt(p,0),'g','Peso fetal estimado','Estimativa ultrassonográfica, com margem de erro.')},
 how:()=>`<p><code>log₁₀ PFE = 1,326 − 0,00326 × CA × CF + 0,0107 × CC + 0,0438 × CA + 0,158 × CF</code></p><p>Medidas em cm na fórmula (Hadlock-3: cabeça, abdome e fêmur). Percentil depende da curva usada pelo serviço.</p><p>Indicada por Hadlock 1985 para uso geral e citada pela FEBRASGO 2025 entre as mais precisas.</p>`},

{id:'fgrbcn',cat:'Obstetrícia',name:'Critérios de Barcelona (RCF)',sub:'Estágio da restrição de crescimento fetal',
 src:'BCNatal (Hospital Clínic e Sant Joan de Déu), protocolo Fetal Growth Disorders (Martínez et al.), com base em Figueras e Gratacós, Fetal Diagn Ther 2014. Percentis: calculadora da Fetal Medicine Barcelona (peso fetal, com base em Figueras, Eur J Obstet Gynecol Reprod Biol 2008); Baschat e Gembruch, Ultrasound Obstet Gynecol 2003; Gómez, Ultrasound Obstet Gynecol 2008; Hecher, Ultrasound Obstet Gynecol 1994; Arduini e Rizzo, J Perinat Med 1990',
 form:()=>`<fieldset><legend>Dados fetais</legend><div class="form">${field('bcw','IG (semanas)','')}${field('bcd','IG (dias)','')}${field('bcp','Peso fetal estimado (g)','')}</div>
  ${segd('bcs','Sexo fetal',[['m','Masculino'],['f','Feminino']])}</fieldset>
  <fieldset><legend>Doppler${OPC}</legend><div class="form">${field('bcu1','PI da uterina direita','')}${field('bcu2','PI da uterina esquerda','')}${field('bcua','PI da umbilical','')}${field('bcmc','PI da cerebral média','')}${field('bcdv','PI do ducto venoso','')}</div></fieldset>
  <div class="stack">
  ${sel('bc2','Artéria umbilical, fluxo diastólico',[['0','Presente'],['2','Ausente (em mais de 50% dos ciclos, nas duas artérias)'],['3','Reverso (em mais de 50% dos ciclos)']],0,1).replace('<select ','<select data-opt="1" ')}
  ${sel('bc3','Ducto venoso, onda a',[['0','Presente'],['3','Ausente, ou PI &gt; p95'],['4','Reversa']],0,1).replace('<select ','<select data-opt="1" ')}
  ${sel('bc4','Cardiotocografia',[['0','Normal ou não feita'],['4','Patológica']],0,1).replace('<select ','<select data-opt="1" ')}
  ${sel('bc1','Gestação',[['u','Única'],['g','Gemelar dicoriônica']],0,1).replace('<select ','<select data-opt="1" ')}</div>
  
  <fieldset><legend>Sinais do estágio I</legend>${chk0('bc5','Relação cerebroplacentária &lt; p5 (2 vezes, com mais de 12 h)')}${chk0('bc6','PI da cerebral média &lt; p5 (2 vezes, com mais de 12 h)')}${chk0('bc7','PI médio das uterinas &gt; p95')}</fieldset>`,
 calc(){let e=0,tw=$('bc1').value==='g',ua=+$('bc2').value,dv=+$('bc3').value,ct=+$('bc4').value,R=[],N=[];let m=pts(['bc5','bc6','bc7'])>0; let pp='';
  const gw=num('bcw'),gd=gw*7+(num('bcd')||0),pv=id=>{const v=num(id);return v>0?v:NaN},
   row=(l,r)=>{R.push([l,r.ok?(r.p<1?'< p1':r.p>99?'> p99':'p'+fmt(r.p,r.p<10?1:0))+' (z '+fmt(r.z,1)+')':'fora da faixa da referência']);return r.ok&&r},pw=pv('bcp');
  if(pw>0){if(gd>=77){const sx=segVal('bcs');if(!sx)return out('acc','','','Faltam itens','Informe o sexo fetal para calcular o percentil do peso.');const r=BCN.pfe(pw,gd,sx==='f');if(r.ok){row('Peso fetal estimado '+fmt(pw,0)+' g',r);pp=r.p<1?'< p1':r.p>99?'> p99':'p'+fmt(r.p,r.p<10?1:0);e=r.p<3?3:r.p<10?10:99}else if(!e)return out('acc','','','Fora da faixa','O percentil do peso é calculado de 24 a 44 semanas e de 200 a 6.000 g.')}}
  if(!e)return falta();
  if(gd>=77){const
   u1=pv('bcu1'),u2=pv('bcu2'),um=u1>0&&u2>0?(u1+u2)/2:u1>0?u1:u2>0?u2:NaN,pu=pv('bcua'),pm=pv('bcmc');
   if(um>0){const r=row('Uterinas, PI médio '+fmt(um,2),BCN.uta(um,gd));if(r&&r.z>1.645)m=true}
   if(pu>0){const r=row('Umbilical, PI '+fmt(pu,2),BCN.ua(pu,gd));if(r&&r.z>1.645)N.push('PI da umbilical &gt; p95: critério de estágio I em Figueras e Gratacós 2014, não incluído no protocolo BCNatal')}
   const pd=pv('bcdv');if(pd>0){const r=row('Ducto venoso, PI '+fmt(pd,2),BCN.dv(pd,gd));if(r&&r.z>1.645&&!dv)dv=3}
   if(pm>0){const r=row('Cerebral média, PI '+fmt(pm,2),BCN.mca(pm,gd));if(r&&r.z<-1.645)m=true}
   if(pm>0&&pu>0){const r=row('Relação cerebroplacentária '+fmt(pm/pu,2),BCN.cpr(pm/pu,gd));if(r&&r.z<-1.645)m=true}}
  const f10=e<=10,ab=ua||dv||ct;let st=0;
  if(f10){st=ct||dv===4?4:ua===3||dv===3?3:ua===2?2:0}
  if(!st&&(e===3||m))st=1;
  if(!st){if(f10)return out('ok',pp,pp?'do peso fetal':'','PIG',['PFE entre p3 e p10 com Doppler normal: PIG, seguimento a cada 2 a 3 semanas e parto a partir de 40 semanas, via vaginal conforme as indicações obstétricas'].concat(N),R);
   return out('acc',pp,pp?'do peso fetal':'','Sem critério de RCF',[ab?'PFE ≥ p10: os estágios II a IV exigem PFE &lt; p10. Revise o peso estimado':'Sem critério de restrição de crescimento'].concat(N),R)}
  const D=[null,
   ['I','Seguimento a cada 1 a 2 semanas.','Corticoide: sem recomendação específica.',tw?'Parto a partir de 37 semanas; via vaginal se o bem-estar intraparto puder ser garantido.':'Parto a partir de 37 semanas; via vaginal não é contraindicada.'],
   ['II','Seguimento a cada 2 a 4 dias.','Corticoide nos casos confirmados, a partir de 33 semanas.',tw?'Parto a partir de 34 semanas, por cesariana.':'Parto a partir de 34 semanas, por cesariana eletiva.'],
   ['III','Seguimento a cada 24 a 48 horas.','Corticoide nos casos confirmados, a partir de 26 semanas.',tw?'Parto a partir de 30 semanas, por cesariana.':'Parto a partir de 30 semanas, por cesariana eletiva.'],
   ['IV','Seguimento a cada 12 a 48 horas.','Corticoide a partir de 25,5 semanas se confirmado, ou de 26 semanas sem esperar a confirmação.',tw?'Parto a partir de 28 semanas, por cesariana.':'Parto a partir de 26 semanas, por cesariana eletiva.']][st];
  const n=[D[1],D[2],D[3]].concat(N);
  if(st===4&&ct)n.push('Cardiotocografia patológica: o parto não espera a maturação pulmonar.');
  if(st===1&&$('bc6').checked)n.push('PI da cerebral média &lt; p5: cerca de 50% de risco de cesariana de urgência.');
  if(st>1)n.push('Sulfato de magnésio abaixo de 34 semanas, de preferência mais de 4 horas antes do parto.');
  if(e===99)n.push('PFE ≥ p10: o estágio vem só dos sinais do estágio I.');
  out(st>=4?'bad':st>=2?'warn':'ok',D[0],'','RCF estágio '+D[0],n,R)},
 how:()=>`<p>Estágios II a IV exigem <b>PFE &lt; p10</b> e valem pelo pior achado. O estágio I vale com PFE &lt; p3 ou com um dos sinais de Doppler (sem exigir PFE &lt; p10).</p>${table(['Estágio','Critério','Seguimento','Parto (feto único)'],[['PIG','PFE entre p3 e p10, Doppler normal','2 a 3 semanas','A partir de 40 semanas'],['I','PFE &lt; p3, ou relação cerebroplacentária &lt; p5, ou PI da cerebral média &lt; p5 (2 vezes, mais de 12 h), ou PI médio das uterinas &gt; p95','1 a 2 semanas','A partir de 37 semanas, via vaginal permitida'],['II','Fluxo diastólico ausente na artéria umbilical (mais de 50% dos ciclos, nas duas artérias, 2 vezes com mais de 12 h)','2 a 4 dias','A partir de 34 semanas, cesariana'],['III','Fluxo diastólico reverso na artéria umbilical, ou PI do ducto venoso &gt; p95, ou fluxo diastólico ausente no ducto venoso (2 vezes, com 6 a 12 h)','24 a 48 h','A partir de 30 semanas, cesariana'],['IV','Fluxo diastólico reverso no ducto venoso (2 vezes, com 6 a 12 h) ou cardiotocografia patológica','12 a 48 h','A partir de 26 semanas, cesariana']])}<p><b>Cardiotocografia patológica:</b> variabilidade de curto prazo &lt; 2,6 ms (26 a 28+6 semanas) ou &lt; 3 ms (a partir de 29 semanas) na computadorizada; sem ela, variabilidade &lt; 5 bpm em 1 hora; ou mais de 2 desacelerações espontâneas por 10 minutos durante 30 minutos.</p><p><b>Gemelar dicoriônica:</b> estágio I a partir de 37 semanas, II 34, III 30, IV 28, todos com cesariana, menos o I.</p><p>Corticoide: estágio II a partir de 33 semanas (confirmado), III a partir de 26, IV a partir de 25,5 (confirmado) ou 26 sem esperar. Se os critérios de parto forem atingidos antes da maturação, completar a maturação e fazer o parto em 6 a 12 horas; no estágio IV com cardiotocografia patológica, não esperar.</p><p>Sulfato de magnésio abaixo de 34 semanas. Pré-eclâmpsia grave: usar o intervalo de seguimento do estágio seguinte. Antes de 26 semanas, a sobrevida sem sequela grave é menor que 50%: aconselhar a família sobre o neonato.</p><p><b>Percentis:</b> uterinas, Gómez 2008; cerebral média e relação cerebroplacentária, Baschat e Gembruch 2003; umbilical, Arduini e Rizzo 1990; ducto venoso, Hecher 1994 (PI &gt; p95 marca o estágio III); peso fetal, curva por sexo da calculadora da Fetal Medicine Barcelona (Figueras 2008), sem dados maternos. Peso, cerebral média e relação cerebroplacentária seguem essa calculadora; calculados dentro da faixa de IG de cada referência e podem diferir de outras calculadoras.</p><p><b>Outros protocolos:</b> a ISUOG 2020 não usa estágios e separa RCF precoce (&lt; 32 semanas) e tardia (≥ 32 semanas); a revisão de Ghi e Galindo 2025 traz outros prazos. Conferir o protocolo do serviço.</p>`},
{id:'amsel',cat:'Ginecologia',name:'Critérios de Amsel',sub:'Diagnóstico de vaginose bacteriana',
 src:'Amsel et al., Am J Med 1983, Ministério da Saúde (PCDT IST 2022)',
 form:()=>`<fieldset><legend>Critérios</legend>${chk('am1','Corrimento branco-acinzentado, fino e homogêneo')}${chk('am2','pH vaginal &gt; 4,5')}${chk('am3','Teste das aminas (KOH 10%) positivo')}${chk('am4','Células-guia (clue cells) &gt; 20% na microscopia')}</fieldset>`,
 calc(){const t=pts(['am1','am2','am3','am4']);out(t>=3?'bad':'ok',t,'/ 4',t>=3?'Vaginose bacteriana':'Critérios insuficientes','Diagnóstico com 3 ou mais dos 4 critérios.')},
 how:()=>`<p>3 de 4 critérios confirmam vaginose bacteriana.</p>`},

{id:'nugent',cat:'Ginecologia',name:'Escore de Nugent',sub:'Vaginose bacteriana pelo Gram do conteúdo vaginal',
 src:'Nugent et al., J Clin Microbiol 1991; Ministério da Saúde (PCDT IST 2022)',
 form:()=>{const q=[['0','0'],['1','&lt; 1'],['2','1 a 4'],['3','5 a 30'],['4','&gt; 30']];
  return `<p class="note">Média de morfotipos por campo de imersão (1.000×).</p>${segd('ng1','Lactobacilos (bastonetes Gram-positivos grandes)',q,-1,'g5')}${segd('ng2','Gardnerella e Bacteroides (bastonetes pequenos Gram-variáveis ou Gram-negativos)',q,-1,'g5')}${segd('ng3','Bastonetes curvos Gram-variáveis (Mobiluncus)',q,-1,'g5')}`},
 calc(){const a=+segVal('ng1'),b=+segVal('ng2'),c=+segVal('ng3'),pl=4-a,pg=b,pm=c===0?0:c<=2?1:2,t=pl+pg+pm;
  out(t>=7?'bad':t>=4?'warn':'ok',t,'/ 10',t>=7?'Vaginose bacteriana':t>=4?'Intermediário':'Normal','',[['Lactobacilos',pl],['Gardnerella e Bacteroides',pg],['Bastonetes curvos',pm]])},
 how:()=>`${table(['Por campo','Lactobacilos','Gardnerella e Bacteroides','Bastonetes curvos'],[['0','4','0','0'],['&lt; 1','3','1','1'],['1 a 4','2','2','1'],['5 a 30','1','3','2'],['&gt; 30','0','4','2']])}${table(['Nugent','Resultado'],[['0 a 3','Normal'],['4 a 6','Intermediário (microbiota alterada)'],['7 a 10','Vaginose bacteriana']])}<p>PCDT IST 2022: o padrão-ouro é o Gram do conteúdo vaginal; o Nugent é o sistema mais usado para quantificá-lo.</p><p>O quadro do PCDT 2022 traz 1 a 5 e 6 a 30 bactérias por campo; a tabela acima segue o artigo original (Nugent 1991: 1 a 4 e 5 a 30).</p>`},

{id:'anticon',cat:'Ginecologia',name:'Escolha da anticoncepção',sub:'Método pelos critérios da OMS',
 src:'OMS, Medical eligibility criteria for contraceptive use, 6ª ed., 2025; OMS, Guidelines on expanding contraceptive options, 2026; Lei 14.443/2022. FEBRASGO e Ministério da Saúde adotam os critérios de elegibilidade da OMS. Idade ≥ 40 anos: FEBRASGO, Femina 2024;52(8):513-7; FSRH, Contraception for women aged over 40 years, 2017',
 form:()=>{const c=(id,l)=>chk0(id,l);
  return `<p class="note">Excluir gestação antes de iniciar. Categorias de início do método (OMS).</p>
  ${segd('acut','Útero',[['s','Presente'],['n','Ausente']])}
  <div class="form">${field('acid','Idade (anos)','')}</div>
  ${segd('acdg','Desejo reprodutivo',[['b','Gestação em até 1 ano'],['m','Gestação futura'],['x','Prole definida']])}
  <div id="acwf" hidden><div class="form">${field('acfi','Filhos vivos [opcional]','')}</div></div>
  <div id="acwu" hidden><div class="stack">
  ${segd('acpf','Preferência de uso',[['x','Sem preferência'],['l','LARC'],['i','Injetável'],['p','Oral diário'],['r','Adesivo ou anel']],0)}
  ${segd('achm','Hormônio',[['c','Aceita hormonal'],['s','Apenas não hormonal']],0)}
  ${segd('acpp','Puerpério ou pós-aborto',[['n','Não'],['a','Lactante'],['s','Não lactante'],['ab','Pós-aborto']])}
  <div id="acwb" hidden>${segd('acab','Aborto',[['1','1º trimestre'],['2','2º trimestre'],['s','Séptico, imediato']],-1,'g3')}</div>
  <div id="acwt" hidden><div class="stack">${segd('acpt','Tempo desde o parto',[['48','&lt; 48 h'],['21','48 h a &lt; 21 dias'],['28','21 dias a &lt; 4 semanas'],['42','4 a &lt; 6 semanas'],['6m','6 semanas a &lt; 6 meses'],['m','≥ 6 meses']],-1,'g3')}
  <fieldset><legend>Puerpério</legend><div id="acwv" hidden>${c('acrv',nt('Outro fator de risco para TEV','Imobilidade, transfusão no parto, IMC &gt; 30, hemorragia pós-parto, pós-cesárea imediato, pré-eclâmpsia, tabagismo'))}</div>${c('acsp','Sepse puerperal')}</fieldset></div></div>
  <fieldset><legend>Dados clínicos</legend>${c('acnu','Nulípara')}${c('acob','IMC ≥ 30 kg/m²')}${c('act1','Tabagismo &lt; 15 cigarros/dia')}${c('act2','Tabagismo ≥ 15 cigarros/dia')}</fieldset>
  <fieldset><legend>Cardiovascular</legend>${c('acmf',nt('Múltiplos fatores de risco cardiovascular','Idade mais avançada, tabagismo, diabetes, hipertensão, dislipidemia'))}${c('acha','HAS prévia, sem como medir a PA atual')}${c('ach1','HAS controlada')}${c('ach2','PA 140 a 159 ou 90 a 99 mmHg')}${c('ach3','PA ≥ 160 ou ≥ 100 mmHg')}${c('acvd',nt('HAS com doença vascular','Subitem de hipertensão no MEC. Angina, claudicação, doença renovascular, retinopatia hipertensiva ou AIT. Varizes não entram'))}${c('achg','HAS na gestação, PA atual normal')}${c('actv','TVP ou TEP prévia, ou em anticoagulação')}${c('acta','TVP ou TEP aguda')}${c('actf','TVP ou TEP em parente de 1º grau')}${c('acci','Cirurgia de grande porte com imobilização prolongada')}${c('acsm','Cirurgia de grande porte sem imobilização prolongada')}${c('actm',nt('Mutação trombogênica conhecida','Fator V de Leiden, mutação da protrombina, deficiência de proteína C, S ou antitrombina'))}${c('acts','Trombose venosa superficial')}${c('aciq','Cardiopatia isquêmica atual ou prévia')}${c('acav','AVC prévio')}${c('acdl','Dislipidemia sem outro fator de risco')}${c('acvn','Valvopatia não complicada')}${c('acvv',nt('Valvopatia complicada','Hipertensão pulmonar, risco de FA, endocardite prévia'))}</fieldset>
  <fieldset><legend>Neurológicas e reumatológicas</legend>${c('acms','Enxaqueca sem aura')}${c('acma','Enxaqueca com aura')}${c('acle','LES com antifosfolípide positivo ou desconhecido')}${c('acl2','LES com trombocitopenia grave')}${c('acl3','LES em imunossupressão')}${c('acl4','LES sem as condições anteriores')}</fieldset>
  <fieldset><legend>Endócrinas, hepáticas e hematológicas</legend>${c('acd1','Diabetes sem doença vascular')}${c('acd2',nt('Diabetes com lesão vascular','Nefropatia, retinopatia, neuropatia, outra doença vascular ou diabetes há &gt; 20 anos'))}${c('acvb','Doença biliar sintomática, atual ou em tratamento clínico')}${c('acvc','Doença biliar assintomática ou após colecistectomia')}${c('accl','Colestase prévia ligada à pílula combinada')}${c('acgp','Colestase prévia da gestação')}${c('achp','Hepatite viral aguda ou em agudização')}${c('acci2','Cirrose descompensada')}${c('acfn','Hiperplasia nodular focal do fígado')}${c('acad','Adenoma hepatocelular')}${c('achc','Carcinoma hepatocelular')}${c('acfc','Doença falciforme')}${c('acfe','Anemia ferropriva')}${c('actl','Talassemia')}</fieldset>
  <fieldset><legend>Ginecológicas e mamárias</legend>${c('acm1','Câncer de mama atual')}${c('acm2','Câncer de mama prévio, sem doença há 5 anos')}${c('acm3','Nódulo mamário sem diagnóstico')}${c('acsg','Sangramento vaginal inexplicado, antes de avaliar')}${c('acsi','Sangramento intenso ou prolongado')}${c('acir','Sangramento irregular, não intenso')}${c('acen','Endometriose')}${c('acdm','Dismenorreia intensa')}${c('acni','NIC')}${c('accc','Câncer de colo uterino aguardando tratamento')}${c('acce','Câncer de endométrio')}${c('acco','Câncer de ovário')}${c('acmi','Mioma ou malformação com distorção da cavidade uterina')}${c('acan','Anormalidade anatômica sem distorção da cavidade uterina')}${c('acdi','DIP atual')}${c('acis','Cervicite purulenta, clamídia ou gonorreia atual')}${c('acvg','Vaginite ou outra IST, exceto HIV e hepatite')}${c('acit','Risco aumentado de IST')}${c('acdp','DIP prévia, sem gravidez depois')}${c('acec','Gravidez ectópica prévia')}${c('actp','Tuberculose pélvica')}${c('acdt','Doença trofoblástica com β-hCG em queda ou indetectável')}${c('acdu','Doença trofoblástica com β-hCG persistente ou maligna')}</fieldset>
  <fieldset><legend>HIV e medicamentos</legend>${c('achv','HIV estágio 1 ou 2 da OMS')}${c('achw','HIV estágio 3 ou 4 da OMS')}${c('acef',nt('Efavirenz','Marque também o estágio do HIV'))}${c('acac',nt('Anticonvulsivante indutor','Fenitoína, carbamazepina, barbitúricos, primidona, topiramato, oxcarbazepina'))}${c('aclt','Lamotrigina')}${c('acrf','Rifampicina ou rifabutina')}</fieldset>
  </div></div>`},
 sync(){const u=segVal('acut'),pp=segVal('acpp'),t=segVal('acpt');
  $('acwu').hidden=u!=='s';$('acwf').hidden=segVal('acdg')!=='x';
  $('acwt').hidden=!(pp==='a'||pp==='s');$('acwb').hidden=pp!=='ab';$('acwv').hidden=!(pp==='s'&&['48','21','28','42'].includes(t))},
 calc(){const a=num('acid'),u=segVal('acut'),dg=segVal('acdg');
  if(!(a>=10))return falta();
  const fi=num('acfi'),lei=a>=21||fi>=2&&a>=18;
  const cat=v=>v===3.5?'3 ou 4':v===2.5?'2 ou 3':String(v),nw=x=>`<span class="nw">${x}</span>`,sm=(...x)=>{const j=x.filter(Boolean).join('; ');return j?`<span class="pln">${j[0].toUpperCase()+j.slice(1)}</span>`:''},leiV=a>=21||fi>=2?(a<18?'Se emancipada':'Permitida'):'Não permitida',leiS=a>=21||fi>=2?(a<18?'Menor de 18 anos':'Lei 14.443/2022'):'Exige ser maior de 21 anos ou ter 2 filhos vivos';
  if(u==='n'){const r=[];
   if(dg==='x')r.push(['Vasectomia'+sm('Falha 0,15%',lei?'60 dias entre manifestação escrita e cirurgia':leiS),nw(leiV.replace('emancipada','emancipado'))]);
   r.push(['Preservativo externo'+sm('Falha 13%','protege contra IST'),nw('Sempre')]);
   return out('ok','','',dg==='x'&&lei?'Vasectomia ou preservativo':'Preservativo','Sem útero, não há risco gestacional próprio. Se há produção de espermatozoides, o método protege a parceria',r)}
  const ck=id=>$(id).checked,pp=segVal('acpp'),pt=segVal('acpt'),bf=pp==='a';
  /* colunas: COC/P/CVR, CIC, POP, AMPD, implante, DIU-Cu, SIU-LNG */
  const C=Array.from({length:7},()=>({v:1,w:[]})),add=(v,why)=>v.forEach((x,i)=>{if(x>C[i].v)C[i].v=x;if(x>2)C[i].w.push(why)});
  add([a>=40?2:1,a>=40?2:1,1,a<18||a>45?2:1,1,a<20?2:1,a<20?2:1],'idade');
  if(pp==='a'||pp==='s'){const early=['48','21','28','42'].includes(pt);
   if(bf)add(early?[4,4,2,2,2,1,1]:pt==='6m'?[3,3,1,1,1,1,1]:[2,2,1,1,1,1,1],'lactação');
   else{const rv=ck('acrv')&&early;add(['48','21'].includes(pt)?[rv?4:3,rv?4:3,1,1,1,1,1]:early?[rv?3:2,rv?3:2,1,1,1,1,1]:[1,1,1,1,1,1,1],'puerpério')}
   add(pt==='48'?[1,1,1,1,1,1,bf?2:1]:['21','28'].includes(pt)?[1,1,1,1,1,3,3]:[1,1,1,1,1,1,1],'48 h a 4 semanas pós-parto');
   if(ck('acsp'))add([1,1,1,1,1,4,4],'sepse puerperal')}
  if(pp==='ab'){const ab=segVal('acab');if(ab==='2')add([1,1,1,1,1,2,2],'');if(ab==='s')add([1,1,1,1,1,4,4],'aborto séptico')}
  const old=a>=35,T=[
   ['acnu',[1,1,1,1,1,2,2],'nulípara'],['acob',[2,2,1,a<18?2:1,1,1,1],'IMC ≥ 30'],
   ['act1',old?[3,2,1,1,1,1,1]:[2,2,1,1,1,1,1],'tabagismo'],['act2',old?[4,3,1,1,1,1,1]:[2,2,1,1,1,1,1],'tabagismo'],
   ['acmf',[3.5,3.5,2,3,2,1,2],'múltiplos fatores de risco'],['acha',[3,3,2,2,2,1,2],'HAS sem PA atual'],['ach1',[3,3,1,2,1,1,1],'HAS'],['ach2',[3,3,1,2,1,1,1],'PA elevada'],['ach3',[4,4,2,3,2,1,2],'PA ≥ 160/100'],['acvd',[4,4,2,3,2,1,2],'doença vascular'],['achg',[2,2,1,1,1,1,1],''],
   ['actv',[4,4,2,2,2,1,2],'TEV prévio'],['acta',[4,4,3,3,3,1,3],'TEV agudo'],['actf',[2,2,1,1,1,1,1],''],['acci',[4,4,2,2,2,1,2],'cirurgia com imobilização'],['acsm',[2,2,1,1,1,1,1],''],['actm',[4,4,2,2,2,1,2],'mutação trombogênica'],['acts',[2,2,1,1,1,1,1],''],
   ['aciq',[4,4,2,3,2,1,2],'cardiopatia isquêmica'],['acav',[4,4,2,3,2,1,2],'AVC'],['acdl',[2,2,2,2,2,1,2],''],['acvn',[2,2,1,1,1,1,1],''],['acvv',[4,4,1,1,1,2,2],'valvopatia complicada'],
   ['acms',old?[3,3,1,2,2,1,2]:[2,2,1,2,2,1,2],'enxaqueca'],['acma',[4,4,2,2,2,1,2],'enxaqueca com aura'],['acle',[4,4,3,3,3,1,3],'LES com antifosfolípide'],['acl2',[2,2,2,3,2,3,2],'LES com trombocitopenia'],['acl3',[2,2,2,2,2,2,2],''],['acl4',[2,2,2,2,2,1,2],''],
   ['acd1',[2,2,2,2,2,1,2],''],['acd2',[3.5,3.5,2,3,2,1,2],'diabetes com lesão vascular'],['acvb',[3,2,2,2,2,1,2],'doença da vesícula'],['acvc',[2,2,2,2,2,1,2],''],['accl',[3,2,2,2,2,1,2],'colestase com pílula'],['acgp',[2,2,1,1,1,1,1],''],['achp',[3.5,3,1,1,1,1,1],'hepatite aguda'],['acci2',[4,3,3,3,3,1,3],'cirrose descompensada'],['acfn',[2,2,2,2,2,1,2],''],['acad',[4,3,3,3,3,1,3],'adenoma hepático'],['achc',[4,3.5,3,3,3,1,3],'carcinoma hepatocelular'],['acfc',[2,2,1,1,1,2,1],''],['acfe',[1,1,1,1,1,2,1],''],['actl',[1,1,1,1,1,2,1],''],
   ['acm1',[4,4,4,4,4,1,4],'câncer de mama'],['acm2',[3,3,3,3,3,1,3],'câncer de mama prévio'],['acm3',[2,2,2,2,2,1,2],''],['acsg',[2,2,2,3,3,4,4],'sangramento inexplicado'],['acsi',[1,1,2,2,2,2,1],''],['acir',[1,1,2,2,2,1,1],''],['acen',[1,1,1,1,1,2,1],''],['acdm',[1,1,1,1,1,2,1],''],['acni',[2,2,1,2,2,1,2],''],['accc',[2,2,1,2,2,4,4],'câncer de colo'],['acce',[1,1,1,1,1,4,4],'câncer de endométrio'],['acco',[1,1,1,1,1,3,3],'câncer de ovário'],['acmi',[1,1,1,1,1,4,4],'cavidade distorcida'],['acan',[1,1,1,1,1,2,2],''],['acdi',[1,1,1,1,1,4,4],'DIP atual'],['acis',[1,1,1,1,1,4,4],'cervicite ou IST atual'],['acit',[1,1,1,1,1,2.5,2],'risco de IST'],['acvg',[1,1,1,1,1,2,2],''],['acdp',[1,1,1,1,1,2,2],''],['acec',[1,1,2,1,1,1,1],''],['actp',[1,1,1,1,1,4,4],'tuberculose pélvica'],['acdt',[1,1,1,1,1,3,3],'doença trofoblástica'],['acdu',[1,1,1,1,1,4,4],'doença trofoblástica'],
   ['achv',[1,1,1,1,1,2,2],''],['achw',[1,1,1,1,1,3,3],'HIV avançado'],['acef',[2,2,2,1,2,2,2],''],['acac',[3,2,3,1,2,1,1],'anticonvulsivante indutor'],['aclt',[3,3,1,1,1,1,1],'lamotrigina'],['acrf',[3,2,3,1,2,1,1],'rifampicina']];
  T.forEach(([id,v,w])=>{if(ck(id))add(v,w)});
  const pf=segVal('acpf')||'x',sh=segVal('achm')==='s',M=[
   ['Implante de etonogestrel','0,1%',4,1,'l'],['SIU-LNG','0,4%',6,1,'l'],['DIU de cobre','0,8%',5,0,'l'],['Injetável trimestral (AMPD)','4%',3,1,'i'],['Injetável combinado mensal','',1,1,'i'],['Progestágeno isolado oral','7%',2,1,'p'],['Anticoncepcional oral combinado','7%',0,1,'p'],['Adesivo ou anel vaginal combinado','7%',0,1,'r']]
   .map((m,i)=>{const c=C[m[2]],h=sh&&m[3];return {f:m[1]?'Falha '+m[1]:'',nm:m[0],c:c.v,w:[...new Set(c.w)],h,o:i,b:h?3:c.v<=2?0:c.v<4?1:2,p:pf!=='x'&&m[4]!==pf?1:0,d:dg==='b'&&m[2]===3?1:0}});
  if(dg==='x')M.push({f:'Falha 0,5%',nm:'Laqueadura',c:0,w:[],h:0,o:1.5,b:lei&&a>=18?0:2,p:0,d:0,lq:1});
  M.sort((x,y)=>x.b-y.b||x.p-y.p||x.d-y.d||x.o-y.o);
  const best=M.find(m=>m.b===0)||M.find(m=>m.b===1),rows=M.filter(m=>!m.h).map(m=>[m.nm+sm(m.f,m.lq?leiS:m.c>2?m.w.join(', '):''),nw(m.lq?leiV:'Categoria '+cat(m.c))]);
  if(sh)rows.push(['Métodos hormonais'+sm('Preferência: apenas não hormonal'),nw('Excluídos')]);
  rows.push(['Preservativo'+sm('Falha 13%','dupla proteção contra IST'),nw('Associar')]);
  const N=[];
  if(best&&best.b===1)N.push('Nenhum método categoria 1 ou 2: categoria 3 apenas na ausência de alternativa aceitável');
  if(dg==='b'&&M.some(m=>m.d&&m.b===0))N.push('AMPD por último: o retorno da ovulação pode levar até 1 ano após a suspensão');
  if(dg==='x'&&lei)N.push('Laqueadura: manifestação escrita com 60 dias de antecedência; dispensa consentimento do cônjuge');
  if(bf&&pt!=='m')N.push('LAM válido apenas com amenorreia + aleitamento exclusivo ou quase exclusivo + menos de 6 meses pós-parto');
  if(best&&/Implante/.test(best.nm))N.push('Implante: 3 anos pela bula; a OMS (2026) admite até 5 anos');
  if(a>=40)N.push('A partir dos 40 anos: a terapia da menopausa não é contraceptiva; parar após 12 meses de amenorreia (FEBRASGO), que com método hormonal não confirma a menopausa');
  N.push('Categorias de início do método, não de continuação');
  return out(!best?'bad':best.b===0?'ok':'warn','','',best?'Primeira escolha: '+best.nm:'Apenas método de barreira',N,rows)},
 how:()=>`<p>Categorias da OMS (MEC 6ª ed.) para início do método; vale a pior entre as condições marcadas.</p><p>Categoria 1: sem restrição.</p><p>Categoria 2: vantagens superam os riscos.</p><p>Categoria 3: riscos superam as vantagens, usar só se não houver outro método aceitável.</p><p>Categoria 4: contraindicado.</p><p>Ordenação: categoria 1 ou 2, depois preferência de uso, depois eficácia.</p><p>Falha = % de gravidez no 1º ano de uso típico (OMS, Tabela 1.1, dados dos EUA); o injetável mensal não tem número na tabela.</p>${table(['Método','Falha no uso típico'],[['Implante','0,1%'],['Vasectomia','0,15%'],['SIU-LNG','0,4%'],['Laqueadura','0,5%'],['DIU de cobre','0,8%'],['AMPD','4%'],['Pílulas, adesivo, anel','7%'],['Preservativo externo','13%'],['Coito interrompido','20%'],['Preservativo interno','21%']])}<p>Categoria "3 ou 4": depende da gravidade, avaliar caso a caso.</p><p>Categoria "2 ou 3" (risco aumentado de IST no DIU de cobre): avaliar o risco individual.</p><p>Início do método: o MEC tem categorias separadas para a continuação (por exemplo, cardiopatia isquêmica, AVC e enxaqueca com aura), que esta ferramenta não mostra.</p><p>Aos 40 anos ou mais: a terapia hormonal da menopausa não substitui a contracepção. A FEBRASGO (Femina 2024) aceita parar após 12 meses de amenorreia, como a Menopause Society. O FSRH (2017) pede 24 meses de amenorreia antes dos 50 anos, 12 meses depois dos 50, e diz que aos 55 anos todas podem parar. Com método hormonal, a amenorreia pode ser efeito do método.</p><p>HAS com doença vascular: subitem de hipertensão no MEC, sem definição na OMS. Exemplos do UK MEC 2025: angina, claudicação, doença renovascular, retinopatia hipertensiva e AIT. Varizes têm categoria 1 e não entram.</p><p>Gestante: nenhum método se aplica; DIU é categoria 4.</p><p>Laqueadura e vasectomia (Lei 14.443/2022): maior de 21 anos ou 2 filhos vivos, com capacidade civil plena.</p><p>Prazo de 60 dias entre o pedido escrito e a cirurgia; laqueadura no parto se pedida 60 dias antes.</p><p>Também permitida com risco à vida ou à saúde da mulher ou do futuro concepto, em relatório assinado por 2 médicos.</p><p>Implante de etonogestrel: 3 anos pela bula da ANVISA; a OMS (2026) apoia até 5 anos.</p><p>Preservativo é o único método que protege de IST: recomendar junto (dupla proteção).</p>`},

{id:'rotterdam',cat:'Ginecologia',name:'Critérios de Rotterdam',sub:'Diagnóstico de síndrome dos ovários policísticos',
 src:'Rotterdam ESHRE/ASRM 2003, diretriz internacional de SOP 2023',
 form:()=>`<fieldset><legend>Critérios</legend>${chk('ro1','Oligo-ovulação ou anovulação')}${chk('ro2','Hiperandrogenismo clínico ou laboratorial')}${chk('ro3','Ovários policísticos na USG ou AMH elevado (adulta)')}</fieldset><fieldset><legend>Obrigatório</legend>${chk0('ro4','Outras causas excluídas (tireoide, prolactina, HAC não clássica, entre outras)')}</fieldset>`,
 calc(){const t=pts(['ro1','ro2','ro3']),ex=$('ro4').checked;
  out(t>=2&&ex?'bad':t>=2?'warn':'ok',t,'/ 3',t>=2&&ex?'Critérios de SOP preenchidos':t>=2?'Excluir outras causas':'Critérios insuficientes','SOP exige 2 de 3 critérios e exclusão de outras causas.')},
 how:()=>`<p>2 de 3 critérios, após excluir outras causas. <b>Diretriz 2023:</b> em adolescentes, USG e AMH não entram e o diagnóstico exige oligo-ovulação + hiperandrogenismo.</p>`},

{id:'ferriman',cat:'Ginecologia',name:'Ferriman-Gallwey',sub:'Grau de hirsutismo',
 src:'Ferriman & Gallwey 1961, modificada por Hatch et al. 1981, diretriz internacional de SOP 2023',
 form:()=>{const o=[['0','Ausente'],['1','Leve'],['2','Moderado'],['3','Acentuado'],['4','Intenso']];
  const R=['Lábio superior','Queixo','Tórax','Abdome superior','Abdome inferior','Braços','Coxas','Dorso superior','Dorso inferior'];
  return `<div class="stack">${R.map((r,i)=>sel('fg'+(i+10),r,o)).join('')}</div>`},
 calc(){const t=sumSel(Array.from({length:9},(_,i)=>'fg'+(i+10)));out(t>=6?'bad':t>=4?'warn':'ok',t,'/ 36',t>=6?'Hirsutismo':t>=4?'Hirsutismo conforme a etnia':'Abaixo do corte',['Diretriz de SOP 2023: corte de 4 a 6, conforme a etnia.','Tratamento estético prévio pode reduzir o escore.'])},
 how:()=>`<p>9 áreas, 0 a 4 pontos cada.</p><p><b>Diretriz internacional de SOP 2023:</b> escore de 4 a 6 indica hirsutismo, conforme a etnia; a diretriz não fixa o corte por etnia.</p><p>O corte clássico ≥ 8 (Hatch 1981) é mais antigo.</p><p>Tratamento estético prévio pode reduzir o escore.</p>`},

{id:'ramsay',cat:'Terapia intensiva',name:'Ramsay',sub:'Nível de sedação',
 src:'Ramsay et al., BMJ 1974',
 form:()=>radios('rm','Nível',[['1','Ansioso, agitado ou inquieto','1'],['2','Cooperativo, orientado e tranquilo','2'],['3','Responde só a comandos','3'],['4','Dorme, resposta rápida a toque na glabela ou som alto','4'],['5','Dorme, resposta lenta a toque na glabela ou som alto','5'],['6','Sem resposta','6']]),
 calc(){const v=+document.querySelector('input[name="rm"]:checked').value;out(v===1||v>=5?'warn':'ok',v,'/ 6','Ramsay '+v,['','Agitação','Acordado e tranquilo','Sedação leve','Sedação moderada','Sedação profunda','Sedação profunda'][v]+'.')},
 how:()=>`<p>1: acordado e agitado. 2 a 3: acordado. 4 a 6: dormindo, com resposta decrescente.</p>`},

{id:'eva',cat:'Enfermagem',name:'Escala visual analógica (dor)',sub:'Intensidade da dor de 0 a 10',
 src:'Hawker et al., Arthritis Care Res 2011; Serlin et al., Pain 1995; Boonstra et al., Front Psychol 2016',
 form:()=>`<div class="stack">${sel('ev','Nota da dor',Array.from({length:11},(_,i)=>[String(i),String(i)]).map(([v,l])=>['_'+v,l]))}</div>`,
 calc(){const v=+$('ev').value.slice(1);const g=v===0?['Sem dor','ok']:v<=3?['Dor leve','ok']:v<=6?['Dor moderada','warn']:['Dor intensa','bad'];out(g[1],v,'/ 10',g[0],'')},
 how:()=>`${table(['Nota','Intensidade'],[['0','Sem dor'],['1 a 3','Leve'],['4 a 6','Moderada'],['7 a 10','Intensa']])}<p>Escala numérica de 0 (sem dor) a 10 (pior dor imaginável). As faixas acima são de uso clínico, sem validação formal: Hawker 2011 diz que a escala numérica não tem pontos de corte estabelecidos.</p><p>Cortes estudados variam com a população: dor oncológica 1 a 4 leve, 5 a 6 moderada, 7 a 10 intensa (Serlin 1995); dor musculoesquelética crônica até 5 leve, 6 a 7 moderada, 8 a 10 intensa (Boonstra 2016).</p><p>Na escala visual de 100 mm: sem dor 0 a 4 mm, leve 5 a 44, moderada 45 a 74, intensa 75 a 100.</p>`},

{id:'borg',cat:'Pneumologia',name:'Borg modificada (CR-10)',sub:'Dispneia ou esforço percebido',
 src:'Borg, Med Sci Sports Exerc 1982, ATS 2002 (teste de caminhada de 6 minutos)',
 form:()=>radios('bg','Sensação',[['0','Nenhuma','0'],['0.5','Muito, muito leve','0,5'],['1','Muito leve','1'],['2','Leve','2'],['3','Moderada','3'],['4','Um pouco intensa','4'],['5','Intensa','5'],['6','Entre 5 e 7','6'],['7','Muito intensa','7'],['8','Entre 7 e 10','8'],['9','Entre 7 e 10','9'],['10','Muito, muito intensa (máxima)','10']]),
 calc(){const v=parseFloat(document.querySelector('input[name="bg"]:checked').value);out(v<=2?'ok':v<=4?'warn':'bad',String(v).replace('.',','),'/ 10','Borg '+String(v).replace('.',','),'')},
 how:()=>`<p>Pergunta: "Quanta falta de ar (ou cansaço) você sente agora?". 0 = nenhuma, 10 = máxima.</p><p>Os números 6, 8 e 9 não têm descrição em Borg 1982 nem na ATS 2002.</p>`},

{id:'flebite',cat:'Enfermagem',name:'Classificação da flebite',sub:'Grau da flebite no acesso venoso',
 src:'Infusion Nurses Society, Infusion Therapy Standards of Practice, 9ª ed., J Infus Nurs 2024 (Standard 43 e Apêndice C, tabela 3)',
 form:()=>radios('fl','Achado no local',[['0','Sem sinais clínicos','0'],['1','Eritema no local, com ou sem dor','1'],['2','Dor no local com eritema e/ou edema','2'],['3','Dor, eritema, estria e cordão venoso palpável','3'],['4','Dor, eritema, estria, cordão venoso &gt; 2,5 cm e drenagem purulenta','4']]),
 calc(){const v=+document.querySelector('input[name="fl"]:checked').value;out(v===0?'ok':v<=2?'warn':'bad',v,'/ 4',v===0?'Sem flebite':'Flebite grau '+v,'')},
 how:()=>`${table(['Grau','Achado'],[['0','Sem sinais'],['1','Eritema, com ou sem dor'],['2','Dor + eritema e/ou edema'],['3','+ estria e cordão palpável'],['4','+ cordão &gt; 2,5 cm e drenagem purulenta']])}<p>INS 2024: as escalas de flebite têm baixa concordância entre avaliadores e falta validação. Usar uma escala padronizada da mesma forma em toda a instituição.</p><p>Sinais de flebite no cateter periférico → retirar o cateter (INS 2024).</p>`},

{id:'fugulin',cat:'Enfermagem',name:'Fugulin',sub:'Grau de dependência dos cuidados de enfermagem',
 src:'Fugulin et al., Rev Latino-Am Enfermagem 2005; versão com avaliação de feridas: Santos et al., Rev Latino-Am Enfermagem 2007; Cofen (Parecer Normativo 1/2024)',
 form:()=>{const A=[['Estado mental',['Orientado no tempo e espaço','Períodos de desorientação','Períodos de inconsciência','Inconsciente']],['Oxigenação',['Não depende de oxigênio','Oxigênio intermitente','Oxigênio contínuo','Ventilação mecânica']],['Sinais vitais',['Controle de rotina','A cada 6 h','A cada 4 h','A cada 2 h ou menos']],['Motilidade',['Movimenta todos os segmentos','Limitação de movimentos','Dificuldade, mudança de decúbito com ajuda','Não movimenta, mudança de decúbito pela enfermagem']],['Deambulação',['Deambula','Precisa de ajuda','Locomoção em cadeira de rodas','Restrito ao leito']],['Alimentação',['Autossuficiente','Por boca com ajuda','Por sonda','Por cateter central']],['Cuidado corporal',['Autossuficiente','Ajuda no banho e/ou higiene oral','Banho de chuveiro e higiene oral pela enfermagem','Banho no leito e higiene oral pela enfermagem']],['Eliminação',['Autossuficiente','Uso do vaso com ajuda','Comadre ou eliminação no leito','Evacuação no leito e sonda vesical']],['Terapêutica',['IM ou VO','EV intermitente','EV contínua ou por sonda','Drogas vasoativas']],['Integridade cutâneo-mucosa',['Pele íntegra','Alteração de cor e/ou perda de epiderme ou derme','Perda até subcutâneo e músculo, incisão, ostomia, dreno','Perda total, até tendão e cápsula']],['Frequência de curativo',['Sem curativo ou limpeza no banho','1 vez ao dia','2 vezes ao dia','3 ou mais vezes ao dia']],['Tempo de curativo',['Sem curativo ou limpeza no banho','5 a 15 min','15 a 30 min','Mais de 30 min']]];
  return `<div class="stack">${A.map((a,i)=>sel('fu'+i,a[0],a[1].map((d,k)=>[String(k+1),d]))).join('')}</div>`},
 calc(){const t=sumSel(Array.from({length:12},(_,i)=>'fu'+i));const g=t<=17?['Cuidados mínimos','ok']:t<=22?['Cuidados intermediários','ok']:t<=28?['Alta dependência','warn']:t<=34?['Cuidados semi-intensivos','bad']:['Cuidados intensivos','bad'];out(g[1],t,'/ 48',g[0],'')},
 how:()=>`${table(['Pontos','Categoria'],[['12 a 17','Mínimos'],['18 a 22','Intermediários'],['23 a 28','Alta dependência'],['29 a 34','Semi-intensivos'],['&gt; 34','Intensivos']])}<p><b>Horas de enfermagem por paciente em 24 h (Cofen):</b> mínimos 4, intermediários 6, alta dependência 10, semi-intensivos 10, intensivos 18.</p><p>A Resolução Cofen 543/2017 foi revogada em 2024. Os parâmetros passaram ao Parecer Normativo 1/2024.</p><p><b>Mínimo de enfermeiros na equipe:</b> mínimos e intermediários 33%, alta dependência 36%, semi-intensivos 42%, intensivos 52%.</p>`},

{id:'charlson',cat:'Geriatria',name:'Índice de Charlson',sub:'Comorbidades e sobrevida em 10 anos',
 src:'Charlson et al., J Chronic Dis 1987, ajuste por idade de Charlson et al., J Clin Epidemiol 1994',
 form:()=>`<div class="stack">${sel('chA','Idade',[['0','&lt; 50 anos'],['1','50 a 59'],['2','60 a 69'],['3','70 a 79'],['4','≥ 80']])}${sel('chL','Doença hepática',[['0','Nenhuma'],['1','Leve (hepatite crônica, cirrose sem hipertensão portal)'],['3','Moderada a grave (com hipertensão portal)']])}${sel('chD','Diabetes',[['0','Não'],['1','Sem lesão de órgão-alvo'],['2','Com lesão de órgão-alvo']])}${sel('chT','Tumor sólido',[['0','Não'],['2','Localizado'],['6','Metastático']])}</div>
  <fieldset><legend>Comorbidades</legend>${chkw('ch1','Infarto do miocárdio',1)}${chkw('ch2','Insuficiência cardíaca',1)}${chkw('ch3','Doença vascular periférica',1)}${chkw('ch4','AVC ou AIT',1)}${chkw('ch5','Demência',1)}${chkw('ch6','DPOC',1)}${chkw('ch7','Doença do tecido conjuntivo',1)}${chkw('ch8','Úlcera péptica',1)}${chkw('ch9','Hemiplegia',2)}${chkw('ch10','DRC moderada a grave',2)}${chkw('ch11','Leucemia',2)}${chkw('ch12','Linfoma',2)}${chkw('ch13','AIDS',6)}</fieldset>`,
 calc(){const t=sumSel(['chA','chL','chD','chT'])+wsum(Array.from({length:13},(_,i)=>'ch'+(i+1)));const s=Math.pow(0.983,Math.exp(t*0.9))*100;
  out(t<=2?'ok':t<=4?'warn':'bad',t,'pontos','Sobrevida estimada em 10 anos: '+fmt(s,0)+'%','')},
 how:()=>`<p><code>Sobrevida em 10 anos = 0,983^(e^(0,9 × índice))</code></p><p>Idade: 1 ponto por década a partir de 50 anos.</p>`},

{id:'mnasf',cat:'Geriatria',name:'MAN reduzida (triagem)',sub:'Rastreio rápido de desnutrição no idoso',
 src:'Rubenstein et al. 2001, Kaiser et al., J Nutr Health Aging 2009 (Nestlé Nutrition Institute)',
 form:()=>`<div class="stack">
  ${sel('mn1','A. Ingestão diminuiu nos últimos 3 meses?',[['0','Diminuição grave'],['1','Diminuição moderada'],['2','Sem diminuição']])}
  ${sel('mn2','B. Perda de peso nos últimos 3 meses',[['0','&gt; 3 kg'],['1','Não sabe'],['2','1 a 3 kg'],['3','Sem perda']])}
  ${sel('mn3','C. Mobilidade',[['0','Restrito ao leito ou cadeira'],['1','Sai da cama, mas não sai de casa'],['2','Sai de casa']])}
  ${sel('mn4','D. Estresse psicológico ou doença aguda nos últimos 3 meses',[['0','Sim'],['2','Não']])}
  ${sel('mn5','E. Problemas neuropsicológicos',[['0','Demência ou depressão grave'],['1','Demência leve'],['2','Nenhum']])}
  ${sel('mn6','F. IMC (ou panturrilha, se sem IMC)',[['0','IMC &lt; 19'],['1','IMC 19 a &lt; 21'],['2','IMC 21 a &lt; 23'],['3','IMC ≥ 23'],['0p','Panturrilha &lt; 31 cm'],['3p','Panturrilha ≥ 31 cm']])}</div>`,
 calc(){const t=['mn1','mn2','mn3','mn4','mn5','mn6'].reduce((a,i)=>a+parseInt($(i).value),0);const g=t>=12?['Estado nutricional normal','ok']:t>=8?['Risco de desnutrição','warn']:['Desnutrição','bad'];out(g[1],t,'/ 14',g[0],'')},
 how:()=>`${table(['Pontos','Classificação'],[['12 a 14','Normal'],['8 a 11','Risco de desnutrição'],['0 a 7','Desnutrição']])}`},

{id:'man',cat:'Geriatria',name:'MAN completa',sub:'Mini Avaliação Nutricional do idoso, versão completa',
 src:'Guigoz, Vellas & Garry 1994, formulário completo do Nestlé Nutrition Institute',
 form:()=>`<fieldset class="full"><legend>Triagem</legend><div class="stack">
  ${sel('ma1','A. Ingestão diminuiu nos últimos 3 meses (apetite, digestão, mastigação ou deglutição)?',[['0','Diminuição grave'],['1','Diminuição moderada'],['2','Sem diminuição']])}
  ${sel('ma2','B. Perda de peso nos últimos 3 meses',[['0','&gt; 3 kg'],['1','Não sabe'],['2','1 a 3 kg'],['3','Sem perda']])}
  ${sel('ma3','C. Mobilidade',[['0','Restrito ao leito ou cadeira'],['1','Sai da cama, mas não sai de casa'],['2','Sai de casa']])}
  ${sel('ma4','D. Estresse psicológico ou doença aguda nos últimos 3 meses',[['0','Sim'],['2','Não']])}
  ${sel('ma5','E. Problemas neuropsicológicos',[['0','Demência ou depressão grave'],['1','Demência leve'],['2','Nenhum']])}
  ${sel('ma6','F. IMC (kg/m²)',[['0','&lt; 19'],['1','19 a &lt; 21'],['2','21 a &lt; 23'],['3','≥ 23']])}</div></fieldset>
 <fieldset class="full"><legend>Avaliação global</legend><div class="stack">
  ${sel('ma7','G. Vive em casa própria (não em instituição ou hospital)?',[['1','Sim'],['0','Não']])}
  ${sel('ma8','H. Usa mais de 3 medicamentos por dia?',[['0','Sim'],['1','Não']])}
  ${sel('ma9','I. Lesões de pele ou úlceras por pressão?',[['0','Sim'],['1','Não']])}
  ${sel('ma10','J. Refeições completas por dia',[['0','1 refeição'],['1','2 refeições'],['2','3 refeições']])}
  ${sel('ma11',nt('K. Marcadores de consumo de proteína','≥ 1 porção de leite ou derivados por dia, ≥ 2 porções de leguminosas ou ovos por semana, carne, peixe ou aves todo dia'),[['0','0 ou 1 marcador'],['0.5','2 marcadores'],['1','3 marcadores']])}
  ${sel('ma12','L. Come ≥ 2 porções de frutas ou hortaliças por dia?',[['0','Não'],['1','Sim']])}
  ${sel('ma13','M. Copos de líquido por dia (água, suco, café, chá, leite)',[['0','&lt; 3 copos'],['0.5','3 a 5 copos'],['1','&gt; 5 copos']])}
  ${sel('ma14','N. Modo de se alimentar',[['0','Não come sem ajuda'],['1','Come sozinho com dificuldade'],['2','Come sozinho sem dificuldade']])}
  ${sel('ma15','O. Acha que tem algum problema nutricional?',[['0','Acha que está desnutrido'],['1','Não sabe'],['2','Acha que não tem problema']])}
  ${sel('ma16','P. Comparado a pessoas da mesma idade, como considera a própria saúde?',[['0','Pior'],['0.5','Não sabe'],['1','Igual'],['2','Melhor']])}
  ${sel('ma17','Q. Circunferência do braço',[['0','&lt; 21 cm'],['0.5','21 a 22 cm'],['1','&gt; 22 cm']])}
  ${sel('ma18','R. Circunferência da panturrilha',[['0','&lt; 31 cm'],['1','≥ 31 cm']])}</div></fieldset>`,
 calc(){const tr=sumSel(['ma1','ma2','ma3','ma4','ma5','ma6']),ag=sumSel(Array.from({length:12},(_,i)=>'ma'+(i+7))),t=tr+ag,f=n=>String(n).replace('.',',');
  const g=t>=24?['Estado nutricional normal','ok']:t>=17?['Risco de desnutrição','warn']:['Desnutrição','bad'];
  out(g[1],f(t),'/ 30',g[0],'',[['Triagem',f(tr)+' / 14'],['Avaliação global',f(ag)+' / 16']])},
 how:()=>`${table(['Total','Classificação'],[['24 a 30','Normal'],['17 a 23,5','Risco de desnutrição'],['&lt; 17','Desnutrição']])}<p><b>Triagem (A a F):</b> 12 a 14 normal, 8 a 11 risco, 0 a 7 desnutrição. Com ≤ 11 na triagem, completar a avaliação global (G a R).</p>`},

{id:'nrs',cat:'Enfermagem',name:'NRS 2002',sub:'Triagem de risco nutricional',
 src:'Kondrup et al., Clin Nutr 2003 (ESPEN); GLIM 2025',
 form:()=>`<div class="stack">
  ${sel('nr1','Estado nutricional',[['0','Normal'],['1','Leve: perda &gt; 5% em 3 meses ou ingestão de 50 a 75% na última semana'],['2','Moderado: perda &gt; 5% em 2 meses, IMC 18,5 a 20,5 + estado geral ruim, ou ingestão de 25 a 60%'],['3','Grave: perda &gt; 5% em 1 mês (&gt; 15% em 3 meses), IMC &lt; 18,5 + estado geral ruim, ou ingestão de 0 a 25%']])}
  ${sel('nr2','Gravidade da doença',[['0','Ausente'],['1','Leve: fratura de quadril, doença crônica com complicação, hemodiálise, DM, câncer'],['2','Moderada: cirurgia abdominal de grande porte, AVC, pneumonia grave, neoplasia hematológica'],['3','Grave: TCE, transplante de medula, paciente de UTI (APACHE &gt; 10)']])}
  ${sel('nr3','Idade',[['0','&lt; 70 anos'],['1','≥ 70 anos']])}</div>`,
 calc(){const t=sumSel(['nr1','nr2','nr3']);out(t>=3?'bad':'ok',t,'/ 7',t>=3?'Risco nutricional':'Sem risco no momento',t>=3?'':'')},
 how:()=>`<p>Triagem inicial (se qualquer resposta for sim, aplicar a triagem final): IMC &lt; 20,5; perda de peso em 3 meses; redução da ingestão na última semana; doença grave.</p><p><b>≥ 3:</b> risco nutricional.</p><p>Com risco nutricional, confirmar desnutrição pelos critérios GLIM: pelo menos 1 fenotípico + 1 etiológico.</p><p><b>Fenotípicos (GLIM 2025):</b> perda de peso &gt; 5% em 6 meses ou &gt; 10% em mais tempo, IMC &lt; 20 (&lt; 22 a partir de 70 anos) ou massa muscular baixa.</p><p><b>Etiológicos:</b> ingestão ou absorção reduzida, ou inflamação por doença ou trauma.</p>`},

{id:'cirsg',cat:'Geriatria',name:'CIRS-G',sub:'Carga de comorbidades no idoso',
 src:'Miller et al., Psychiatry Res 1992 (Cumulative Illness Rating Scale for Geriatrics)',
 form:()=>{const S=['Cardíaco','Vascular (inclui hipertensão)','Hematopoético','Respiratório','Olhos, ouvidos, nariz, garganta e laringe','Gastrointestinal superior','Gastrointestinal inferior','Hepático e pancreático','Renal','Geniturinário','Musculoesquelético e pele','Neurológico','Endócrino, metabólico e mamas','Psiquiátrico'];
  const o=[['0','Nenhum problema'],['1','Leve ou passado'],['2','Moderado, precisa de tratamento'],['3','Grave ou incapacitante'],['4','Extremamente grave']];
  return `<div class="stack">${S.map((x,i)=>sel('cg'+(i+20),x,o)).join('')}</div>`},
 calc(){const v=Array.from({length:14},(_,i)=>+$('cg'+(i+20)).value);const t=v.reduce((a,b)=>a+b,0),n=v.filter(x=>x>0).length;
  out(v.some(x=>x>=3)?'bad':t>0?'warn':'ok',t,'/ 56','Escore total',`${n} sistemas acometidos.`,[['Índice de gravidade',n?fmt(t/n,2):'0'],['Sistemas com grau 3',v.filter(x=>x===3).length],['Sistemas com grau 4',v.filter(x=>x===4).length]])},
 how:()=>`<p>14 sistemas, 0 a 4 cada. Índice de gravidade = total ÷ número de sistemas acometidos.</p>`},

{id:'carg',cat:'Geriatria',name:'Toxicidade de quimioterapia (Hurria)',sub:'Risco de toxicidade grave da quimioterapia no idoso',
 src:'Hurria et al., J Clin Oncol 2011 (Cancer and Aging Research Group); ASCO 2023',
 form:()=>`<fieldset><legend>Fatores</legend>${chkw('cr1','Idade ≥ 72 anos',2)}${chkw('cr2','Câncer gastrointestinal ou geniturinário',2)}${chkw('cr3','Quimioterapia em dose padrão',2)}${chkw('cr4','Poliquimioterapia',2)}${chkw('cr5','Hb &lt; 11 (homem) ou &lt; 10 g/dL (mulher)',3)}${chkw('cr6','ClCr &lt; 34 mL/min (Jelliffe)',3)}${chkw('cr7','Audição regular ou pior',2)}${chkw('cr8','≥ 1 queda nos últimos 6 meses',3)}${chkw('cr9','Limitação para andar 1 quarteirão',2)}${chkw('cr10','Precisa de ajuda com medicações',1)}${chkw('cr11','Atividades sociais reduzidas pela saúde',1)}</fieldset>`,
 calc(){const t=wsum(Array.from({length:11},(_,i)=>'cr'+(i+1)));const g=t<=5?['Baixo risco','ok','30%']:t<=9?['Risco intermediário','warn','52%']:['Alto risco','bad','83%'];out(g[1],t,'/ 23',g[0],`Toxicidade grau 3 a 5 no estudo original: ${g[2]}.`)},
 how:()=>`${table(['Pontos','Risco','Toxicidade grau 3 a 5'],[['0 a 5','Baixo','30%'],['6 a 9','Intermediário','52%'],['10 a 23','Alto','83%']])}<p><b>ASCO 2023:</b> com risco intermediário ou alto, considerar avaliação geriátrica completa.</p>`},

{id:'nyha',cat:'Cardiologia',name:'NYHA',sub:'Classe funcional na insuficiência cardíaca',
 src:'New York Heart Association, Criteria Committee 1994; Diretriz Brasileira de Insuficiência Cardíaca 2026 (Arq Bras Cardiol)',
 form:()=>radios('ny','Sintomas',[['1','Sem limitação. Atividade habitual sem sintomas','I'],['2','Limitação leve. Sintomas com atividade habitual','II'],['3','Limitação acentuada. Sintomas com atividade menor que a habitual','III'],['4','Sintomas em repouso ou com qualquer atividade','IV']]),
 calc(){const v=+document.querySelector('input[name="ny"]:checked').value;out(v===1?'ok':v===2?'warn':'bad',['','I','II','III','IV'][v],'','Classe '+['','I','II','III','IV'][v],'')},
 how:()=>`<p>Classe funcional pelos sintomas (dispneia, fadiga, palpitação) em relação à atividade física.</p><p>A classificação varia entre avaliadores, principalmente entre I e II (Diretriz Brasileira de IC 2026).</p>`},

{id:'lpp',cat:'Enfermagem',name:'Lesão por pressão',sub:'Estágio da lesão por pressão',
 src:'NPIAP 2016, consenso NPIAP/EPUAP/PPPIA 2019, SOBEST; diretriz internacional, 4ª ed. (EPUAP/NPIAP/PPPIA 2026)',
 form:()=>radios('lp','Achado',[['1','Pele íntegra com eritema que não embranquece','1'],['2','Perda parcial da pele com exposição da derme','2'],['3','Perda total da pele, gordura visível, sem fáscia ou músculo','3'],['4','Perda total da pele e tecidos, com fáscia, músculo, tendão, ligamento, cartilagem ou osso','4'],['N','Perda total encoberta por esfacelo ou escara','NC'],['T','Descoloração vermelho-escura, marrom ou púrpura persistente (tissular profunda)','TP']]),
 calc(){const v=document.querySelector('input[name="lp"]:checked').value;const N={1:'Estágio 1',2:'Estágio 2',3:'Estágio 3',4:'Estágio 4',N:'Não classificável',T:'Lesão tissular profunda'};out(v==='1'?'warn':'bad','','',N[v],'Lesões por dispositivo médico e de mucosa são registradas à parte.')},
 how:()=>`<p>Estágios 1 a 4, não classificável e tissular profunda. Lesão de mucosa não se estadia.</p><p>A 4ª edição (2026) mantém estágios 1 a 4, não classificável e tissular profunda. Lesão de mucosa não recebe estágio.</p>`},

{id:'gold',cat:'Pneumologia',name:'GOLD (DPOC)',sub:'Gravidade da DPOC e tratamento inicial',
 src:'GOLD 2027 (Global Initiative for Chronic Obstructive Lung Disease)',
 form:()=>`<div class="form">${field('gdv','VEF₁ pós-BD (% do previsto)','')}${field('gdeo','Eosinófilos (/µL) [opcional]','')}</div><fieldset><legend>Confirmação</legend>${chk0('gdr','VEF₁/CVF pós-broncodilatador &lt; 0,70')}</fieldset>
  <div class="stack">${sel('gde','Exacerbações no último ano',[['_0','Nenhuma moderada ou grave'],['_1','≥ 1 moderada ou grave']])}${sel('gds','Sintomas',[['_0','mMRC 0 a 1 ou CAT &lt; 10'],['_1','mMRC ≥ 2 ou CAT ≥ 10']])}</div>`,
 calc(){const v=num('gdv');if(!$('gdr').checked)return out('acc','','','Sem obstrução confirmada','O diagnóstico exige VEF₁/CVF pós-broncodilatador &lt; 0,70.');if(isNaN(v))return falta();
  const g=v>=80?1:v>=50?2:v>=30?3:4,e=+$('gde').value.slice(1),s=+$('gds').value.slice(1),grp=e?'E':s?'B':'A';
  const eo=num('gdeo'),tx=grp==='A'?'um LAMA (broncodilatador de curta ação, se o LAMA não estiver disponível ou for inacessível)':grp==='B'?'LABA + LAMA':isNaN(eo)?'LABA + LAMA. Considerar LABA + LAMA + CI se eosinófilos ≥ 300/µL':eo>=300?'LABA + LAMA + CI (eosinófilos ≥ 300/µL)':'LABA + LAMA (eosinófilos &lt; 300/µL)';
  out(g<=2?'warn':'bad','GOLD '+g,'','Grupo '+grp,['','Leve','Moderada','Grave','Muito grave'][g]+' (VEF₁ '+fmtCut(v,[80,50,30],0,0)+'%).<br><b>Tratamento inicial pelo GOLD 2027:</b> '+tx+'.')},
 how:()=>`${table(['GOLD','VEF₁ (% previsto)'],[['1 (leve)','≥ 80'],['2 (moderada)','50 a 79'],['3 (grave)','30 a 49'],['4 (muito grave)','&lt; 30']])}${table(['Grupo','Critério','Tratamento inicial'],[['A','0 exacerbação, mMRC 0 a 1 ou CAT &lt; 10','Um LAMA'],['B','0 exacerbação, mMRC ≥ 2 ou CAT ≥ 10','LABA + LAMA'],['E','≥ 1 exacerbação moderada ou grave','LABA + LAMA, + CI se eosinófilos ≥ 300/µL']])}<p>LABA: β2-agonista de longa ação. LAMA: antimuscarínico de longa ação. CI: corticoide inalatório. CAAT é o novo nome do CAT, com a mesma pontuação.</p>`},

{id:'espiro',cat:'Pneumologia',name:'Espirometria',sub:'Previsto, LIN e padrão pelas equações brasileiras',
 src:'SBPT, Novas recomendações de espirometria (atualização 2024), J Bras Pneumol 2024;50(6):e20240169; Pereira et al., J Bras Pneumol 2007;33(4):397-406; Jones et al., J Bras Pneumol 2020;46(3):e20190138',
 form:()=>`<p class="note">Informe os valores pré-broncodilatador. Os pós-BD dão a resposta ao broncodilatador e o grau.</p><div class="form">${field('spa','Idade (anos)','')}${seg('spsx',SEX)}${field('sph','Altura (cm)','')}</div><div id="spcw" hidden>${seg('spc',[['0','Branca'],['1','Preta ou parda']],true,'Cor da pele (autodeclarada)')}</div><div class="form">${field('spf','CVF (L)','')}${field('spv','VEF₁ (L)','')}${field('spf2','CVF pós-BD (L) [opcional]','')}${field('spv2','VEF₁ pós-BD (L) [opcional]','')}</div>`,
 sync(){const a=num('spa');$('spcw').hidden=!(a>=3&&a<=12)},
 calc(){const a=num('spa'),h=num('sph'),sx=segVal('spsx'),f=num('spf'),v=num('spv'),f2=num('spf2'),v2=num('spv2');
  if(!sx||[a,h,f,v].some(isNaN))return falta();
  const M=sx==='M',kid=a>=3&&a<=12,adu=a>=(M?25:20);
  if(!kid&&!adu)return out('neu','','','Sem equação brasileira para a idade',['Jones 2020 vale de 3 a 12 anos. Pereira 2007 vale a partir de 20 anos nas mulheres e de 25 nos homens',`De 13 a ${M?24:19} anos, a SBPT 2024 indica os valores de Mallozi (1995)`]);
  if(v>f||(!isNaN(v2)&&!isNaN(f2)&&v2>f2))return out('neu','','','Valores incoerentes','O VEF₁ não pode ser maior que a CVF.');
  let P;
  if(kid){const c=+segVal('spc'),L=Math.log(h),A=Math.log(a),
    K=M?{f:[-11.358191,2.419817,.115477,-.028745],v:[-10.434226,2.207609,.114001,-.031836],r:[1.760961,-.176748],fl:[-9.327490,1.890179,.268924,-.042377],vl:[-8.960184,1.820202,.208981,-.026383],rl:[1.942780,-.231255]}
     :{f:[-10.741935,2.261976,.156836,-.041015],v:[-9.967740,2.088950,.150386,-.048582],r:[1.437685,-.106215],fl:[-10.325884,2.098703,.230220,-.073692],vl:[-8.934018,1.768038,.290733,-.054695],rl:[1.313149,-.100805]},
    e=k=>Math.exp(k[0]+k[1]*L+k[2]*A+k[3]*c);
   P={f:e(K.f),v:e(K.v),r:(K.r[0]+K.r[1]*L)*100,fl:e(K.fl),vl:e(K.vl),rl:(K.rl[0]+K.rl[1]*L)*100}}
  else{P=M?{f:.0517*h-.0207*a-3.18,v:.0338*h-.0252*a-.789,r:120.3-.175*h-.197*a}:{f:.0441*h-.0189*a-2.848,v:.0314*h-.0203*a-1.353,r:111.5-.140*h-.158*a};
   P.fl=P.f-(M?.90:.64);P.vl=P.v-(M?.76:.61);P.rl=P.r-(M?7.6:8.5)}
  if(!(P.fl>0&&P.vl>0))return out('neu','','','Valores incoerentes','Limite inferior previsto ≤ 0. Confira idade e altura.');
  const r=v/f*100,fp=f/P.f*100,vp=v/P.v*100,obs=r<P.rl,lf=f<P.fl,lv=v<P.vl,abn=obs||lf||lv,
   hb=kid?[85,176]:M?[152,192]:[137,182],pv=isNaN(v2)?v:v2,pf=isNaN(f2)?f:f2,pvp=pv/P.v*100,pfp=pf/P.f*100,bd=isNaN(v2)&&isNaN(f2)?'pré':'pós';
  const rows=[['VEF₁/CVF',`${fmtCut(r,[P.rl],false,1)}% (previsto ${fmt(P.r,1)}%, LIN ${fmt(P.rl,1)}%)`],['CVF',`${fmt(f,2)} L, ${fmt(fp,0)}% do previsto (LIN ${fmtCut(P.fl,[[f]],false,2)} L)`],['VEF₁',`${fmt(v,2)} L, ${fmt(vp,0)}% do previsto (LIN ${fmtCut(P.vl,[[v]],false,2)} L)`],['Equação',kid?'Jones 2020':'Pereira 2007']],N=[];
  let st='ok',pill='VEF₁/CVF e CVF acima do LIN';
  if(obs){pill='Distúrbio ventilatório obstrutivo';st='warn';
   if(lf)N.push(fp-vp>=25?'CVF reduzida com CVF% − VEF₁% ≥ 25: sugere obstrução com aprisionamento de ar':'CVF reduzida com CVF% − VEF₁% abaixo de 25: medir a CPT (aprisionamento de ar ou distúrbio combinado)');
   if(!kid){const g=pvp>=60?'leve':pvp>40?'moderado':'grave';pill+=' '+g;if(g!=='leve')st='bad';N.unshift(`Grau pelo VEF₁ ${bd}-BD: ${fmtCut(pvp,[60,[40]],false,0)}% do previsto`+(bd==='pré'?'. A SBPT gradua pelo VEF₁ pós-BD':''))}}
  else if(lf){pill='CVF reduzida com VEF₁/CVF normal';st='warn';N.push('Sugere restrição, que só se confirma com CPT reduzida. Sem CPT, o laudo é descritivo','Obstrução inicial pode reduzir a CVF antes da relação: a resposta ao BD e a CPT ajudam');
   if(!kid){const g=pfp>65?'leve':pfp>50?'moderado':'grave';if(g!=='leve')st='bad';N.unshift(`Se a restrição se confirmar, grau ${g} pela CVF ${bd}-BD: ${fmtCut(pfp,[[65],[50]],false,0)}% do previsto`)}}
  else if(lv){pill='VEF₁ abaixo do LIN';st='warn';N.push('VEF₁/CVF e CVF acima do LIN')}
  if(!isNaN(v2)||!isNaN(f2)){const lim=abn?7:10,dv=isNaN(v2)?NaN:(v2-v)/P.v*100,df=isNaN(f2)?NaN:(f2-f)/P.f*100,sg=dv>=lim||df>=lim;
   if(!isNaN(dv))rows.push(['Ganho do VEF₁ pós-BD',`${fmt(v2-v,2)} L, ${fmtCut(dv,[lim],false,1)}% do previsto`]);
   if(!isNaN(df))rows.push(['Ganho da CVF pós-BD',`${fmt(f2-f,2)} L, ${fmtCut(df,[lim],false,1)}% do previsto`]);
   N.push(`${sg?'Resposta significativa':'Sem resposta significativa'} ao broncodilatador (limite ≥ ${lim}% do previsto, exame pré-BD ${abn?'alterado':'normal'})`)}
  if(h<hb[0]||h>hb[1])N.push(`Altura fora da faixa do estudo (${hb[0]} a ${hb[1]} cm)`);
  if(!kid&&a>(M?86:85))N.push(`Idade acima da faixa do estudo (até ${M?86:85} anos): valor extrapolado`);
  out(st,fmtCut(r,[P.rl],false,1),'% VEF₁/CVF',pill,N,rows)},
 how:()=>`<p><b>Equações (SBPT 2024):</b> de 3 a 12 anos, Jones 2020, com a cor da pele. Mulheres a partir de 20 anos e homens a partir de 25, Pereira 2007. De 13 a 19 anos (mulheres) e de 13 a 24 (homens), Mallozi 1995.</p>
  <p><b>Pereira 2007, homens:</b> <code>CVF = 0,0517 × altura − 0,0207 × idade − 3,18</code>; <code>VEF₁ = 0,0338 × altura − 0,0252 × idade − 0,789</code>; <code>VEF₁/CVF = 120,3 − 0,175 × altura − 0,197 × idade</code></p>
  <p><b>Pereira 2007, mulheres:</b> <code>CVF = 0,0441 × altura − 0,0189 × idade − 2,848</code>; <code>VEF₁ = 0,0314 × altura − 0,0203 × idade − 1,353</code>; <code>VEF₁/CVF = 111,5 − 0,140 × altura − 0,158 × idade</code></p>
  <p>Altura em cm, idade em anos, CVF e VEF₁ em L, relação em %.</p>
  <p><b>LIN (5º percentil) em adultos:</b> homens, previsto − 0,90 L (CVF), − 0,76 L (VEF₁) e − 7,6 (VEF₁/CVF). Mulheres, − 0,64 L, − 0,61 L e − 8,5.</p>
  <p>Crianças: Jones 2020 usa o logaritmo de altura e idade, com equações próprias para o previsto e para o 5º percentil.</p>
  <p><b>Obstrução:</b> VEF₁/CVF pré-BD abaixo do LIN, não o 0,70 fixo.</p>
  <p>Obstrução com CVF reduzida: CVF% − VEF₁% ≥ 25 sugere aprisionamento de ar. Abaixo de 25, medir a CPT.</p>
  <p>CVF reduzida com relação normal: restrição só com CPT reduzida.</p>
  ${table(['Grau','Obstrução (VEF₁ pós-BD, %)','Restrição (CVF pós-BD, %)'],[['Leve','≥ 60','&gt; 65 até o LIN'],['Moderado','41–59','51–65'],['Grave','≤ 40','≤ 50']])}
  <p>Graus em % do previsto, aplicados em adultos: vêm de estudos de DPOC e de FPI.</p>
  <p><b>Resposta ao broncodilatador:</b> ganho no VEF₁ ou na CVF ≥ 10% do previsto com exame pré-BD normal, ou ≥ 7% do previsto com exame alterado. Salbutamol 400 µg, nova medida após 15 min.</p>
  <p>Valor perto do LIN: interpretar com a probabilidade pré-teste.</p>
  <p>Adultos pretos com valores limítrofes: a SBPT 2024 sugere considerar a equação brasileira para negros (2018).</p>`},
{id:'tencs',cat:'Geriatria',name:'10-CS',sub:'Rastreio rápido de declínio cognitivo',
 src:'Apolinario et al., Int J Geriatr Psychiatry 2016, protocolo da APS do RS 2024',
 form:()=>`<div class="stack"><p class="note">Aplique nesta ordem. Rastreio, não diagnóstico.</p>${sel('tc20',nt('1. Orientação','Pergunte o ano, o mês e o dia do mês. Só a resposta exata conta.'),[['0','0 acertos'],['1','1 acerto'],['2','2 acertos'],['3','3 acertos']])}<div class="pick step"><div class="pl">2. Aprendizado (não pontua)<small class="pln">Diga carro, vaso e tijolo e peça para repetir. Pode repetir a lista até 3 vezes. Avise que vai perguntar depois.</small></div></div>${sel('tc21',nt('3. Fluência: animais','Peça para falar o máximo de animais em 1 minuto. Conte só os diferentes.'),[['0','0 a 5'],['1','6 a 8'],['2','9 a 11'],['3','12 a 14'],['4','15 ou mais']])}${sel('tc22',nt('4. Evocação','Sem repetir a lista, peça as 3 palavras do aprendizado.'),[['0','Nenhuma'],['1','1 palavra'],['2','2 palavras'],['3','3 palavras']])}${sel('tc23',nt('Escolaridade','Ajuste somado. O total máximo é 10.'),[['2','Analfabeto'],['1','1 a 3 anos'],['0','4 anos ou mais']])}</div>`,
 calc(){const t=Math.min(10,sumSel(['tc20','tc21','tc22','tc23']));const g=t>=8?['Normal','ok']:t>=6?['Possível comprometimento','warn']:['Provável comprometimento','bad'];out(g[1],t,'/ 10',g[0],'Rastreio, não diagnóstico.')},
 how:()=>`<p>Orientação (3) + fluência (4) + evocação (3) + ajuste por escolaridade, máximo 10.</p>${table(['Pontos','Interpretação'],[['8 a 10','Normal'],['6 a 7','Possível comprometimento'],['0 a 5','Provável comprometimento']])}`},

{id:'ginactl',cat:'Pneumologia',name:'Controle da asma (GINA)',sub:'Controle dos sintomas nas últimas 4 semanas',
 src:'GINA 2026 (Global Initiative for Asthma)',
 form:()=>`<fieldset><legend>Nas últimas 4 semanas</legend>${chk('ga1','Sintomas diurnos mais de 2 vezes por semana')}${chk('ga2','Algum despertar noturno por asma')}${chk('ga3',nt('Uso de SABA de alívio mais de 2 vezes por semana','Não conta o uso antes de exercício nem formoterol + corticoide inalatório de alívio'))}${chk('ga4','Alguma limitação de atividade por asma')}</fieldset>`,
 calc(){const t=pts(['ga1','ga2','ga3','ga4']);const g=t===0?['Bem controlada','ok']:t<=2?['Parcialmente controlada','warn']:['Não controlada','bad'];out(g[1],t,'/ 4',g[0],'Avaliar também fatores de risco para exacerbação, técnica inalatória e adesão.')},
 how:()=>`${table(['Respostas sim','Controle'],[['0','Bem controlada'],['1 a 2','Parcialmente controlada'],['3 a 4','Não controlada']])}<p>Para adultos, adolescentes e crianças de 6 a 11 anos. Crianças de até 5 anos usam critérios próprios.</p>`},

{id:'mmrc',cat:'Pneumologia',name:'mMRC',sub:'Grau de dispneia nas atividades',
 src:'Medical Research Council modificada, GOLD 2027',
 form:()=>radios('mr','Falta de ar',[['0','Só com exercício intenso','0'],['1','Ao andar rápido no plano ou subir ladeira leve','1'],['2','Anda mais devagar que pessoas da mesma idade ou precisa parar para respirar no próprio ritmo','2'],['3','Precisa parar para respirar após cerca de 100 m ou poucos minutos no plano','3'],['4','Não sai de casa ou tem falta de ar para se vestir','4']]),
 calc(){const v=+document.querySelector('input[name="mr"]:checked').value;out(v<=1?'ok':'warn',v,'/ 4','mMRC '+v,v>=2?'mMRC ≥ 2: mais sintomático pelo GOLD.':'')},
 how:()=>`<p>0 a 4. GOLD usa mMRC ≥ 2 para separar os grupos A e B.</p>`},

{id:'epworth',cat:'Pneumologia',name:'Epworth',sub:'Sonolência diurna excessiva',
 src:'Johns, Sleep 1991, versão brasileira Bertolazi et al., J Bras Pneumol 2009',
 form:()=>{const o=[['0','Nenhuma chance'],['1','Pequena chance'],['2','Moderada chance'],['3','Grande chance']];const S=['Sentado e lendo','Assistindo TV','Sentado, quieto, em lugar público','Passageiro de carro por 1 hora, sem parar','Deitado à tarde para descansar','Sentado conversando com alguém','Sentado após o almoço, sem álcool','No carro, parado no trânsito por alguns minutos'];
  return `<p class="note">Chance de cochilar em cada situação:</p><div class="stack">${S.map((x,i)=>sel('ep'+i,x,o)).join('')}</div>`},
 calc(){const t=sumSel(Array.from({length:8},(_,i)=>'ep'+i));out(t>10?'bad':'ok',t,'/ 24',t>10?'Sonolência diurna excessiva':'Normal','')},
 how:()=>`<p>8 situações, 0 a 3 cada. <b>&gt; 10:</b> sonolência diurna excessiva.</p>`},

{id:'forrest',cat:'Gastroenterologia',name:'Forrest',sub:'Risco de ressangramento da úlcera péptica',
 src:'Forrest et al., Lancet 1974, ESGE 2015 e 2026 (úlcera péptica hemorrágica)',
 form:()=>radios('fo','Achado endoscópico',[['Ia','Sangramento em jato','Ia'],['Ib','Sangramento em babação','Ib'],['IIa','Vaso visível','IIa'],['IIb','Coágulo aderido','IIb'],['IIc','Mancha pigmentada plana','IIc'],['III','Base limpa','III']]),
 calc(){const v=document.querySelector('input[name="fo"]:checked').value;const g=['Ia','Ib','IIa'].includes(v)?['Alto risco de ressangramento','bad']:v==='IIb'?['Risco intermediário','warn']:['Baixo risco de ressangramento','ok'];out(g[1],v,'','Forrest '+v,g[0]+'.')},
 how:()=>`${table(['Classe','Achado','Risco'],[['Ia','Jato','Alto'],['Ib','Babação','Alto'],['IIa','Vaso visível','Alto'],['IIb','Coágulo aderido','Intermediário'],['IIc','Mancha pigmentada','Baixo'],['III','Base limpa','Baixo']])}<p><b>Conduta endoscópica (ESGE):</b></p><p>Ia e Ib: adrenalina injetada + 2º método (térmico ou mecânico). A ESGE 2026 aceita o clipe sobre o endoscópio (OTS) sozinho como alternativa.</p><p>IIa: método térmico, mecânico ou esclerosante, sozinho ou com adrenalina.</p><p>IIb: a ESGE 2026 sugere remover o coágulo e tratar se indicado, com endoscopista apto a controlar o sangramento.</p><p>IIc e III: sem hemostasia endoscópica.</p>`},

{id:'ofidico',cat:'Toxicologia',name:'Acidente ofídico',sub:'Gravidade e número de frascos de soro antiveneno',
 src:'PCDT dos Acidentes Ofídicos, Ministério da Saúde, 1ª edição 2026',
 form:()=>`${sel('of0','Tipo de acidente',[['bot','Botrópico (jararaca, urutu)'],['laq','Laquético (surucucu)'],['cro','Crotálico (cascavel)'],['ela','Elapídico (coral verdadeira)']],0,undefined,1)}
  <div id="ofb" hidden>${sel('ofb1','Gravidade',[['l','Leve: dor e edema em até 1 segmento do membro, sangramento discreto ou ausente'],['m','Moderado: dor e edema em 2 segmentos, sangramento discreto ou ausente'],['g','Grave: dor e edema em 3 segmentos, ou hemorragia grave, hipotensão, choque ou injúria renal aguda']],0,undefined,1)}</div>
  <div id="ofl" hidden>${sel('ofl1','Gravidade',[['m','Moderado: quadro local, com ou sem sangramento, sem manifestação vagal'],['g','Grave: quadro local intenso, hemorragia intensa ou manifestação vagal']],0,undefined,1)}</div>
  <div id="ofc" hidden>${sel('ofc1','Gravidade',[['l','Leve: alteração neuroparalítica discreta, sem mialgia, urina escura ou oligúria'],['m','Moderado: alteração neuroparalítica evidente, com mialgia e mioglobinúria discreta'],['g','Grave: alteração neuroparalítica evidente, com mialgia, mioglobinúria intensa e oligúria']],0,undefined,1)}</div>
  <div id="ofe" hidden>${sel('ofe1','Gravidade',[['l','Leve: parestesia e dor, com ou sem irradiação'],['m','Moderado: ptose palpebral e redução objetiva da força, sem paralisia'],['g','Grave: fraqueza intensa, paralisia, disfagia, sialorreia ou respiração superficial']],0,undefined,1)}</div>`,
 sync(){const t=$('of0').value;[['bot','ofb'],['laq','ofl'],['cro','ofc'],['ela','ofe']].forEach(x=>{$(x[1]).hidden=t!==x[0]})},
 calc(){const t=$('of0').value,g=$({bot:'ofb1',laq:'ofl1',cro:'ofc1',ela:'ofe1'}[t]).value;
  const N={bot:{l:3,m:6,g:12},laq:{m:10,g:20},cro:{l:5,m:10,g:20},ela:{m:5,g:10}}[t][g];
  const soro={bot:'SABR, SABL ou SABC',laq:'SABL',cro:'SAC ou SABC',ela:'Saela'}[t],gl={l:'leve',m:'moderado',g:'grave'}[g];
  if(N===undefined){out('warn','–','','Elapídico leve: sem dose de soro no PCDT','Observar por pelo menos 24 horas.');return}
  out(g==='g'?'bad':g==='m'?'warn':'ok',N,'frascos','Acidente '+gl+', soro '+soro,'Via intravenosa, dose completa de uma vez. Mesma dose em adultos e crianças.')},
 how:()=>`<p>Gravidade clínica define o número de frascos do soro específico.</p>${table(['Acidente (soro)','Leve','Moderado','Grave'],[['Botrópico (SABR, SABL ou SABC)','3','6','12'],['Laquético (SABL)','–','10','20'],['Crotálico (SAC ou SABC)','5','10','20'],['Elapídico (Saela)','Observar 24 h','5','10']])}<p>No acidente botrópico, a coagulopatia pode estar presente em qualquer gravidade.</p><p>Via intravenosa, dose total de uma vez, sem fracionar. A dose é a mesma em crianças.</p><p>Diluir em soro fisiológico ou glicosado a 5% (soro antielapídico, 1:2 a 1:5) e infundir de 8 a 12 mL/min.</p><p>Sem teste de sensibilidade e sem pré-medicação.</p>`},

{id:'tetano',cat:'Infectologia',name:'Profilaxia do tétano pós-ferimento',sub:'Vacina e soro conforme ferimento e situação vacinal',
 src:'Guia de Vigilância em Saúde, volume 1, 6ª edição revisada, Ministério da Saúde, 2024 (Tétano acidental, Quadros 2 e 4); Calendário Nacional de Vacinação 2026; Manual dos CRIE, 6ª edição, 2023',
 form:()=>`${sel('tt0','Tipo de ferimento',[['m','Risco mínimo: superficial, limpo, sem corpo estranho nem tecido desvitalizado'],['a','Alto risco: profundo ou superficial sujo; corpo estranho ou tecido desvitalizado; queimadura; ferida puntiforme ou por arma branca ou de fogo; mordedura; politraumatismo; fratura exposta']],0,undefined,1)}${sel('tt1','Vacinação prévia contra tétano',[['i','Incerta ou menos de 3 doses'],['v','3 doses ou mais, última há menos de 5 anos'],['c','3 doses ou mais, última há 5 anos ou mais e menos de 10 anos'],['d','3 doses ou mais, última há 10 anos ou mais'],['e','3 doses ou mais, última há 10 anos ou mais, em situações especiais']],0,undefined,1)}`,
 calc(){const r=$('tt0').value,h=$('tt1').value,alto=r==='a';
  const loc=alto?'Desinfetar, lavar com soro fisiológico e substâncias oxidantes ou antissépticas, remover corpos estranhos e tecidos desvitalizados, e desbridar o ferimento.':'Limpar e desinfetar, lavar com soro fisiológico e substâncias oxidantes ou antissépticas e desbridar o foco de infecção.';
  const dose='Soro: IGHAT 250 UI, ou SAT 5.000 UI, por via intramuscular, em local diferente do da vacina. Imunodeprimido recebe sempre IGHAT.';
  const posv='Vacinar e aprazar as próximas doses para completar o esquema básico.';
  const inadeq='Se os cuidados posteriores com o ferimento puderem ser inadequados, considerar IGHAT ou SAT.';
  const imd='Em imunodeprimido, desnutrido grave ou idoso, indicar também IGHAT ou SAT.';
  if(h==='i'){
   if(alto)return out('bad','','','Vacina + soro',[loc,posv,dose]);
   return out('warn','','','Vacina, sem soro',[loc,posv,inadeq])}
  if(h==='v')return out('ok','','','Sem vacina nem soro',[loc]);
  if(h==='c'){
   if(alto)return out('warn','','','Reforço da vacina',[loc,'Dose de reforço da vacina, sem soro.',imd]);
   return out('ok','','','Sem vacina nem soro',[loc])}
  if(h==='d'){
   if(alto)return out('warn','','','Reforço da vacina',[loc,'Dose de reforço da vacina, sem soro.',imd]);
   return out('warn','','','Reforço da vacina, sem soro',[loc])}
  if(alto)return out('warn','','','Reforço da vacina; soro se o seguimento for inadequado',[loc,'Dose de reforço da vacina.','Considerar IGHAT ou SAT se os cuidados posteriores com o ferimento puderem ser inadequados.',dose]);
  out('warn','','','Reforço da vacina, sem soro',[loc])},
 how:()=>`${table(['Vacinação prévia','Risco mínimo','Alto risco'],[['Incerta ou menos de 3 doses','Vacina','Vacina + soro'],['3 doses ou mais, última há menos de 5 anos','Nada','Nada'],['Última há 5 anos ou mais e menos de 10 anos','Nada','Reforço'],['Última há 10 anos ou mais','Reforço','Reforço'],['Última há 10 anos ou mais, situações especiais','Reforço','Reforço; considerar soro (nota)']])}<p>Esquema incompleto, a partir de 7 anos: completar 3 doses de dT, com intervalo de 60 dias e mínimo de 30. Reforço a cada 10 anos.</p><p>Soro: IGHAT 250 UI ou SAT 5.000 UI, intramuscular. Vacina e soro em locais diferentes.</p><p>Imunodeprimido: nas indicações de imunoprofilaxia, usar IGHAT em vez de SAT, mesmo que vacinado. Hipersensibilidade a soro heterólogo também indica IGHAT.</p><p>Situações especiais, alto risco: considerar IGHAT ou SAT quando houver suspeita de que os cuidados posteriores com o ferimento serão inadequados (nota do quadro). Última dose há exatamente 5 anos: o Calendário Nacional de Vacinação antecipa o reforço de 10 para 5 anos em exposição a risco de tétano, então entra na faixa de 5 a menos de 10 anos.</p>`},

{id:'raiva',cat:'Infectologia',name:'Profilaxia antirrábica pós-exposição',sub:'Vacina e soro conforme animal e ferimento',
 src:'Ministério da Saúde: Nota Técnica 8/2022 CGZV/DEIDT/SVS (Quadro 3), Nota Técnica 134/2022 (falta de soro) e Nota Técnica Conjunta 35/2026',
 form:()=>`${sel('rv0','Exposição',[['i','Contato indireto: tocar ou alimentar o animal, lambedura de pele íntegra, secreção em pele íntegra'],['l','Leve: ferimento superficial no tronco ou nos membros, exceto mãos e pés; lambedura de lesão superficial'],['g','Grave: mucosa, segmento cefálico, mãos ou pés; ferimento múltiplo, extenso ou profundo, mesmo puntiforme; lambedura de lesão profunda ou de mucosa']],0,undefined,1)}${sel('rv1','Animal agressor',[['a','Cão ou gato observável por 10 dias e sem sinais de raiva'],['b','Cão ou gato não observável por 10 dias ou com sinais sugestivos de raiva'],['c','Mamífero doméstico de interesse econômico: bovídeo, equídeo, caprino, suíno, ovino'],['d','Morcego ou outro mamífero silvestre, inclusive domiciliado']],0,undefined,1)}${field('rv2','Peso (kg) [opcional]','')}`,
 calc(){const e=$('rv0').value,an=$('rv1').value,pv=$('rv2').value.trim();
  const V='Vacina antirrábica: 4 doses, nos dias 0, 3, 7 e 14. Via intradérmica (0,2 mL, em dois sítios de 0,1 mL) ou intramuscular (volume total do frasco, no deltoide ou vasto lateral, nunca no glúteo).';
  const lav='Lavar o local com água e sabão, abundantemente.';
  let soro=['Soro: antirrábico heterólogo (SAR) 40 UI/kg ou imunoglobulina humana (IGHAR) 20 UI/kg.','Aplicar no dia 0 ou, se faltar, até o 7º dia após a 1ª dose de vacina; depois disso é contraindicado.','Infiltrar o máximo possível dentro e ao redor da lesão; o restante por via intramuscular, em grupo muscular diferente do da vacina.'];
  if(pv!==''){const w=num('rv2'),sar=40*w,ig=20*w;soro=soro.concat(['Para '+fmt(w)+' kg: SAR '+fmt(sar)+' UI ('+fmtD(sar/200)+' mL a 200 UI/mL); IGHAR '+fmt(ig)+' UI ('+fmtD(ig/150)+' mL a 150 UI/mL).'])}
  if(e==='i')return out('ok','','','Sem profilaxia',lav);
  const obs=['Não iniciar a profilaxia. Manter o animal em observação por 10 dias.','Se permanecer vivo e saudável, encerrar o caso no 10º dia. Se morrer, desaparecer ou apresentar sinais de raiva, iniciar a profilaxia.'];
  const comSoro=e==='g'||an==='d';
  if(an==='a')return out('ok','','','Observar o animal por 10 dias',[lav].concat(obs,['Se a profilaxia for indicada: '+(e==='g'?'vacina e soro.':'vacina.')]));
  if(comSoro)return out('bad','','','Vacina + soro',[lav,V].concat(soro));
  out('warn','','','Vacina',[lav,V])},
 how:()=>`<p>Contato indireto: sem profilaxia, só lavar com água e sabão.</p><p>Cão ou gato observável por 10 dias e sem sinais de raiva: observar; se morrer, desaparecer ou adoecer, vacina (leve) ou vacina + soro (grave).</p><p>Cão ou gato não observável ou suspeito, ou mamífero doméstico de interesse econômico: leve, vacina; grave, vacina + soro.</p><p>Morcego e outros mamíferos silvestres: sempre vacina + soro.</p><p>Reexposição em quem fez a pré-exposição completa: vacina nos dias 0 e 3, sem soro. Com apenas 1 dose anterior, ela é desconsiderada e inicia-se o esquema do caso.</p><p>Reexposição em quem já fez a pós-exposição, sem soro: até 90 dias, esquema completo não indica profilaxia e incompleto completa as doses faltantes; após 90 dias, com pelo menos 2 doses anteriores, vacina nos dias 0 e 3.</p><p>Faltoso: não reiniciar; aplicar o que falta mantendo os intervalos originais.</p><p>Com falta de soro, infiltrar apenas o ferimento, exceto em agressão por morcego ou outro animal silvestre (NT 134/2022).</p>`},

{id:'mfi5',cat:'Cirurgia',name:'mFI-5',sub:'Fragilidade e risco cirúrgico',
 src:'Chimukangara et al., Surg Endosc 2017; Subramaniam et al., J Am Coll Surg 2018',
 form:()=>`<fieldset><legend>Presente</legend>${chk('mf1','Diabetes')}${chk('mf2','Insuficiência cardíaca nos últimos 30 dias')}${chk('mf3','DPOC ou pneumonia')}${chk('mf4','Hipertensão em uso de medicação')}${chk('mf5','Estado funcional dependente (parcial ou total)')}</fieldset>`,
 calc(){const t=pts(['mf1','mf2','mf3','mf4','mf5']);out(t>=2?'bad':t===1?'warn':'ok',t,'/ 5',t>=2?'Fragilidade maior':t===1?'Fragilidade leve':'Sem fragilidade pelo índice','Pontuação maior se associa a mais complicações e mortalidade pós-operatória.')},
 how:()=>`<p>1 ponto por item. Versão reduzida do mFI-11, com desempenho semelhante.</p>`},

{id:'timist',cat:'Cardiologia',name:'TIMI (IAMCSST)',sub:'Mortalidade em 30 dias no IAM com supra',
 src:'Morrow et al., Circulation 2000; ACC/AHA 2025',
 form:()=>`<div class="stack">${sel('ts0','Idade',[['0','&lt; 65 anos'],['2','65 a 74'],['3','≥ 75']])}</div><fieldset><legend>Fatores</legend>${chkw('ts1','Diabetes, hipertensão ou angina',1)}${chkw('ts2','PAS &lt; 100 mmHg',3)}${chkw('ts3','FC &gt; 100 bpm',2)}${chkw('ts4','Killip II a IV',2)}${chkw('ts5','Peso &lt; 67 kg',1)}${chkw('ts6','Supra de ST anterior ou BRE',1)}${chkw('ts7','Tempo até o tratamento &gt; 4 h',1)}</fieldset>`,
 calc(){const t=+$('ts0').value+wsum(['ts1','ts2','ts3','ts4','ts5','ts6','ts7']);const m=['0,8%','1,6%','2,2%','4,4%','7,3%','12,4%','16,1%','23,4%','26,8%'][t]||'35,9%';out(t<=2?'ok':t<=4?'warn':'bad',t,'/ 14','Mortalidade em 30 dias: '+m,'Dado da coorte original (InTIME II).')},
 how:()=>`${table(['TIMI','Mortalidade 30 dias'],[['0','0,8%'],['1','1,6%'],['2','2,2%'],['3','4,4%'],['4','7,3%'],['5','12,4%'],['6','16,1%'],['7','23,4%'],['8','26,8%'],['&gt; 8','35,9%']])}`},

{id:'apache2',cat:'Terapia intensiva',name:'APACHE II',sub:'Gravidade nas primeiras 24 h de UTI',
 src:'Knaus et al., Crit Care Med 1985 (tabela original conferida)',
 form:()=>`<p class="note">Usar o pior valor das primeiras 24 h.</p><div class="form">${field('ap1','Temperatura retal (°C)','')}${field('ap2','PAM (mmHg)','')}${field('ap3','FC (bpm)','')}${field('ap4','FR (irpm)','')}${field('ap5','FiO₂ (%)','')}${field('ap6','PaO₂ se FiO₂ &lt; 50% (mmHg)','')}${field('ap7','Gradiente A-a se FiO₂ ≥ 50% (mmHg)','')}${field('ap8','pH arterial','')}${field('ap9','Sódio (mEq/L)','')}${field('ap10','Potássio (mEq/L)','')}${field('ap11','Creatinina (mg/dL)','')}${field('ap12','Hematócrito (%)','')}${field('ap13','Leucócitos (×10³/µL)','')}${field('ap14','Glasgow','')}${field('ap15','Idade (anos)','')}</div>
  <fieldset><legend>Rim</legend>${chk0('apr','Lesão renal aguda (dobra os pontos da creatinina)')}</fieldset>
  <div class="stack">${sel('apc','Doença crônica grave ou imunossupressão',[['0','Não'],['2','Sim, pós-operatório eletivo'],['5','Sim, clínico ou pós-operatório de urgência']])}</div>`,
 calc(){const g=i=>num(i);const ids=Array.from({length:15},(_,i)=>'ap'+(i+1)).filter(i=>i!=='ap6'&&i!=='ap7');if(ids.some(i=>isNaN(g(i))))return falta();
  const T=g('ap1'),M=g('ap2'),H=g('ap3'),F=g('ap4'),fi=g('ap5'),pa=g('ap6'),aa=g('ap7'),ph=g('ap8'),na=g('ap9'),k=g('ap10'),cr=g('ap11'),ht=g('ap12'),wb=g('ap13'),gc=g('ap14'),age=g('ap15');
  let ox;if(fi>=50){if(isNaN(aa))return out('acc','','','','FiO₂ ≥ 50%: informe o gradiente A-a.');if(aa>fi/100*713)return out('neu','','','Valores incoerentes','Gradiente A-a acima do possível para essa FiO₂. Confira os valores.');ox=aa>=500?4:aa>=350?3:aa>=200?2:0}else{if(isNaN(pa))return out('acc','','','','FiO₂ &lt; 50%: informe a PaO₂.');if(pa>fi/100*713)return out('neu','','','Valores incoerentes','PaO₂ acima do possível para essa FiO₂. Confira os valores.');ox=pa>70?0:pa>=61?1:pa>=55?3:4}
  const pT=T>=41?4:T>=39?3:T>=38.5?1:T>=36?0:T>=34?1:T>=32?2:T>=30?3:4;
  const pM=M>=160?4:M>=130?3:M>=110?2:M>=70?0:M>=50?2:4;
  const pH_=H>=180?4:H>=140?3:H>=110?2:H>=70?0:H>=55?2:H>=40?3:4;
  const pF=F>=50?4:F>=35?3:F>=25?1:F>=12?0:F>=10?1:F>=6?2:4;
  const pph=ph>=7.7?4:ph>=7.6?3:ph>=7.5?1:ph>=7.33?0:ph>=7.25?2:ph>=7.15?3:4;
  const pna=na>=180?4:na>=160?3:na>=155?2:na>=150?1:na>=130?0:na>=120?2:na>=111?3:4;
  const pk=k>=7?4:k>=6?3:k>=5.5?1:k>=3.5?0:k>=3?1:k>=2.5?2:4;
  let pcr=cr>=3.5?4:cr>=2?3:cr>=1.5?2:cr>=0.6?0:2;if($('apr').checked)pcr*=2;
  const pht=ht>=60?4:ht>=50?2:ht>=46?1:ht>=30?0:ht>=20?2:4;
  const pwb=wb>=40?4:wb>=20?2:wb>=15?1:wb>=3?0:wb>=1?2:4;
  const pg=15-Math.min(15,Math.max(3,gc));
  const aps=pT+pM+pH_+pF+ox+pph+pna+pk+pcr+pht+pwb+pg;
  const pa_=age>=75?6:age>=65?5:age>=55?3:age>=45?2:0;const ch=+$('apc').value;const t=aps+pa_+ch;
  out(t<15?'ok':t<25?'warn':'bad',t,'/ 71','APACHE II','Mortalidade depende da categoria diagnóstica de admissão, não incluída aqui.',[['Fisiologia aguda',aps],['Idade',pa_],['Doença crônica',ch]])},
 how:()=>`<p>Soma: fisiologia aguda (12 variáveis) + idade + doença crônica. Glasgow: 15 − Glasgow. Oxigenação: gradiente A-a se FiO₂ ≥ 50%, PaO₂ se &lt; 50%.</p><p>Idade: ≤ 44 = 0, 45 a 54 = 2, 55 a 64 = 3, 65 a 74 = 5, ≥ 75 = 6.</p>`},

{id:'mottling',cat:'Terapia intensiva',name:'Escore de mottling',sub:'Perfusão periférica no choque séptico',
 src:'Ait-Oufella et al., Intensive Care Med 2011; Surviving Sepsis Campaign 2026',
 form:()=>radios('mt','Extensão das manchas',[['0','Sem manchas','0'],['1','Pequena, do tamanho de uma moeda, no centro do joelho','1'],['2','Até a borda superior da patela','2'],['3','Até o meio da coxa','3'],['4','Até a prega inguinal','4'],['5','Além da prega inguinal','5']]),
 calc(){const v=+document.querySelector('input[name="mt"]:checked').value;out(v<=1?'ok':v<=3?'warn':'bad',v,'/ 5','Mottling '+v,'Avaliar a pele ao redor do joelho.')},
 how:()=>`<p>0 a 5 pela extensão das manchas a partir do joelho. Escore maior se associou a maior mortalidade em 14 dias no choque séptico.</p><p>Mortalidade em 14 dias de 12% quando o escore caiu na ressuscitação, contra 77% quando não caiu.</p><p><b>Surviving Sepsis 2026:</b> sugere o tempo de enchimento capilar para guiar a ressuscitação, junto com outras medidas de perfusão.</p>`},

{id:'saps3',cat:'Terapia intensiva',name:'SAPS 3',sub:'Mortalidade hospitalar na admissão na UTI',
 src:'Moreno et al., Intensive Care Med 2005 (SAPS 3, partes 1 e 2), Moralez et al., Ann Intensive Care 2017 (validação em 72 UTIs brasileiras)',
 form:()=>`<p class="sec">1. Paciente</p><div class="stack">
  ${sel('s3a','Idade',[['0a','&lt; 40 anos'],['5','40 a 59'],['9','60 a 69'],['13','70 a 74'],['15','75 a 79'],['18','≥ 80']])}
  ${sel('s3d','Internação antes da UTI',[['0a','&lt; 14 dias'],['6','14 a 27 dias'],['7','≥ 28 dias']])}
  ${sel('s3l','Veio de',[['0a','Centro cirúrgico'],['5','Pronto-socorro'],['7','Outra UTI, semi-intensiva ou RPA'],['8','Enfermaria ou outro']])}</div>
  <fieldset><legend>Comorbidades e pré-UTI</legend>${chkw('s3c2','Câncer metastático',11)}${chkw('s3c3','Neoplasia hematológica',6)}${chkw('s3c1','Tratamento oncológico',3)}${chkw('s3c4','IC NYHA IV',6)}${chkw('s3c5','Cirrose',8)}${chkw('s3c6','AIDS',8)}${chkw('s3c7','Droga vasoativa antes da UTI',3)}</fieldset>
  <p class="sec">2. Admissão</p><div class="stack">${sel('s3t','Tipo de admissão',[['0a','Programada'],['3','Não programada']])}</div>
  <fieldset><legend>Motivos da internação</legend>${chkw('s3m1','Arritmia',-5)}${chkw('s3m2','Choque hipovolêmico',3)}${chkw('s3m3','Choque séptico',5)}${chkw('s3m4','Choque anafilático, misto ou indefinido',5)}${chkw('s3m5','Insuficiência hepática',6)}${chkw('s3m6','Abdome agudo ou outro digestivo',3)}${chkw('s3m7','Pancreatite grave',9)}${chkw('s3m8','Convulsão',-4)}${chkw('s3m9','Coma, estupor, confusão, agitação ou delirium',4)}${chkw('s3m10','Déficit neurológico focal',7)}${chkw('s3m11','Efeito de massa intracraniano',10)}</fieldset>
  <div class="stack">${sel('s3s','Cirurgia',[['5','Sem cirurgia'],['0a','Eletiva'],['6','Urgência']])}
  <div id="s3slw" hidden>${sel('s3sl','Local da cirurgia',[['0a','Outros'],['-11','Transplante (fígado, rim, pâncreas, outros)'],['-8','Trauma isolado ou múltiplo'],['-6','Revascularização miocárdica sem troca valvar'],['5','Neurocirurgia por AVC']])}</div></div>
  <fieldset><legend>Infecção na admissão</legend>${chkw('s3i1','Nosocomial',4)}${chkw('s3i2','Respiratória',5)}</fieldset>
  <p class="sec">3. Primeira hora de UTI</p><p class="note">Pior valor. Campo vazio conta como normal, como na ficha oficial.</p>
  <div class="form">${field('s3g','Glasgow (menor)','')}${field('s3sb','PAS (mmHg, menor)','')}${field('s3hr','FC (bpm, maior)','')}${field('s3tp','Temperatura (°C, maior)','')}${field('s3cr','Creatinina (mg/dL)','')}${field('s3b','Bilirrubina total (mg/dL)','')}${field('s3w','Leucócitos (×10³/µL)','')}${field('s3p','Plaquetas (×10³/µL)','')}${field('s3ph','pH (menor)','')}</div>
  <div class="stack">${sel('s3o','Oxigenação',[['0a','Sem VM, PaO₂ ≥ 60'],['5','Sem VM, PaO₂ &lt; 60'],['7','Em VM, P/F ≥ 100'],['11','Em VM, P/F &lt; 100']])}</div>`,
 sync(){const s=$('s3s').value,w=$('s3slw');w.hidden=s===''||s==='5'},
 calc(){const v=i=>parseFloat($(i).value),n=i=>num(i),w=i=>$(i).checked?+$(i).dataset.w:0;
  const box1=v('s3a')+v('s3d')+v('s3l')+['s3c1','s3c2','s3c3','s3c4','s3c5','s3c6','s3c7'].reduce((x,i)=>x+w(i),0);
  const mx=ids=>{const c=ids.filter(i=>$(i).checked).map(i=>+$(i).dataset.w);return c.length?Math.max(...c):0};
  let cv=mx(['s3m1','s3m2','s3m3','s3m4']),ne=mx(['s3m8','s3m9','s3m10','s3m11']);if(cv===-5&&ne===-4)cv=0;
  const sx=v('s3s'),box2=v('s3t')+cv+w('s3m5')+mx(['s3m6','s3m7'])+ne+sx+(sx===5?0:v('s3sl'))+w('s3i1')+w('s3i2');
  const L={s3g:'Glasgow',s3sb:'PAS',s3hr:'FC',s3tp:'temperatura',s3cr:'creatinina',s3b:'bilirrubina',s3w:'leucócitos',s3p:'plaquetas',s3ph:'pH'},vazio=Object.keys(L).filter(i=>isNaN(n(i))).map(i=>L[i]);
  const P=(i,f)=>{const x=n(i);return isNaN(x)?0:f(x)};
  const box3=P('s3g',g=>g<5?15:g<6?10:g<7?7:g<13?2:0)+P('s3sb',x=>x<40?11:x<70?8:x<120?3:0)+P('s3hr',x=>x<120?0:x<160?5:7)+P('s3tp',x=>x<35?7:0)+P('s3cr',x=>x<1.2?0:x<2?2:x<3.5?7:8)+P('s3b',x=>x<2?0:x<6?4:5)+P('s3w',x=>x<15?0:2)+P('s3p',x=>x<20?13:x<50?8:x<100?5:0)+P('s3ph',x=>x<=7.25?3:0)+v('s3o');
  const sc=16+box1+box2+box3,M=(A,B,C)=>{const l=A+B*Math.log(sc+C);return Math.exp(l)/(1+Math.exp(l))*100};
  const m=M(-32.6659,7.3068,20.5958),mc=M(-64.5990,13.2322,71.0599);
  const rows=[['Equação América Central e do Sul',fmt(mc,1)+'%'],['Paciente',String(box1).replace('-','−')],['Admissão',String(box2).replace('-','−')],['Primeira hora de UTI',String(box3)],['Base','16']];
  if(vazio.length)rows.push(['Contado como normal',vazio.join(', ')]);
  out(m<15?'ok':m<40?'warn':'bad',sc,'pontos','Mortalidade hospitalar estimada: '+fmt(m,1)+'%','Equação geral, a mais bem calibrada em UTIs brasileiras.',rows)},
 how:()=>`<p><b>Escore</b> = 16 + paciente + admissão + primeira hora de UTI.</p><p><code>logit = −32,6659 + 7,3068 × ln(SAPS 3 + 20,5958)</code></p><p><code>logit América Central e do Sul = −64,5990 + 13,2322 × ln(SAPS 3 + 71,0599)</code></p><p><code>mortalidade = e^logit ÷ (1 + e^logit)</code></p><p><b>Motivos:</b> soma entre sistemas. No mesmo sistema, conta o maior valor. Arritmia + convulsão: conta só −4.</p><p>Sem cirurgia: local não pontua. Exame ausente conta 0.</p>`},
{id:'berg',cat:'Fisioterapia',name:'Escala de Berg',sub:'Equilíbrio funcional',
 src:'Berg et al., Physiother Can 1989; versão brasileira: Miyamoto et al., Braz J Med Biol Res 2004',
 form:()=>{const B=[['Posição sentada para em pé',['Levanta sem usar as mãos e se estabiliza sozinho','Levanta sozinho usando as mãos','Levanta usando as mãos após várias tentativas','Precisa de ajuda mínima para levantar ou se estabilizar','Precisa de ajuda moderada ou máxima para levantar']],['Em pé sem apoio (2 min)',['Fica em pé com segurança por 2 min','Fica em pé por 2 min com supervisão','Fica em pé por 30 s sem apoio','Precisa de várias tentativas para ficar 30 s sem apoio','Não fica em pé 30 s sem apoio']],['Sentado sem apoio nas costas (2 min)',['Fica sentado com segurança e firmeza por 2 min','Fica sentado por 2 min sob supervisão','Fica sentado por 30 s','Fica sentado por 10 s','Não fica sentado sem apoio por 10 s']],['Posição em pé para sentada',['Senta com segurança com uso mínimo das mãos','Controla a descida usando as mãos','Usa a parte de trás das pernas contra a cadeira para controlar a descida','Senta sozinho, mas a descida é sem controle','Precisa de ajuda para sentar']],['Transferências',['Transfere com segurança com uso mínimo das mãos','Transfere com segurança usando as mãos','Transfere com orientação verbal ou supervisão','Precisa de uma pessoa para ajudar','Precisa de duas pessoas para ajudar ou supervisionar']],['Em pé com os olhos fechados (10 s)',['Fica 10 s com segurança','Fica 10 s com supervisão','Fica 3 s','Não mantém os olhos fechados por 3 s, mas fica em pé','Precisa de ajuda para não cair']],['Em pé com os pés juntos (1 min)',['Junta os pés sozinho e fica 1 min com segurança','Junta os pés sozinho e fica 1 min com supervisão','Junta os pés sozinho e fica 30 s','Precisa de ajuda para se posicionar, mas fica 15 s','Precisa de ajuda para se posicionar e não fica 15 s']],['Alcançar à frente com o braço estendido',['Avança mais de 25 cm com segurança','Avança mais de 12,5 cm com segurança','Avança mais de 5 cm com segurança','Avança, mas precisa de supervisão','Perde o equilíbrio ou precisa de apoio externo']],['Pegar um objeto do chão',['Pega o chinelo com facilidade e segurança','Pega o chinelo, mas precisa de supervisão','Não pega, mas chega a 2 a 5 cm e mantém o equilíbrio sozinho','Não pega e precisa de supervisão ao tentar','Não consegue tentar ou precisa de ajuda para não cair']],['Virar-se para olhar para trás',['Olha para trás dos dois lados com boa distribuição do peso','Olha para trás só de um lado','Vira só para os lados, mas mantém o equilíbrio','Precisa de supervisão para virar','Precisa de ajuda para não perder o equilíbrio ou cair']],['Girar 360 graus',['Gira com segurança em 4 s ou menos para os dois lados','Gira com segurança em 4 s ou menos só para um lado','Gira com segurança, mas devagar','Precisa de supervisão próxima ou orientação verbal','Precisa de ajuda enquanto gira']],['Pés alternados no degrau',['Fica em pé sozinho e faz 8 toques em 20 s','Fica em pé sozinho e faz 8 toques em mais de 20 s','Faz 4 toques sem ajuda','Faz mais de 2 toques com ajuda mínima','Não consegue tentar ou precisa de ajuda para não cair']],['Em pé com um pé à frente',['Põe um pé imediatamente à frente do outro sozinho e fica 30 s','Põe um pé um pouco à frente e levemente para o lado sozinho e fica 30 s','Dá um pequeno passo sozinho e fica 30 s','Precisa de ajuda para dar o passo, mas fica 15 s','Perde o equilíbrio ao dar o passo ou ficar em pé']],['Em pé sobre uma perna',['Levanta uma perna sozinho e fica mais de 10 s','Levanta uma perna sozinho e fica 5 a 10 s','Levanta uma perna sozinho e fica mais de 3 s','Tenta, mas não fica 3 s, embora continue em pé','Não consegue tentar ou precisa de ajuda para não cair']]];
  return `<div class="stack">${B.map((b,i)=>sel('bg'+(i+1),(i+1)+'. '+b[0],b[1].map((o,k)=>[String(4-k),o]))).join('')}</div>`},
 calc(){const t=sumSel(Array.from({length:14},(_,i)=>'bg'+(i+1)));out('acc',t,'/ 56','Escala de Berg','Quanto menor o escore, pior o equilíbrio e maior o risco de queda.')},
 how:()=>`<p>14 tarefas, de 0 a 4 pontos cada (total de 0 a 56).</p><p>Pontuar o menor nível que se aplica ao desempenho.</p><p>Sem corte único para risco de queda; os publicados variam (ex.: 45 com história de desequilíbrio, Shumway-Cook).</p>`},
{id:'tc6m',cat:'Fisioterapia',name:'Teste de caminhada de 6 minutos',sub:'Distância prevista pela equação brasileira',
 src:'Britto et al., Braz J Phys Ther 2013;17(6):556-63',
 form:()=>`<div class="form">${field('tca','Idade (anos)','')}${seg('tcsx',SEX)}${field('tcw','Peso (kg)','')}${field('tch','Altura (cm)','')}${field('tcd','Distância percorrida (m) [opcional]','')}${field('tcf1','FC no início (bpm) [opcional]','')}${field('tcf2','FC no fim (bpm) [opcional]','')}</div>`,
 calc(){const a=num('tca'),w=num('tcw'),h=num('tch'),sx=segVal('tcsx'),d=num('tcd'),f1=num('tcf1'),f2=num('tcf2');
  if(!sx)return falta();if([a,w,h].some(isNaN))return falta();
  const g=sx==='M'?1:0,imc=w/(h/100)**2,p1=890.46-6.11*a+0.0345*a*a+48.87*g-4.87*imc,rows=[['Previsto (equação 1)',p1>0?fmt(p1,0)+' m':'inválido (resultado ≤ 0)'],['IMC',fmt(imc,1)+' kg/m²']];
  let p2=NaN;if(!isNaN(f1)&&!isNaN(f2)){p2=356.658-2.303*a+36.648*g+1.704*h+1.365*(f2-f1);rows.push(['Previsto (equação 2, com ΔFC)',p2>0?fmt(p2,0)+' m':'inválido (resultado ≤ 0)'])}
  const pr=isNaN(p2)?p1:p2,eq=isNaN(p2)?'equação 1':'equação 2',fx=a<19||a>79?' Idade fora da faixa do estudo (19 a 79 anos).':'';if(!(pr>0))return out('neu','','','Valores incoerentes','Distância prevista ≤ 0. Confira peso, altura e idade.',rows);
  if(!isNaN(d)){rows.unshift(['Percorrido',fmt(d,0)+' m']);return out('acc',fmt(d/pr*100,0),'% do previsto','Percorrido em relação ao previsto',[`Pela ${eq}`,fx.trim()],rows)}
  out('acc',fmt(pr,0),'m','Distância prevista',[`Pela ${eq}`,fx.trim()],rows)},
 how:()=>`<p><b>Equação 1:</b> <code>890,46 − 6,11 × idade + 0,0345 × idade² + 48,87 × sexo − 4,87 × IMC</code></p><p><b>Equação 2:</b> <code>356,658 − 2,303 × idade + 36,648 × sexo + 1,704 × altura (cm) + 1,365 × ΔFC</code></p><p>Sexo: masculino = 1, feminino = 0. ΔFC = FC no fim − FC no início.</p><p>Com as duas FC, usa a equação 2 (R² 0,62 contra 0,46).</p><p>Amostra brasileira de 19 a 79 anos. O estudo não define limite inferior do normal.</p>`},
{id:'pimax',cat:'Fisioterapia',name:'PImáx e PEmáx (manovacuometria)',sub:'Pressões respiratórias máximas previstas',
 src:'Neder et al., Braz J Med Biol Res 1999;32(6):719-27; Costa et al., J Bras Pneumol 2010',
 form:()=>`<p class="note">Informe as pressões em valor absoluto, sem sinal.</p><div class="form">${field('rma','Idade (anos)','')}${seg('rmsx',SEX)}${field('rmi','PImáx medida (cmH₂O) [opcional]','')}${field('rme','PEmáx medida (cmH₂O) [opcional]','')}</div>`,
 calc(){const a=num('rma'),sx=segVal('rmsx'),pi=num('rmi'),pe=num('rme');if(!sx||isNaN(a))return falta();
  const M=sx==='M',I=M?155.3-.80*a:110.4-.49*a,E=M?165.3-.81*a:115.6-.61*a,fx=a<20||a>80?'Idade fora da faixa do estudo (20 a 80 anos)':'',
   rows=[['PImáx prevista',fmt(I,0)+' cmH₂O'],['PEmáx prevista',fmt(E,0)+' cmH₂O']];
  if(!isNaN(pi))rows.push(['PImáx medida',`${fmt(pi,0)} cmH₂O, ${fmt(pi/I*100,0)}% do previsto`]);
  if(!isNaN(pe))rows.push(['PEmáx medida',`${fmt(pe,0)} cmH₂O, ${fmt(pe/E*100,0)}% do previsto`]);
  if(!isNaN(pi))return out('acc',fmt(pi/I*100,0),'% do previsto','PImáx em relação ao previsto',fx,rows);
  if(!isNaN(pe))return out('acc',fmt(pe/E*100,0),'% do previsto','PEmáx em relação ao previsto',fx,rows);
  out('acc',fmt(I,0),'cmH₂O','PImáx prevista',fx,rows)},
 how:()=>`<p><b>Homens:</b> <code>PImáx = 155,3 − 0,80 × idade</code>; <code>PEmáx = 165,3 − 0,81 × idade</code></p><p><b>Mulheres:</b> <code>PImáx = 110,4 − 0,49 × idade</code>; <code>PEmáx = 115,6 − 0,61 × idade</code></p><p>Em cmH₂O, valor absoluto. PImáx a partir do volume residual e PEmáx a partir da capacidade pulmonar total, sentado e com clipe nasal.</p><p>Amostra brasileira de 20 a 80 anos. O estudo não define limite inferior do normal.</p><p>Em outra amostra brasileira (Costa 2010), a PImáx medida foi 31% menor nos homens e 24% menor nas mulheres que a prevista por estas equações.</p>`},
{id:'mrc',cat:'Fisioterapia',name:'MRC (força muscular)',sub:'Fraqueza muscular adquirida na UTI',
 src:'Medical Research Council, MRC sum score (Kleyweg 1991, De Jonghe et al., JAMA 2002)',
 form:()=>`<p class="note">Grau de 0 a 5 em cada grupo, dos dois lados.</p>${MRC_G.map(([k,n])=>`<fieldset class="mrcg"><legend>${n}</legend>${['d','e'].map(l=>`<div class="mrow"><label><span class="vh">${n} </span>${l==='d'?'Direito':'Esquerdo'}</label><div class="seg g6" id="mr${k}${l}">${[0,1,2,3,4,5].map(v=>`<button type="button" data-v="${v}" aria-pressed="false">${v}</button>`).join('')}</div></div>`).join('')}</fieldset>`).join('')}`,
 calc(){const I=['mr1d','mr1e','mr2d','mr2e','mr3d','mr3e','mr4d','mr4e','mr5d','mr5e','mr6d','mr6e'],v=I.map(i=>parseInt(segVal(i)));if(v.some(isNaN))return falta();
  const t=v.reduce((a,x)=>a+x,0);out(t<48?'bad':'ok',t,'/ 60',t<48?'Fraqueza adquirida na UTI':'Sem fraqueza pelo corte','Corte: &lt; 48.')},
 how:()=>`${table(['Grau','Força'],[['0','Sem contração'],['1','Contração sem movimento'],['2','Movimento sem vencer a gravidade'],['3','Vence a gravidade'],['4','Vence gravidade e alguma resistência'],['5','Força normal']])}<p>6 grupos, dos dois lados. <b>&lt; 48:</b> fraqueza adquirida na UTI.</p>`},

{id:'ims',cat:'Fisioterapia',name:'IMS (mobilidade na UTI)',sub:'Nível de mobilidade na UTI',
 src:'Hodgson et al., Heart Lung 2014, versão brasileira Kawaguchi et al., J Bras Pneumol 2016',
 form:()=>radios('im','Maior nível alcançado',[['0','Nada: deitado, só exercícios passivos','0'],['1','Sentado no leito, exercícios ativos no leito','1'],['2','Transferido para a cadeira sem ficar de pé','2'],['3','Sentado na beira do leito','3'],['4','Em pé','4'],['5','Transferência do leito para a cadeira, passando pela posição de pé','5'],['6','Marcha estacionária à beira do leito','6'],['7','Anda com ajuda de 2 ou mais pessoas','7'],['8','Anda com ajuda de 1 pessoa','8'],['9','Anda sozinho com dispositivo de marcha','9'],['10','Anda sozinho sem dispositivo','10']]),
 calc(){const v=+document.querySelector('input[name="im"]:checked').value;out('acc',v,'/ 10','IMS '+v,'0 = só exercícios passivos. 10 = anda sozinho sem dispositivo.')},
 how:()=>`<p>Escala ordinal de 0 a 10</p><p>Registrar o maior nível alcançado no dia. Marcha: pelo menos 5 m.</p><p>Maior nível, maior mobilidade. Sem faixas de corte definidas.</p>`},

{id:'irrs',cat:'Fisioterapia',name:'IRRS (Tobin)',sub:'Chance de sucesso no desmame da ventilação',
 src:'Yang & Tobin, N Engl J Med 1991',
 form:()=>`<p class="note">Medido em respiração espontânea, como no teste de ventilação espontânea.</p><div class="form">${field('ir1','FR (irpm)','')}${field('ir2','Volume corrente (mL)','')}</div>`,
 calc(){const f=num('ir1'),v=num('ir2');if(!(f>0&&v>0))return falta();
  const r=r9(f/(v/1000));out(r>105?'bad':'ok',fmtCut(r,[105],1,0),'irpm/L',r>105?'Acima de 105':'Até 105',r>105?'Preditor de falha no desmame no estudo original.':'Preditor de sucesso no desmame no estudo original.')},
 how:()=>`<p><code>IRRS = FR ÷ volume corrente (L)</code></p><p><b>&gt; 105:</b> preditor de falha no desmame (sensibilidade 97%, especificidade 64% no estudo original).</p>`},

{id:'mecvent',cat:'Fisioterapia',name:'Mecânica ventilatória',sub:'Mecânica pulmonar e ventilação protetora',
 src:'Fórmulas clássicas de mecânica respiratória; driving pressure: Posicionamento conjunto AMIB e SBPT sobre ventilação mecânica, J Bras Pneumol 2025, e Amato et al., N Engl J Med 2015',
 form:()=>`<p class="note">Em modo controlado a volume, com pausa inspiratória.</p><div class="form">${field('mv1','Volume corrente (mL)','')}${field('mv2','PEEP (cmH₂O)','')}${field('mv3','Pressão de platô (cmH₂O)','')}${field('mv4','Pressão de pico (cmH₂O) [opcional]','')}${field('mv5','Fluxo (L/min) [opcional]','')}</div>`,
 calc(){const vt=num('mv1'),pe=num('mv2'),pl=num('mv3'),pk=num('mv4'),fl=num('mv5');
  if([vt,pe,pl].some(isNaN))return falta();if(pl<=pe)return out('neu','','','Valores incoerentes','O platô deve ser maior que a PEEP.');
  const dp=r9(pl-pe),rows=[['Complacência estática',fmt(vt/dp,0)+' mL/cmH₂O']];
  if(!isNaN(pk)&&!isNaN(fl)&&fl>0&&pk>=pl)rows.push(['Resistência',fmt((pk-pl)/(fl/60),1)+' cmH₂O/L/s']);
  out(dp>15?'bad':'ok',fmtCut(dp,[[15]],0,0),'cmH₂O','Driving pressure',dp>15?'Acima de 15 cmH₂O: AMIB e SBPT (2025) sugerem considerar manter ≤ 15 na SDRA.':'',rows)},
 how:()=>`<p><code>Driving pressure = platô − PEEP</code></p><p><code>Complacência estática = volume corrente ÷ (platô − PEEP)</code></p><p><code>Resistência = (pico − platô) ÷ fluxo (L/s)</code></p><p>SDRA de qualquer gravidade: considerar limitar a driving pressure a ≤ 15 cmH₂O (AMIB e SBPT 2025).</p><p>Cada 7 cmH₂O a mais associou-se a risco relativo de morte de 1,41 (Amato 2015).</p>`},

{id:'flacc',cat:'Enfermagem',name:'FLACC',sub:'Dor na criança que não fala',
 src:'Merkel et al., Pediatr Nurs 1997, versão brasileira Bussotti et al., Rev Lat Am Enfermagem 2015',
 form:()=>`<div class="stack">
  ${sel('fl1','Face',[['0','Sem expressão particular ou sorriso'],['1','Careta ou testa franzida às vezes, retraída, desinteressada'],['2','Testa franzida frequente ou constante, mandíbula cerrada, queixo trêmulo']])}
  ${sel('fl2','Pernas',[['0','Posição normal ou relaxadas'],['1','Inquietas, agitadas, tensas'],['2','Chutando ou encolhidas']])}
  ${sel('fl3','Atividade',[['0','Quieta, posição normal, move-se com facilidade'],['1','Contorcendo-se, mudando de posição, tensa'],['2','Arqueada, rígida ou com movimentos bruscos']])}
  ${sel('fl4','Choro',[['0','Sem choro'],['1','Gemidos ou choramingos, queixa às vezes'],['2','Choro contínuo, grito ou soluço']])}
  ${sel('fl5','Consolabilidade',[['0','Satisfeita, relaxada'],['1','Tranquiliza com toque, abraço ou conversa'],['2','Difícil de consolar']])}</div>`,
 calc(){const t=sumSel(['fl1','fl2','fl3','fl4','fl5']);const g=t===0?['Sem dor','ok']:t<=3?['Dor leve','ok']:t<=6?['Dor moderada','warn']:['Dor intensa','bad'];out(g[1],t,'/ 10',g[0],'')},
 how:()=>`${table(['FLACC','Dor'],[['0','Sem dor'],['1 a 3','Leve'],['4 a 6','Moderada'],['7 a 10','Intensa']])}`},

{id:'nips',cat:'Enfermagem',name:'NIPS',sub:'Dor no recém-nascido',
 src:'Lawrence et al., Neonatal Netw 1993',
 form:()=>`<div class="stack">
  ${sel('ni1','Expressão facial',[['0','Relaxada'],['1','Contraída']])}
  ${sel('ni2','Choro',[['0','Ausente'],['1','Resmungo'],['2','Vigoroso']])}
  ${sel('ni3','Respiração',[['0','Regular'],['1','Diferente da basal']])}
  ${sel('ni4','Braços',[['0','Relaxados'],['1','Fletidos ou estendidos']])}
  ${sel('ni5','Pernas',[['0','Relaxadas'],['1','Fletidas ou estendidas']])}
  ${sel('ni6','Estado de alerta',[['0','Dormindo ou calmo'],['1','Irritado']])}</div>`,
 calc(){const t=sumSel(['ni1','ni2','ni3','ni4','ni5','ni6']);out(t>3?'bad':'ok',t,'/ 7',t>3?'Dor':'Sem dor pelo corte','Corte: &gt; 3.')},
 how:()=>`<p>6 itens. Choro vale até 2, os outros até 1. <b>&gt; 3:</b> dor.</p>`},

{id:'norton',cat:'Enfermagem',name:'Escala de Norton',sub:'Risco de lesão por pressão',
 src:'Norton, McLaren & Exton-Smith 1962; diretriz internacional EPUAP/NPIAP/PPPIA (avaliação de risco)',
 form:()=>`<div class="stack">
  ${sel('no1','Condição física',[['4','Boa'],['3','Razoável'],['2','Ruim'],['1','Muito ruim']])}
  ${sel('no2','Estado mental',[['4','Alerta'],['3','Apático'],['2','Confuso'],['1','Estuporoso']])}
  ${sel('no3','Atividade',[['4','Deambula'],['3','Anda com ajuda'],['2','Restrito à cadeira'],['1','Acamado']])}
  ${sel('no4','Mobilidade',[['4','Total'],['3','Levemente limitada'],['2','Muito limitada'],['1','Imóvel']])}
  ${sel('no5','Incontinência',[['4','Ausente'],['3','Ocasional'],['2','Urinária habitual'],['1','Urinária e fecal']])}</div>`,
 calc(){const t=sumSel(['no1','no2','no3','no4','no5']);const g=t<12?['Alto risco','bad']:t<=14?['Em risco','warn']:['Baixo risco','ok'];out(g[1],t,'/ 20',g[0],'Menor pontuação, maior risco.')},
 how:()=>`${table(['Norton','Risco'],[['15 a 20','Baixo'],['12 a 14','Em risco'],['&lt; 12','Alto']])}<p>O corte de risco varia entre os estudos (de &lt; 14 a &lt; 16).</p><p><b>Diretriz internacional EPUAP, NPIAP e PPPIA:</b> não planejar a prevenção só pelo escore total. Usar os itens alterados. Mobilidade ou atividade reduzida já indica risco, mesmo com escore acima do corte.</p>`},

{id:'humpty',cat:'Enfermagem',name:'Humpty Dumpty',sub:'Risco de queda na criança',
 src:'Hill-Rodriguez et al., J Spec Pediatr Nurs 2009, versão brasileira Rodrigues et al., Acta Paul Enferm 2023',
 form:()=>`<div class="stack">
  ${sel('hd1','Idade',[['4','Menor de 3 anos'],['3','3 a 6 anos'],['2','7 a 12 anos'],['1','13 anos ou mais']])}
  ${sel('hd2','Sexo',[['2','Masculino'],['1','Feminino']])}
  ${sel('hd3','Diagnóstico',[['4','Neurológico'],['3','Alteração da oxigenação (respiratório, desidratação, anemia, síncope)'],['2','Psiquiátrico ou comportamental'],['1','Outro']])}
  ${sel('hd4','Cognição',[['3','Não sabe das próprias limitações'],['2','Esquece as limitações'],['1','Orientado sobre a própria capacidade']])}
  ${sel('hd5','Ambiente',[['4','História de queda, ou lactente ou criança pequena colocados na cama'],['3','Usa dispositivo de apoio, ou berço, mobília ou iluminação'],['2','Paciente colocado na cama'],['1','Ambulatório']])}
  ${sel('hd6','Cirurgia, sedação ou anestesia',[['3','Nas últimas 24 h'],['2','Nas últimas 48 h'],['1','Há mais de 48 h ou nenhuma']])}
  ${sel('hd7','Medicações',[['3','Mais de uma: sedativo, hipnótico, barbitúrico, fenotiazínico, antidepressivo, laxante, diurético ou opioide'],['2','Uma das listadas'],['1','Outras ou nenhuma']])}</div>`,
 calc(){const t=sumSel(['hd1','hd2','hd3','hd4','hd5','hd6','hd7']);out(t>=12?'bad':'ok',t,'/ 23',t>=12?'Alto risco de queda':'Baixo risco de queda','')},
 how:()=>`${table(['Humpty Dumpty','Risco'],[['7 a 11','Baixo'],['≥ 12','Alto']])}<p>Sedativo não conta em paciente de UTI sedado e paralisado.</p>`},


{id:'ottawat',cat:'Trauma',name:'Ottawa tornozelo e pé',sub:'Radiografia no trauma de tornozelo ou pé',
 src:'Stiell et al., Ann Emerg Med 1992, Stiell et al., JAMA 1993',
 form:()=>`<p class="note">Trauma agudo de tornozelo ou pé. Regra original em adultos.</p>
  <fieldset><legend>Tornozelo (dor maleolar)</legend>${chk0('ot1',nt('Dor à palpação do maléolo lateral','Borda posterior ou ponta, nos 6 cm distais'))}${chk0('ot2',nt('Dor à palpação do maléolo medial','Borda posterior ou ponta, nos 6 cm distais'))}</fieldset>
  <fieldset><legend>Pé (dor no mediopé)</legend>${chk0('ot3','Dor à palpação na base do 5º metatarso')}${chk0('ot4','Dor à palpação no navicular')}</fieldset>
  <fieldset><legend>Para os dois</legend>${chk0('ot5',nt('Não consegue apoiar o peso','Logo após o trauma e na emergência: não consegue dar 4 passos, mesmo mancando'))}</fieldset>`,
 calc(){const c=i=>$(i).checked,a=c('ot1')||c('ot2')||c('ot5'),p=c('ot3')||c('ot4')||c('ot5');
  const lab=a&&p?'Tornozelo e pé':a?'Tornozelo':'Pé';
  if(!a&&!p)return out('ok','','','Regra negativa','Nenhum critério: baixo risco de fratura pela regra.');
  out('warn','','','Regra positiva: '+lab,'A regra não exclui fratura.',[['Tornozelo',a?'positiva':'negativa'],['Pé',p?'positiva':'negativa']])},
 how:()=>`<p><b>Tornozelo:</b> dor maleolar + dor à palpação na borda posterior ou ponta dos 6 cm distais de um dos maléolos, ou incapacidade de apoiar.</p><p><b>Pé:</b> dor no mediopé + dor à palpação na base do 5º metatarso ou no navicular, ou incapacidade de apoiar.</p><p><b>Apoiar:</b> dar 4 passos, transferindo o peso 2 vezes em cada pé, mesmo mancando.</p>`},

{id:'ottawaj',cat:'Trauma',name:'Ottawa joelho',sub:'Radiografia no trauma de joelho',
 src:'Stiell et al., Ann Emerg Med 1995, Stiell et al., JAMA 1996',
 form:()=>`<p class="note">Trauma agudo de joelho. Regra original em adultos.</p>
  <fieldset><legend>Algum presente?</legend>${chk0('oj1','Idade ≥ 55 anos')}${chk0('oj2',nt('Dor à palpação isolada da patela','Sem outra dor óssea no joelho'))}${chk0('oj3','Dor à palpação da cabeça da fíbula')}${chk0('oj4','Não consegue fletir o joelho a 90°')}${chk0('oj5',nt('Não consegue apoiar o peso','Logo após o trauma e na emergência: não consegue dar 4 passos, mesmo mancando'))}</fieldset>`,
 calc(){const t=pts(['oj1','oj2','oj3','oj4','oj5']);t?out('warn','','','Regra positiva','A regra não exclui fratura.'):out('ok','','','Regra negativa','Nenhum critério: baixo risco de fratura pela regra.')},
 how:()=>`<p>Qualquer critério torna a regra positiva.</p><p>Validação prospectiva: sensibilidade de 100% para fraturas clinicamente importantes do joelho.</p>`},

{id:'cspine',cat:'Trauma',name:'Canadian C-spine',sub:'Dispensa de imagem da coluna cervical',
 src:'Stiell et al., JAMA 2001; ATLS 11ª ed. (Figura 7-17)',
 form:()=>`<p class="note">Aplicar se: alerta (Glasgow 15), estável, trauma de cabeça ou pescoço.</p>
  <fieldset><legend>1. Alto risco</legend>${chk0('cs1','Idade ≥ 65 anos')}${chk0('cs2',nt('Mecanismo perigoso','Queda ≥ 1 m ou 5 degraus, carga axial na cabeça, colisão &gt; 100 km/h, capotamento ou ejeção, veículo recreativo motorizado, colisão de bicicleta'))}${chk0('cs3','Parestesias nas extremidades')}</fieldset>
  <div id="csw2"><fieldset><legend>2. Baixo risco</legend>${chk0('cs4',nt('Colisão traseira simples','Não conta: empurrado para o tráfego, atingido por ônibus ou caminhão, capotamento, alta velocidade'))}${chk0('cs5','Sentado na emergência')}${chk0('cs6','Deambulou em algum momento após o trauma')}${chk0('cs7','Dor cervical de início tardio')}${chk0('cs8','Sem dor à palpação da linha média cervical')}</fieldset></div>
  <div id="csw3" hidden>${radios('csr','3. Rotação ativa do pescoço',[['1','Gira 45° para os dois lados',''],['0','Não consegue','']]).replace('<fieldset>','<fieldset data-opt="1">')}</div>`,
 sync(){const h=pts(['cs1','cs2','cs3']),l=pts(['cs4','cs5','cs6','cs7','cs8']);$('csw2').hidden=h>0;$('csw3').hidden=!(h===0&&l>0)},
 calc(){const h=pts(['cs1','cs2','cs3']),l=pts(['cs4','cs5','cs6','cs7','cs8']),r=document.querySelector('input[name="csr"]:checked')?.value;
  if(h)return out('bad','','','Regra positiva','Fator de alto risco presente.');
  if(!l)return out('warn','','','Regra positiva','Nenhum fator de baixo risco. A rotação não pode ser testada com segurança.');
  if(r===undefined)return out('acc','','','Avaliar rotação','Há fator de baixo risco. Falta a rotação ativa do pescoço.');
  r==='1'?out('ok','','','Regra negativa','Baixo risco e rotação de 45° para os dois lados: baixo risco de lesão pela regra.'):out('warn','','','Regra positiva','Não consegue girar 45° para os dois lados.')},
 how:()=>`<p><b>1.</b> Algum fator de alto risco: regra positiva.</p><p><b>2.</b> Nenhum fator de baixo risco: regra positiva.</p><p><b>3.</b> Com fator de baixo risco, testar rotação ativa de 45° para cada lado. Consegue: regra negativa. Não consegue: positiva.</p><p>No estudo original, regra positiva indicava radiografia.</p><p>O ATLS 11ª ed. não usa a regra canadense nem o NEXUS em crianças e em idosos.</p>`},

{id:'indchoque',cat:'Trauma',name:'Índice de choque',sub:'Razão FC ÷ PAS no trauma',
 src:'Mutschler et al., Crit Care 2013 (TraumaRegister DGU); Acker et al., J Pediatr Surg 2015 (SIPA); ATLS 11ª ed.',
 form:()=>`${segd('icid','Idade',[['a','Adulto (≥ 16 anos)'],['4','4 a 6 anos'],['7','7 a 12 anos'],['13','13 a 16 anos']])}<div class="form">${field('icfc','FC (bpm)','')}${field('icps','PAS (mmHg)','')}</div>`,
 calc(){const f=num('icfc'),p=num('icps'),a=segVal('icid')||'a';if(!(f>0&&p>0))return falta();
  const i=Math.round(r9(f/p*100))/100;let st,lb,nt;
  if(a!=='a'){const c={'4':1.22,'7':1,'13':0.9}[a];
   return i>c?out('bad',fmt(i,2),'','SIPA elevado',`Acima de ${fmt(c,c===1.22?2:1)} para a idade. Maior risco de lesão grave, transfusão nas primeiras 24 h e óbito hospitalar.`):out('ok',fmt(i,2),'','SIPA normal',`Até ${fmt(c,c===1.22?2:1)} para a idade.`)}
  if(i<0.6){st='ok';lb='Sem choque';nt='Grupo I. Observar e tipagem sanguínea.'}
  else if(i<1){st='acc';lb='Choque leve';nt='Grupo II. Observar e tipagem sanguínea.'}
  else if(i<1.4){st='warn';lb='Choque moderado';nt='Grupo III. Preparar transfusão: tipagem e prova cruzada.'}
  else{st='bad';lb='Choque grave';nt='Grupo IV. Preparar transfusão maciça: acionar o protocolo.'}
  out(st,fmt(i,2),'',lb,nt)},
 how:()=>`<p><code>IC = FC ÷ PAS</code></p><p><b>Adulto</b>, na chegada à emergência (Mutschler 2013):</p><p>Grupo I: &lt; 0,6, sem choque.</p><p>Grupo II: 0,6 a &lt; 1,0, choque leve.</p><p>Grupo III: 1,0 a &lt; 1,4, choque moderado.</p><p>Grupo IV: ≥ 1,4, choque grave.</p><p>Do grupo I ao IV aumentaram transfusão, transfusão maciça e mortalidade.</p><p><b>ATLS 11ª ed.:</b> IC normal ≤ 0,7.</p><p>IC ≥ 0,8 se associa a transfusão, cirurgia de emergência, mortalidade e internação mais longa.</p><p>IC ≥ 1 se associa a maior mortalidade.</p><p>Acima de 65 anos, IC ≥ 0,7 teve especificidade de 83% para transfusão.</p><p><b>SIPA</b>, 4 a 16 anos com trauma contuso (Acker 2015), elevado se:</p><p>4 a 6 anos: &gt; 1,22.</p><p>7 a 12 anos: &gt; 1,0.</p><p>13 a 16 anos: &gt; 0,9.</p><p>Betabloqueador, anti-hipertensivo, dor e ansiedade alteram FC e PAS.</p><p>Metanálise de 2023 em adultos com trauma: papel limitado como critério único para prever transfusão maciça, e não prediz bem a mortalidade.</p><p>Menos confiável em idoso, hipertenso e em uso de betabloqueador ou bloqueador de canal de cálcio.</p>`},

{id:'rockall',cat:'Gastroenterologia',name:'Rockall',sub:'Ressangramento e mortalidade na HDA',
 src:'Rockall et al., Gut 1996; ESGE 2021 e 2026 (hemorragia digestiva alta)',
 form:()=>`<div class="full"><label>Escore</label><div class="seg" id="rkm"><button type="button" data-v="P" aria-pressed="false">Pré-endoscopia</button><button type="button" data-v="C" aria-pressed="false">Completo</button></div></div>
  <div class="stack">${sel('rk1','Idade',[['0','&lt; 60 anos'],['1','60 a 79 anos'],['2','≥ 80 anos']])}
  ${sel('rk2','Choque',[['0','Ausente: PAS ≥&nbsp;100 e FC &lt;&nbsp;100'],['1','Taquicardia: PAS ≥&nbsp;100 e FC ≥&nbsp;100'],['2','Hipotensão: PAS &lt;&nbsp;100']])}
  ${sel('rk3','Comorbidade',[['0','Nenhuma maior'],['2','IC, doença coronariana ou outra maior'],['3','Insuficiência renal, insuficiência hepática ou câncer disseminado']])}
  <div id="rkend" hidden>${sel('rk4','Diagnóstico endoscópico',[['0','Mallory-Weiss, ou sem lesão e sem sinal de sangramento'],['1','Todos os outros'],['2','Neoplasia do TGI alto']])}
  ${sel('rk5','Sinal de sangramento recente',[['0','Nenhum ou só mancha escura'],['2','Sangue no TGI alto, coágulo aderido, vaso visível ou em jato']])}</div></div>`,
 sync(){$('rkend').hidden=segVal('rkm')!=='C'},
 calc(){const pct=v=>fmt(v,v%1?1:0)+'%',c=segVal('rkm')==='C',s=sumSel(c?['rk1','rk2','rk3','rk4','rk5']:['rk1','rk2','rk3']);
  if(c){const T=[[4.9,0],[3.4,0],[5.3,0.2],[11.2,2.9],[14.1,5.3],[24.1,10.8],[32.9,17.3],[43.8,27],[41.8,41.1]][Math.min(s,8)];
   return out(T[1]<1?'ok':T[1]<20?'warn':'bad',s,'/ 11','Mortalidade '+pct(T[1]),'Coorte original de derivação.',[['Ressan&shy;gramento',pct(T[0])],['Mortalidade',pct(T[1])]])}
  const M=[0.2,2.4,5.6,11,24.6,39.6,48.9,50][s];
  out(M<1?'ok':M<20?'warn':'bad',s,'/ 7','Mortalidade '+pct(M),'Escore pré-endoscopia, coorte original.')},
 how:()=>`${table(['Pré-endoscopia','Mortalidade'],[['0','0,2%'],['1','2,4%'],['2','5,6%'],['3','11%'],['4','24,6%'],['5','39,6%'],['6','48,9%'],['7','50%']])}
  ${table(['Completo','Ressan&shy;gramento','Mortalidade'],[['0','4,9%','0%'],['1','3,4%','0%'],['2','5,3%','0,2%'],['3','11,2%','2,9%'],['4','14,1%','5,3%'],['5','24,1%','10,8%'],['6','32,9%','17,3%'],['7','43,8%','27%'],['≥ 8','41,8%','41,1%']])}
  <p>Completo = pré-endoscopia + diagnóstico + sinal de sangramento recente.</p><p><b>ESGE 2026:</b> antes da endoscopia, usar o Glasgow-Blatchford para estratificar o risco.</p><p>Para evento grave em 30 dias, a ESGE 2021 cita sensibilidade de 98% no Glasgow-Blatchford, 93% no Rockall pré-endoscopia e 79% no AIMS65.</p>`},

{id:'aims65',cat:'Gastroenterologia',name:'AIMS65',sub:'Mortalidade na hemorragia digestiva alta',
 src:'Saltzman et al., Gastrointest Endosc 2011; ESGE 2021 e 2026 (hemorragia digestiva alta)',
 form:()=>`<fieldset><legend>Presente</legend>${chk('am1x','Albumina &lt; 3,0 g/dL')}${chk('am2x','INR &gt; 1,5')}${chk('am3x','Alteração do estado mental')}${chk('am4x','PAS ≤ 90 mmHg')}${chk('am5x','Idade &gt; 65 anos')}</fieldset>`,
 calc(){const t=pts(['am1x','am2x','am3x','am4x','am5x']);out(t===0?'ok':t===5?'bad':'warn',t,'/ 5',t===0?'Mortalidade 0,3%':t===5?'Mortalidade 31,8%':'Mortalidade aumenta a cada fator','Mortalidade hospitalar no estudo original.')},
 how:()=>`<p>1 ponto por fator: Albumina &lt; 3,0, INR &gt; 1,5, estado Mental alterado, PAS ≤ 90, idade &gt; 65.</p><p>Mortalidade hospitalar no estudo original: 0,3% sem nenhum fator e 31,8% com os 5.</p><p><b>ESGE 2026:</b> antes da endoscopia, usar o Glasgow-Blatchford para estratificar o risco.</p><p>Para evento grave em 30 dias, a ESGE 2021 cita sensibilidade de 98% no Glasgow-Blatchford, 93% no Rockall pré-endoscopia e 79% no AIMS65.</p>`},

{id:'maddrey',cat:'Hepatologia',name:'Maddrey',sub:'Gravidade da hepatite alcoólica',
 src:'Maddrey et al., Gastroenterology 1978, Carithers et al., Ann Intern Med 1989; ACG 2024 (Jophlin et al., Am J Gastroenterol)',
 form:()=>`<div class="form">${field('mdp','TP do paciente (s)','')}${field('mdc','TP controle (s)','')}${field('mdb','Bilirrubina total (mg/dL)','')}</div>`,
 calc(){const p=num('mdp'),c=num('mdc'),b=num('mdb');if([p,c,b].some(isNaN))return falta();
  const df=r9(4.6*(p-c)+b);out(df>=32?'bad':'ok',fmtCut(df,[32]),'',df>=32?'Hepatite alcoólica grave':'Abaixo do corte de gravidade',(p<c?'TP do paciente menor que o controle: a diferença entra negativa na fórmula. ':'')+(df>=32?'No ACG 2024, FD ≥ 32 prevê mortalidade de cerca de 20% a 50% em 30 dias.':'Corte: ≥ 32.'))},
 how:()=>`<p><code>FD = 4,6 × (TP paciente − TP controle) + bilirrubina (mg/dL)</code></p><p><b>≥ 32:</b> hepatite alcoólica grave.</p><p>Com TP do paciente menor que o controle, o FD pode ficar negativo; continua abaixo do corte.</p><p><b>ACG 2024:</b> o MELD &gt; 20 também define a forma grave e prediz melhor a mortalidade de curto prazo.</p>`},

{id:'lille',cat:'Hepatologia',name:'Lille',sub:'Resposta ao corticoide na hepatite alcoólica',
 src:'Louvet et al., Hepatology 2007; ACG 2024 (doença hepática por álcool)',
 form:()=>`<p class="note">Calcular no 7º dia de corticoide. O 4º dia também serve (ACG 2024).</p><div class="form">${field('lia','Idade (anos)','')}${field('lial','Albumina no D0 (g/dL)','')}${field('lib0','Bilirrubina no D0 (mg/dL)','')}${field('lib7','Bilirrubina no D7 ou D4 (mg/dL)','')}${field('lipt','TP no D0 (s)','')}<div class="full">${chk0('lir','Creatinina &gt; 1,3 mg/dL ou ClCr &lt; 40 mL/min')}</div></div>`,
 calc(){const a=num('lia'),al=num('lial'),b0=num('lib0'),b7=num('lib7'),pt=num('lipt');if([a,al,b0,b7,pt].some(isNaN))return falta();
  const B0=b0*17.1,B7=b7*17.1,R=3.19-0.101*a+0.147*al*10+0.0165*(B0-B7)-0.206*($('lir').checked?1:0)-0.0065*B0-0.0096*pt,L=Math.exp(-R)/(1+Math.exp(-R));
  out(L>=0.45?'bad':'ok',fmtCut(L,[0.45],0,2),'',L>=0.45?'Sem resposta (≥ 0,45)':'Resposta (&lt; 0,45)',L>=0.45?'Sobrevida em 6 meses de 25% no estudo original. Acima de 0,45, suspender o corticoide (ACG 2024).':'Sobrevida em 6 meses de 85% no estudo original.')},
 how:()=>`<p><code>R = 3,19 − 0,101 × idade + 0,147 × albumina (g/L) + 0,0165 × (bilirrubina D0 − D7, µmol/L) − 0,206 × (Cr &gt; 1,3) − 0,0065 × bilirrubina D0 (µmol/L) − 0,0096 × TP (s)</code></p><p><code>Lille = e^−R ÷ (1 + e^−R)</code></p><p>Cr &gt; 1,3 mg/dL ou ClCr &lt; 40 mL/min conta como insuficiência renal. Bilirrubina mg/dL × 17,1 = µmol/L. Albumina g/dL × 10 = g/L.</p><p><b>≥ 0,45:</b> sem resposta. Sobrevida em 6 meses: 25%, contra 85% com Lille &lt; 0,45.</p><p><b>ACG 2024:</b> a resposta pode ser avaliada no 7º ou no 4º dia. Com Lille &gt; 0,45, suspender o corticoide.</p>`},

{id:'four',cat:'Neurologia',name:'FOUR',sub:'Nível de consciência no coma, inclusive intubado',
 src:'Wijdicks et al., Ann Neurol 2005',
 form:()=>`<div class="stack">
  ${sel('fo1',nt('Resposta ocular','Olhos fechados: abra as pálpebras e peça para seguir o dedo ou piscar'),[['4','Abre ou abriu as pálpebras, segue ou pisca ao comando'],['3','Pálpebras abertas, não segue'],['2','Fechadas, abrem com voz alta'],['1','Fechadas, abrem com dor'],['0','Fechadas mesmo com dor']])}
  ${sel('fo2',nt('Resposta motora','Peça polegar para cima, mão fechada ou sinal de paz'),[['4','Faz polegar, punho ou sinal de paz'],['3','Localiza a dor'],['2','Flexão à dor'],['1','Extensão à dor'],['0','Sem resposta à dor ou estado mioclônico generalizado']])}
  ${sel('fo3','Reflexos do tronco',[['4','Pupilar e corneano presentes'],['3','Uma pupila dilatada e fixa'],['2','Pupilar ou corneano ausente'],['1','Pupilar e corneano ausentes'],['0','Pupilar, corneano e tosse ausentes']])}
  ${sel('fo4','Respiração',[['4','Não intubado, padrão regular'],['3','Não intubado, Cheyne-Stokes'],['2','Não intubado, irregular'],['1','Respira acima da frequência do ventilador'],['0','Respira na frequência do ventilador ou apneia']])}</div>`,
 calc(){const v=['fo1','fo2','fo3','fo4'].map(i=>+$(i).value),t=v.reduce((a,b)=>a+b,0);out('acc',t,'/ 16','FOUR '+t,'Menor pontuação, maior gravidade.',[['Ocular (E)',v[0]],['Motor (M)',v[1]],['Tronco (B)',v[2]],['Respiração (R)',v[3]]])},
 how:()=>`<p>4 domínios de 0 a 4. Total de 0 a 16.</p><p>Avalia tronco e respiração, úteis no paciente intubado.</p>`},

{id:'aspects',cat:'Neurologia',name:'ASPECTS',sub:'Extensão da isquemia precoce na TC do AVC',
 src:'Barber et al., Lancet 2000; AHA/ASA 2026',
 form:()=>`<p class="note">Marque cada região com alteração isquêmica precoce. Cada uma subtrai 1 ponto dos 10.</p>
  <fieldset><legend>Nível dos núcleos da base</legend>${chkw('as1','C: núcleo caudado',-1)}${chkw('as2','L: núcleo lentiforme',-1)}${chkw('as3','IC: cápsula interna',-1)}${chkw('as4','I: córtex insular',-1)}${chkw('as5','M1: córtex anterior da ACM',-1)}${chkw('as6','M2: córtex da ACM lateral à ínsula',-1)}${chkw('as7','M3: córtex posterior da ACM',-1)}</fieldset>
  <fieldset><legend>Acima dos núcleos da base</legend>${chkw('as8','M4: anterior, acima de M1',-1)}${chkw('as9','M5: lateral, acima de M2',-1)}${chkw('as10','M6: posterior, acima de M3',-1)}</fieldset>`,
 calc(){const s=10+wsum(['as1','as2','as3','as4','as5','as6','as7','as8','as9','as10']);out(s>=8?'ok':'bad',s,'/ 10',s===10?'TC normal no território da ACM':s>=8?'ASPECTS '+s:'ASPECTS ≤ 7',s>=8?'':'No estudo original, ≤ 7 se associou a mais dependência ou morte em 3 meses.')},
 how:()=>`<p>10 regiões do território da artéria cerebral média. Parte de 10 e subtrai 1 por região alterada.</p><p>Avaliar em 2 cortes: núcleos da base e logo acima.</p><p><b>≤ 7:</b> pior desfecho funcional no estudo original.</p><p><b>Trombectomia na oclusão de carótida interna ou M1 (AHA/ASA 2026)</b>, com NIHSS ≥ 6 e Rankin prévio de 0 a 1:</p>${table(['ASPECTS','Até 6 h','6 a 24 h'],[['6 a 10','Recomendada','Recomendada'],['3 a 5','Recomendada','Recomendada se &lt; 80 anos e sem efeito de massa importante'],['0 a 2','Razoável se &lt; 80 anos e sem efeito de massa importante','Sem recomendação']])}`},

{id:'cpis',cat:'Terapia intensiva',name:'CPIS',sub:'Probabilidade de pneumonia associada à ventilação',
 src:'Pugin et al., Am Rev Respir Dis 1991, versão de Singh et al. 2000 (Luyt et al., Intensive Care Med 2004); IDSA/ATS 2016 (PAV e pneumonia hospitalar)',
 form:()=>`<div class="stack">
  ${sel('cp1','Temperatura',[['0','36,5 a 38,4 °C'],['1','38,5 a 38,9 °C'],['2','≥ 39 ou ≤ 36 °C']])}
  ${sel('cp2','Leucócitos',[['0','4.000 a 11.000/mm³'],['1','&lt; 4.000 ou &gt; 11.000/mm³'],['2','&lt; 4.000 ou &gt; 11.000 com bastões ≥ 50%']])}
  ${sel('cp3','Secreção traqueal',[['0','Ausente'],['1','Não purulenta'],['2','Purulenta']])}
  ${sel('cp4','PaO₂/FiO₂',[['0','&gt; 240 ou SDRA'],['2','≤ 240 sem SDRA']])}
  ${sel('cp5','Radiografia de tórax',[['0','Sem infiltrado'],['1','Infiltrado difuso ou em placas'],['2','Infiltrado localizado']])}
  ${sel('cp6','Cultura do aspirado traqueal',[['0','Sem crescimento ou crescimento leve'],['1','Crescimento moderado ou intenso'],['2','Moderado ou intenso, mesmo germe no Gram']])}</div>`,
 calc(){const t=sumSel(['cp1','cp2','cp3','cp4','cp5','cp6']);out(t>6?'bad':'ok',t,'/ 12',t>6?'Sugere pneumonia':'Não sugere pneumonia','Corte: &gt; 6. A IDSA/ATS 2016 sugere não usar o CPIS para iniciar nem para suspender antibiótico.')},
 how:()=>`<p>6 itens de 0 a 2. Total de 0 a 12.</p><p><b>&gt; 6:</b> sugere pneumonia associada à ventilação.</p><p>Bastões ≥ 50% e tipo de secreção seguem a versão de Singh 2000. O escore de 1991 usa ≥ 500/mm³ e a quantidade de secreção.</p><p><b>IDSA/ATS 2016:</b> decidir o início do antibiótico só pelos critérios clínicos, sem somar o CPIS. Também sugere não usar o CPIS para suspender. Recomendações fracas.</p>`},

{id:'sic',cat:'Terapia intensiva',name:'SIC',sub:'Diagnóstico de coagulopatia na sepse',
 src:'Iba et al., BMJ Open 2017; ISTH 2025 (J Thromb Haemost): mesmos critérios',
 form:()=>`<div class="stack">
  ${sel('sc1','INR',[['0','≤ 1,2'],['1','&gt; 1,2 a 1,4'],['2','&gt; 1,4']])}
  ${sel('sc2','Plaquetas',[['0','≥ 150.000/µL'],['1','100.000 a 149.999/µL'],['2','&lt; 100.000/µL']])}
  ${sel('sc3',nt('SOFA de 4 órgãos','Soma de respiratório, cardiovascular, hepático e renal'),[['0','0'],['1','1'],['2','≥ 2']])}</div>`,
 calc(){const a=+$('sc1').value,b=+$('sc2').value,t=a+b+(+$('sc3').value),pos=t>=4&&a+b>2;out(pos?'bad':'ok',t,'/ 6',pos?'SIC presente':'Não preenche SIC',pos?'Escore ≥ 4 com INR + plaquetas &gt; 2.':'Critério: escore ≥ 4 com INR + plaquetas &gt; 2.',[['INR + plaquetas',a+b]])},
 how:()=>`${table(['Item','0','1','2'],[['INR','≤ 1,2','&gt; 1,2','&gt; 1,4'],['Plaquetas (/µL)','≥ 150 mil','&lt; 150 mil','&lt; 100 mil'],['SOFA (4 órgãos)','0','1','≥ 2']])}<p><b>SIC:</b> total ≥ 4 e soma de INR + plaquetas &gt; 2.</p>`},

{id:'candida',cat:'Infectologia',name:'Candida score',sub:'Risco de candidíase invasiva na UTI',
 src:'León et al., Crit Care Med 2006 e 2009; Diretriz Brasileira de candidemia 2026 (Braz J Infect Dis)',
 form:()=>`<p class="note">Paciente de UTI sem neutropenia.</p><fieldset><legend>Presente</legend>${chkw('cn1','Nutrição parenteral total',1)}${chkw('cn2','Cirurgia na admissão na UTI',1)}${chkw('cn3','Colonização multifocal por Candida',1)}${chkw('cn4',nt('Sepse grave','Definição da época: sepse com disfunção orgânica'),2)}</fieldset>`,
 calc(){const t=wsum(['cn1','cn2','cn3','cn4']);out(t>=3?'bad':'ok',t,'/ 5',t>=3?'Alto risco':'Baixo risco',t>=3?'Escore ≥ 3: maior risco de candidíase invasiva. Sozinho, não indica antifúngico.':'Escore &lt; 3: candidíase invasiva em 2,3% na validação.')},
 how:()=>`<p>Pesos da regressão (0,908, 0,997, 1,112 e 2,038) arredondados para 1, 1, 1 e 2.</p><p><b>Corte:</b> &gt; 2,5, na prática ≥ 3.</p><p><b>Diretriz Brasileira 2026:</b> as regras de predição têm sensibilidade alta e especificidade baixa. Antifúngico empírico fica para choque séptico ou piora clínica clara com fatores de risco, sobretudo com colonização em vários sítios. Reavaliar em 3 a 5 dias.</p>`},

{id:'rodwell',cat:'Neonatologia',name:'Rodwell',sub:'Probabilidade de sepse neonatal pelo hemograma',
 src:'Rodwell et al., J Pediatr 1988',
 form:()=>`<p class="note">Faixas normais por idade: curvas de Manroe.</p><div class="stack">${sel('rw2','Neutrófilos totais',[['0','Normais para a idade'],['1','Aumentados ou diminuídos'],['2','Sem neutrófilos maduros no esfregaço']])}</div>
  <fieldset><legend>Presente</legend>${chk('rw1',nt('Leucócitos totais alterados','≤ 5.000 ou ≥ 25.000 ao nascer, ≥ 30.000 com 12 a 24 h, ≥ 21.000 a partir do 2º dia'))}${chk('rw3','Neutrófilos imaturos aumentados')}${chk('rw4','Relação imaturos/totais (I:T) aumentada')}${chk('rw5','Relação imaturos/maduros (I:M) ≥ 0,3')}${chk('rw6','Plaquetas ≤ 150.000/mm³')}${chk('rw7',nt('Alterações degenerativas nos neutrófilos','≥ 3+ (escala de 0 a 4+) de vacuolização, granulação tóxica ou corpúsculos de Döhle'))}</fieldset>`,
 calc(){const t=+$('rw2').value+pts(['rw1','rw3','rw4','rw5','rw6','rw7']);out(t<=2?'ok':t<=4?'warn':'bad',t,'/ 8',t<=2?'Sepse improvável':t<=4?'Sepse possível':'Sepse muito provável',t<=2?'≤ 2: ausência de sepse em 99% no estudo original.':'Quanto maior o escore, maior a chance de sepse.')},
 how:()=>`${table(['Escore','Interpretação'],[['≤ 2','Sepse improvável'],['3 a 4','Sepse possível'],['≥ 5','Sepse muito provável']])}<p>7 achados de 1 ponto. Neutrófilos totais valem 2 se não houver maduros no esfregaço.</p>`},

{id:'finnegan',cat:'Neonatologia',name:'Finnegan',sub:'Gravidade da abstinência neonatal',
 src:'Finnegan et al., Addict Dis 1975 (versão modificada, Finnegan 1990); Young et al., N Engl J Med 2023 (ESC-NOW); AAP 2020',
 form:()=>`<p class="note">Avaliar o intervalo desde a última pontuação.</p><p class="sec">1. Sistema nervoso</p><div class="stack">
  ${sel('fn1','Choro',[['0','Normal'],['2','Excessivo, agudo ou não, &lt; 5 min'],['3','Contínuo, &gt; 5 min']])}
  ${sel('fn2','Sono após mamada',[['0','≥ 3 h'],['1','&lt; 3 h'],['2','&lt; 2 h'],['3','&lt; 1 h']])}
  ${sel('fn3','Reflexo de Moro',[['0','Normal'],['2','Hiperativo'],['3','Muito hiperativo']])}
  ${sel('fn4','Tremores ao ser manipulado',[['0','Ausentes'],['1','Leves'],['2','Moderados a graves']])}
  ${sel('fn5','Tremores sem manipulação',[['0','Ausentes'],['3','Leves'],['4','Moderados a graves']])}</div>
  <fieldset><legend>Presente</legend>${chkw('fn6','Tônus muscular aumentado',1)}${chkw('fn7','Escoriações na pele',1)}${chkw('fn8','Abalos mioclônicos',3)}${chkw('fn9','Convulsão generalizada',5)}</fieldset>
  <p class="sec">2. Metabólico, vasomotor e respiratório</p><div class="stack">
  ${sel('fn11','Temperatura',[['0','&lt; 37,2 °C'],['1','37,2 a 38,3 °C'],['2','&gt; 38,3 °C']])}
  ${sel('fn17','Frequência respiratória',[['0','≤ 60 irpm'],['1','&gt; 60 irpm'],['2','&gt; 60 irpm com tiragem']])}</div>
  <fieldset><legend>Presente</legend>${chkw('fn10','Sudorese',1)}${chkw('fn12','Bocejos frequentes (&gt; 3 a 4 no intervalo)',1)}${chkw('fn13','Pele moteada',1)}${chkw('fn14','Obstrução nasal',1)}${chkw('fn15','Espirros (&gt; 3 a 4 no intervalo)',1)}${chkw('fn16','Batimento de asa nasal',2)}</fieldset>
  <p class="sec">3. Gastrointestinal</p><div class="stack">${sel('fn22','Fezes',[['0','Normais'],['2','Amolecidas'],['3','Líquidas']])}</div>
  <fieldset><legend>Presente</legend>${chkw('fn18','Sucção excessiva',1)}${chkw('fn19','Má aceitação alimentar',2)}${chkw('fn20','Regurgitação (≥ 2 vezes na mamada ou após)',2)}${chkw('fn21','Vômito em jato',3)}</fieldset>`,
 calc(){const t=sumSel(['fn1','fn2','fn3','fn4','fn5','fn11','fn17','fn22'])+wsum(['fn6','fn7','fn8','fn9','fn10','fn12','fn13','fn14','fn15','fn16','fn18','fn19','fn20','fn21']);
  out(t>=12?'bad':t>=8?'warn':'ok',t,'pontos',t>=8?'Escore ≥ 8':'Escore &lt; 8',t>=8?'Sinais de abstinência. Interpretar com as pontuações seriadas.':'Interpretar com as pontuações seriadas.')},
 how:()=>`<p>Pontuação seriada, em geral a cada 3 a 4 horas, após a mamada.</p><p><b>≥ 8:</b> sinais de abstinência. A decisão usa pontuações consecutivas, não uma isolada.</p><p>Tremores com e sem manipulação somam separadamente.</p><p>Há mais de uma versão em uso. Em outra, o tônus aumentado vale 2 pontos. Usar sempre a mesma no serviço.</p><p><b>Alternativa:</b> a abordagem Comer, Dormir, Consolar (Eat, Sleep, Console) reduziu o tempo até a alta de 14,9 para 8,2 dias, sem mais eventos adversos (26 hospitais, 2023).</p><p><b>AAP 2020:</b> não recomenda uma escala em especial, e sim protocolo escrito e pontuação uniforme no serviço. Cuidado não farmacológico desde o nascimento para todos. Observar pelo menos 72 h na exposição crônica a opioide, 4 a 7 dias com buprenorfina e 5 a 7 dias com metadona.</p><p><b>Tratamento farmacológico (AAP 2020):</b> considerar na abstinência grave, junto com o cuidado não farmacológico. O exemplo dado é da escala MOTHER, uma modificação do Finnegan: &gt; 8 em duas avaliações ou &gt; 12 em uma. Não é um corte definido para a versão desta tela.</p>`},

{id:'rnclass',cat:'Neonatologia',name:'Classificação do RN',sub:'Idade gestacional, peso e adequação do RN',
 src:'Villar et al., Lancet 2014 e 2016 (INTERGROWTH-21st), tabelas do pacote gigs (LSHTM), OMS 2012, ACOG 2013',
 form:()=>`<fieldset><legend>IG ao nascer</legend><div class="form">${field('rcs','Semanas','')}${field('rcd','Dias','')}</div></fieldset><div class="form"><div class="full">${field('rcw','Peso ao nascer (g)','')}</div>${seg('rcsx',SEX)}</div>`,
 calc(){const w=num('rcs'),d=num('rcd')||0,p=num('rcw'),sx=segVal('rcsx');if(isNaN(w)||isNaN(p))return falta();
  if(d>6||d<0||d%1||w%1)return out('acc','','','','Semanas e dias inteiros (dias de 0 a 6).');
  const g=w*7+d,ig=g<196?'Pré-termo extremo':g<224?'Muito pré-termo':g<238?'Pré-termo moderado':g<259?'Pré-termo tardio':g<273?'Termo precoce':g<287?'Termo completo':g<294?'Termo tardio':'Pós-termo';
  const pc=p<1000?'Extremo baixo peso':p<1500?'Muito baixo peso':p<2500?'Baixo peso':p<4000?'Peso adequado':'Macrossomia';
  const i=g-168,rows=[['Idade gestacional',`${w}s ${d}d: ${ig}`],['Peso',`${p.toLocaleString('pt-BR')} g: ${pc}`]];
  if(i<0||i>132){rows.push(['Adequação','fora da faixa da curva (24s0d a 42s6d)']);return out('acc',ig,'','',pc+'.',rows)}
  const T=IGW[sx],a=T[0][i],b=T[1][i],ad=p<a?'PIG':p>b?'GIG':'AIG';
  rows.push(['P10 a P90 para a IG',`${a.toLocaleString('pt-BR')} a ${b.toLocaleString('pt-BR')} g`]);
  out(ad==='AIG'&&g>=259&&g<294?'ok':'warn',ad,'',{PIG:'Pequeno para a IG (&lt; P10)',AIG:'Adequado para a IG (P10 a P90)',GIG:'Grande para a IG (&gt; P90)'}[ad],`${ig}, ${pc.toLowerCase()}.`,rows)},
 how:()=>`${table(['IG','Classificação'],[['&lt; 28 s','Pré-termo extremo'],['28 a 31s6d','Muito pré-termo'],['32 a 33s6d','Pré-termo moderado'],['34 a 36s6d','Pré-termo tardio'],['37 a 38s6d','Termo precoce'],['39 a 40s6d','Termo completo'],['41 a 41s6d','Termo tardio'],['≥ 42 s','Pós-termo']])}
  ${table(['Peso','Classificação'],[['&lt; 1.000 g','Extremo baixo peso'],['&lt; 1.500 g','Muito baixo peso'],['&lt; 2.500 g','Baixo peso'],['≥ 4.000 g','Macrossomia']])}
  <p><b>Adequação:</b> PIG &lt; P10, AIG P10 a P90, GIG &gt; P90, pelo INTERGROWTH-21st por sexo. De 24 a 32s6d usa o padrão do muito pré-termo. De 33 a 42s6d, o padrão do RN.</p>`},

{id:'aldrete',cat:'Cirurgia',name:'Aldrete e Kroulik',sub:'Critério de alta da recuperação anestésica',
 src:'Aldrete, J Clin Anesth 1995',
 form:()=>`<div class="stack">
  ${sel('ad1','Atividade',[['2','Move os 4 membros ao comando'],['1','Move 2 membros ao comando'],['0','Não move os membros']])}
  ${sel('ad2','Respiração',[['2','Respira fundo e tosse'],['1','Dispneia ou respiração limitada'],['0','Apneia']])}
  ${sel('ad3',nt('Circulação','Variação da PA em relação ao valor pré-anestésico'),[['2','PA até 20% do valor pré-anestésico'],['1','PA 20 a 49% do valor pré-anestésico'],['0','PA ≥ 50% do valor pré-anestésico']])}
  ${sel('ad4','Consciência',[['2','Totalmente acordado'],['1','Desperta ao ser chamado'],['0','Não responde']])}
  ${sel('ad5','Saturação de O₂',[['2','&gt; 92% em ar ambiente'],['1','Precisa de O₂ para manter &gt; 90%'],['0','&lt; 90% mesmo com O₂']])}</div>`,
 calc(){const t=sumSel(['ad1','ad2','ad3','ad4','ad5']);out(t>=9?'ok':'warn',t,'/ 10',t>=9?'Atinge o critério (≥ 9)':'Abaixo do critério (&lt; 9)','Critério de alta da sala de recuperação: ≥ 9.')},
 how:()=>`<p>5 itens de 0 a 2. A versão de 1995 troca a cor da pele pela SpO₂.</p><p>O artigo de 1995 não traz o corte de 9. Ele vem do uso da escala desde 1970.</p>`},

{id:'prevent',cat:'Cardiologia',name:'PREVENT',sub:'Risco cardiovascular em 10 anos (SBC 2025)',
 src:'Khan et al., Circulation 2024 (equações PREVENT, modelo base), coeficientes conferidos no pacote preventr, Diretriz Brasileira de Dislipidemias SBC 2025',
 form:()=>`<p class="note">Adultos de 30 a 79 anos sem doença cardiovascular.</p><div class="form">${field('pva','Idade (anos)','')}${seg('pvsx',SEX)}${field('pvtc','Colesterol total (mg/dL)','')}${field('pvhd','HDL (mg/dL)','')}${field('pvsb','PAS (mmHg)','')}${field('pvim','IMC (kg/m²)','')}${field('pvtf','TFGe (mL/min/1,73 m²)','')}</div>
  <fieldset><legend>Presente</legend>${chk0('pvdm','Diabetes')}${chk0('pvtb','Tabagismo atual')}${chk0('pvah','Anti-hipertensivo em uso')}${chk0('pvst','Estatina em uso')}</fieldset>`,
 calc(){const a=num('pva'),tc=num('pvtc'),hd=num('pvhd'),sb=num('pvsb'),bm=num('pvim'),ef=num('pvtf'),sx=segVal('pvsx');
  if([a,tc,hd,sb,bm,ef].some(isNaN))return falta();
  const c=i=>$(i).checked?1:0,ag=(a-55)/10,nh=(tc-hd)*0.02586-3.5,hl=(hd*0.02586-1.3)/0.3,s1=(Math.min(sb,110)-110)/20,s2=(Math.max(sb,110)-130)/20,dm=c('pvdm'),sm=c('pvtb'),b1=(Math.min(bm,30)-25)/5,b2=(Math.max(bm,30)-30)/5,e1=(Math.min(ef,60)-60)/-15,e2=(Math.max(ef,60)-90)/-15,bp=c('pvah'),st=c('pvst');
  const x=[ag,nh,hl,s1,s2,dm,sm,b1,b2,e1,e2,bp,st,bp*s2,st*nh,ag*nh,ag*hl,ag*s2,ag*dm,ag*sm,ag*b2,ag*e1,1];
  const r=k=>{const l=PREV[sx][k].reduce((s,b,i)=>s+b*x[i],0);return 100*Math.exp(l)/(1+Math.exp(l))},asc=r('ascvd'),cvd=r('cvd'),hf=r('hf');
  const g=asc<5?['Baixo','ok']:asc<20?['Intermediário','warn']:['Alto','bad'];
  out(g[1],fmtCut(asc,[5,20]),'%','Risco '+g[0].toLowerCase()+' pelo escore','DCV aterosclerótica em 10 anos. A categoria final da diretriz considera também outras condições clínicas.',[['DCV total',fmt(cvd,1)+'%'],['DCV aterosclerótica',fmtCut(asc,[5,20])+'%'],['Insuficiência cardíaca',fmt(hf,1)+'%']])},
 how:()=>`${table(['DCV aterosclerótica em 10 anos','Categoria'],[['&lt; 5%','Baixo'],['5 a &lt; 20%','Intermediário'],['≥ 20%','Alto']])}<p><b>Agravante de risco (SBC 2025):</b> baixo passa a intermediário e intermediário passa a alto. LDL-c ≥ 190 mg/dL já é alto risco.</p><p>Modelo base, sem albuminúria, HbA1c ou índice social. Não usa raça.</p><p><b>SBC 2025:</b> o PREVENT substitui o Escore de Risco Global (Framingham) na estratificação.</p><p>Faixas válidas: CT 130 a 320, HDL 20 a 100, PAS 90 a 180, IMC 18,5 a 39,9, TFGe 15 a 140.</p>`},

{id:'crusade',cat:'Cardiologia',name:'CRUSADE',sub:'Risco de sangramento no IAM sem supra de ST',
 src:'Subherwal et al., Circulation 2009',
 form:()=>`<div class="form">${field('crh','Hematócrito basal (%)','')}${field('crc','ClCr Cockcroft-Gault (mL/min)','')}${field('crf','FC na admissão (bpm)','')}${field('crp','PAS na admissão (mmHg)','')}${seg('crsx',SEX)}</div>
  <fieldset><legend>Presente</legend>${chkw('cr1','Sinais de insuficiência cardíaca na admissão',7)}${chkw('cr2',nt('Doença vascular prévia','AVC ou doença arterial periférica'),6)}${chkw('cr3','Diabetes',6)}</fieldset>`,
 calc(){const h=num('crh'),c=num('crc'),f=num('crf'),p=num('crp');if([h,c,f,p].some(isNaN))return falta();
  const ph=h<31?9:h<34?7:h<37?3:h<40?2:0,pc=c<=15?39:c<=30?35:c<=60?28:c<=90?17:c<=120?7:0,pf=f<=70?0:f<=80?1:f<=90?3:f<=100?6:f<=110?8:f<=120?10:11,pp=p<=90?10:p<=100?8:p<=120?5:p<=180?1:p<=200?3:5;
  const s=ph+pc+pf+pp+(segVal('crsx')==='F'?8:0)+wsum(['cr1','cr2','cr3']);
  const g=s<=20?['Muito baixo','3,1%','ok']:s<=30?['Baixo','5,5%','ok']:s<=40?['Moderado','8,6%','warn']:s<=50?['Alto','11,9%','bad']:['Muito alto','19,5%','bad'];
  out(g[2],s,'pontos','Risco '+g[0].toLowerCase(),`Sangramento maior intra-hospitalar: ${g[1]}.`,[['Hematócrito',ph],['ClCr',pc],['FC',pf],['PAS',pp]])},
 how:()=>`<p><b>Hematócrito:</b> &lt; 31 = 9, 31 a 33,9 = 7, 34 a 36,9 = 3, 37 a 39,9 = 2, ≥ 40 = 0.</p><p><b>ClCr:</b> ≤ 15 = 39, até 30 = 35, até 60 = 28, até 90 = 17, até 120 = 7, &gt; 120 = 0.</p><p><b>FC:</b> ≤ 70 = 0, 71 a 80 = 1, 81 a 90 = 3, 91 a 100 = 6, 101 a 110 = 8, 111 a 120 = 10, ≥ 121 = 11.</p><p><b>PAS:</b> ≤ 90 = 10, 91 a 100 = 8, 101 a 120 = 5, 121 a 180 = 1, 181 a 200 = 3, ≥ 201 = 5.</p><p>Mulher = 8, sinais de IC = 7, doença vascular = 6, diabetes = 6.</p>${table(['Escore','Risco','Sangramento maior'],[['≤ 20','Muito baixo','3,1%'],['21 a 30','Baixo','5,5%'],['31 a 40','Moderado','8,6%'],['41 a 50','Alto','11,9%'],['&gt; 50','Muito alto','19,5%']])}
`},

{id:'peps4',cat:'Vascular',name:'4PEPS',sub:'Probabilidade clínica de TEP',
 src:'Roy et al., JAMA Cardiol 2021',
 form:()=>`<p class="note">Suspeita de TEP na emergência.</p><div class="stack">${sel('pp0','Idade',[['-2','&lt; 50 anos'],['-1','50 a 64 anos'],['0','≥ 65 anos']])}</div>
  <fieldset><legend>Presente</legend>${chkw('pp1','Doença respiratória crônica',-1)}${chkw('pp2','FC &lt; 80 bpm',-1)}${chkw('pp3','Dor torácica e dispneia aguda',1)}${chkw('pp4','Sexo masculino',2)}${chkw('pp5','Terapia hormonal com estrogênio',2)}${chkw('pp6','TEV prévio',2)}${chkw('pp7','Síncope',2)}${chkw('pp8',nt('Imobilidade nas últimas 4 semanas','Cirurgia, gesso em membro inferior ou acamado &gt; 3 dias por doença aguda'),2)}${chkw('pp9','SpO₂ &lt; 95%',3)}${chkw('pp10','Dor na panturrilha ou edema unilateral de membro inferior',3)}${chkw('pp11','TEP é o diagnóstico mais provável',5)}</fieldset>`,
 calc(){const t=+$('pp0').value+wsum(['pp1','pp2','pp3','pp4','pp5','pp6','pp7','pp8','pp9','pp10','pp11']);
  const g=t<0?['Muito baixa','&lt; 2%','ok']:t<=5?['Baixa','2 a 20%','ok']:t<=12?['Moderada','20 a 65%','warn']:['Alta','&gt; 65%','bad'];
  out(g[2],String(t).replace('-','−'),'pontos','Probabilidade '+g[0].toLowerCase(),`Probabilidade clínica de TEP: ${g[1]}.`)},
 how:()=>`${table(['4PEPS','Probabilidade','TEP'],[['&lt; 0','Muito baixa','&lt; 2%'],['0 a 5','Baixa','2 a 20%'],['6 a 12','Moderada','20 a 65%'],['≥ 13','Alta','&gt; 65%']])}<p>13 variáveis, pesos de −2 a +5.</p><p><b>Exclusão de TEP no estudo original:</b> muito baixa, sem exame. Baixa, D-dímero &lt; 1,0 µg/mL. Moderada, D-dímero &lt; 0,5 µg/mL ou &lt; idade × 0,01 µg/mL. Alta, exame de imagem.</p>`},

{id:'hama',cat:'Psiquiatria',name:'HAM-A',sub:'Gravidade da ansiedade',
 src:'Hamilton, Br J Med Psychol 1959, faixas: Matza et al., Int J Methods Psychiatr Res 2010',
 form:()=>{const O=[['0','Ausente'],['1','Leve'],['2','Moderado'],['3','Grave'],['4','Muito grave']];
  const I=[['Humor ansioso','Preocupação, espera do pior, apreensão, irritabilidade'],['Tensão','Sensação de tensão, fadiga, sobressalto, choro fácil, tremor, inquietação, não consegue relaxar'],['Medos','Do escuro, de estranhos, de ficar só, de animais, do trânsito, de multidões'],['Insônia','Dificuldade para dormir, sono interrompido ou insatisfatório, cansaço ao acordar, pesadelos'],['Intelectual','Dificuldade de concentração, memória ruim'],['Humor deprimido','Perda de interesse e de prazer, depressão, despertar precoce, variação ao longo do dia'],['Somático muscular','Dores e rigidez musculares, abalos, ranger de dentes, voz trêmula'],['Somático sensorial','Zumbido, visão turva, ondas de calor e frio, fraqueza, formigamento'],['Cardiovascular','Taquicardia, palpitação, dor no peito, sensação de desmaio, falha no batimento'],['Respiratório','Aperto no peito, sensação de sufocação, suspiros, dispneia'],['Gastrointestinal','Dificuldade para engolir, gases, dor, queimação, náusea, vômito, diarreia, constipação, perda de peso'],['Geniturinário','Urgência ou aumento da frequência urinária, alteração menstrual, perda da libido, disfunção sexual'],['Autonômico','Boca seca, rubor, palidez, sudorese, tontura, cefaleia tensional'],['Comportamento na entrevista','Inquietação, mãos agitadas, tremor, testa franzida, face tensa, suspiros, palidez']];
  return `<p class="note">Avaliação pelo entrevistador.</p><div class="stack">${I.map((x,k)=>sel('ha'+(k+1),nt(`${k+1}. ${x[0]}`,x[1]),O)).join('')}</div>`},
 calc(){const t=sumSel([...Array(14)].map((_,k)=>'ha'+(k+1)));const g=t<=7?['Sem ansiedade ou mínima','ok']:t<=14?['Ansiedade leve','ok']:t<=23?['Ansiedade moderada','warn']:['Ansiedade grave','bad'];out(g[1],t,'/ 56',g[0],'')},
 how:()=>`${table(['HAM-A','Gravidade'],[['0 a 7','Sem ou mínima'],['8 a 14','Leve'],['15 a 23','Moderada'],['≥ 24','Grave']])}<p>14 itens de 0 a 4. Faixas propostas para TAG, usar com cautela.</p><p>Na ficha de 1959, os sintomas somáticos muscular e sensorial eram 1 item só.</p>`},

{id:'hamd',cat:'Psiquiatria',name:'HAM-D',sub:'Gravidade da depressão',
 src:'Hamilton, J Neurol Neurosurg Psychiatry 1960, faixas: Zimmerman et al., J Affect Disord 2013',
 form:()=>{const I=[
  ['Humor depressivo',[['0','Ausente'],['1','Relata só se perguntado'],['2','Relata espontaneamente'],['3','Mostra sem falar: expressão, postura, voz, choro'],['4','Praticamente só expressa isso, verbal e não verbal']]],
  ['Culpa',[['0','Ausente'],['1','Autocrítica, acha que decepcionou os outros'],['2','Ideias de culpa, rumina erros passados'],['3','Acha que a doença é castigo, delírio de culpa'],['4','Vozes acusatórias ou alucinações ameaçadoras']]],
  ['Suicídio',[['0','Ausente'],['1','Acha que a vida não vale a pena'],['2','Deseja estar morto'],['3','Ideias ou gestos suicidas'],['4','Tentativa de suicídio']]],
  ['Insônia inicial',[['0','Sem dificuldade'],['1','Às vezes demora mais de 30 min para dormir'],['2','Dificuldade todas as noites']]],
  ['Insônia intermediária',[['0','Sem dificuldade'],['1','Inquieto durante a noite'],['2','Acorda e levanta à noite, exceto para urinar']]],
  ['Insônia tardia',[['0','Sem dificuldade'],['1','Acorda de madrugada e volta a dormir'],['2','Não volta a dormir se levantar']]],
  ['Trabalho e atividades',[['0','Sem dificuldade'],['1','Sente-se incapaz, cansado ou fraco nas atividades'],['2','Perda de interesse, apatia, indecisão'],['3','Menos tempo ou produtividade nas atividades'],['4','Parou de trabalhar pela doença atual']]],
  ['Retardo',[['0','Pensamento e fala normais'],['1','Leve lentidão na entrevista'],['2','Lentidão óbvia'],['3','Entrevista difícil'],['4','Estupor']]],
  ['Agitação',[['0','Nenhuma'],['1','Inquietação'],['2','Mexe nas mãos ou cabelos'],['3','Movimenta-se, não fica sentado'],['4','Torce as mãos, rói unhas, puxa cabelos, morde lábios']]],
  ['Ansiedade psíquica',[['0','Ausente'],['1','Tensão e irritabilidade'],['2','Preocupa-se com trivialidades'],['3','Apreensão evidente na face ou na fala'],['4','Expressa medos sem ser perguntado']]],
  ['Ansiedade somática',[['0','Ausente'],['1','Leve'],['2','Moderada'],['3','Grave'],['4','Incapacitante']],'Boca seca, gases, diarreia, cólica, palpitação, cefaleia, hiperventilação, sudorese'],
  ['Somático gastrointestinal',[['0','Nenhum'],['1','Perda de apetite, come sem insistência'],['2','Só come com insistência ou precisa de laxante ou remédio']]],
  ['Somático geral',[['0','Nenhum'],['1','Peso nos membros, dores, fadiga, perda de energia'],['2','Qualquer sintoma bem definido']]],
  ['Sintomas genitais',[['0','Ausentes'],['1','Leves'],['2','Intensos']],'Perda da libido, alteração menstrual'],
  ['Hipocondria',[['0','Ausente'],['1','Atenção aumentada ao corpo'],['2','Preocupação com a saúde'],['3','Queixas frequentes, pede ajuda'],['4','Delírio hipocondríaco']]],
  ['Perda de peso (pela história)',[['0','Sem perda'],['1','Provável perda pela doença atual'],['2','Perda definida']]],
  ['Crítica',[['0','Reconhece que está deprimido e doente'],['1','Reconhece, mas atribui a outra causa'],['2','Nega estar doente']]]];
  return `<p class="note">Avaliação pelo entrevistador, sobre a última semana.</p><div class="stack">${I.map((x,k)=>sel('hd_'+(k+1),x[2]?nt(`${k+1}. ${x[0]}`,x[2]):`${k+1}. ${x[0]}`,x[1])).join('')}</div>`},
 calc(){const t=sumSel([...Array(17)].map((_,k)=>'hd_'+(k+1)));const g=t<=7?['Sem depressão','ok']:t<=16?['Depressão leve','ok']:t<=23?['Depressão moderada','warn']:['Depressão grave','bad'];out(g[1],t,'/ 52',g[0],'')},
 how:()=>`${table(['HAM-D 17','Gravidade'],[['0 a 7','Sem depressão'],['8 a 16','Leve'],['17 a 23','Moderada'],['≥ 24','Grave']])}<p>Itens de 0 a 4 ou de 0 a 2. Total de 0 a 52.</p><p>Agitação: de 0 a 2 no artigo de 1960 e de 0 a 4 na versão em uso, a daqui.</p>`},
{id:'sgarbossa',cat:'Cardiologia',name:'Sgarbossa',sub:'Diagnóstico de IAM com BRE',
 src:'Sgarbossa et al., N Engl J Med 1996; critérios modificados: Alencar et al., Arq Bras Cardiol 2025',
 form:()=>`<p class="note">ECG com bloqueio de ramo esquerdo. Basta 1 derivação com o achado.</p>
  <fieldset><legend>Critérios</legend>${chkw('sg1',nt('Supra de ST ≥ 1 mm concordante','Na mesma direção do QRS'),5)}${chkw('sg2','Infra de ST ≥ 1 mm em V1, V2 ou V3',3)}${chkw('sg3',nt('Supra de ST ≥ 5 mm discordante','Na direção oposta à do QRS'),2)}</fieldset>`,
 calc(){const t=wsum(['sg1','sg2','sg3']);out(t>=3?'bad':'ok',t,'/ 10',t>=3?'Sgarbossa positivo':'Sgarbossa negativo',t>=3?'Escore ≥ 3: alta especificidade para IAM.':'Escore &lt; 3: não exclui IAM, a sensibilidade é baixa.')},
 how:()=>`${table(['Critério','Pontos'],[['Supra ≥ 1 mm concordante','5'],['Infra ≥ 1 mm em V1 a V3','3'],['Supra ≥ 5 mm discordante','2']])}<p><b>≥ 3:</b> alta especificidade para IAM no estudo original. Escore baixo não exclui.</p><p><b>Sgarbossa modificado:</b> basta 1 critério, sem pontos. O 3º item passa a ser supra discordante ≥ 1 mm e ≥ 25% da onda S que o antecede.</p><p>Metanálise brasileira de 2025: sensibilidade de 69% no modificado e 40% no original, com especificidade de 92% e 97%.</p>`},

{id:'quatrots',cat:'Vascular',name:'4Ts',sub:'Probabilidade de trombocitopenia por heparina',
 src:'Lo et al., J Thromb Haemost 2006; ASH 2018 (HIT); AATS 2026 (HIT na cirurgia cardíaca)',
 form:()=>`<p class="note">Cirurgia cardíaca: não usar nos 4 primeiros dias de pós-operatório nem em ECMO pós-cardiotomia (AATS 2026).</p><div class="stack">
  ${sel('ft1','Trombocitopenia',[['2','Queda &gt; 50% e nadir ≥ 20 mil'],['1','Queda de 30 a 50% ou nadir de 10 a 19 mil'],['0','Queda &lt; 30% ou nadir &lt; 10 mil']])}
  ${sel('ft2','Tempo da queda',[['2','Entre o 5º e o 10º dia, ou em ≤ 1 dia com heparina nos últimos 30 dias'],['1','Provável entre 5 e 10 dias, mas incerto, após o 10º dia, ou em ≤ 1 dia com heparina há 30 a 100 dias'],['0','Antes do 4º dia, sem heparina recente']])}
  ${sel('ft3','Trombose ou outra complicação',[['2','Trombose nova confirmada, necrose de pele no local da injeção ou reação sistêmica após bolus de heparina'],['1','Trombose progressiva ou recorrente, lesão de pele sem necrose ou trombose suspeita'],['0','Nenhuma']])}
  ${sel('ft4','Outra causa de plaquetopenia',[['2','Nenhuma aparente'],['1','Possível'],['0','Definida']])}</div>`,
 calc(){const t=sumSel(['ft1','ft2','ft3','ft4']);const g=t<=3?['Baixa','ok']:t<=5?['Intermediária','warn']:['Alta','bad'];out(g[1],t,'/ 8','Probabilidade '+g[0].toLowerCase(),t<=3?'Escore baixo tem alto valor preditivo negativo.':t>=6?'Suspender a heparina, iniciar outro anticoagulante em dose terapêutica e pedir imunoensaio (ASH 2018).':'Suspender a heparina, iniciar outro anticoagulante e pedir imunoensaio. Dose terapêutica, ou profilática se alto risco de sangramento e sem outra indicação de dose terapêutica (ASH 2018).')},
 how:()=>`${table(['4Ts','Probabilidade'],[['0 a 3','Baixa'],['4 a 5','Intermediária'],['6 a 8','Alta']])}<p>Plaquetas em mil/µL. Contar os dias a partir do início da heparina.</p><p><b>Cirurgia cardíaca (AATS 2026):</b></p><p>Nos 4 primeiros dias de pós-operatório, a queda de plaquetas é esperada e o 4Ts superestima a probabilidade.</p><p>Trombose nova nesses 4 dias, com heparina não fracionada nos 5 a 10 dias antes da cirurgia: pedir imunoensaio sem calcular o 4Ts.</p><p>Do 5º ao 30º dia, calcular com trombose nova, queda ≥ 30% após recuperação inicial, ou plaquetas &lt; 100 mil desde o início com nova queda ≥ 30%.</p><p>Probabilidade intermediária sem trombose: suspender a heparina e pedir imunoensaio. O início de outro anticoagulante pode esperar o resultado, ao contrário da ASH 2018.</p>`},

{id:'genebra',cat:'Vascular',name:'Genebra revisado',sub:'Probabilidade clínica de TEP',
 src:'Le Gal et al., Ann Intern Med 2006; AHA/ACC 2026 (TEP agudo)',
 form:()=>`<div class="stack">${sel('gb0','Frequência cardíaca',[['0','&lt; 75 bpm'],['3','75 a 94 bpm'],['5','≥ 95 bpm']])}</div>
  <fieldset><legend>Presente</legend>${chkw('gb1','Idade &gt; 65 anos',1)}${chkw('gb2','TVP ou TEP prévio',3)}${chkw('gb3','Cirurgia ou fratura no último mês',2)}${chkw('gb4','Câncer ativo',2)}${chkw('gb5','Dor unilateral em membro inferior',3)}${chkw('gb6','Hemoptise',2)}${chkw('gb7','Dor à palpação venosa profunda e edema unilateral',4)}</fieldset>`,
 calc(){const t=+$('gb0').value+wsum(['gb1','gb2','gb3','gb4','gb5','gb6','gb7']);const g=t<=3?['Baixa','ok','8%']:t<=10?['Intermediária','warn','28%']:['Alta','bad','74%'];
  out(g[1],t,'pontos','Probabilidade '+g[0].toLowerCase(),`Prevalência de TEP na validação: ${g[2]}. ${t<=3?'Aplicar o PERC. Se algum critério presente, D-dímero':t<=10?'D-dímero com YEARS ou corte por idade':'Exame de imagem, de preferência angio-TC'} (AHA/ACC 2026).`)},
 how:()=>`${table(['Genebra','Probabilidade','TEP'],[['0 a 3','Baixa','8%'],['4 a 10','Intermediária','28%'],['≥ 11','Alta','74%']])}<p><b>D-dímero (AHA/ACC 2026), só fora da probabilidade alta e sem anticoagulante:</b></p><p>YEARS: sinais de TVP, hemoptise, TEP como diagnóstico mais provável.</p><p>Nenhum dos 3: exclui TEP com D-dímero &lt; 1.000 ng/mL.</p><p>1 ou mais: exclui com &lt; 500 ng/mL ou abaixo de idade × 10 ng/mL.</p><p>Acima do corte: exame de imagem.</p>`},

{id:'cisne',cat:'Oncologia',name:'CISNE',sub:'Complicação na neutropenia febril aparentemente estável',
 src:'Carmona-Bayonas et al., J Clin Oncol 2015; Jiménez Fonseca et al., Br J Cancer 2016 (definições); ASCO/IDSA 2018',
 form:()=>`<p class="note">Tumor sólido, neutropenia febril sem disfunção orgânica, sinais vitais alterados ou infecção grave.</p><fieldset><legend>Critérios</legend>${chkw('cs1','ECOG ≥ 2',2)}${chkw('cs2',nt('Hiperglicemia de estresse','Glicose ≥ 121 mg/dL, ou ≥ 250 mg/dL no diabético ou em uso de corticoide'),2)}${chkw('cs3','DPOC',1)}${chkw('cs4','Doença cardiovascular crônica',1)}${chkw('cs5','Mucosite grau ≥ 2 (NCI)',1)}${chkw('cs6','Monócitos &lt; 200/µL',1)}</fieldset>`,
 calc(){const t=wsum(['cs1','cs2','cs3','cs4','cs5','cs6']);const g=t===0?['Baixo risco','ok','Complicações graves em 1,1%. Candidato a tratamento ambulatorial se MASCC ≥ 21 (ASCO/IDSA 2018).']:t<=2?['Risco intermediário','warn','Complicações graves em cerca de 6%. Candidato a tratamento ambulatorial se MASCC ≥ 21 (ASCO/IDSA 2018).']:['Alto risco','bad','Complicações graves em 32 a 36%. Internar (ASCO/IDSA 2018).'];out(g[1],t,'/ 8',g[0],g[2])},
 how:()=>`${table(['CISNE','Risco','Complicações graves'],[['0','Baixo','1,1%'],['1 a 2','Intermediário','6,1 a 6,2%'],['≥ 3','Alto','32,5 a 36%']])}<p><b>ASCO/IDSA 2018:</b> usar o CISNE como complemento, em tumor sólido com quimioterapia de intensidade leve a moderada e paciente estável. Confirmar suporte em casa e observar pelo menos 4 h antes da alta.</p>`},

{id:'ecog',cat:'Oncologia',name:'ECOG',sub:'Capacidade funcional no câncer',
 src:'Oken et al., Am J Clin Oncol 1982',
 form:()=>radios('ec','Estado funcional',[['0','Totalmente ativo, sem restrição','0'],['1','Restrito para esforço intenso, faz trabalho leve ou sentado','1'],['2','Cuida de si, não consegue trabalhar. Fora da cama mais da metade do dia','2'],['3','Autocuidado limitado. Na cama ou cadeira mais da metade do dia','3'],['4','Totalmente incapaz. Restrito à cama ou cadeira','4'],['5','Morto','5']]),
 calc(){const v=+document.querySelector('input[name="ec"]:checked').value;out(v<=1?'ok':v<=2?'warn':'bad',v,'','ECOG '+v,['Totalmente ativo.','Restrito apenas para esforço intenso.','Ambulatorial, incapaz de trabalhar.','Autocuidado limitado.','Totalmente dependente.','Óbito.'][v])},
 how:()=>`<p>Escala de 0 a 5 do Eastern Cooperative Oncology Group. Também chamada de Zubrod ou OMS.</p>`},

{id:'karnofsky',cat:'Oncologia',name:'Karnofsky',sub:'Capacidade funcional no câncer (0 a 100%)',
 src:'Karnofsky et al., Cancer 1948, Karnofsky & Burchenal 1949',
 form:()=>`<div class="stack">${sel('kps','Desempenho',[['100','Normal, sem queixas, sem sinais de doença'],['90','Atividade normal, sinais ou sintomas mínimos'],['80','Atividade normal com esforço, alguns sintomas'],['70','Cuida de si, não consegue atividade normal ou trabalhar'],['60','Precisa de ajuda ocasional, cuida da maior parte das necessidades'],['50','Precisa de ajuda considerável e de cuidados médicos frequentes'],['40','Incapacitado, precisa de cuidados especiais'],['30','Muito incapacitado, internação indicada, sem risco de morte iminente'],['20','Muito doente, internação e suporte ativo necessários'],['10','Moribundo'],['0','Morto']])}</div>`,
 calc(){const v=+$('kps').value;const g=v>=80?['Atividade normal, sem cuidado especial','ok']:v>=50?['Não trabalha, vive em casa com ajuda variável','warn']:['Não cuida de si','bad'];out(g[1],v,'%','KPS '+v,g[0]+'.')},
 how:()=>`${table(['KPS','Faixa'],[['80 a 100','Atividade normal'],['50 a 70','Incapaz de trabalhar, vive em casa'],['0 a 40','Incapaz de cuidar de si']])}`},

{id:'gds15',cat:'Geriatria',name:'GDS-15',sub:'Rastreio de depressão no idoso',
 src:'Sheikh & Yesavage 1986, versão brasileira Almeida & Almeida, Arq Neuropsiquiatr 1999, corte de Paradela et al., Rev Saúde Pública 2005',
 form:()=>{const Q=[['Você está basicamente satisfeito com sua vida?',0],['Você deixou muitos de seus interesses e atividades?',1],['Você sente que sua vida está vazia?',1],['Você se aborrece com frequência?',1],['Você se sente de bom humor a maior parte do tempo?',0],['Você tem medo que algum mal vá lhe acontecer?',1],['Você se sente feliz a maior parte do tempo?',0],['Você sente que sua situação não tem saída?',1],['Você prefere ficar em casa a sair e fazer coisas novas?',1],['Você se sente com mais problemas de memória do que a maioria?',1],['Você acha maravilhoso estar vivo?',0],['Você se sente um inútil nas atuais circunstâncias?',1],['Você se sente cheio de energia?',0],['Você acha que sua situação é sem esperanças?',1],['Você sente que a maioria das pessoas está melhor que você?',1]];
  return `<p class="note">Pergunte como a pessoa se sentiu na última semana.</p><div class="stack">${Q.map((q,k)=>sel('gq'+(k+1),`${k+1}. ${q[0]}`,q[1]?[['1','Sim'],['0','Não']]:[['0','Sim'],['1','Não']])).join('')}</div>`},
 calc(){const t=sumSel([...Array(15)].map((_,k)=>'gq'+(k+1)));out(t>=6?'bad':'ok',t,'/ 15',t>=6?'Sugere depressão':'Abaixo do corte','Corte 5/6: ≥ 6 sugere depressão.')},
 how:()=>`<p>1 ponto por resposta que indica depressão. Corte 5/6 na validação brasileira.</p><p>Rastreio. O diagnóstico é clínico.</p>`},

{id:'epds',cat:'Obstetrícia',name:'Edimburgo (EPDS)',sub:'Rastreio de depressão pós-parto',
 src:'Cox et al., Br J Psychiatry 1987, versão brasileira Santos, Martins & Pasquali, corte: Santos et al., Cad Saúde Pública 2007',
 form:()=>{const R=[0,0,1,0,1,1,1,1,1,1],Q=[
  ['Eu tenho sido capaz de rir e achar graça das coisas',['Como eu sempre fiz','Não tanto quanto antes','Sem dúvida, menos que antes','De jeito nenhum']],
  ['Eu sinto prazer quando penso no que está por acontecer em meu dia a dia',['Como sempre senti','Talvez, menos que antes','Com certeza menos','De jeito nenhum']],
  ['Eu tenho me culpado sem necessidade quando as coisas saem erradas',['Sim, na maioria das vezes','Sim, algumas vezes','Não muitas vezes','Não, nenhuma vez']],
  ['Eu tenho me sentido ansiosa ou preocupada sem uma boa razão',['Não, de maneira alguma','Pouquíssimas vezes','Sim, algumas vezes','Sim, muitas vezes']],
  ['Eu tenho me sentido assustada ou em pânico sem um bom motivo',['Sim, muitas vezes','Sim, algumas vezes','Não muitas vezes','Não, nenhuma vez']],
  ['Eu tenho me sentido esmagada pelas tarefas e acontecimentos do meu dia a dia',['Sim. Na maioria das vezes eu não consigo lidar bem com eles','Sim. Algumas vezes não consigo lidar bem como antes','Não. Na maioria das vezes consigo lidar bem com eles','Não. Eu consigo lidar com eles tão bem quanto antes']],
  ['Eu tenho me sentido tão infeliz que eu tenho tido dificuldade de dormir',['Sim, na maioria das vezes','Sim, algumas vezes','Não muitas vezes','Não, nenhuma vez']],
  ['Eu tenho me sentido triste ou arrasada',['Sim, na maioria das vezes','Sim, muitas vezes','Não muitas vezes','Não, de jeito nenhum']],
  ['Eu tenho me sentido tão infeliz que eu tenho chorado',['Sim, quase todo o tempo','Sim, muitas vezes','De vez em quando','Não, nenhuma vez']],
  ['A ideia de fazer mal a mim mesma passou por minha cabeça',['Sim, muitas vezes, ultimamente','Algumas vezes nos últimos dias','Pouquíssimas vezes, ultimamente','Nenhuma vez']]];
  return `<p class="note">Autoaplicada. Sobre os últimos 7 dias.</p><div class="stack">${Q.map((q,k)=>sel('ep'+(k+1),`${k+1}. ${q[0]}`,q[1].map((o,j)=>[String(R[k]?3-j:j),o]))).join('')}</div>`},
 calc(){const t=sumSel([...Array(10)].map((_,k)=>'ep'+(k+1))),i10=+$('ep10').value;
  out(t>=10||i10>0?'bad':'ok',t,'/ 30',t>=10?'Rastreio positivo':i10>0?'Item 10 positivo':'Rastreio negativo',(t>=11?'Escore ≥ 11: corte brasileiro para casos moderados e graves.':t>=10?'Escore ≥ 10: corte brasileiro para rastreio.':'Escore abaixo de 10.')+(i10>0?' Item 10 positivo: ideia de autoagressão relatada.':''))},
 how:()=>`<p>10 itens de 0 a 3. Total de 0 a 30.</p><p><b>Brasil (Pelotas, 2007):</b> ≥ 10 para rastreio, ≥ 11 para casos moderados e graves. O estudo original usou 12/13.</p><p>Qualquer pontuação no item 10 merece atenção, mesmo com total baixo.</p>`},

{id:'rox',cat:'Terapia intensiva',name:'Índice ROX',sub:'Risco de falha do cateter nasal de alto fluxo',
 src:'Roca et al., Am J Respir Crit Care Med 2019; ESICM 2023',
 form:()=>`<div class="form">${field('rxs','SpO₂ (%)','')}${field('rxf','FiO₂ (%)','')}${field('rxr','FR (irpm)','')}</div><div class="stack">${sel('rxt','Tempo de alto fluxo',[['2','2 horas'],['6','6 horas'],['12','12 horas']],0,0,1)}</div>`,
 calc(){const s=num('rxs'),f=num('rxf'),r=num('rxr');if([s,f,r].some(isNaN))return falta();
  const x=r9(s/(f/100)/r),h=$('rxt').value,lo={2:2.85,6:3.47,12:3.85}[h];
  const g=x>=4.88?['Menor risco de intubação','ok']:x<lo?['Maior risco de falha do alto fluxo','bad']:['Zona intermediária','warn'];
  out(g[1],fmtCut(x,[lo,4.88],0,2),'',g[0],`Às ${h} h: ≥ 4,88 menor risco, &lt; ${fmt(lo,2)} maior risco de falha.`)},
 how:()=>`<p><code>ROX = (SpO₂ ÷ FiO₂) ÷ FR</code>, FiO₂ em fração.</p>${table(['Tempo','Maior risco de falha','Menor risco'],[['2 h','&lt; 2,85','≥ 4,88'],['6 h','&lt; 3,47','≥ 4,88'],['12 h','&lt; 3,85','≥ 4,88']])}<p>Validado em pneumonia com insuficiência respiratória hipoxêmica.</p><p><b>ESICM 2023:</b> ainda não está claro se o ROX deve definir a falha do cateter nasal de alto fluxo.</p>`},

{id:'gcsped',cat:'Pediatria',name:'Glasgow pediátrico',sub:'Nível de consciência no lactente',
 src:'James, Anas & Perkin 1985, Morray et al., Crit Care Med 1984; ATLS 11ª ed. (Tabela 11-5); SBP, Guia Prático de TCE 2017',
 form:()=>`<p class="note">Criança que já fala: usar a escala de Glasgow padrão.</p><div class="stack">
  ${radios('po','Abertura ocular',[['4','Espontânea'],['3','Ao estímulo'],['2','Só à dor'],['1','Ausente']])}
  ${radios('pv','Resposta verbal',[['5','Balbucia ou murmura'],['4','Choro irritado'],['3','Chora à dor'],['2','Geme à dor'],['1','Ausente']])}
  ${radios('pm','Resposta motora',[['6','Movimento espontâneo e com propósito'],['5','Retira ao toque'],['4','Retira à dor'],['3','Flexão anormal (decorticação)'],['2','Extensão (descerebração)'],['1','Ausente']])}</div>`,
 calc(){const v=n=>+document.querySelector(`input[name="${n}"]:checked`).value,O=v('po'),V=v('pv'),M=v('pm'),t=O+V+M,g=t>=13?['Leve','ok']:t>=9?['Moderado','warn']:['Grave','bad'];
  out(g[1],t,'/ 15','TCE '+g[0].toLowerCase(),`O${O} V${V} M${M}`)},
 how:()=>`${table(['Glasgow','Gravidade no TCE'],[['13 a 15','Leve'],['9 a 12','Moderado'],['3 a 8','Grave']])}<p>Na criança intubada ou que não fala, a resposta motora é o componente mais importante.</p><p>Faixas de gravidade do ATLS 11ª ed. O guia da SBP de 2017 usa leve ≥ 14 e grave ≤ 8.</p><p><b>ATLS 11ª ed.</b> (Tabela 11-5), menores de 4 anos, só a resposta verbal muda:</p>${table(['Resposta verbal','V'],[['Palavras apropriadas ou sorriso social, fixa e segue','5'],['Chora, mas consola','4'],['Persistentemente irritável','3'],['Inquieto, agitado','2'],['Nenhuma','1']])}`},
{id:'ictsbp',cat:'Neonatologia',name:'Icterícia (SBP 2021)',sub:'Indicação de fototerapia e exsanguineotransfusão (SBP)',
 src:'SBP, Manual de Orientação nº 10, Hiperbilirrubinemia indireta no período neonatal, 2021 (Tabela 9, baseada na AAP 2004; Tabela 10, baseada em Maisels et al., J Perinatol 2012)',
 form:()=>`<div class="full"><label>Idade gestacional ao nascer</label><div class="seg" id="icgrp"><button type="button" data-v="p" aria-pressed="false">&lt; 35 s</button><button type="button" data-v="t" aria-pressed="false">35 a 37s6d</button><button type="button" data-v="a" aria-pressed="false">≥ 38 s</button></div></div>
  <div class="form">${field('icb','Bilirrubina total (mg/dL)','')}<div id="icw35" hidden>${field('ich','Idade (horas de vida)','')}</div><div id="icwp" hidden>${field('icc','IG corrigida (semanas)','')}</div></div>
  <div id="icwf" hidden><fieldset><legend>Fatores de risco</legend><p class="note">Qualquer um baixa o limite de fototerapia em 2 mg/dL.</p>${['Doença hemolítica (Rh, ABO, outros antígenos)','Deficiência de G6PD','Asfixia','Letargia','Instabilidade térmica','Sepse','Acidose','Albumina &lt; 3 g/dL'].map((l,i)=>chk0('icr'+i,l)).join('')}</fieldset></div>`,
 sync(){const g=segVal('icgrp');$('icw35').hidden=$('icwf').hidden=!(g==='t'||g==='a');$('icwp').hidden=g!=='p'},
 calc(){const g=segVal('icgrp'),b=num('icb');
  if(g==='p'){const c=num('icc');if([b,c].some(isNaN))return falta();
   const T=[[28,'&lt; 28 s',5,6,11,14],[30,'28 a 29s6d',6,8,12,14],[32,'30 a 31s6d',8,10,13,16],[34,'32 a 33s6d',10,12,15,18],[35,'34 a 34s6d',10,12,17,19]],r=T.find(x=>c<x[0]);
   if(!r)return out('acc','','','','IG corrigida ≥ 35 semanas: use a tabela de 35 semanas ou mais.');
   const st=b>=r[4]?['Na faixa de exsanguineotransfusão ou acima','bad']:b>=r[2]?['Na faixa de fototerapia ou acima','warn']:['Abaixo da faixa de fototerapia','ok'];
   return out(st[1],b.toLocaleString('pt-BR',{maximumFractionDigits:2}),'mg/dL',st[0],`IG corrigida ${r[1]}.`,[['Fototerapia',`${r[2]} a ${r[3]} mg/dL`],['Exsanguineotransfusão',`${r[4]} a ${r[5]} mg/dL`]])}
  const h=num('ich');if([b,h].some(isNaN))return falta();
  const R=[[24,'24 h',8,10,15,18],[36,'36 h',9.5,11.5,16,20],[48,'48 h',11,13,17,21],[72,'72 h',13,15,18,22],[96,'96 h',14,16,20,23],[120,'5 a 7 dias',15,17,21,24]],k=g==='a'?1:0,rf=[...Array(8)].some((_,i)=>$('icr'+i).checked);
  if(h<24)return out('acc','','','Antes de 24 h','A tabela da SBP começa em 24 horas de vida.');
  if(h>168)return out('acc','','','Depois de 7 dias','A tabela da SBP vai até 7 dias de vida.');
  const ex=R.find(x=>x[0]===h),i=R.findIndex(x=>x[0]>h),rows=h>=120?[R[5]]:ex?[ex]:[R[i-1],R[i]];
  const L=rows.map(r=>({lab:r[1],f:r[2+k]-(rf?2:0),x:r[4+k]}));const fmin=Math.min(...L.map(l=>l.f)),fmax=Math.max(...L.map(l=>l.f)),xmin=Math.min(...L.map(l=>l.x)),xmax=Math.max(...L.map(l=>l.x));
  const st=b>=xmax?['No limite de exsanguineotransfusão ou acima','bad']:b>=xmin?['Entre os limites de exsanguineotransfusão das duas horas','bad']:b>=fmax?['No limite de fototerapia ou acima','warn']:b>=fmin?['Entre os limites de fototerapia das duas horas','warn']:['Abaixo do limite de fototerapia','ok'];
  const n=v=>v.toLocaleString('pt-BR',{maximumFractionDigits:2});
  out(st[1],n(b),'mg/dL',st[0],(rows.length>1?`Entre as linhas de ${rows[0][1]} e ${rows[1][1]} da tabela.`:`Linha de ${rows[0][1]} da tabela.`)+(rf?' Limite de fototerapia já reduzido em 2 mg/dL.':'')+(b>=xmax+5?' Bilirrubina 5 mg/dL ou mais acima do limite: exsanguineotransfusão imediata.':''),L.flatMap(l=>[[`Fototerapia, ${l.lab}`,n(l.f)+' mg/dL'],[`Exsanguineotransfusão, ${l.lab}`,n(l.x)+' mg/dL']]))},
 how:()=>`<p><b>35 semanas ou mais</b> (Tabela 9), bilirrubina total em mg/dL:</p>${table(['Idade','Foto 35 a 37s6d','Foto ≥ 38 s','Exsang. 35 a 37s6d','Exsang. ≥ 38 s'],[['24 h','8','10','15','18'],['36 h','9,5','11,5','16','20'],['48 h','11','13','17','21'],['72 h','13','15','18','22'],['96 h','14','16','20','23'],['5 a 7 dias','15','17','21','24']])}
  <p>Com fator de risco, o limite de fototerapia cai 2 mg/dL. Entre duas horas da tabela, valem as duas linhas, sem interpolação.</p><p>Exsanguineotransfusão imediata se houver sinais de encefalopatia bilirrubínica ou bilirrubina 5 mg/dL acima do limite.</p>
  <p><b>AAP 2022:</b> limites mais altos, hora a hora. Veja Icterícia (AAP 2022).</p>
  <p><b>Menos de 35 semanas</b> (Tabela 10), por IG corrigida:</p>${table(['IG corrigida','Fototerapia','Exsang.'],[['&lt; 28 s','5 a 6','11 a 14'],['28 a 29s6d','6 a 8','12 a 14'],['30 a 31s6d','8 a 10','13 a 16'],['32 a 33s6d','10 a 12','15 a 18'],['34 a 34s6d','10 a 12','17 a 19']])}<p>Usar o valor inferior da faixa se houver doença hemolítica, deficiência de G6PD, albumina &lt; 2,5 g/dL, aumento rápido da bilirrubina ou instabilidade clínica (pH &lt; 7,15, ventilação mecânica, sepse ou meningite, apneia ou bradicardia com ventilação ou drogas vasoativas nas 24 h anteriores).</p><p>Exsanguineotransfusão se a bilirrubina continua subindo apesar da fototerapia de alta intensidade, se houver sinais de encefalopatia bilirrubínica ou se a bilirrubina estiver 5 mg/dL acima da faixa.</p>`},
{id:'ictaap',cat:'Neonatologia',name:'Icterícia (AAP 2022)',sub:'Indicação de fototerapia e exsanguineotransfusão (AAP)',
 src:'Kemper et al., Pediatrics 2022 (AAP), Supplemental Tables 1 a 4, valores hora a hora',
 form:()=>`<div class="stack">${sel('iag','Idade gestacional ao nascer',[['_35','35 semanas'],['_36','36 semanas'],['_37','37 semanas'],['_38','38 semanas'],['_39','39 semanas'],['_40','40 semanas ou mais']])}</div>
  <div class="form">${field('iab','Bilirrubina total (mg/dL)','')}${field('iah','Idade (horas de vida)','')}</div>
  <fieldset><legend>Risco de neurotoxicidade</legend><p class="note">Além da idade gestacional, que já entra pela tabela.</p>${['Albumina &lt; 3,0 g/dL','Doença hemolítica isoimune (Coombs direto positivo)','Deficiência de G6PD','Outra doença hemolítica','Sepse','Instabilidade clínica importante nas últimas 24 h'].map((l,i)=>chk0('iar'+i,l)).join('')}</fieldset>`,
 calc(){const g=$('iag').value.slice(1),b=num('iab'),h=Math.floor(num('iah'));if([b,h].some(isNaN))return falta();
  if(h<1)return out('acc','','','','As tabelas da AAP começam na 1ª hora de vida.');
  const rf=[...Array(6)].some((_,i)=>$('iar'+i).checked),G=String(Math.min(+g,38)),at=(a,x)=>a[Math.min(x,a.length)-1]/10;
  const p=at(rf?AAPB.p1[G]:AAPB.p0[g],h),x=at(rf?AAPB.x1[G]:AAPB.x0[G],h),n=v=>v.toLocaleString('pt-BR',{maximumFractionDigits:2});
  const st=b>=x?['No limite de exsanguineotransfusão ou acima','bad']:b>=r9(x-2)?['Até 2 mg/dL abaixo do limite de exsanguineotransfusão','bad']:b>=p?['No limite de fototerapia ou acima','warn']:['Abaixo do limite de fototerapia','ok'];
  out(st[1],n(b),'mg/dL',st[0],`${h} h de vida, ${rf?'com':'sem'} fator de risco de neurotoxicidade.${h>359?' Depois de 14 dias, vale o último valor da tabela.':''}`,[['Limite de fototerapia',n(p)+' mg/dL'],['Distância até a fototerapia',b===p?'no limite':b<p?n(p-b)+' mg/dL abaixo':n(b-p)+' mg/dL acima'],['Limite de exsanguineotransfusão',n(x)+' mg/dL']])},
 how:()=>`<p>Valores das Supplemental Tables 1 a 4 da diretriz, para cada hora de vida e cada semana de idade gestacional, sem e com fator de risco de neurotoxicidade.</p>
  <p><b>Fatores de risco de neurotoxicidade:</b> idade gestacional &lt; 38 semanas, albumina &lt; 3,0 g/dL, doença hemolítica isoimune, deficiência de G6PD ou outra hemólise, sepse e instabilidade clínica importante nas últimas 24 h.</p>
  <p><b>Escalonamento de cuidado:</b> bilirrubina a até 2 mg/dL do limite de exsanguineotransfusão.</p>
  <p>Usar a bilirrubina total, sem subtrair a direta. Os limites são baseados em opinião de especialistas.</p>
  <p><b>Brasil:</b> a SBP 2021 usa limites mais baixos, baseados na AAP 2004. Veja Icterícia (SBP 2021).</p>`},
{id:'asg',cat:'Nutrição',name:'Avaliação Subjetiva Global (ASG)',sub:'Estado nutricional pela história e pelo exame físico',
 src:'Detsky et al., JPEN 1987; versão em português: Barbosa-Silva & Barros, Arq Gastroenterol 2002 (Figura 1)',
 form:()=>{const G=[['_0','0 (normal)'],['_1','1+ (leve)'],['_2','2+ (moderada)'],['_3','3+ (grave)']];
  return `<p class="sec">1. Alteração no peso</p><div class="form">${field('asgw0','Peso há 6 meses (kg) [opcional]','')}${field('asgw1','Peso atual (kg) [opcional]','')}</div>${sel('asgw2','Nas últimas 2 semanas',[['_a','Aumento'],['_s','Sem alteração'],['_d','Diminuição']])}
  <p class="sec">2. Ingestão alimentar</p>${sel('asgi','Ingestão',[['_s','Sem alteração'],['_a','Alterada']])}<div id="asgiw" hidden><div class="stack gap16"><div class="form">${field('asgid','Duração (semanas)','')}</div>${sel('asgit','Tipo',[['_1','Dieta sólida subótima'],['_2','Dieta líquida completa'],['_3','Líquidos hipocalóricos'],['_4','Inanição']])}</div></div>
  <p class="sec">3. Sintomas gastrointestinais</p><fieldset><legend>Presentes</legend><p class="note">Por mais de 2 semanas.</p>${['Náusea','Vômitos','Diarreia','Anorexia'].map((t,i)=>chk0('asgs'+i,t)).join('')}</fieldset>
  <p class="sec">4. Capacidade funcional</p>${sel('asgf','Capacidade',[['_s','Sem disfunção (capacidade completa)'],['_d','Com disfunção']])}<div id="asgfw" hidden><div class="stack gap16"><div class="form">${field('asgfd','Duração (semanas)','')}</div>${sel('asgft','Tipo',[['_1','Trabalho subótimo'],['_2','Ambulatório'],['_3','Acamado']])}</div></div>
  <p class="sec">5. Doença e demanda metabólica</p>${sel('asgm','Demanda metabólica (estresse)',[['_0','Sem estresse'],['_1','Estresse baixo'],['_2','Estresse moderado'],['_3','Estresse elevado']])}
  <p class="sec">6. Exame físico</p><p class="note">Gordura subcutânea: tríceps e tórax. Músculo: quadríceps e deltoide.</p>${[['asge0','Perda de gordura subcutânea'],['asge1','Perda muscular'],['asge2','Edema de tornozelo'],['asge3','Edema sacral'],['asge4','Ascite']].map(([i,t])=>sel(i,t,G)).join('')}
  <p class="sec">7. Classificação</p>${sel('asgc','Julgamento do avaliador',[['_A','A: bem nutrido'],['_B','B: moderadamente desnutrido ou com suspeita de desnutrição'],['_C','C: gravemente desnutrido']])}`},
 sync(){$('asgiw').hidden=$('asgi').value!=='_a';$('asgfw').hidden=$('asgf').value!=='_d'},
 calc(){const c=$('asgc').value.slice(1),w0=num('asgw0'),w1=num('asgw1'),rows=[];
  if(!isNaN(w0)&&!isNaN(w1)){const p=(w0-w1)/w0*100;rows.push(['Variação do peso em 6 meses',(p>=0?'Perda de ':'Ganho de ')+fmt(Math.abs(p),1)+'%'])}
  const sx=['Náusea','Vômitos','Diarreia','Anorexia'].filter((_,i)=>$('asgs'+i).checked);rows.push(['Sintomas gastrointestinais',sx.length?sx.join(', '):'Nenhum']);
  const g=c==='A'?['ok','Bem nutrido']:c==='B'?['warn','Moderadamente desnutrido ou com suspeita']:['bad','Gravemente desnutrido'];
  out(g[0],c,'ASG',g[1],'Classificação feita pelo avaliador, a partir da história e do exame físico.',rows)},
 how:()=>`<p>A ASG não tem pontuação: o avaliador classifica em A, B ou C pelo conjunto da história e do exame físico.</p><p>Exame físico: 0 = normal, 1+ = leve, 2+ = moderada, 3+ = grave.</p><p>Não acrescentar uma categoria intermediária (desnutrição leve), que não existe no método original e pode mudar o desempenho.</p>`},
{id:'tmb',cat:'Antropometria',name:'Taxa metabólica basal',sub:'Gasto energético de repouso',
 src:'Mifflin et al., Am J Clin Nutr 1990, Roza & Shizgal, Am J Clin Nutr 1984 (Harris-Benedict revisada)',
 form:()=>`<div class="form">${field('tmw','Peso (kg)','')}${field('tmh','Altura (cm)','')}${field('tma','Idade (anos)','')}${seg('tmsx',SEX)}</div>`,
 calc(){const w=num('tmw'),h=num('tmh'),a=num('tma'),m=segVal('tmsx')==='M';if([w,h,a].some(isNaN))return falta();
  const mf=10*w+6.25*h-5*a+(m?5:-161),hb=m?88.362+13.397*w+4.799*h-5.677*a:447.593+9.247*w+3.098*h-4.330*a,k=v=>Math.round(v).toLocaleString('pt-BR');
  out('acc',k(mf),'kcal/dia','Mifflin-St Jeor','Gasto energético de repouso estimado, sem atividade física.',[['Mifflin-St Jeor',k(mf)+' kcal/dia'],['Harris-Benedict revisada',k(hb)+' kcal/dia']])},
 how:()=>`<p><b>Mifflin-St Jeor:</b> <code>10 × peso + 6,25 × altura − 5 × idade + 5</code> (homem) ou <code>− 161</code> (mulher).</p><p><b>Harris-Benedict revisada:</b> homem <code>88,362 + 13,397 × peso + 4,799 × altura − 5,677 × idade</code>. Mulher <code>447,593 + 9,247 × peso + 3,098 × altura − 4,330 × idade</code>.</p><p>Mifflin derivada em adultos de 19 a 78 anos, com peso normal e obesidade.</p>`},
{id:'gasa',cat:'Hepatologia',name:'GASA',sub:'Gradiente de albumina soro-ascite',
 src:'Runyon et al., Ann Intern Med 1992; diretriz BSG/BASL de ascite na cirrose, Aithal et al., Gut 2021; KASL 2026 (ascite)',
 form:()=>`<div class="form">${field('gsa1','Albumina sérica (g/dL)','')}${field('gsa2','Albumina do líquido ascítico (g/dL)','')}${field('gsa3','Proteína total do líquido ascítico (g/dL) [opcional]','')}</div>`,
 calc(){const s=num('gsa1'),a=num('gsa2'),p=num('gsa3');
  if(isNaN(s)||isNaN(a))return falta();
  const g=Math.round((s-a)*1e6)/1e6,hp=g>=1.1,n=[hp?'Sugere hipertensão portal: cirrose, insuficiência cardíaca, trombose de veia porta, hipotireoidismo':'Afasta hipertensão portal: carcinomatose peritoneal, tuberculose peritoneal, pancreatite, perfuração de víscera, síndrome nefrótica'];
  if(!isNaN(p)&&hp)n.push(p>=2.5?'Proteína do líquido ≥ 2,5 g/dL: sugere doença cardíaca ou Budd-Chiari inicial (KASL 2026)':'Proteína do líquido &lt; 2,5 g/dL: mais compatível com cirrose (KASL 2026)');
  if(!isNaN(p)&&p<1.5)n.push('Proteína do líquido &lt; 1,5 g/dL: fator de risco para peritonite bacteriana espontânea');
  out(hp?'warn':'acc',fmtCut(g,[1.1]),'g/dL',hp?'GASA ≥ 1,1':'GASA &lt; 1,1',n)},
 how:()=>`<p><code>GASA = albumina sérica − albumina do líquido ascítico</code></p>${table(['GASA','Leitura'],[['≥ 1,1 g/dL','Hipertensão portal: cirrose, insuficiência cardíaca, trombose de veia porta, hipotireoidismo'],['&lt; 1,1 g/dL','Sem hipertensão portal: carcinomatose peritoneal, tuberculose peritoneal, pancreatite, perfuração de víscera, síndrome nefrótica']])}<p>Acurácia de 96,7% para separar ascite com e sem hipertensão portal no estudo original.</p><p>Na BSG/BASL 2021, trombose de veia porta, hipotireoidismo, pancreatite, perfuração e síndrome nefrótica têm poucos dados.</p><p>Proteína total do líquido &lt; 1,5 g/dL é fator de risco para peritonite bacteriana espontânea.</p><p><b>KASL 2026, com GASA ≥ 1,1:</b> proteína do líquido ≥ 2,5 g/dL sugere doença cardíaca ou Budd-Chiari inicial. Abaixo de 2,5, cirrose.</p><p>Metanálise da KASL: sensibilidade de 91,7% e especificidade de 80,5% para hipertensão portal.</p>`},

{id:'tsat',cat:'Laboratório',name:'Saturação de transferrina',sub:'Índice de saturação da transferrina (IST)',
 src:'EASL 2022 (hemocromatose), J Hepatol 2022; ESC 2023 (atualização de insuficiência cardíaca), Eur Heart J 2023; PCDT da Anemia na Doença Renal Crônica (Ministério da Saúde 2026); KDIGO 2026 (anemia na DRC); Diretriz Brasileira de Insuficiência Cardíaca 2026 (Arq Bras Cardiol)',
 form:()=>`<div class="form">${field('tsfe','Ferro sérico (µg/dL)','')}${field('tsct','Capacidade total de ligação do ferro (µg/dL)','')}</div>`,
 calc(){const fe=num('tsfe'),ct=num('tsct');
  if(isNaN(fe)||isNaN(ct))return falta();
  const t=r9(fe/ct*100);
  out(t<20||t>45?'warn':'acc',fmtCut(t,[20,[45]],0,0),'%',t<20?'Abaixo de 20%':t>45?'Acima de 45%':'Entre 20% e 45%',t<20?'Na insuficiência cardíaca, indica deficiência de ferro se a ferritina estiver abaixo de 300 µg/L. Ferritina &lt; 100 µg/L já basta (Diretriz Brasileira de IC 2026).':t>45?'Avaliar sobrecarga de ferro com a ferritina (EASL 2022).':'Interpretar junto com a ferritina.')},
 how:()=>`<p><code>TSAT (%) = ferro sérico ÷ capacidade total de ligação do ferro × 100</code></p><p><b>Sobrecarga de ferro (EASL 2022):</b> TSAT &gt; 45% com ferritina &gt; 200 µg/L na mulher, ou TSAT &gt; 50% com ferritina &gt; 300 µg/L no homem e na mulher após a menopausa.</p><p><b>Insuficiência cardíaca (Diretriz Brasileira 2026):</b> deficiência de ferro com ferritina &lt; 100 µg/L, ou de 100 a 299 µg/L com TSAT &lt; 20%.</p><p>Na IC com FE reduzida internada por descompensação, a diretriz recomenda ferro intravenoso após a estabilização, para reduzir nova internação.</p><p><b>ESC 2023:</b> deficiência de ferro com TSAT &lt; 20% ou ferritina &lt; 100 µg/L, critério dos estudos de ferro intravenoso.</p><p>Na IC com FE reduzida ou levemente reduzida e deficiência de ferro, ferro intravenoso melhora sintomas e qualidade de vida (classe I) e pode reduzir internação (classe IIa).</p><p><b>Anemia na DRC estágios 3 a 5 (PCDT, Ministério da Saúde 2026):</b></p><p>Repor ferro com hemoglobina &lt; 10 g/dL, TSAT &lt; 20% e ferritina até 800 ng/mL.</p><p>Com TSAT &lt; 20%, a deficiência é absoluta se ferritina &lt; 100 ng/mL (&lt; 200 em hemodiálise) e funcional acima disso, até 800.</p><p>Suspender temporariamente o ferro parenteral com TSAT &gt; 40% ou ferritina &gt; 800 ng/mL.</p><p><b>KDIGO 2026 usa outros cortes para iniciar ferro na DRC:</b></p><p>Hemodiálise: ferritina ≤ 500 ng/mL e TSAT ≤ 30%.</p><p>Sem hemodiálise: ferritina &lt; 100 e TSAT &lt; 40%, ou ferritina de 100 a 300 e TSAT &lt; 25%.</p><p>Suspender com ferritina &gt; 700 ng/mL ou TSAT ≥ 40%.</p>`},

{id:'eag',cat:'Endocrinologia',name:'Glicemia média estimada',sub:'Glicemia média a partir da HbA1c',
 src:'Nathan et al., estudo ADAG, Diabetes Care 2008; ADA 2027',
 form:()=>`<div class="form">${field('eg1','HbA1c (%)','')}</div>`,
 calc(){const a=num('eg1');if(isNaN(a))return falta();
  const mg=r9(28.7*a-46.7),mm=1.59*a-2.59,n=['Relação linear entre HbA1c e glicemia média dos 3 meses anteriores'];
  if(a<4||a>12)n.push('HbA1c fora da faixa estudada (cerca de 4% a 12%)');
  out('acc',fmt(Math.round(mg),0),'mg/dL','Glicemia média estimada',n,[['mg/dL',fmt(Math.round(mg),0)],['mmol/L',fmt(mm,1)]])},
 how:()=>`<p><code>Glicemia média (mg/dL) = 28,7 × HbA1c − 46,7</code></p><p><code>Glicemia média (mmol/L) = 1,59 × HbA1c − 2,59</code></p>${table(['HbA1c','Glicemia média'],[['5%','97 mg/dL'],['6%','126 mg/dL'],['7%','154 mg/dL'],['8%','183 mg/dL'],['9%','212 mg/dL'],['10%','240 mg/dL'],['11%','269 mg/dL'],['12%','298 mg/dL']])}<p>O estudo excluiu gestantes, crianças e pessoas com anemia, hemoglobinopatia, doença renal ou doença hepática: nesses casos, a relação pode não valer.</p><p>A HbA1c não é confiável com hemólise e outras anemias, deficiência de G6PD, transfusão recente, uso de eritropoetina, insuficiência renal e gestação (ADA 2027).</p>`},

{id:'smet',cat:'Endocrinologia',name:'Síndrome metabólica',sub:'Critérios harmonizados (JIS 2009)',
 src:'Alberti et al., Circulation 2009 (IDF, AHA/NHLBI, WHF, IAS, IASO); I Diretriz Brasileira de Síndrome Metabólica 2005',
 form:()=>`${seg('smsx',SEX)}${sel('smcc','Corte da circunferência abdominal',[['_i','IDF, América do Sul e Central: ≥ 90 cm (homem), ≥ 80 cm (mulher)'],['_e','IDF, europeus: ≥ 94 cm (homem), ≥ 80 cm (mulher)'],['_a','AHA/NHLBI: ≥ 102 cm (homem), ≥ 88 cm (mulher)']])}
  <div class="form">${field('smw','Circunferência abdominal (cm)','')}${field('smt','Triglicerídeos (mg/dL)','')}${field('smh','HDL (mg/dL)','')}${field('smps','PA sistólica (mmHg)','')}${field('smpd','PA diastólica (mmHg)','')}${field('smg','Glicemia de jejum (mg/dL)','')}</div>
  <fieldset><legend>Em tratamento medicamentoso</legend>${chk0('smt1','Para triglicerídeos altos')}${chk0('smt2','Para HDL baixo')}${chk0('smt3','Anti-hipertensivo')}${chk0('smt4','Para glicemia alta')}</fieldset>`,
 calc(){const m=segVal('smsx')==='M',c=$('smcc').value,w=num('smw'),tg=num('smt'),h=num('smh'),ps=num('smps'),pd=num('smpd'),g=num('smg');
  if([w,tg,h,ps,pd,g].some(isNaN))return falta();
  const cw={_i:[90,80],_e:[94,80],_a:[102,88]}[c][m?0:1],
   k=[['Cintura',w>=cw],['Triglicerídeos',tg>=150||$('smt1').checked],['HDL',h<(m?40:50)||$('smt2').checked],['Pressão arterial',ps>=130||pd>=85||$('smt3').checked],['Glicemia',g>=100||$('smt4').checked]],t=k.filter(x=>x[1]).length;
  out(t>=3?'warn':'ok',t,'/ 5',t>=3?'Síndrome metabólica':'Sem síndrome metabólica','Diagnóstico com 3 ou mais dos 5 critérios.',k.map(x=>[x[0],x[1]?'sim':'não']))},
 how:()=>`<p>Síndrome metabólica com 3 ou mais dos 5 critérios:</p>${table(['Critério','Corte'],[['Circunferência abdominal','Conforme a população'],['Triglicerídeos','≥ 150 mg/dL ou tratamento'],['HDL','&lt; 40 mg/dL (homem), &lt; 50 mg/dL (mulher) ou tratamento'],['Pressão arterial','PAS ≥ 130 ou PAD ≥ 85 mmHg ou anti-hipertensivo'],['Glicemia de jejum','≥ 100 mg/dL ou tratamento']])}<p>Tratamento para triglicerídeos ou HDL: fibrato e ácido nicotínico são os mais comuns, e ômega-3 em dose alta conta para triglicerídeos.</p><p>Para populações não europeias, a JIS recomenda os cortes de cintura da IDF até haver dados locais.</p><p>A I Diretriz Brasileira (2005) usa os critérios do NCEP-ATP III, com cintura &gt; 102 cm no homem e &gt; 88 cm na mulher, e glicemia de jejum ≥ 110 mg/dL.</p>`},

{id:'aracr',cat:'Reumatologia',name:'Artrite reumatoide (ACR/EULAR 2010)',sub:'Critérios de classificação da artrite reumatoide',
 src:'Aletaha et al., Ann Rheum Dis 2010; Consenso SBR 2011 (Mota et al., Rev Bras Reumatol 2011)',
 form:()=>`<div class="stack">
  ${sel('ar1',nt('Acometimento articular','Articulações com edema ou dor ao exame'),[['0','1 grande articulação'],['1','2 a 10 grandes articulações'],['2','1 a 3 pequenas articulações (com ou sem grandes)'],['3','4 a 10 pequenas articulações (com ou sem grandes)'],['5','Mais de 10 articulações, ao menos 1 pequena']])}
  ${sel('ar2','Sorologia',[['0','FR e anti-CCP negativos'],['2','FR ou anti-CCP positivo baixo (até 3 vezes o LSN)'],['3','FR ou anti-CCP positivo alto (mais de 3 vezes o LSN)']])}
  ${sel('ar3','Provas de fase aguda',[['0','PCR e VHS normais'],['1','PCR ou VHS alterada']])}
  ${sel('ar4','Duração dos sintomas',[['0','Menos de 6 semanas'],['1','6 semanas ou mais']])}</div>`,
 calc(){const t=sumSel(['ar1','ar2','ar3','ar4']);
  out(t>=6?'warn':'ok',t,'/ 10',t>=6?'Classifica como AR':'Não classifica como AR',t>=6?'Pontuação ≥ 6 em paciente com ao menos 1 articulação com sinovite clínica não explicada por outra doença.':'Pontuação &lt; 6. Os critérios podem ser preenchidos depois, com a evolução.')},
 how:()=>`<p>Aplicar em quem tem ao menos 1 articulação com sinovite clínica definida, não explicada por outra doença.</p><p>Erosão típica de AR na radiografia classifica como AR mesmo sem o escore.</p>${table(['Pontos','Classificação'],[['≥ 6','Artrite reumatoide'],['&lt; 6','Não classifica (pode classificar depois)']])}<p><b>Grandes articulações:</b> ombros, cotovelos, quadris, joelhos e tornozelos.</p><p><b>Pequenas articulações:</b> metacarpofalângicas, interfalângicas proximais, 2ª a 5ª metatarsofalângicas, interfalângica do polegar e punhos.</p><p>Não contam: interfalângicas distais, 1ª carpometacarpal e 1ª metatarsofalângica.</p><p>Exige ao menos 1 resultado de sorologia e 1 de prova de fase aguda.</p>`},

{id:'lesacr',cat:'Reumatologia',name:'Lúpus (EULAR/ACR 2019)',sub:'Critérios de classificação do lúpus eritematoso sistêmico',
 src:'Aringer et al., Arthritis Rheumatol 2019 e Ann Rheum Dis 2019',
 form:()=>`${segd('lufan','FAN ≥ 1:80 em células HEp-2 (critério de entrada)',[['s','Sim'],['n','Não']])}<div class="stack">
  ${sel('lu1','Constitucional',[['0','Ausente'],['2','Febre &gt; 38,3 °C']])}
  ${sel('lu2','Hematológico',[['0','Ausente'],['3','Leucopenia &lt; 4.000/mm³'],['4a','Plaquetopenia &lt; 100.000/mm³'],['4b','Hemólise autoimune']])}
  ${sel('lu3','Neuropsiquiátrico',[['0','Ausente'],['2','Delirium'],['3','Psicose'],['5','Convulsão']])}
  ${sel('lu4','Mucocutâneo',[['0','Ausente'],['2a','Alopecia não cicatricial'],['2b','Úlceras orais'],['4','Lúpus cutâneo subagudo ou discoide'],['6','Lúpus cutâneo agudo']])}
  ${sel('lu5','Serosas',[['0','Ausente'],['5','Derrame pleural ou pericárdico'],['6','Pericardite aguda']])}
  ${sel('lu6','Musculoesquelético',[['0','Ausente'],['6','Sinovite ou dor em 2 ou mais articulações com rigidez matinal ≥ 30 min']])}
  ${sel('lu7','Renal',[['0','Ausente'],['4','Proteinúria &gt; 0,5 g/24 h ou relação proteína/creatinina equivalente'],['8','Biópsia: nefrite lúpica classe II ou V'],['10','Biópsia: nefrite lúpica classe III ou IV']])}
  ${sel('lu8','Anticorpos antifosfolípides',[['0','Ausentes'],['2','Anticardiolipina em título médio ou alto, anti-β2-glicoproteína I ou anticoagulante lúpico']])}
  ${sel('lu9','Complemento',[['0','Normal'],['3','C3 ou C4 baixo'],['4','C3 e C4 baixos']])}
  ${sel('lu10','Anticorpos específicos',[['0','Ausentes'],['6','Anti-dsDNA ou anti-Sm']])}</div>`,
 calc(){const v=i=>parseInt($(i).value,10)||0,cl=['lu1','lu2','lu3','lu4','lu5','lu6','lu7'],t=[...cl,'lu8','lu9','lu10'].reduce((s,i)=>s+v(i),0),c=cl.some(i=>v(i)>0);
  if(segVal('lufan')!=='s')return out('ok',t,'pontos','Não classifica como LES','Sem FAN ≥ 1:80 em HEp-2, os critérios não se aplicam.');
  const ok=t>=10&&c;
  out(ok?'warn':'ok',t,'pontos',ok?'Classifica como LES':'Não classifica como LES',ok?'Pontuação ≥ 10 com ao menos 1 critério clínico.':t>=10?'Exige ao menos 1 critério clínico.':'Pontuação &lt; 10.')},
 how:()=>`<p>Critério de entrada: FAN ≥ 1:80 em células HEp-2, em algum momento.</p><p>Em cada domínio, conta só o item de maior peso.</p><p>Não contar um item com explicação mais provável que o LES.</p><p>Os critérios não precisam ocorrer ao mesmo tempo, e basta 1 ocorrência.</p><p><b>Anticardiolipina:</b> título médio ou alto é &gt; 40 APL, GPL ou MPL, ou acima do percentil 99.</p><p><b>Pericardite aguda:</b> 2 ou mais de dor pericárdica, atrito, ECG com supra de ST difuso novo ou infra de PR, e derrame pericárdico novo ou maior.</p>${table(['Pontos','Classificação'],[['≥ 10 + 1 critério clínico','LES'],['&lt; 10','Não classifica']])}<p>Na validação: sensibilidade de 96,1% e especificidade de 93,4%.</p>`},

{id:'hestia',cat:'Vascular',name:'Hestia',sub:'Tratamento ambulatorial do TEP',
 src:'Zondag et al., J Thromb Haemost 2011, AHA/ACC 2026 (TEP agudo)',
 form:()=>`<fieldset><legend>Critérios</legend>${chk0('hes1',nt('Instabilidade hemodinâmica','PAS &lt; 100 mmHg com FC &gt; 100 bpm, ou condição que exige UTI'))}${chk0('hes2','Necessidade de trombólise ou embolectomia')}${chk0('hes3',nt('Sangramento ativo ou alto risco de sangramento','Sangramento digestivo em 14 dias, AVC há menos de 4 semanas, cirurgia há menos de 2 semanas, distúrbio de coagulação ou plaquetas &lt; 75.000/mm³, PAS &gt; 180 ou PAD &gt; 110 mmHg'))}${chk0('hes4','Mais de 24 h de oxigênio para manter SaO₂ &gt; 90%')}${chk0('hes5','TEP diagnosticado em uso de anticoagulante')}${chk0('hes6','Dor intensa com analgesia intravenosa por mais de 24 h')}${chk0('hes7','Motivo médico ou social para internação por mais de 24 h')}${chk0('hes8','Clearance de creatinina &lt; 30 mL/min')}${chk0('hes9','Insuficiência hepática grave (a critério do médico)')}${chk0('hes10','Gestação')}${chk0('hes11','História de trombocitopenia induzida por heparina')}</fieldset>`,
 calc(){const t=pts(['hes1','hes2','hes3','hes4','hes5','hes6','hes7','hes8','hes9','hes10','hes11']);
  out(t?'bad':'ok',t,t===1?'critério':'critérios',t?'Não elegível para tratamento ambulatorial':'Elegível para tratamento ambulatorial',t?'Internar para tratamento.':'No estudo original, em 3 meses: TEV recorrente em 2,0%, sangramento maior em 0,7% e morte em 1,0%.')},
 how:()=>`<p>Qualquer critério presente: não tratar o TEP em regime ambulatorial.</p><p>Nenhum critério: elegível para tratamento ambulatorial.</p><p><b>AHA/ACC 2026:</b> TEP sintomático sem nenhum critério de Hestia é categoria B, em geral com alta precoce. Para tratar em casa: acesso imediato ao anticoagulante e seguimento rápido garantido.</p><p>No estudo original (297 pacientes tratados em casa), em 3 meses: TEV recorrente em 2,0%, sangramento maior em 0,7% e morte em 1,0%.</p>`},

{id:'khorana',cat:'Oncologia',name:'Khorana',sub:'Risco de TEV no paciente com câncer em quimioterapia',
 src:'Khorana et al., Blood 2008; ASCO (Key et al., J Clin Oncol 2020 e atualização de 2023)',
 form:()=>`${sel('kh0','Local do tumor',[['0','Outros'],['1','Alto risco: pulmão, linfoma, ginecológico, bexiga, testículo'],['2','Muito alto risco: estômago, pâncreas']])}<fieldset><legend>Antes da quimioterapia</legend>${chk('kh1','Plaquetas ≥ 350.000/mm³')}${chk('kh2','Hemoglobina &lt; 10 g/dL ou uso de estimulador da eritropoese')}${chk('kh3','Leucócitos &gt; 11.000/mm³')}${chk('kh4','IMC ≥ 35 kg/m²')}</fieldset>`,
 calc(){const t=+$('kh0').value+pts(['kh1','kh2','kh3','kh4']);
  out(t>=3?'bad':t>=1?'warn':'ok',t,'/ 6',t>=3?'Alto risco':t>=1?'Risco intermediário':'Baixo risco',[t>=3?'TEV em 7,1% na derivação e 6,7% na validação':t>=1?'TEV em 1,8% na derivação e 2% na validação':'TEV em 0,8% na derivação e 0,3% na validação','Seguimento mediano de 2,5 meses',...(t>=2?['Escore ≥ 2 antes de iniciar quimioterapia: considerar profilaxia com apixabana, rivaroxabana ou HBPM, sem alto risco de sangramento nem interação medicamentosa (ASCO)']:[])])},
 how:()=>`${table(['Khorana','Risco','TEV (derivação / validação)'],[['0','Baixo','0,8% / 0,3%'],['1 a 2','Intermediário','1,8% / 2%'],['≥ 3','Alto','7,1% / 6,7%']])}<p>Exames colhidos antes da quimioterapia.</p><p>ASCO: não usar profilaxia de rotina em todos os pacientes ambulatoriais.</p><p>Khorana ≥ 2 antes de nova quimioterapia sistêmica: pode-se oferecer apixabana, rivaroxabana ou HBPM, sem alto risco de sangramento nem interação medicamentosa.</p>`},

{id:'ivcf',cat:'Geriatria',name:'IVCF-20',sub:'Índice de vulnerabilidade clínico-funcional',
 src:'Moraes et al., Rev Saúde Pública 2016; Ministério da Saúde, Nota Informativa nº 1/2026-COPID/DGCI/SAPS/MS',
 form:()=>`<div class="stack">${sel('iv1','Idade',[['0','60 a 74 anos'],['1','75 a 84 anos'],['3','85 anos ou mais']])}${sel('iv2','Comparada a outras pessoas da mesma idade, a saúde é',[['0','Excelente, muito boa ou boa'],['1','Regular ou ruim']])}</div>
  <fieldset><legend>Atividades de vida diária</legend><p class="note">Marque só o que a pessoa deixou de fazer por causa da saúde ou da condição física.</p>${chkw('iv3','Deixou de fazer compras',4)}${chkw('iv4','Deixou de controlar o dinheiro, os gastos ou pagar as contas',4)}${chkw('iv5','Deixou de fazer pequenos trabalhos domésticos (lavar louça, arrumar a casa, limpeza leve)',4)}${chkw('iv6','Deixou de tomar banho sozinho',6)}</fieldset>
  <fieldset><legend>Cognição</legend>${chkw('iv7','Familiar ou amigo disse que está ficando esquecido',1)}${chkw('iv8','O esquecimento está piorando nos últimos meses',1)}${chkw('iv9','O esquecimento impede alguma atividade do cotidiano',2)}</fieldset>
  <fieldset><legend>Humor (no último mês)</legend>${chkw('iv10','Desânimo, tristeza ou desesperança',2)}${chkw('iv11','Perda de interesse ou prazer em atividades antes prazerosas',2)}</fieldset>
  <fieldset><legend>Mobilidade</legend>${chkw('iv12','Incapaz de elevar os braços acima do nível do ombro',1)}${chkw('iv13','Incapaz de manusear ou segurar pequenos objetos',1)}${chkw('iv14',nt('Perda de peso, IMC, panturrilha ou marcha','Perda de peso não intencional de 4,5 kg ou 5% em 1 ano, 6 kg em 6 meses ou 3 kg no último mês; ou IMC &lt; 22 kg/m²; ou panturrilha &lt; 31 cm; ou marcha de 4 m em mais de 5 s'),2)}${chkw('iv15','Dificuldade para caminhar que impede alguma atividade do cotidiano',2)}${chkw('iv16','Duas ou mais quedas no último ano',2)}${chkw('iv17','Perde urina ou fezes sem querer, em algum momento',2)}</fieldset>
  <fieldset><legend>Comunicação</legend>${chkw('iv18',nt('Problema de visão que impede alguma atividade do cotidiano','Com óculos ou lentes, se usar'),2)}${chkw('iv19',nt('Problema de audição que impede alguma atividade do cotidiano','Com aparelho auditivo, se usar'),2)}</fieldset>
  <fieldset><legend>Comorbidades múltiplas</legend>${chkw('iv20',nt('Ao menos 1 dos itens','5 ou mais doenças crônicas; 5 ou mais medicamentos por dia; internação nos últimos 6 meses'),4)}</fieldset>`,
 calc(){const avd=Math.min(4,wsum(['iv3','iv4','iv5'])),t=+$('iv1').value+ +$('iv2').value+avd+wsum(['iv6','iv7','iv8','iv9','iv10','iv11','iv12','iv13','iv14','iv15','iv16','iv17','iv18','iv19','iv20']);
  out(t>=15?'bad':t>=7?'warn':'ok',t,'/ 40',t>=15?'Alto risco':t>=7?'Risco moderado':'Baixo risco','Risco de vulnerabilidade clínico-funcional.'+(wsum(['iv3','iv4','iv5'])>4?' Atividades instrumentais somam no máximo 4 pontos.':''))},
 how:()=>`${table(['IVCF-20','Risco de vulnerabilidade'],[['0 a 6','Baixo'],['7 a 14','Moderado'],['≥ 15','Alto']])}<p>Compras, dinheiro e trabalhos domésticos somam no máximo 4 pontos juntos.</p><p>Na validação, o corte &gt; 6 teve área sob a curva de 0,903 contra a avaliação geriátrica ampla.</p><p>Faixas: Ministério da Saúde, Nota Informativa nº 1/2026.</p>`},
{id:'goldman',cat:'Cirurgia',name:'Goldman',sub:'Índice de risco cardíaco em cirurgia não cardíaca (1977)',
 src:'Goldman et al., N Engl J Med 1977',
 form:()=>`<fieldset><legend>História</legend>${chkw('gm1','Idade &gt; 70 anos',5)}${chkw('gm2','IAM nos últimos 6 meses',10)}</fieldset>
  <fieldset><legend>Exame físico</legend>${chkw('gm3','B3 ou turgência jugular',11)}${chkw('gm4','Estenose aórtica importante',3)}</fieldset>
  <fieldset><legend>Eletrocardiograma</legend>${chkw('gm5','Ritmo não sinusal ou extrassístoles atriais no último ECG pré-operatório',7)}${chkw('gm6','Mais de 5 extrassístoles ventriculares por minuto, em qualquer momento antes da cirurgia',7)}</fieldset>
  <fieldset><legend>Estado geral</legend>${chkw('gm7',nt('Estado geral ruim','PO₂ &lt; 60 ou PCO₂ &gt; 50 mmHg, K &lt; 3,0 ou HCO₃ &lt; 20 mEq/L, ureia &gt; 107 mg/dL (BUN &gt; 50) ou creatinina &gt; 3,0 mg/dL, TGO/AST alterada, sinais de hepatopatia crônica ou acamado por causa não cardíaca'),3)}</fieldset>
  <fieldset><legend>Cirurgia</legend>${chkw('gm8','Intraperitoneal, intratorácica ou aórtica',3)}${chkw('gm9','Emergência',4)}</fieldset>`,
 calc(){const t=wsum(['gm1','gm2','gm3','gm4','gm5','gm6','gm7','gm8','gm9']),c=t<=5?['I','ok','0,7%','0,2%']:t<=12?['II','warn','5%','2%']:t<=25?['III','bad','11%','2%']:['IV','bad','22%','56%'];
  out(c[1],t,'/ 53','Classe '+c[0],`Na derivação: complicação grave não fatal em ${c[2]} e morte cardíaca em ${c[3]}.`)},
 how:()=>`${table(['Classe','Pontos','Complicação grave','Morte cardíaca'],[['I','0 a 5','0,7%','0,2%'],['II','6 a 12','5%','2%'],['III','13 a 25','11%','2%'],['IV','≥ 26','22%','56%']])}<p>Complicação grave: IAM, edema pulmonar ou taquicardia ventricular no intra ou pós-operatório, sem morte cardíaca.</p><p>Derivado em 1.001 cirurgias não cardíacas de grande porte.</p><p>A diretriz SBC 2024 usa o índice de Lee (RCRI).</p>`},

{id:'detsky',cat:'Cirurgia',name:'Detsky (ACP)',sub:'Índice de risco cardíaco modificado e algoritmo do ACP',
 src:'Detsky et al., J Gen Intern Med 1986 e Arch Intern Med 1986; American College of Physicians, Ann Intern Med 1997; 3ª Diretriz SBC de Avaliação Perioperatória 2017',
 form:()=>`<div class="stack">${sel('dtk1','Infarto do miocárdio',[['0','Nenhum'],['5','Há mais de 6 meses'],['10','Há menos de 6 meses']])}${sel('dtk2','Angina (classe CCS)',[['0','Ausente, classe I ou II'],['10','Classe III'],['20','Classe IV']])}${sel('dtk3','Edema agudo de pulmão',[['0','Nunca'],['5','Alguma vez'],['10','Na última semana']])}</div>
  <fieldset><legend>Outros preditores</legend>${chkw('dtk4','Suspeita de estenose aórtica crítica',20)}${chkw('dtk5','Ritmo não sinusal ou extrassístoles atriais no ECG',5)}${chkw('dtk6','Mais de 5 extrassístoles ventriculares no ECG',5)}${chkw('dtk7',nt('Estado geral ruim','PO₂ &lt; 60 ou PCO₂ &gt; 50 mmHg, K &lt; 3,0 ou HCO₃ &lt; 20 mEq/L, ureia &gt; 107 mg/dL (BUN &gt; 50) ou creatinina &gt; 3,0 mg/dL, TGO/AST alterada, sinais de hepatopatia crônica ou acamado por causa não cardíaca'),5)}${chkw('dtk8','Idade &gt; 70 anos',5)}${chkw('dtk9','Cirurgia de emergência',10)}</fieldset>
  <fieldset><legend>Variáveis de baixo risco (Eagle e Vanzetto)</legend><p class="note">Usadas só na classe I.</p>${chk0('dtv1','Idade &gt; 70 anos')}${chk0('dtv2','História de angina')}${chk0('dtv3','Diabetes')}${chk0('dtv4','Onda Q no ECG')}${chk0('dtv5','História de infarto')}${chk0('dtv6','Alteração isquêmica do segmento ST no ECG de repouso')}${chk0('dtv7','Hipertensão com hipertrofia ventricular esquerda importante')}${chk0('dtv8','História de insuficiência cardíaca')}</fieldset>`,
 calc(){const t=sumSel(['dtk1','dtk2','dtk3'])+wsum(['dtk4','dtk5','dtk6','dtk7','dtk8','dtk9']),v=pts(['dtv1','dtv2','dtv3','dtv4','dtv5','dtv6','dtv7','dtv8']),cl=t<=15?'I':t<=30?'II':'III';
  if(cl!=='I')return out('bad',t,'pontos','Classe '+cl+': alto risco','Risco de eventos cardíacos acima de 15%. Avaliar a natureza do risco: isquêmico, modificável (IC, arritmia, valvopatia) ou não modificável.');
  out(v>=2?'warn':'ok',t,'pontos','Classe I: '+(v>=2?'risco intermediário':'baixo risco'),v>=2?`${v} variáveis de baixo risco: eventos cardíacos entre 3% e 15%.`:`${v===1?'1 variável':'Nenhuma variável'} de baixo risco: eventos cardíacos abaixo de 3%.`)},
 how:()=>`${table(['Classe','Pontos','Risco'],[['I','0 a 15','Pelas variáveis de baixo risco'],['II','20 a 30','Alto (&gt; 15%)'],['III','&gt; 30','Alto (&gt; 15%)']])}<p>Classe I: 0 ou 1 variável de baixo risco = baixo risco (&lt; 3%). 2 ou mais = risco intermediário (3% a 15%).</p><p>Eventos: IAM e morte cardíaca no perioperatório.</p><p>ACP 1997: cirurgia de emergência segue direto para a cirurgia.</p><p>Baixo risco: operar sem testes adicionais.</p><p>Risco intermediário em cirurgia vascular: considerar cintilografia com dipiridamol ou ecocardiograma com dobutamina. Em cirurgia não vascular: sem testes adicionais.</p><p>Angina instável: o índice original de Detsky somava 10 pontos. A versão do ACP não tem o item e indica cateterismo direto na síndrome coronariana instável, se a urgência da cirurgia permitir.</p><p>As variáveis de baixo risco seguem a lista de Vanzetto, adotada pela SBC 2017. A diretriz SBC 2024 usa o índice de Lee (RCRI).</p>`},

{id:'defbic',cat:'Terapia intensiva',name:'Déficit de bicarbonato',sub:'Espaço aparente do bicarbonato e quantidade para a meta',
 src:'Fernandez, Cohen e Feldman, Kidney Int 1989',
 form:()=>`<div class="form">${field('bdw','Peso (kg)','')}${field('bdh','HCO₃ atual (mEq/L)','')}${field('bda','HCO₃ alvo (mEq/L)','')}</div>`,
 calc(){const w=num('bdw'),h=num('bdh'),a=num('bda');
  if([w,h,a].some(isNaN))return falta();
  if(a<=h)return out('acc','','','Alvo menor que o atual','Informe um HCO₃ alvo acima do atual.');
  const f=.4+2.6/h,v=f*w,d=v*(a-h);
  out('acc',fmt(d,d<10&&r9(d)%1?1:0),'mEq','Bicarbonato para a meta',['Espaço aparente calculado com o HCO₃ atual','O espaço diminui à medida que o HCO₃ sobe: em correções grandes, o cálculo superestima a quantidade'],[['Espaço aparente',fmt(v,v<1?2:1)+' L ('+fmt(f*100,0)+'% do peso)'],['Variação de HCO₃',fmt(a-h,Number.isInteger(a-h)?0:1)+' mEq/L']])},
 how:()=>`<p><code>Espaço aparente (L) = (0,4 + 2,6 ÷ HCO₃) × peso</code></p><p><code>Bicarbonato (mEq) = espaço aparente × (HCO₃ alvo − HCO₃ atual)</code></p><p>Espaço aparente: bicarbonato administrado dividido pela variação do HCO₃ plasmático.</p><p>Normal: 40% a 50% do peso. Chega a 100% do peso com HCO₃ de 5 mEq/L.</p><p>O HCO₃ plasmático, e não o pH, é o principal determinante do espaço.</p><p>Alterações muito grandes do volume extracelular mudam o espaço e precisam entrar no cálculo.</p><p>Modelo teórico baseado em dados humanos e experimentais, não em ensaio clínico de reposição.</p><p>A indicação e a meta de bicarbonato não vêm deste artigo: seguir o protocolo do contexto clínico.</p>`},
];
const CATS=['Antropometria', 'Cardiologia', 'Cirurgia', 'Endocrinologia', 'Enfermagem', 'Farmacologia', 'Fisioterapia', 'Fonoaudiologia', 'Gastroenterologia', 'Geriatria', 'Ginecologia', 'Hepatologia', 'Infectologia', 'Laboratório', 'Nefrologia', 'Neonatologia', 'Neurologia', 'Nutrição', 'Obstetrícia', 'Odontologia', 'Oncologia', 'Pediatria', 'Pneumologia', 'Psiquiatria', 'Reumatologia', 'Terapia intensiva', 'Toxicologia', 'Trauma', 'Vascular'];
const FRAIL_D=['Hipertensão','Diabetes','Câncer (exceto de pele não melanoma)','Doença pulmonar crônica','Infarto','Insuficiência cardíaca','Angina','Asma','Artrite','AVC','Doença renal'];
const SCORE_IDS=['lus','goldman','detsky','aracr','lesacr','hestia','khorana','ivcf','painad','frail','nugent','marshall','fois','pas','eat10','berg','ohis','sgarbossa','quatrots','genebra','ecog','karnofsky','gds15','epds','gcsped','ottawat','ottawaj','cspine','rockall','aims65','four','aspects','cpis','sic','candida','rodwell','finnegan','aldrete','crusade','peps4','hama','hamd','ramsay','eva','borg','flebite','fugulin','charlson','mnasf','nrs','cirsg','carg','nyha','lpp','gold','tencs','mmrc','epworth','forrest','mfi5','timist','apache2','saps3','mottling','mrc','ims','irrs','flacc','nips','norton','humpty','audit','tace','hsi','pbf','amsel','rotterdam','ferriman','tkcole','tkcolang','bps','wfns','fisher','phoenix','spesi','westley','ich','hunt','rankin','killip','stopbang','cage','auditc','mascc','cfs','phq9','gad7','fager','findrisc','meem','grace','air','vsg','aub','ilas','news2','blatch','abcd2','cchr','nexus','pecarn','rass','camicu','sofa2','braden','morse','padua','caprini','ciwa','silverman','capurro','rcri','asa','apfel','gcs','qsofa','sofa','curb','psi','light','heart','timi','meld','child','fib4','ranson','bisap','nihss','apgar','bishop','snap','wellsp','perc','wellst','cha','hasbled','centor','alvarado','katz','barthel','lawton','tug','man','ginactl','virsta','dengue','duke','handoc','denova','lrinec','pitt','pecarnfi','kocher','bms','cisne'];
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/([a-z0-9])-(?=[a-z0-9])/g,'$1');
/* Texto de busca: com hífen, entra junto e separado (pré-op acha preop; blatchford acha Glasgow-Blatchford) */
const normW=s=>{const a=norm(s);return s.includes('-')?a+' '+norm(s.replace(/-/g,' ')):a};

const KW={
"goldman":"goldman indice risco cardiaco cirurgia nao cardiaca pre operatorio pre-operatorio preoperatorio perioperatorio preop",
"detsky":"detsky acp american college physicians indice risco cardiaco modificado eagle vanzetto pre operatorio pre-operatorio preoperatorio perioperatorio preop",
"defbic":"deficit bicarbonato hco3 acidose metabolica reposicao bicarbonato de sodio espaco distribuicao",
"gasa":"gasa gradiente albumina soro ascite ascitico liquido ascitico paracentese hipertensao portal cirrose",
"tsat":"saturacao transferrina ist indice saturacao ferro serico ctlf capacidade total ligacao ferro sobrecarga hemocromatose deficiencia ferro",
"eag":"glicemia media estimada hba1c hemoglobina glicada glicosilada a1c adag diabetes",
"smet":"sindrome metabolica jis idf circunferencia abdominal cintura triglicerides hdl resistencia insulina",
"aracr":"artrite reumatoide ar acr eular 2010 criterios classificacao sinovite fr fator reumatoide anti ccp reumatologia",
"lesacr":"lupus eritematoso sistemico les eular acr 2019 criterios classificacao fan anti dsdna anti sm complemento nefrite lupica reumatologia",
"hestia":"hestia tep embolia pulmonar tratamento ambulatorial alta precoce domiciliar",
"khorana":"khorana tev tromboembolismo venoso cancer quimioterapia profilaxia trombose oncologia",
"ivcf":"ivcf ivcf-20 ivcf20 vulnerabilidade clinico funcional idoso fragilidade geriatria atencao primaria moraes",
"anticon":"anticoncepcao anticoncepcional contracepcao contraceptivo metodo diu siu implante implanon pilula injetavel ampd adesivo anel laqueadura vasectomia oms mec criterios elegibilidade planejamento familiar",
"asg":"asg avaliacao subjetiva global detsky desnutricao estado nutricional nutricao",
"berg":"berg equilibrio queda fisioterapia idoso escala funcional",
"espiro":"espirometria espiro cvf vef1 vef1/cvf tiffeneau lin limite inferior pereira jones sbpt obstrutivo restritivo broncodilatador prova de funcao pulmonar",
"pimax":"pimax pemax pressao inspiratoria expiratoria maxima manovacuometria manovacuometro forca muscular respiratoria neder fisioterapia",
"lus":"lus escore ultrassom pulmonar ultrassonografia pulmao linhas b consolidacao aeracao lung ultrasound score uti pocus",
"tc6m":"tc6 tc6m caminhada seis minutos 6 minutos distancia prevista britto fisioterapia teste",
"eat10":"eat-10 eat10 disfagia degluticao engolir autoavaliacao fonoaudiologia belafsky questionario",
"fois":"fois escala funcional ingestao via oral disfagia fonoaudiologia degluticao deglutir sonda dieta alimentacao avc crary nivel",
"pas":"pas penetracao aspiracao rosenbek disfagia videofluoroscopia videodeglutograma degluticao fonoaudiologia via aerea pregas vocais laringe",
"ohis":"iho-s ihos ohi-s higiene oral simplificado greene vermillion placa debris calculo odontologia dentista biofilme tartaro indice",
"cpod":"cpo-d cpod ceo-d ceod cpo ceo carie dentaria cariados perdidos obturados restaurados dentes decíduos permanentes odontologia dentista indice",
"gotas":"gotas gota conta gotas solucao oral oleosa aquosa suspensao mg por gota ui vitamina d dose pediatria frasco",
"meq":"meq mg ml miliequivalente mmol eletrolito ampola reposicao potassio kcl cloreto sodio nacl bicarbonato magnesio sulfato calcio gliconato gluconato glicerofosfato fosfato acetato prescricao",
"dil":"diluicao diluir concentracao final mg ml ampola soro preparo aspirar volume prescricao enfermagem",
"dosekg":"dose por peso mg kg miligrama por quilo calculo dose total volume concentracao ml pediatria farmacologia fracionamento dividir dose diaria por dia intervalo 8 8 12 12 6 6",
"tmb":"tmb taxa metabolica basal gasto energetico repouso ger calorias kcal mifflin harris benedict nutricao dieta",
"ictaap":"ictericia neonatal hiperbilirrubinemia bilirrubina fototerapia exsanguineotransfusao recem nascido rn aap 2022 americana",
"ictsbp":"ictericia neonatal hiperbilirrubinemia bilirrubina fototerapia exsanguineotransfusao recem nascido rn sbp",
"sgarbossa":"sgarbossa iam bloqueio ramo esquerdo bre ecg infarto supra",
"quatrots":"4ts 4 ts trombocitopenia induzida heparina hit plaquetopenia",
"genebra":"genebra geneva revisado tep embolia pulmonar probabilidade",
"ecog":"ecog zubrod performance status estado funcional oncologia cancer",
"karnofsky":"karnofsky kps performance status desempenho oncologia cancer",
"gds15":"gds gds-15 depressao geriatrica idoso yesavage",
"epds":"edimburgo epds depressao pos parto puerperio gestante",
"rox":"rox cateter nasal alto fluxo cnaf hfnc intubacao",
"gcsped":"glasgow pediatrico lactente crianca coma tce consciencia",
"ottawat":"ottawa tornozelo pe fratura entorse radiografia raio x trauma",
"ottawaj":"ottawa joelho fratura radiografia raio x trauma",
"cspine":"canadian c spine coluna cervical canadense trauma pescoco radiografia",
"rockall":"rockall hemorragia digestiva alta hda sangramento endoscopia mortalidade",
"aims65":"aims65 aims 65 hemorragia digestiva alta hda sangramento mortalidade",
"maddrey":"maddrey funcao discriminante hepatite alcoolica alcool corticoide",
"lille":"lille hepatite alcoolica alcool corticoide resposta prednisolona",
"four":"four full outline unresponsiveness coma consciencia rebaixamento intubado",
"aspects":"aspects alberta avc isquemico tomografia tc acm trombectomia trombolise",
"cpis":"cpis pneumonia associada ventilacao pav uti",
"sic":"sic coagulopatia sepse cid coagulacao intravascular disseminada plaquetas inr",
"candida":"candida score candidiase candidemia fungo antifungico uti",
"rodwell":"rodwell sepse neonatal hemograma escore hematologico recem nascido rn",
"finnegan":"finnegan abstinencia neonatal opioide recem nascido rn",
"rnclass":"classificacao do recem-nascido recem nascido rn pig aig gig pequeno grande adequado idade gestacional peso intergrowth prematuro baixo peso",
"aldrete":"aldrete kroulik recuperacao pos anestesica rpa alta anestesia",
"prevent":"prevent risco cardiovascular framingham escore risco global erg dislipidemia estatina prevencao primaria aha sbc",
"crusade":"crusade sangramento iam sem supra sca hemorragia",
"peps4":"4peps tep embolia pulmonar probabilidade d dimero d-dimero",
"hama":"ham a hamilton ansiedade",
"hamd":"ham d hamilton depressao",
"ramsay":"ramsay sedacao uti",
"eva":"eva escala visual analogica dor numerica",
"borg":"borg dispneia esforco cansaco cr10",
"flebite":"flebite acesso venoso ins enfermagem",
"fugulin":"fugulin classificacao pacientes dependencia enfermagem",
"charlson":"charlson comorbidades sobrevida",
"mnasf":"man mini avaliacao nutricional mna sf reduzida triagem desnutricao idoso",
"man":"man mini avaliacao nutricional mna completa global desnutricao idoso panturrilha braco",
"nrs":"nrs 2002 triagem nutricional risco nutricional",
"cirsg":"cirs g doencas cumulativas idoso comorbidade",
"carg":"hurria carg toxicidade quimioterapia idoso oncologia",
"nyha":"nyha classe funcional insuficiencia cardiaca",
"lpp":"lesao por pressao lpp escara ulcera npiap estagio",
"gold":"gold dpoc espirometria vef1 grupo abe tratamento broncodilatador laba lama corticoide inalatorio eosinofilos",
"tencs":"10 cs cognitive screener rastreio cognitivo demencia",
"mmrc":"mmrc dispneia dpoc",
"epworth":"epworth sonolencia apneia sono",
"forrest":"forrest ulcera hemorragia digestiva sangramento endoscopia",
"mfi5":"mfi fragilidade modificado cirurgia pre-operatorio pre operatorio preoperatorio perioperatorio preop",
"timist":"timi iamcsst supra st infarto mortalidade",
"apache2":"apache ii gravidade uti mortalidade",
"audit":"audit alcool alcoolismo etilismo bebida oms zona",
"tace":"t-ace tace alcool gestacao gravidez gestante bebida",
"hsi":"hsi fagerstrom tabagismo cigarro nicotina dependencia fumo",
"anosmaco":"anos maco carga tabagica tabagismo cigarro fumo dpoc",
"mottling":"mottling livedo moteamento manchas pele joelho perfusao choque septico",
"mrc":"mrc forca muscular fraqueza adquirida uti fisioterapia",
"ims":"ims mobilidade uti fisioterapia mobilizacao precoce icu mobility scale",
"irrs":"irrs tobin indice respiracao rapida superficial desmame ventilacao fisioterapia",
"mecvent":"mecanica ventilatoria driving pressure complacencia resistencia plato peep ventilacao fisioterapia",
"painad":"painad dor demencia idoso nao verbal alzheimer",
"frail":"frail fragilidade idoso rastreio morley",
"nugent":"nugent vaginose bacteriana gram gardnerella mobiluncus",
"marshall":"marshall falencia organica pancreatite atlanta",
"flacc":"flacc dor crianca pediatria enfermagem",
"nips":"nips dor recem nascido rn neonatal enfermagem",
"norton":"norton lesao por pressao escara ulcera enfermagem",
"humpty":"humpty dumpty queda crianca pediatria enfermagem",
"saps3":"saps 3 iii saps 2 ii gravidade uti mortalidade admissao epimed",
"pbf":"perfil biofisico fetal manning vitalidade fetal",
"ila":"ila liquido amniotico oligoamnio oligoidramnio polidramnio maior bolsao",
"gpg":"ganho de peso gestacional gestante imc pre gestacional",
"hadlock":"peso fetal estimado hadlock usg ultrassom biometria",
"fgrbcn":"percentil peso fetal hadlock barcelona rcf rciu restricao crescimento fetal intrauterino pig doppler umbilical ducto venoso estagio gratacos figueras bcnatal",
"amsel":"amsel vaginose bacteriana corrimento gardnerella",
"rotterdam":"rotterdam sop ovario policistico hiperandrogenismo",
"ferriman":"ferriman gallwey hirsutismo pelos sop",
"tkcole":"tokyo tg18 colecistite vesicula biliar murphy",
"tkcolang":"tokyo tg18 colangite via biliar charcot coledocolitiase",
"pf":"pf p/f relacao pao2 fio2 sf spo2 sdra ards berlim oxigenacao ventilacao mecanica",
"bps":"bps behavioral pain scale dor sedado ventilacao uti",
"wfns":"wfns hsa hemorragia subaracnoidea aneurisma",
"fisher":"fisher modificada hsa vasoespasmo tc hemorragia subaracnoidea",
"phoenix":"phoenix sepse pediatrica choque septico crianca",
"brugada":"brugada taquicardia qrs largo tv tsv aberrancia ecg arritmia ventricular",
"steurer":"steurer taquicardia qrs largo tv tsv pre excitacao preexcitada wpw via acessoria feixe anomalo ecg arritmia ventricular",
"spesi":"spesi pesi tep embolia pulmonar gravidade prognostico",
"westley":"westley crupe laringotraqueite estridor pediatria",
"ich":"ich hemorragia intracerebral avc hemorragico hematoma",
"hunt":"hunt hess hemorragia subaracnoidea hsa aneurisma",
"rankin":"rankin mrs incapacidade avc funcional",
"killip":"killip iam infarto insuficiencia cardiaca choque",
"stopbang":"stop bang apneia sono ronco aos pre-operatorio pre operatorio preoperatorio perioperatorio preop",
"cage":"cage alcool alcoolismo etilismo",
"auditc":"audit c alcool consumo etilismo bebida",
"mascc":"mascc neutropenia febril cancer oncologia",
"idcor":"idade corrigida prematuro pretermo rn",
"cfs":"fragilidade clinica cfs rockwood idoso frail",
"got":"gotejamento gotas microgotas soro infusao velocidade ml h bomba",
"ferroped":"ferro suplementacao profilaxia anemia ferropriva deficiencia de ferro lactente crianca prematuro sulfato ferroso pediatria sbp pnsf ciclos tratamento",
"manutad":"manutencao venosa adulto soro hidratacao liquidos fluidoterapia internado nice cg174 agua sodio potassio cloreto glicose mantenca",
"holl":"holliday segar hidratacao venosa manutencao soro pediatria liquidos 4 2 1",
"cort":"corticoide equivalencia conversao prednisona dexametasona hidrocortisona metilprednisolona prednisolona betametasona cortisona",
"pam":"pressao arterial media pam choque hipotensao",
"indchoque":"indice de choque shock index ic fc pas hemorragia hipovolemico trauma transfusao macica sipa pediatrico crianca",
"pid":"peso ideal ajustado devine obesidade dose",
"cl24":"clearance creatinina urina 24 horas depuracao funcao renal",
"rac":"albuminuria microalbuminuria relacao albumina creatinina rac drc proteinuria",
"homa":"homa ir resistencia insulina insulinica beta",
"ganz":"ganzoni ferro deficit anemia ferropriva endovenoso sacarato carboximaltose",
"phq9":"phq 9 depressao humor rastreio suicidio",
"gad7":"gad 7 ansiedade transtorno ansiedade generalizada",
"fager":"fagerstrom tabagismo cigarro nicotina dependencia fumo",
"findrisc":"findrisc diabetes risco dm2 rastreio",
"meem":"meem mini exame estado mental minimental demencia cognicao folstein",
"tfg":"taxa filtracao glomerular funcao renal clearance creatinina drc doenca renal cronica ckd epi mdrd rim egfr",
"ag":"anion gap acidose metabolica gasometria",
"ca":"calcio corrigido hipocalcemia hipercalcemia albumina",
"nac":"sodio corrigido hiperglicemia cetoacidose hiponatremia pseudo",
"ldl":"colesterol dislipidemia lipidograma friedewald martin sampson triglicerides",
"qtc":"qt corrigido intervalo qt ecg eletrocardiograma bazett fridericia torsades arritmia",
"eixo":"eixo cardiaco ecg eletrocardiograma desvio",
"imc":"indice massa corporal obesidade peso altura",
"gcs":"glasgow coma consciencia tce trauma craniano rebaixamento",
"qsofa":"sofa rapido sepse infeccao choque septico",
"curb":"pneumonia pac comunitaria internacao crb",
"heart":"dor toracica sindrome coronariana sca infarto iam",
"timi":"sindrome coronariana sca angina instavel infarto iam sem supra",
"meld":"cirrose hepatopatia transplante figado insuficiencia hepatica meld na sodio meld-na",
"nihss":"avc acidente vascular cerebral derrame isquemico trombolise",
"apgar":"recem nascido rn neonatal parto vitalidade",
"ig":"idade gestacional dpp data provavel parto gestacao gravidez dum usg pre natal",
"bishop":"inducao parto colo uterino gestacao",
"pedem":"emergencia pediatrica pediatria crianca pcr parada cardiaca dose peso broselow tubo",
"oms":"curva crescimento pediatria percentil escore z peso altura crianca desnutricao",
"sc":"superficie corporal quimioterapia mosteller",
"queim":"queimadura queimado parkland regra dos nove scq lund browder crianca",
"snap":"tdah deficit atencao hiperatividade crianca",
"wellsp":"embolia pulmonar tep tromboembolismo d-dimero dimero",
"perc":"embolia pulmonar tep tromboembolismo d-dimero dimero",
"wellst":"trombose venosa profunda tvp tromboembolismo perna d-dimero dimero",
"cha":"fibrilacao atrial fa anticoagulacao avc chads chads2 cha2ds2 vasc",
"hasbled":"sangramento hemorragia anticoagulacao fibrilacao atrial",
"child":"cirrose hepatopatia figado",
"cg":"clearance creatinina funcao renal ajuste dose",
"osm":"osmolaridade gap osmolar intoxicacao",
"adrogue":"hiponatremia sodio correcao soro hipertonico",
"centor":"faringite amigdalite faringoamigdalite estreptococo dor garganta mcisaac",
"alvarado":"apendicite abdome agudo",
"gaso":"gasometria acido base acidose alcalose ph",
"infusao":"droga vasoativa dva noradrenalina bomba infusao gotejamento drip de",
"vm":"ventilacao mecanica volume corrente peso ideal sdra intubacao",
"lra":"lesao renal aguda insuficiencia renal aguda ira kdigo creatinina oliguria diurese",
"fe":"fracao excrecao sodio fena ureia lesao renal aguda pre renal",
"ttkg":"potassio hipercalemia hipocalemia",
"sofa":"sepse disfuncao organica uti",
"light":"derrame pleural toracocentese exsudato",
"psi":"pneumonia pac comunitaria internacao port",
"fib4":"fibrose hepatica esteatose figado tgo tgp",
"ranson":"pancreatite tgo",
"bisap":"pancreatite",
"katz":"idoso funcionalidade dependencia atividades",
"ginactl":"asma controle gina sintomas broncoespasmo chiado saba alivio",
"itb":"itb indice tornozelo braquial abi doenca arterial periferica dap claudicacao doppler pas tornozelo",
"virsta":"virsta endocardite staphylococcus aureus bacteremia ecocardiograma eco transesofagico",
"tetano":"tetano profilaxia ferimento vacina dt dtpa reforco soro antitetanico sat imunoglobulina ighat corte perfuracao prego mordedura queimadura fratura exposta antitetanica",
"raiva":"raiva antirrabica antirrabico profilaxia pos exposicao mordedura mordida cachorro gato morcego animal agressor vacina soro sar ighar imunoglobulina",
"ofidico":"acidente ofidico cobra serpente picada de cobra jararaca botropico laquetico surucucu crotalico cascavel elapidico coral soro antiveneno antibotropico anticrotalico antielapidico animais peconhentos ampolas frascos",
"dengue":"dengue arbovirose grupo a b c d sinais de alarme hidratacao prova do laco",
"duke":"duke iscvid endocardite infecciosa criterios diagnostico",
"handoc":"handoc endocardite estreptococo viridans bacteremia ecocardiograma",
"denova":"denova endocardite enterococo faecalis bacteremia",
"lrinec":"lrinec fasciite necrosante partes moles infeccao necrotizante",
"pitt":"pitt bacteremia gravidade mortalidade",
"pecarnfi":"pecarn lactente febril febre recem nascido infeccao bacteriana grave procalcitonina",
"kocher":"kocher artrite septica sinovite transitoria quadril crianca mancando",
"bms":"bacterial meningitis score meningite bacteriana liquor crianca",
"cisne":"cisne neutropenia febril tumor solido",
"lawton":"idoso funcionalidade dependencia atividades instrumentais aivd brody",
"tug":"timed up and go quedas queda marcha mobilidade equilibrio idoso",
"barthel":"idoso funcionalidade dependencia atividades avc",
"news2":"deterioracao alerta sinais vitais piora",
"blatch":"hemorragia digestiva alta hda sangramento",
"abcd2":"ait ataque isquemico transitorio avc",
"cchr":"tce trauma craniano tomografia cabeca concussao",
"nexus":"trauma coluna cervical pescoco",
"pecarn":"tce trauma craniano crianca tomografia",
"rass":"sedacao agitacao uti",
"camicu":"delirium confusao uti",
"braden":"lesao por pressao escara ulcera",
"morse":"queda",
"padua":"trombose profilaxia tev clinico",
"caprini":"trombose profilaxia tev cirurgico",
"ciwa":"abstinencia alcool etilismo",
"agualivre":"hipernatremia desidratacao sodio",
"silverman":"desconforto respiratorio recem nascido rn neonatal",
"capurro":"idade gestacional recem nascido rn",
"rcri":"pre operatorio risco cirurgico cardiaco lee pre-operatorio pre operatorio preoperatorio perioperatorio preop",
"asa":"anestesia pre operatorio risco cirurgico pre-operatorio pre operatorio preoperatorio perioperatorio preop",
"apfel":"nausea vomito pos operatorio pre-operatorio pre operatorio preoperatorio perioperatorio preop",
"sofa2":"sepse disfuncao organica uti",
"vanco":"vancomicina antibiotico nivel serico",
"grace":"sindrome coronariana sca infarto iam",
"air":"apendicite abdome agudo",
"vsg":"pre operatorio cirurgia vascular risco pre-operatorio pre operatorio preoperatorio perioperatorio preop",
"aub":"pre operatorio risco cirurgico pre-operatorio pre operatorio preoperatorio perioperatorio preop",
"ilas":"sepse infeccao choque septico protocolo"
};
const SCORES=SCORE_IDS;
/* Tipo de cada ferramenta (filtro da lista). Padrão: Escore se está em SCORE_IDS, senão Calculadora. */
const TIPO_ESP={tetano:'Conduta',raiva:'Conduta',ofidico:'Conduta',smet:'Classificação',aracr:'Classificação',lesacr:'Classificação',hestia:'Regra de decisão',fgrbcn:'Classificação',anticon:'Conduta',asg:'Classificação',ferroped:'Conduta',ictaap:'Conduta',ictsbp:'Conduta',dengue:'Conduta',queim:'Conduta',holl:'Conduta',manutad:'Conduta',pedem:'Conduta',infusao:'Conduta',got:'Conduta',cort:'Conduta',ganz:'Conduta',gold:'Conduta',ilas:'Conduta',gpg:'Conduta',
 pecarn:'Regra de decisão',pecarnfi:'Regra de decisão',cspine:'Regra de decisão',cchr:'Regra de decisão',nexus:'Regra de decisão',ottawaj:'Regra de decisão',ottawat:'Regra de decisão',perc:'Regra de decisão',brugada:'Regra de decisão',steurer:'Regra de decisão',
 asa:'Classificação',nyha:'Classificação',killip:'Classificação',forrest:'Classificação',lpp:'Classificação',flebite:'Classificação',rnclass:'Classificação'};
const tipoDe=t=>TIPO_ESP[t.id]||(SCORES.includes(t.id)?'Escore':'Calculadora');
const TIPOS=[['Escore','Escores'],['Calculadora','Calculadoras'],['Conduta','Condutas'],['Regra de decisão','Regras de decisão'],['Classificação','Classificações']];
const SCLR='<button type="button" class="sclr" aria-label="Limpar busca"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></button>';
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.sclr');if(!b)return;const i=b.parentElement.querySelector('input');if(!i)return;i.value='';i.dispatchEvent(new Event('input',{bubbles:true}));const n=document.querySelector('.search input');if(n)n.focus()});
const ICON={
   bag:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.5 7.6V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2.1h-2V5.5h-3v2.1Z"/><path fill-rule="evenodd" d="M5 7h14a2.5 2.5 0 0 1 2.5 2.5v9A2.5 2.5 0 0 1 19 21H5a2.5 2.5 0 0 1-2.5-2.5v-9A2.5 2.5 0 0 1 5 7ZM11 10.5h2V13h2.5v2H13v2.5h-2V15H8.5v-2H11Z"/></svg>',
 book:'<svg viewBox="0 0 24 24" fill="currentColor"><g transform="translate(-.5 0)"><path fill-rule="evenodd" d="M7 2h11a2 2 0 0 1 2 2v14H8a1 1 0 0 0 0 2h12v2H8a3 3 0 0 1-3-3V4a2 2 0 0 1 2-2Zm5 4v2.5H9.5v2H12V13h2v-2.5h2.5v-2H14V6h-2Z"/></g></svg>',
 pill:'<svg viewBox="0 0 24 24" fill="currentColor"><g transform="translate(-1 0)"><path d="M14.8 3.2a5 5 0 0 1 7 7l-4.6 4.6-7-7 4.6-4.6Z"/><path d="M8.8 9.2l7 7-4.6 4.6a5 5 0 0 1-7-7l4.6-4.6Z"/></g></svg>',
 watch:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="9" y="1.5" width="6" height="2.4" rx="1.2"/><rect x="11" y="3" width="2" height="3"/><path d="M17 7.2l1.4-1.4 1.4 1.4-1.4 1.4z"/><path fill-rule="evenodd" d="M12 5.2a8.4 8.4 0 1 1 0 16.8 8.4 8.4 0 0 1 0-16.8Zm-1.2 4.3v4.6a1.2 1.2 0 0 0 2.4 0V9.5a1.2 1.2 0 0 0-2.4 0Z"/></svg>',
 info:'<svg viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm-1.2 8v8h2.4v-8h-2.4Zm1.2-4.2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z"/></svg>',
 star:'<svg viewBox="0 0 24 24" fill="currentColor"><g transform="translate(12 12) scale(1.1) translate(-12 -11.5)"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9L12 2.8Z"/></g></svg>',
 dl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M12 7v7M9 11l3 3 3-3M10 18.5h4"/></svg>',
 syr:'<svg viewBox="0 0 24 24" fill="currentColor"><g transform="rotate(45 12 12)"><rect x="9" y="1" width="6" height="2" rx="1"/><rect x="11.2" y="3" width="1.6" height="3"/><path fill-rule="evenodd" d="M7.5 6h9v2h-.8v9.5A1.5 1.5 0 0 1 14.2 19H9.8a1.5 1.5 0 0 1-1.5-1.5V8h-.8Zm2.8 2v3h3.4V8Z"/><rect x="11.3" y="19" width="1.4" height="4" rx=".7"/></g></svg>',
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>'
};
function setTitle(t){const d=document.createElement('div');d.innerHTML=t||'';const x=d.textContent.trim();document.title=x?x+' - MedPrumo':'MedPrumo'}
function bar(title,back,sub){setTitle(title);document.body.classList.remove('nobar');$('bar').innerHTML=`<div class="bar">${back!==undefined?`<a href="#${back}" aria-label="Voltar">‹</a>`:''}<div class="bt"><h1>${title}</h1>${sub?`<p class="bsub">${sub}</p>`:''}</div></div>`}
function curTheme(){const t=document.documentElement.dataset.theme;return t||(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}
function themeIcon(){return curTheme()==='dark'?'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="5" stroke="none"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" fill="none"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a.6.6 0 0 0-.8-.7A9.5 9.5 0 1 0 21.2 15.4a.6.6 0 0 0-.7-.8Z"/></svg>'}
function toggleTheme(){const n=curTheme()==='dark'?'light':'dark';document.documentElement.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}window.themeMeta&&window.themeMeta();document.querySelectorAll('.thm2').forEach(b=>b.innerHTML=themeIcon())}
/* Tema inicial definido em viewport.js */
const toolRow=t=>`<a class="item" href="#${t.id}"><div><b>${t.name}</b><span>${t.sub}</span></div><i>›</i></a>`;
/* Lista de ferramentas com busca e filtros de tipo e especialidade (estado em QS: ftipo, fcat, ftxt). Filtros abrem em uma folha (.fsheet). */
function fState(){
  const lst=(v,all)=>typeof v==='string'?v.split('|').filter(x=>all.includes(x)):[],ft=lst(QS.ftipo,TIPOS.map(x=>x[0])),fc=lst(QS.fcat,CATS),q=typeof QS.ftxt==='string'?QS.ftxt:'',k=norm(q);
  const ids=k?new Map(searchTools(k).map((t,i)=>[t.id,i])):null;
  const okT=t=>!ft.length||ft.includes(tipoDe(t)),okC=t=>!fc.length||fc.includes(t.cat),okS=t=>!ids||ids.has(t.id);
  return {ft,fc,q,k,okT,okC,okS,ids,list:TOOLS.filter(t=>okT(t)&&okC(t)&&okS(t))}}
const FICON='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/></svg>';
/* keep: busca digitada. Troca só o que fica abaixo da caixa: recriar a caixa no meio da palavra faz o teclado do Android repetir letras */
function toolsView(keep){
  if(!keep)bar('Ferramentas','');
  const {ft,fc,q,ids,list}=fState(),n=ft.length+fc.length;
  /* Com busca: dentro de cada especialidade por relevância, e a especialidade do melhor resultado vem primeiro */
  const gs=CATS.map(c=>list.filter(t=>t.cat===c)).filter(x=>x.length);
  if(ids){const p=t=>ids.get(t.id);gs.forEach(g=>g.sort((a,b)=>p(a)-p(b)));gs.sort((a,b)=>p(a[0])-p(b[0]))}
  const groups=gs.map(it=>`<div class="group"><h2>${it[0].cat}</h2><div class="glist">${it.map(toolRow).join('')}</div></div>`).join('');
  const pill=(r,l)=>`<button type="button" class="fpill" data-rm="${escH(r)}" aria-label="Remover filtro ${escH(l)}">${escH(l)}<span aria-hidden="true">×</span></button>`;
  const rest=`${n?`<div class="fact">${ft.map(v=>pill('t|'+v,TIPOS.find(x=>x[0]===v)[1])).join('')}${fc.map(v=>pill('c|'+v,v)).join('')}<button type="button" class="fclear" aria-label="Limpar filtros">Limpar</button></div>`:''}
  <div class="stack">${groups||'<p class="fcount">Nenhuma ferramenta com esses filtros.</p>'}</div>
  <footer>${DISCH}</footer>`;
  if(keep){const f=$('app').querySelector('.frow');if(f){let n;while((n=f.nextElementSibling))n.remove();f.insertAdjacentHTML('afterend',rest);return}}
  $('app').innerHTML=`<div class="frow"><label class="search hsearch" aria-label="Pesquisar">${ICON.search}<input id="fq" type="search" placeholder="Buscar escore ou doença" value="${escH(q)}" autocomplete="off">${SCLR}</label><button type="button" class="fopen" aria-haspopup="dialog" aria-label="Filtros${n?`, ${n} ${n>1?'ligados':'ligado'}`:''}">${FICON}${n?`<b aria-hidden="true">${n}</b>`:''}</button></div>${rest}`;
  const qi=$('fq');qi.addEventListener('input',()=>{setQ('ftxt',qi.value);typed(()=>{toolsView(true);fPaint()})});
}
function fSheetBody(){
  const {ft,fc,okT,okC,okS,list}=fState();
  const chip=(k,v,label,c,on)=>`<button type="button" class="fchip" data-${k}="${escH(v)}" aria-pressed="${on}"${c||on?'':' disabled'}>${label}<small>${c}</small></button>`;
  const T=TOOLS.filter(t=>okC(t)&&okS(t)),C=TOOLS.filter(t=>okT(t)&&okS(t));
  return `<div class="boxh"><b>Filtros</b><button type="button" class="boxx fsx" aria-label="Fechar">×</button></div>
  <div class="fsc"><h3>Tipo</h3><div class="fchips fw">${chip('ft','','Todos',T.length,!ft.length)}${TIPOS.map(([v,l])=>chip('ft',v,l,T.filter(t=>tipoDe(t)===v).length,ft.includes(v))).join('')}</div>
  <h3>Especialidade</h3><div class="fchips fw">${chip('fc','','Todas',C.length,!fc.length)}${CATS.map(c=>chip('fc',c,c,C.filter(t=>t.cat===c).length,fc.includes(c))).join('')}</div></div>
  <div class="fsf"><button type="button" class="fclear fsclr"${ft.length||fc.length?'':' disabled'}>Limpar</button><button type="button" class="fdone">Aplicar filtros (${list.length})</button></div>`}
function fPaint(){const d=document.querySelector('.fsheet .fsb');if(!d)return;const sc=d.querySelector('.fsc'),y=sc?sc.scrollTop:0;d.innerHTML=fSheetBody();const n=d.querySelector('.fsc');if(n)n.scrollTop=y}
function fClose(){const d=document.querySelector('.fsheet');if(!d)return;d.remove();const o=document.querySelector('.fopen');if(o)o.focus()}
function fOpen(){document.querySelector('.dlg')?.remove();const d=document.createElement('div');d.className='dlg fsheet';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Filtros');
  d._close=fClose;d.innerHTML=`<div class="fsb">${fSheetBody()}</div>`;document.body.appendChild(d);const x=d.querySelector('.fsx');if(x)x.focus()}
function fToggle(k,v){if(!v)return setQ(k,'');const a=(typeof QS[k]==='string'?QS[k]:'').split('|').filter(Boolean);setQ(k,(a.includes(v)?a.filter(x=>x!==v):[...a,v]).join('|'))}
/* Caixas por cima da tela: Esc fecha e o Tab não sai da caixa. Grupos de opções (.po): setas mudam a opção marcada, como num grupo de rádios */
document.addEventListener('keydown',e=>{
  const rb=/^Arrow(Up|Down|Left|Right)$/.test(e.key)&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&e.target.closest&&e.target.closest('.po[role=radiogroup]>button[role=radio]');
  if(rb){const bs=[...rb.parentElement.children].filter(x=>!x.disabled&&!x.closest('fieldset:disabled')),i=bs.indexOf(rb);if(i<0)return;e.preventDefault();
    const n=bs[(i+(e.key==='ArrowDown'||e.key==='ArrowRight'?1:-1)+bs.length)%bs.length];n.click();n.focus();return}
  const d=document.querySelector('.dlg');if(!d)return;
  if(e.key==='Escape'){e.preventDefault();d._close?d._close():d.remove();return}
  if(e.key!=='Tab')return;const f=[...d.querySelectorAll('button,a[href],input,select,textarea')].filter(x=>!x.disabled&&!x.closest('[hidden]'));if(!f.length)return;
  const a=f[0],z=f[f.length-1],c=document.activeElement,out=!d.contains(c);
  if(e.shiftKey&&(c===a||out)){e.preventDefault();z.focus()}else if(!e.shiftKey&&(c===z||out)){e.preventDefault();a.focus()}});
document.addEventListener('click',e=>{
  const c=e.target.closest&&e.target.closest('.fchip,.fclear,.fopen,.fpill,.fdone,.fsx,.fsheet');if(!c||location.hash!=='#esp')return;
  if(c.classList.contains('fsheet')){if(e.target===c)fClose();return}
  if(c.classList.contains('fopen'))return fOpen();
  if(c.classList.contains('fdone')||c.classList.contains('fsx'))return fClose();
  const y=window.scrollY;
  if(c.classList.contains('fclear')){setQ('ftipo','');setQ('fcat','')}
  else if(c.classList.contains('fpill')){const [g,v]=c.dataset.rm.split('|'),k=g==='t'?'ftipo':'fcat';setQ(k,(QS[k]||'').split('|').filter(x=>x&&x!==v).join('|'))}
  else if('ft' in c.dataset){fToggle('ftipo',c.dataset.ft)}
  else if('fc' in c.dataset){fToggle('fcat',c.dataset.fc)}
  toolsView();fPaint();window.scrollTo(0,y)});
/* Favoritos salvos: só lista de textos (dado corrompido não trava a página) */
let QPRE='',QAUTO='';
const getFav=()=>{try{const f=JSON.parse(localStorage.getItem('fav')||'[]');return Array.isArray(f)?[...new Set(f.filter(x=>typeof x==='string').map(x=>x==='lund'?'queim':x))]:[]}catch(e){return[]}};
const setFav=f=>{try{localStorage.setItem('fav',JSON.stringify(f))}catch(e){}};
/* Busca: cada palavra digitada casa pelo início de uma palavra do texto (go acha GOLD; rass não acha ultrassom).
   wre: teste do início da palavra, usado nas buscas de ferramentas e medicamentos. Ordem: nome, sinônimos, resto. */
const wre=w=>new RegExp('(^|[^a-z0-9])'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')),wsOf=k=>k.split(/\s+/).filter(w=>/[a-z0-9]/.test(w));
/* ASKED: a última busca só achou ferramentas parecidas (reserva abaixo). Na tela inicial, CID-10 e medicamentos vêm antes delas */
let ASKED=false;
function searchTools(k){const ws=wsOf(k).map(wre),all=txt=>ws.length&&ws.every(r=>r.test(txt));
  const R0=TOOLS.map(t=>{const n=norm(t.name),nw=normW(t.name),kw=normW(t.id+' '+t.sub+' '+t.cat+' '+(KW[t.id]||'')),hay=nw+' '+kw+' '+normW(t.src);
   if(!all(hay))return null;
   const r=n.startsWith(k)?0:all(nw)?1:all(nw+' '+kw)?2:3;
   return [t,r]}).filter(Boolean).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
  ASKED=!R0.length&&ws.length>0;return ASKED?searchAsk(k):R0}
/* Reserva para pergunta em frase ("quanto de soro para queimado"): só roda quando a busca normal não achou nada, então não muda nenhum resultado que já existe.
   Tira palavras de ligação, compara pelo começo da palavra (5 letras) e ordena por quantas palavras casaram (com 3 ou mais palavras, exige 2); no máximo 8. */
const STOPW=new Set('a o as os um uma uns umas de do da dos das no na nos nas em e ou ao aos para pra por com sem que qual quais quanto quanta quantos quantas como quando onde devo deve preciso posso fazer usar calcular calculo calcular se ser'.split(' '));
function searchAsk(k){const ws=wsOf(k).filter(w=>!STOPW.has(w));if(!ws.length)return[];
  const rs=ws.map(w=>wre(w.length>5?w.slice(0,5):w));
  return TOOLS.map(t=>{const hay=normW(t.name)+' '+normW(t.id+' '+t.sub+' '+t.cat+' '+(KW[t.id]||''));const n=rs.filter(r=>r.test(hay)).length;return n>=(ws.length>2?2:1)?[t,n]:null}).filter(Boolean).sort((a,b)=>b[1]-a[1]).slice(0,8).map(x=>x[0])}
/* Dados grandes (CID-10, medicamentos, curvas OMS) carregam depois da primeira tela; no arquivo único já vêm embutidos */
const DATA_SRC={cid:'assets/data/cid10.js',med:'assets/data/medicamentos.js',gs:'assets/data/growth.js'},DATA_P={};
const hasData=k=>k==='cid'?typeof CID10!=='undefined':k==='med'?typeof MED!=='undefined':typeof GS!=='undefined';
function loadData(ks){return Promise.all(ks.map(k=>hasData(k)?null:DATA_P[k]||(DATA_P[k]=new Promise((ok,no)=>{const e=document.createElement('script');e.src=DATA_SRC[k];e.onload=()=>{if(k==='cid')cidCapFix();ok()};e.onerror=()=>{delete DATA_P[k];e.remove();no(new Error(k))};document.body.appendChild(e)}))))}
const HOME_N=3;
/* Cronômetros não são ferramenta da lista: na busca, aparecem primeiro por estas palavras (início da palavra, a partir de 3 letras) */
const CRON_KW='cronometro cronometros rcp pcr parada cardiorrespiratoria cardiaca reanimacao ressuscitacao acls bls metronomo desfibrilacao dinamica uterina contracoes';
const cronHit=k=>{const ws=wsOf(k);return k.length>=3&&ws.length>0&&!/^(cardi|uter)/.test(ws[0])&&ws.every(w=>wre(w).test(CRON_KW))};
/* Busca roda 120 ms depois da última letra (não refaz a lista a cada tecla em celular lento) */
let TYPED=0;const typed=f=>{clearTimeout(TYPED);TYPED=setTimeout(f,120)};
/* Parte da home abaixo da caixa de busca: resultados (com texto) ou cartões e rodapé (sem texto) */
function homeBody(q){
  const k=norm(q);
  const cr=k&&cronHit(k)?'<a class="item" href="#cron"><div><b>Cronômetros</b><span>RCP, dinâmica uterina e simples</span></div><i>›</i></a>':'',results=k?searchTools(k):null,mres=k.length>=2&&hasData('med')?medSearch(k):[],cres=k.length>=2&&hasData('cid')?cidSearch(q,k,HOME_N):[];
  const card=(href,ic,label,sub,half)=>`<a class="hcard${half?' half':''}" href="#${href}"><span class="hic">${ICON[ic]}</span><span class="ht"><b>${label}</b>${sub?`<small>${sub}</small>`:''}</span><span class="chev">›</span></a>`;
  const tile=(href,ic,label)=>`<a class="htile" href="#${href}"><span class="hti">${ICON[ic]}</span><span>${label}</span></a>`;
  const tl=results?`${(mres.length||cres.length)&&(results.length||cr)?'<p class="sec">Ferramentas</p>':''}${cr}${results.map(toolRow).join('')}`:'',dt=results?`${mres.length?`<p class="sec">Medicamentos</p>${mres.slice(0,HOME_N).map(i=>{const m=MED.d[i],b=[...new Set(m[2].filter(p=>p[1]!=='Genérico').map(p=>tc(p[0])))];return `<a class="item" href="#med-${i}"><div><b>${escH(nm(m[0]))}</b><span>${escH(b.join(', ')||'Genéricos')}</span></div><i>›</i></a>`}).join('')}<div class="slinks"><a class="slink vall" href="#med" data-k="med"><span class="slt">Ver todos em Medicamentos</span><i aria-hidden="true">›</i></a></div>`:''}${cres.length?`<p class="sec">CID-10</p>${cres.map(cidRow).join('')}<div class="slinks"><a class="slink vall" href="#cid10" data-k="cid10"><span class="slt">Ver todos em CID-10</span><i aria-hidden="true">›</i></a></div>`:''}`:'';
  return results?`<div class="stack">${ASKED&&!cr?dt+tl:tl+dt}${!cr&&!results.length&&!mres.length&&!cres.length&&(k.length<2||hasData('med')&&hasData('cid'))?'<p class="note">Nada encontrado. Confira a grafia.</p>':''}${k.length>=2&&!(hasData('med')&&hasData('cid'))?'<p class="note" id="hload" role="status">Carregando medicamentos e CID-10…</p>':''}</div>`:
  `<nav class="hcards one" aria-label="Seções principais">${card('esp','bag','Ferramentas','Todas, por especialidade')}${card('dosagem','syr','Dosagem','Gotas, diluição e infusão')}</nav>
  <nav class="htiles" aria-label="Atalhos">${tile('med','pill','Medicamentos')}${tile('cid10','book','CID-10')}${tile('cron','watch','Cronômetros')}${tile('fav','star','Favoritos')}</nav>
  <footer class="hfoot"><a href="#sobre">${ICON.info.replace('<svg ','<svg width="16" height="16" ')}Sobre o app <span aria-hidden="true">›</span></a>${DISCH}</footer>`;
}
function homeBind(){
  $('app').querySelectorAll('.cid').forEach(b=>b.onclick=()=>cidCopy(b.dataset.c));
  $('app').querySelectorAll('.vall').forEach(a=>a.addEventListener('click',()=>{const k=a.dataset.k;setQ(k,$('q').value);KEEPQ=k}));
}
/* Busca digitada: troca só o que fica abaixo da caixa (a caixa, o teclado e a rolagem ficam como estão) */
function homeUpdate(q){const lab=document.querySelector('.hsearch');if(!lab||!$('q'))return home(q);
  let n;while((n=lab.nextElementSibling))n.remove();lab.insertAdjacentHTML('afterend',homeBody(q));homeBind();
  if($('hload'))loadData(['cid','med']).then(()=>{const i=$('q');if(i&&$('hload'))homeUpdate(i.value)},()=>{const n=$('hload');if(n)n.textContent='Medicamentos e CID-10 não carregaram. Verifique a conexão e digite novamente.'})}
function home(q=''){
  $('bar').innerHTML='';setTitle('');document.body.classList.add('nobar');
  $('app').innerHTML=`<header class="hhead"><h1 class="vh">MedPrumo</h1><div class="brand"><a class="hname" href="#sobre" aria-label="MedPrumo: sobre o app"><span class="hlogo">${LOGO}</span><b>Med<em>Prumo</em></b></a>${isInstalled()?'':`<a class="inst" href="#instalar"><span class="iit">${ICON.dl}</span><span>Instalar</span></a>`}</div><button type="button" class="thm2" aria-label="Trocar tema">${themeIcon()}</button></header>
  <label class="search hsearch" aria-label="Pesquisar">${ICON.search}<input id="q" type="search" placeholder="Ferramenta, medicamento, doença" value="${escH(q)}" autocomplete="off">${SCLR}</label>
${homeBody(q)}`;
  $('app').querySelector('.thm2').onclick=()=>toggleTheme();
  homeBind();
  const qi=$('q');qi.addEventListener('input',()=>{setQ('home',qi.value);typed(()=>homeUpdate(qi.value))});
  if(!q&&window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches)qi.focus({preventScroll:true});
}
/* ===== CRONÔMETRO: Simples, RCP, Dinâmica uterina ===== */
const now=()=>Date.now();
const pad=n=>String(n).padStart(2,'0');
const ms2=ms=>{ms=Math.max(0,ms);const s=Math.floor(ms/1000);return `${pad(Math.floor(s/60))}:${pad(s%60)}<small>,${pad(Math.floor(ms%1000/10))}</small>`};
const mmss=ms=>{const s=Math.max(0,Math.floor(ms/1000));return `${pad(Math.floor(s/60))}:${pad(s%60)}`};
const elapsed=o=>o.acc+(o.run?now()-o.t0:0);
function startStop(o){if(o.run){o.acc=elapsed(o);o.run=false}else{o.t0=now();o.run=true}awake()}
/* Dinâmica uterina: só valem as contrações da série atual. Mais de 30 min sem contração começa série nova (registro esquecido de outro dia
   ou de outra paciente não entra na média nem no intervalo). Devolve o índice da 1ª contração da série */
const DUG=1800000;
function duIni(t){const L=CR.u.list,n=L.length;if(!n||(CR.u.cur||t)-L[n-1].e>DUG)return n;let k=n-1;while(k>0&&L[k].s-L[k-1].e<=DUG)k--;return k}
const wakeOn=()=>CR.s.run||CR.r.run||!!CR.u.cur||duIni(now())<CR.u.list.length;
const awake=()=>wake(wakeOn());
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){acUp();awake()}});
let AC=null;
/* Som parado volta a tocar: no iPhone, depois de bloquear a tela, de uma ligação ou da Siri, o estado fica 'interrupted', não 'suspended' */
const acUp=()=>{if(AC&&AC.state!=='running'&&AC.state!=='closed'){const p=AC.resume();if(p&&p.catch)p.catch(()=>{})}};
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}acUp();return AC}
function beep(f=880,d=.08,when=0,vol=.3){const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain();o.frequency.value=f;o.connect(g);g.connect(a.destination);const t=when||a.currentTime;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.start(t);o.stop(t+d+.02)}
const alarm=()=>{const a=ac();if(!a)return;[0,.25,.5].forEach(x=>beep(1320,.18,a.currentTime+x,.4));try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}};
/* Tela acesa: um pedido por vez (o mesmo toque chama awake() duas vezes); desligado enquanto o pedido corria, solta ao chegar */
let WL=null,WLP=false,WLON=false;
async function wake(on){WLON=on;try{if(on&&!WL&&!WLP&&navigator.wakeLock){WLP=true;try{const l=await navigator.wakeLock.request('screen');WL=l;l.addEventListener('release',()=>{if(WL===l)WL=null});if(!WLON)wake(false)}finally{WLP=false}}else if(!on&&WL){const l=WL;WL=null;await l.release()}}catch(e){}}
const MET={on:false,bpm:110,next:0,timer:0};
/* Metrônomo no silencioso do iPhone (dono, 12/12/2026: "Tocar no silencioso"): sessão 'playback' (iOS 17+) só com o metrônomo ligado;
   pausa a música de outro app enquanto toca. Desligado, volta a 'auto' (segue a chave de silêncio). Sem audioSession, nada muda */
const acSess=on=>{try{const s=navigator.audioSession,t=on?'playback':'auto';if(s&&s.type!==t)s.type=t}catch(e){}};
function metSync(){
  acSess(MET.on);const a=ac();clearInterval(MET.timer);
  if(!a||!MET.on)return;
  MET.next=a.currentTime+.05;
  MET.timer=setInterval(()=>{const c=AC.currentTime,t=c+.12;
    if(MET.next<c)MET.next=c+.02;
    while(MET.next<t){if(MET.on)beep(1000,.03,MET.next,.25);MET.next+=60/MET.bpm}
},25);
}
const CR={mode:'simples',
  s:{t0:0,acc:0,run:false,laps:[],beep:false,lastMin:0},
  r:{t0:0,acc:0,run:false,cyc:0,alerted:false,alert10:false,adr:[],ami:[],shock:0,log:[],rit:'',lastRit:'',ritT:0,lastShock:0,amiS:0},
  u:{list:[],cur:null}};
const rlog=(txt,t)=>CR.r.log.push({t:t??elapsed(CR.r),txt});
// tipo do evento no registro da RCP: s choque, d droga, r ritmo, o demais
const logKind=t=>/^Choque/.test(t)?'s':/^(Adrenalina|Amiodarona)/.test(t)?'d':/^(Ritmo|Mudança de ritmo)/.test(t)?'r':'o';
/* Estado salvo no aparelho: o cronômetro continua após bloquear a tela, fechar ou recarregar o app */
let CR_LAST='';
function crSave(){try{const j=JSON.stringify({v:1,mode:CR.mode,s:CR.s,r:CR.r,u:CR.u,m:{on:MET.on,bpm:MET.bpm}});if(j!==CR_LAST){localStorage.setItem('cron',j);CR_LAST=j}}catch(e){}}
/* Ao abrir, cada campo salvo só é usado se tiver o tipo esperado: dado corrompido ou de outra versão não trava o cronômetro */
const isT=x=>typeof x==='number'&&isFinite(x)&&x>=0&&x<=1e13;
function crFix(d,o,arr){if(!o||typeof o!=='object'||Array.isArray(o))return;
  for(const k of Object.keys(d)){const v=o[k],t=d[k];
    if(Array.isArray(t)){if(Array.isArray(v))d[k]=v.filter(arr[k]||isT)}
    else if(t===null){if(v===null||isT(v))d[k]=v}
    else if(typeof t==='number'?isT(v):typeof v===typeof t)d[k]=v}}
(function crLoad(){try{const o=JSON.parse(localStorage.getItem('cron')||'null');if(!o||o.v!==1)return;
  CR.mode=['simples','rcp','du'].includes(o.mode)?o.mode:'simples';
  crFix(CR.s,o.s,{});
  crFix(CR.r,o.r,{log:x=>!!x&&isT(x.t)&&typeof x.txt==='string'});
  crFix(CR.u,o.u,{list:x=>!!x&&isT(x.s)&&isT(x.e)&&x.e>=x.s});
  for(const k of ['rit','lastRit'])if(!['','c','n'].includes(CR.r[k]))CR.r[k]='';
  if(o.m&&typeof o.m==='object'){MET.on=o.m.on===true&&CR.r.run;MET.bpm=[100,110,120].includes(o.m.bpm)?o.m.bpm:110}
  /* Relógio que andou para trás, cronômetro esquecido ligado ou dado estranho: não mostra tempo absurdo */
  const t=Date.now(),DIA=864e5;
  for(const x of [CR.s,CR.r]){if(x.acc>30*DIA)x.acc=0;if(x.run){if(x.t0>t)x.t0=t;else if(t-x.t0>7*DIA)x.run=false}}
  if(CR.u.cur&&CR.u.cur>t)CR.u.cur=t;if(CR.u.cur&&t-CR.u.cur>6*36e5)CR.u.cur=null;
  CR_LAST=JSON.stringify(o)}catch(e){}})();
/* Metrônomo salvo: o navegador só libera o som após um toque na tela */
if(MET.on)metSync();
/* Após atualizar a página, som e tela acesa só voltam com um toque (regra dos navegadores, principalmente iPhone).
   No iPhone o toque só libera o som ao levantar o dedo (pointerup); pointerdown fica para mouse e Android */
const crUnlock=()=>{if(CR.s.run||CR.r.run||CR.u.cur){ac();awake();if(MET.on&&!MET.timer)metSync()}};
document.addEventListener('pointerdown',crUnlock,{passive:true});document.addEventListener('pointerup',crUnlock,{passive:true});
addEventListener('pagehide',crSave);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')crSave()});
setInterval(()=>{if(crOn())crSave()},1000);document.addEventListener('click',()=>setTimeout(crSave,0));awake();
let CRON_PAINT=null;
/* Pintura dos cronômetros (20 vezes por segundo): só mexe na tela quando o texto muda. Poupa bateria e não faz o leitor de tela repetir */
const put=(id,h)=>{const e=$(id);if(e._h!==h){e._h=h;e.innerHTML=h}};
/* Relógio dos cronômetros: 50 ms com algo rodando ou com a tela de cronômetros aberta; parado, confere 4 vezes por segundo */
const crOn=()=>CR.s.run||CR.r.run||!!CR.u.cur;
(function crTick(){
  const s=CR.s,r=CR.r;
  if(s.run&&s.beep){const m=Math.floor(elapsed(s)/60000);if(m>s.lastMin){s.lastMin=m;alarm()}}
  if(r.run&&!r.alerted&&elapsed(r)-r.cyc>=120000){r.alerted=true;alarm();rlog('2 min: checar ritmo / trocar compressor',r.cyc+120000)}
  if(r.run&&r.alerted&&!r.alert10&&elapsed(r)-r.cyc>=130000){r.alert10=true;alarm();rlog('10 s de checagem: retomar RCP',r.cyc+130000)}
  if(WLON&&!wakeOn())awake();
  CRON_PAINT&&CRON_PAINT();
  setTimeout(crTick,crOn()||CRON_PAINT?50:250);
})();
const tgl=(id,label,on,sub)=>`<button type="button" class="tgl" id="${id}" aria-pressed="${on}"><span class="sw"></span><span><b>${label}</b>${sub?`<small>${sub}</small>`:''}</span></button>`;

/* Confirmação antes de apagar */
function askConfirm(title,msg,yes,fn){document.querySelector('.dlg')?.remove();const op=document.activeElement,d=document.createElement('div');d.className='dlg';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','dlgt');
  d.innerHTML=`<div class="dlgb"><b id="dlgt">${title}</b><p>${msg}</p><div class="btns"><button type="button" data-a="n">Cancelar</button><button type="button" class="danger" data-a="y">${yes}</button></div></div>`;
  d._close=()=>{d.remove();if(op&&op.isConnected)op.focus()};
  d.onclick=e=>{const a=e.target.closest('button')?.dataset.a;if(e.target===d||a==='n')d._close();else if(a==='y'){d._close();fn()}};
  document.body.appendChild(d);d.querySelector('[data-a="n"]').focus()}
/* Caixa por cima da tela: fecha no X, tocando fora ou com Esc */
function showBox(title,html,opener){document.querySelector('.dlg')?.remove();const d=document.createElement('div');d.className='dlg';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label',title);
  d.innerHTML=`<div class="dlgb box"><div class="boxh"><b>${title}</b><button type="button" class="boxx" aria-label="Fechar">×</button></div><div class="boxc">${html}</div></div>`;
  const close=d._close=()=>{d.remove();if(opener&&opener.isConnected)opener.focus()};
  d.onclick=e=>{if(e.target===d||e.target.closest('.boxx'))close()};
  document.body.appendChild(d);d.querySelector('.boxx').focus()}
function cron(){
  bar('Cronômetros','');
  $('app').innerHTML=`<div class="modes" role="tablist">
    ${[['simples','Simples'],['rcp','RCP'],['du','Dinâmica uterina']].map(m=>`<button type="button" role="tab" data-m="${m[0]}" aria-selected="${CR.mode===m[0]}">${m[1]}</button>`).join('')}</div>
    <div id="cv" class="stack"></div>`;
  $('app').querySelectorAll('.modes button').forEach(b=>b.onclick=()=>{CR.mode=b.dataset.m;cron()});
  ({simples:cronSimples,rcp:cronRCP,du:cronDU})[CR.mode]();
  CRON_PAINT&&CRON_PAINT(); // botões e tempo já preenchidos ao abrir (sem esperar o próximo ciclo de 50 ms)
}

function cronSimples(){
  const s=CR.s;
  $('cv').innerHTML=`<div class="watch" id="w"></div>
  <div class="btns"><button type="button" id="b1" class="primary"></button><button type="button" id="b2"></button></div>
  ${tgl('tb','Bipe a cada minuto',s.beep,'Útil para contar FR e FC')}
  <div class="loghead" id="lh" hidden><b>Voltas</b></div>
  <div class="laps" id="laps"></div>`;
  $('b1').onclick=()=>{ac();startStop(s)};
  $('b2').onclick=()=>{if(s.run)s.laps.push(elapsed(s));else if(elapsed(s)||s.laps.length)askConfirm('Tem certeza de que deseja zerar?','O tempo e as voltas serão apagados.','Zerar',()=>{s.acc=0;s.laps=[];s.lastMin=0;CRON_PAINT&&CRON_PAINT()})};
  $('tb').onclick=()=>{ac();s.beep=!s.beep;s.lastMin=Math.floor(elapsed(s)/60000);$('tb').setAttribute('aria-pressed',s.beep)};
  CRON_PAINT=()=>{const e=elapsed(s);$('w').innerHTML=ms2(e);$('b1').textContent=s.run?'Pausar':(e?'Continuar':'Iniciar');$('b2').textContent=s.run?'Volta':'Zerar';$('b2').classList.toggle('rst',!s.run);
    const h=s.laps.map((l,i)=>`<div><span>Volta ${i+1}</span><span>${mmss(l)}<small>+${mmss(l-(s.laps[i-1]||0))}</small></span></div>`).reverse().join('');if($('laps').dataset.h!==h){$('laps').dataset.h=h;$('laps').innerHTML=h;$('lh').hidden=!h}};
}

const RITN={c:'chocável',n:'não chocável'};
function cronRCP(){
  const r=CR.r;
  $('cv').innerHTML=`<div class="ctl">
    ${tgl('tm','Metrônomo',MET.on)}
    <div class="seg3" id="bpm">${[100,110,120].map(b=>`<button type="button" data-b="${b}" aria-pressed="${MET.bpm===b}">${b}</button>`).join('')}</div></div>
  <div class="watch big" id="w"></div>
  <div class="cyc"><div class="cyc-top"><span id="cl">Próxima checagem</span><b id="cr"></b></div><div class="track"><div id="cp"></div></div></div>
  <div class="btns"><button type="button" id="b1" class="primary"></button><button type="button" id="b2">Novo ciclo</button></div>
  <div class="rit"><div class="seg" id="rit" role="group" aria-label="Ritmo na checagem"><button type="button" data-k="c" aria-pressed="${r.rit==='c'}">Chocável<small>FV / TV sem pulso</small></button><button type="button" data-k="n" aria-pressed="${r.rit==='n'}">Não chocável<small>AESP / assistolia</small></button></div></div>
  <div class="drugs">
    <button type="button" class="drug" id="dA"><span class="dn">Adrenalina</span><span class="dc" id="cA">0</span><span class="dt" id="tA">ainda não</span></button>
    <button type="button" class="drug" id="dM"><span class="dn">Amiodarona</span><span class="dc" id="cM">0</span><span class="dt" id="tM">ainda não</span></button>
    <button type="button" class="drug" id="dS"><span class="dn">Choque</span><span class="dc" id="cS">0</span><span class="dt" id="tS">ainda não</span></button>
  </div>
  <details><summary>Causas reversíveis: 5H / 5T</summary>
    ${table(['5H','5T'],[['Hipovolemia','Tensão no tórax (pneumotórax)'],['Hipóxia','Tamponamento cardíaco'],['H⁺ (acidose)','Toxinas'],['Hipo/hipercalemia','Trombose pulmonar'],['Hipotermia','Trombose coronária']])}</details>
  <details><summary>Parâmetros (AHA 2025)</summary><ul class="lines"><li>Compressão 100 a 120/min, ≥ 5 cm, retorno total do tórax</li><li>Sem via aérea avançada: 30:2</li><li>Com via aérea avançada: 1 ventilação a cada 6&nbsp;s, compressão contínua</li><li>Checar ritmo e trocar compressor a cada 2 min</li></ul><ul class="lines"><li>Choque: carga do fabricante. Se desconhecida, a máxima (200&nbsp;J bifásico, 360&nbsp;J monofásico)</li></ul><ul class="lines"><li>Adrenalina 1 mg IV/IO a cada 3 a 5 min</li><li>Amiodarona 300 mg, depois 150 mg. Alternativa: lidocaína 1 a 1,5 mg/kg, depois 0,5&nbsp;a&nbsp;0,75&nbsp;mg/kg</li></ul></details>
  <div class="loghead"><b>Registro</b><span><button type="button" id="cp2" class="mini">Copiar</button><button type="button" id="rz" class="mini rst">Zerar</button></span></div>
  <div class="rlog" id="log"></div>`;
  $('tm').onclick=()=>{MET.on=!MET.on;$('tm').setAttribute('aria-pressed',MET.on);metSync()};
  $('bpm').querySelectorAll('button').forEach(b=>b.onclick=()=>{MET.bpm=+b.dataset.b;$('bpm').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  $('b1').onclick=()=>{ac();const first=!elapsed(r)&&!r.run;startStop(r);rlog(r.run?(first?'Início da RCP':'Retomada'):'Pausa')};
  $('b2').onclick=()=>{if(!r.run&&!elapsed(r))return;r.cyc=elapsed(r);r.alerted=r.alert10=false;rlog('Novo ciclo')};
  /* Toque seguido no mesmo botão em menos de 1 s é ignorado (evita dose ou choque contado duas vezes) */
  const once=(id,fn)=>{let t=0;$(id).onclick=()=>{const n=now();if(n-t>=0&&n-t<1000)return;t=n;fn()}};
  once('dA',()=>{r.adr.push(elapsed(r));rlog(`Adrenalina 1 mg (${r.adr.length}ª)`)});
  once('dM',()=>{if(r.ami.length>=2)return;r.ami.push(elapsed(r));r.amiS=r.shock;rlog(`Amiodarona ${r.ami.length===1?'300':'150'} mg`)});
  once('dS',()=>{if(!r.rit){r.rit=r.lastRit='c';r.ritT=elapsed(r);$('rit').querySelector('[data-k="c"]').setAttribute('aria-pressed','true');rlog('Ritmo chocável')}r.shock++;r.lastShock=elapsed(r);rlog(`Choque ${r.shock}`)});
  $('rit').querySelectorAll('button').forEach(b=>b.onclick=()=>{const k=b.dataset.k,prev=r.lastRit||'';r.rit=r.lastRit=k;r.ritT=elapsed(r);$('rit').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
    rlog(!prev?`Ritmo ${RITN[k]}`:prev===k?`Ritmo mantido: ${RITN[k]}`:`Mudança de ritmo: ${RITN[prev]} → ${RITN[k]}`)});
  $('cp2').onclick=()=>{const txt=r.log.map(l=>`${mmss(l.t)}  ${l.txt}`).join('\n')||'Sem registros';
    const b=$('cp2'),back=()=>setTimeout(()=>{if(b.isConnected)b.textContent='Copiar'},2000);
    copyText(txt,()=>{b.textContent='Copiado';back()},()=>{b.textContent='Falha ao copiar';back()})};
  $('rz').onclick=()=>askConfirm('Tem certeza de que deseja terminar?','O tempo, os medicamentos e o registro da RCP serão apagados.','Terminar e zerar',()=>{Object.assign(r,{t0:0,acc:0,run:false,cyc:0,alerted:false,alert10:false,adr:[],ami:[],shock:0,log:[],rit:'',lastRit:'',ritT:0,lastShock:0,amiS:0});MET.on=false;metSync();awake();cron()});
  CRON_PAINT=()=>{
    const e=elapsed(r),left=120000-(e-r.cyc);
    put('w',mmss(e));
    put('b1',r.run?'Pausar':(e?'Retomar':'Iniciar RCP'));
    const over=-left,chk=left<=0&&over<10000;
    put('cr',left>0?mmss(left):chk?mmss(10000-over+999):'+'+mmss(over-10000));
    put('cl',left>0?'Próxima checagem':chk?'Checar ritmo: máximo de 10 s':'Retome a RCP e toque em Novo ciclo');
    $('b2').classList.toggle('due',left<=0&&!chk);
    $('cp').style.transform='scaleX('+Math.max(0,Math.min(1,(e-r.cyc)/120000))+')';
    $('cp').parentElement.parentElement.dataset.state=left>0?'':'due';
    const since=a=>a.length?e-a[a.length-1]:null;
    const C=r.rit==='c',N=r.rit==='n';
    // agora: adrenalina logo no não chocável e após o 2º choque no chocável (AHA 2025, SBC 2019);
    // amiodarona 300 mg após o 3º choque e 150 mg após o 5º, intercalada com a adrenalina (SBC 2019, RCUK 2021); choque a cada ritmo chocável marcado
    const nowM=C&&(!r.ami.length?r.shock>=3:r.ami.length===1&&r.shock>=Math.max(5,(r.amiS||0)+2));
    const nowA=!r.adr.length&&(N||C&&r.shock>=2),nowS=C&&!(r.shock&&r.lastShock>=r.ritT);
    // depois da 1ª dose, a próxima adrenalina segue 3 a 5 min da última, em qualquer ritmo
    const sa=since(r.adr);put('cA',r.adr.length);
    put('tA',nowA?'fazer agora':sa==null?'ainda não':sa<180000?'próx. '+mmss(180000-sa+999):sa<300000?'fazer agora':'atrasada');
    $('dA').dataset.state=nowA?'due':sa==null?'':sa>=300000?'late':sa>=180000?'due':'';
    const sm=since(r.ami);put('cM',r.ami.length);put('tM',nowM?'fazer agora':sm==null?'ainda não':'há '+mmss(sm));
    $('dM').dataset.state=nowM?'due':'';
    put('cS',r.shock);put('tS',nowS?'fazer agora':r.shock?'há '+mmss(e-r.lastShock):'ainda não');
    $('dS').dataset.state=nowS?'due':'';
    $('dS').dataset.off=N;$('dM').dataset.off=N;
    const h=r.log.map(l=>`<div data-k="${logKind(l.txt)}"><span>${mmss(l.t)}</span><i></i><span>${escH(l.txt)}</span></div>`).reverse().join('');if($('log').dataset.h!==h){$('log').dataset.h=h;$('log').innerHTML=h||'<p class="note">Os eventos aparecem aqui com o tempo de RCP.</p>';}
  };
}

function cronDU(){
  const u=CR.u;
  $('cv').innerHTML=`<button type="button" class="contr" id="bc"></button>
  <div class="wl" id="wl"></div><div class="watch" id="w"></div>
  <div class="result" aria-live="polite" id="du"></div>
  <div class="loghead"><b>Contrações</b><span><button type="button" id="rz" class="mini rst">Zerar</button></span></div>
  <div class="laps" id="log"></div>
  <details><summary>Como interpretar</summary>${lines(`<p>Toque no início e no fim de cada contração. O app calcula a frequência em 10 min e as médias de duração e de intervalo (início a início) dos últimos 30 min.</p><p><b>Taquissistolia:</b> &gt; 5 contrações em 10 min, na média de 30 min (ACOG).</p><p>O ritmo de referência no trabalho de parto ativo varia. Correlacionar com cardiotocografia e protocolo do serviço.</p>`)}</details>`;
  $('bc').onclick=()=>{if(u.cur){u.list.push({s:u.cur,e:now()});u.cur=null}else u.cur=now();awake()};
  $('rz').onclick=()=>askConfirm('Tem certeza de que deseja zerar?','Todas as contrações registradas serão apagadas.','Zerar',()=>{u.list=[];u.cur=null;awake();cron()});
  CRON_PAINT=()=>{
    const t=now(),A=u.list,k0=duIni(t),L=A.slice(k0);
    put('bc',u.cur?'Fim da contração':'Início da contração');$('bc').dataset.on=!!u.cur;
    put('w',u.cur?mmss(t-u.cur):(L.length?mmss(t-L[L.length-1].e):'00:00'));
    const in10=L.filter(c=>c.s>=t-600000).length+(u.cur?1:0);
    const first=L.length?L[0].s:(u.cur||t),span=Math.min(t-first,1800000);
    const in30=L.filter(c=>c.s>=t-1800000).length+(u.cur?1:0);
    const avg30=span>=1800000?in30/3:null;
    const R=L.filter(c=>c.s>=t-1800000),dur=R.length?R.reduce((a,c)=>a+(c.e-c.s),0)/R.length:0;
    const ints=L.slice(1).map((c,i)=>[c.s,c.s-L[i].s]).filter(x=>x[0]>=t-1800000).map(x=>x[1]),int=ints.length?ints.reduce((a,b)=>a+b,0)/ints.length:0;
    const taqui=avg30!=null&&avg30>5;
    const el=$('du');el.style.setProperty('--state',S[taqui?'bad':'acc']);
    put('du',`<div class="big">${in10}<small>contrações / 10 min</small></div>${taqui?'<span class="pill">Taquissistolia</span>':avg30==null&&in10>5?'<span class="pill">&gt; 5 em 10 min: confirmar na média de 30 min</span>':''}
    <div class="rows"><div><span>Duração média</span><b>${R.length?Math.round(dur/1000)+' s':'sem dados'}</b></div><div><span>Intervalo médio</span><b>${ints.length?mmss(int):'sem dados'}</b></div>
    <div><span>Média/10 min (30 min)</span><b>${avg30==null?(L.length?'aguardando 30 min':'sem dados'):fmt(avg30,1)}</b></div></div>`);
    put('wl',u.cur?'Duração da contração atual':(L.length?'Desde o fim da última':'Toque ao sentir a contração'));
    const h=A.map((c,i)=>`<div><span>${i+1}. ${new Date(c.s).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit',second:'2-digit'})}</span><span>${Math.round((c.e-c.s)/1000)} s${i&&c.s-A[i-1].e<=DUG?`<small>int. ${mmss(c.s-A[i-1].s)}</small>`:''}</span></div>`).reverse().join('');
    if($('log').dataset.h!==h){$('log').dataset.h=h;$('log').innerHTML=h}
  };
}

const cidCat=c=>c.slice(0,3);
const cidChap=c=>CID10_CAP.findIndex(([a,b])=>cidCat(c)>=a&&cidCat(c)<=b);
/* Copiar texto. Sem a API (navegador antigo, app aberto dentro de outro app): cópia pelo campo de texto escondido */
function copyText(t,ok,no=()=>toast('Não foi possível copiar')){
  const old=()=>{try{const x=document.createElement('textarea');x.value=t;x.setAttribute('readonly','');x.className='vh';document.body.appendChild(x);x.select();const r=document.execCommand('copy');x.remove();r?ok():no()}catch(e){no()}};
  try{navigator.clipboard.writeText(t).then(ok,old)}catch(e){old()}}
function cidCopy(t){copyText(t,()=>toast('Copiado: '+t.split(' - ')[0]))}
function toast(m){let t=$('toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t)}t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),1600)}
const CID_SIN={__proto__:null,
'avc':['acidente vascular cerebral','infarto cerebral','hemorragia intracerebral'],'derrame cerebral':['acidente vascular cerebral','infarto cerebral','hemorragia intracerebral'],'ave':['acidente vascular cerebral'],
'iam':['infarto agudo do miocardio'],'infarto do coracao':['infarto agudo do miocardio'],'ataque cardiaco':['infarto agudo do miocardio'],
'icc':['insuficiencia cardiaca'],'falencia cardiaca':['insuficiencia cardiaca'],'dpoc':['doenca pulmonar obstrutiva cronica'],
'tep':['embolia pulmonar'],'tvp':['trombose venosa','flebotrombose','flebite e tromboflebite de outros vasos profundos'],
'ira':['insuficiencia renal aguda'],'irc':['doenca renal cronica','insuficiencia renal cronica'],'drc':['doenca renal cronica','insuficiencia renal cronica'],'doenca renal cronica':['doenca renal cronica','insuficiencia renal cronica'],
'itu':['infeccao do trato urinario','cistite'],'infeccao urinaria':['infeccao do trato urinario','cistite'],'infeccao de urina':['infeccao do trato urinario','cistite'],
'ivas':['vias aereas superiores','resfriado comum'],'dm':['diabetes mellitus'],'diabete':['diabetes'],'acucar alto':['hiperglicemia','diabetes mellitus'],'glicose alta':['hiperglicemia'],
'has':['hipertensao essencial'],'hipertensao arterial':['hipertensao essencial'],'pressao alta':['hipertensao essencial'],'pressao baixa':['hipotensao'],
'tce':['traumatismo intracraniano'],'tdah':['transtornos hipercineticos'],'toc':['transtorno obsessivo-compulsivo'],'tept':['stress pos-traumatico'],'estresse pos-traumatico':['stress pos-traumatico'],
'aids':['imunodeficiencia humana'],'sida':['imunodeficiencia humana'],'les':['lupus eritematoso disseminado'],'tb':['tuberculose'],
'depressao':['episodio depressivo','transtorno depressivo','depressao'],'ansiedade':['ansiedade','panico'],'estresse':['stress'],'bebida':['uso de alcool','alcool'],'alcoolismo':['uso de alcool','alcoolismo'],'maconha':['canabinoides'],'crack':['cocaina'],'cigarro':['fumo','tabaco','nicotina'],'tabagismo':['fumo','tabaco','nicotina'],
'dor de cabeca':['cefaleia','enxaqueca'],'dor de barriga':['dor abdominal'],'dor de ouvido':['otalgia','otite'],'dor de dente':['dentaria','dente'],'dor nas costas':['dorsalgia','lombar'],'lombalgia':['dor lombar','lumbago'],'dor no peito':['dor toracica','dor precordial','angina','dor de garganta e no peito'],'dor de garganta':['faringite','amigdalite','dor de garganta'],
'prisao de ventre':['constipacao'],'obstipacao':['constipacao'],'enjoo':['nausea'],'azia':['refluxo gastroesofagico','dispepsia'],'desmaio':['sincope'],'tontura':['vertigem','tontura'],'falta de ar':['dispneia','insuficiencia respiratoria'],'cansaco':['fadiga','mal estar'],'convulsao':['convulsoes','epilepsia'],'ataque epileptico':['epilepsia','convulsoes'],
'cancer':['neoplasia maligna','carcinoma'],'ca':['neoplasia maligna'],'tumor':['neoplasia','tumor'],'sepse':['sepse nao especificada','sepse','septicemia'],'mgus':['gamopatia monoclonal'],'cesarea':['cesariana'],'cobreiro':['herpes zoster'],'sapinho':['candidiase'],'pedra nos rins':['calculose do rim','calculo urinario'],'pedra no rim':['calculose do rim','calculo urinario'],'calculo renal':['calculose do rim'],'pedra na vesicula':['colelitiase','calculose da vesicula'],'litiase':['calculose','calculo'],
'infeccao de ouvido':['otite'],'infeccao de garganta':['faringite','amigdalite'],'tonsilite':['amigdalite'],'resfriado':['resfriado comum','nasofaringite'],'coriza':['rinite','nasofaringite'],'gripe':['influenza','gripe'],'lepra':['hanseniase'],'mono':['mononucleose'],'catapora':['varicela'],
'colesterol alto':['hipercolesterolemia'],'dislipidemia':['hiperlipidemia','hipercolesterolemia','lipoproteinas'],'trigliceridios':['hiperlipidemia'],'triglicerides':['hiperlipidemia'],'triglicerideos':['hiperlipidemia'],'sobrepeso':['obesidade'],'gordura no figado':['degeneracao gordurosa do figado','figado'],'figado gordo':['degeneracao gordurosa do figado'],'esteatose':['degeneracao gordurosa do figado'],
'hernia de disco':['transtornos de discos','deslocamento de disco'],'hernia discal':['transtornos de discos','deslocamento de disco'],'osteoartrite':['artrose'],'osteoartrose':['artrose'],'pe de atleta':['tinha dos pes'],'frieira':['tinha dos pes'],'micose de unha':['tinha das unhas'],'eczema':['dermatite'],'alergia de pele':['dermatite','urticaria'],
'pano branco':['pitiriase'],'rinorreia':['rinite'],'olho seco':['ceratoconjuntivite'],'olho vermelho':['conjuntivite'],'mao pe boca':['enterovirus','estomatite vesicular'],'teniase':['taenia'],'confusao mental':['delirium','desorientacao'],'ressaca':['intoxicacao aguda','alcool'],
'dm1':['diabetes mellitus tipo 1'],'diabetes tipo 1':['diabetes mellitus tipo 1'],'dm2':['diabetes mellitus tipo 2'],'diabetes tipo 2':['diabetes mellitus tipo 2'],'parto normal':['parto unico espontaneo'],'parto vaginal':['parto unico espontaneo','parto vaginal'],
'anemia ferropriva':['anemia por deficiencia de ferro'],'convulsao febril':['convulsoes febris'],'crise febril':['convulsoes febris'],'zika':['febres virais especificadas transmitidas por mosquitos'],'zika virus':['febres virais especificadas transmitidas por mosquitos'],'zika congenito':['doenca congenita pelo virus zika'],'zika congenita':['doenca congenita pelo virus zika'],'sindrome congenita do zika':['doenca congenita pelo virus zika'],'nefrolitiase':['calculose do rim'],
'urolitiase':['calculose do rim','calculose do ureter','calculose do trato urinario'],'ureterolitiase':['calculose do ureter'],'calculo ureteral':['calculose do ureter'],'colica renal':['colica nefretica','calculose do rim'],'hpb':['hiperplasia da prostata'],'hiperplasia prostatica':['hiperplasia da prostata'],
'mioma':['leiomioma do utero'],'miomatose':['leiomioma do utero'],'candidiase vaginal':['candidiase da vulva e da vagina'],'candidiase vulvovaginal':['candidiase da vulva e da vagina'],'vaginose':['vaginite aguda','inflamacoes especificadas da vagina'],'sindrome do panico':['transtorno de panico'],
'crise de panico':['transtorno de panico'],'burnout':['esgotamento'],'tag':['ansiedade generalizada'],'ela':['doenca do neuronio motor'],'neuropatia diabetica':['polineuropatia diabetica','mononeuropatia diabetica','com complicacoes neurologicas'],'pe diabetico':['com complicacoes circulatorias perifericas'],
'nefropatia diabetica':['glomerulares no diabetes','com complicacoes renais'],'hashimoto':['tireoidite autoimune'],'doenca de graves':['tireotoxicose com bocio difuso'],'nodulo de tireoide':['bocio nao toxico uninodular','bocio nao toxico multinodular'],'sop':['sindrome do ovario policistico'],'dip':['inflamatorias pelvicas femininas','inflamatoria nao especificada da pelve feminina','salpingite'],
'colica menstrual':['dismenorreia'],'sangramento uterino':['sangramentos anormais do utero','sangramento anormal do utero','menstruacao excessiva'],'metrorragia':['menstruacao excessiva','sangramento anormal do utero'],'diabetes gestacional':['diabetes mellitus que surge durante a gravidez','diabetes mellitus na gravidez','diabetes gestacional'],'dmg':['diabetes mellitus que surge durante a gravidez','diabetes mellitus na gravidez'],'trabalho de parto prematuro':['trabalho de parto pre-termo'],
'prematuridade':['recem-nascidos de pre-termo','imaturidade extrema','prematuridade','pre-termo'],'prematuro':['recem-nascidos de pre-termo','prematur','pre-termo'],'depressao pos parto':['comportamentais leves associados ao puerperio','associados ao puerperio'],'pre natal':['supervisao de gravidez','pre-natal'],'planejamento familiar':['anticoncepcao','contracepcao'],
'sahos':['apneia de sono'],'covid longa':['posterior a covid-19'],'sinusopatia':['sinusite'],'rinossinusite':['sinusite'],'oma':['otite media aguda','otites medias agudas'],'rolha de cerume':['cerume impactado'],
'cera no ouvido':['cerume impactado'],'perda auditiva':['perda de audicao','perda nao especificada de audicao','surdez'],'surdez':['perda de audicao','perda nao especificada de audicao','surdez'],'zumbido':['tinnitus'],'epistaxe':['epistaxis'],'sangramento nasal':['epistaxis'],
'tercol':['hordeolo'],'sca':['angina instavel','infarto agudo do miocardio','doenca isquemica aguda'],'sindrome coronariana aguda':['angina instavel','infarto agudo do miocardio','doenca isquemica aguda'],'cardiopatia chagasica':['chagas (cronica) com comprometimento cardiaco','chagas, com comprometimento cardiaco'],'fa':['fibrilacao atrial'],'ar':['artrite reumatoide','artrites reumatoides'],
'tsv':['taquicardia supraventricular'],'bav':['bloqueio atrioventricular'],'daop':['vasculares perifericas','aterosclerose das arterias das extremidades'],'doenca arterial periferica':['vasculares perifericas','aterosclerose das arterias das extremidades'],'ulcera venosa':['inferiores com ulcera','ulcera dos membros inferiores'],'abscesso perianal':['abscesso anal'],
'drge':['refluxo gastroesofagico'],'refluxo no bebe':['refluxo gastroesofagico','regurgitacao'],'h pylori':['agentes bacterianos especificados'],'helicobacter':['agentes bacterianos especificados'],'hda':['hemorragia gastrointestinal','hematemese','melena'],'hemorragia digestiva':['hemorragia gastrointestinal','hematemese','melena'],
'hematoquezia':['hemorragia do anus'],'dii':['doenca de crohn','colite ulcerativa'],'retocolite':['colite ulcerativa','retossigmoidite'],'sii':['colon irritavel'],'intestino irritavel':['colon irritavel'],'diverticulite':['doenca diverticular'],
'diverticulose':['doenca diverticular'],'varizes esofagicas':['varizes esofagianas'],'encefalopatia hepatica':['insuficiencia hepatica'],'coledocolitiase':['calculose de via biliar'],'colica biliar':['colelitiase','calculose da vesicula biliar'],'hernia hiatal':['hernia diafragmatica'],
'hernia de hiato':['hernia diafragmatica'],'varicocele':['varizes escrotais'],'torcao testicular':['torcao do testiculo'],'torcao de testiculo':['torcao do testiculo'],'lra':['insuficiencia renal aguda'],'hipercalemia':['hiperpotassemia'],
'hipocalemia':['hipopotassemia'],'potassio alto':['hiperpotassemia'],'potassio baixo':['hipopotassemia'],'desidratacao':['deplecao de volume','desidratacao'],'fascite plantar':['fibromatose da fascia plantar'],'esporao de calcaneo':['esporao do calcaneo'],
'lesao do manguito':['manguito rotador'],'lombociatalgia':['lumbago com ciatica'],'fratura de punho':['extremidade distal do radio','fratura ao nivel do punho'],'mordida de cachorro':['mordedura ou golpe provocado por cao'],'picada de cobra':['serpentes','veneno de serpente'],'acidente ofidico':['serpentes','veneno de serpente'],
'picada de escorpiao':['escorpioes','veneno de escorpiao'],'acidente escorpionico':['escorpioes','veneno de escorpiao'],'picada de aranha':['aranhas'],'intoxicacao exogena':['intoxicacao por outras drogas, medicamentos','efeito toxico de substancia nao especificada','intoxicacao'],'tentativa de suicidio':['autoprovocada intencionalmente por meios nao especificados','autointoxicacao','autoprovocada'],'overdose':['intoxicacao por narcoticos','intoxicacao por'],
'abstinencia alcoolica':['alcool sindrome estado de abstinencia'],'anafilaxia':['choque anafilatico'],'alergia alimentar':['intolerancia alimentar','gastroenterite e colite alergicas'],'angioedema':['edema angioneurotico'],'herpes labial':['dermatite vesicular devido ao virus do herpes','infeccoes pelo virus do herpes'],'hpv':['verrugas anogenitais','papilomavirus'],
'tinea':['dermatofitose','tinha','tinea'],'carcinoma basocelular':['neoplasias malignas da pele','neoplasia maligna da pele'],'pti':['purpura trombocitopenica idiopatica'],'hemofilia':['deficiencia hereditaria do fator viii','deficiencia hereditaria do fator ix'],'leucopenia':['agranulocitose'],'neutropenia febril':['agranulocitose'],
'neutropenia':['agranulocitose'],'gonorreia':['gonococica','gonorreia'],'verminose':['helmintiase intestinal nao especificada','helmintiase','helmintiases'],'sibilancia':['respiracao ofegante'],'bebe chiador':['respiracao ofegante','bronquiolite'],'colica do lactente':['outras dores abdominais'],
'assadura':['dermatite das fraldas'],'criptorquidia':['testiculo nao descido'],'testiculo nao descido':['testiculo nao descido'],'checkup':['exame medico geral','exame geral'],'check up':['exame medico geral','exame geral'],'consulta de rotina':['exame medico geral','exame geral'],
'renovacao de receita':['prescricao de repeticao'],'receita':['prescricao de repeticao'],'vacinacao':['necessidade de imunizacao','vacinacao'],'vacina':['necessidade de imunizacao','vacina'],'retirada de pontos':['curativos e suturas'],'pos operatorio':['convalescenca apos cirurgia','seguimento cirurgico'],
'acompanhante':['acompanhando pessoa doente'],'doacao de sangue':['doador de sangue'],'luto':['falecimento de um membro'],'estresse agudo':['reacao aguda ao stress'],'dor neuropatica':['nevralgia e neurite'],'neuralgia':['nevralgia'],
'neuralgia do trigemeo':['nevralgia do trigemeo'],'paralisia facial':['paralisia de bell','nervo facial'],'edema de membros':['edema localizado'],'inapetencia':['anorexia'],'linfonodomegalia':['aumento de volume dos ganglios','adenomegalia','linfadenite'],'ma digestao':['dispepsia'],
'pcr':['parada cardiaca'],'parada cardiorrespiratoria':['parada cardiaca'],'choque septico':['choque septico','sepse nao especificada','choque nao especificado','sepse'],'hiv positivo':['infeccao assintomatica pelo virus da imunodeficiencia'],'soropositivo':['infeccao assintomatica pelo virus da imunodeficiencia'],'sindrome gripal':['influenza [gripe] devida a virus nao identificado','influenza [gripe]','vias aereas superiores nao especificada'],
'srag':['influenza devida','influenza [gripe]'],'h1n1':['influenza devida'],'hernia inguinal estrangulada':['hernia inguinal unilateral'],'menisco':['menisco'],'dtm':['articulacao temporomandibular'],'atm':['articulacao temporomandibular'],
'virose':['infeccao viral','devida a virus nao especificado'],'coceira':['prurido'],'dor articular':['dor articular'],'dor muscular':['mialgia'],'labirintopatia':['funcao vestibular','vertigens perifericas'],'vppb':['vertigem paroxistica benigna'],
'gravidez de alto risco':['gravidez de alto risco'],'gestacao':['gravidez normal','gravidez','gestacao'],'gravida':['gravidez normal','gravidez']
};
const cidAlts=w=>{const o=[];if(CID_SIN[w]){o.push(...CID_SIN[w]);if(w.length>4)o.push(w)}else o.push(w);if(w.length>4){if(w.endsWith('ao'))o.push(w.slice(0,-2)+'oes');else if(w.endsWith('oes'))o.push(w.slice(0,-3)+'ao');else if(w.endsWith('s'))o.push(w.slice(0,-1))}return o};
const CID_STOP=new Set(['de','da','do','dos','das','no','na','nos','nas','e','a','o','em','por','com','para']);
/* Busca da CID-10: textos sem acento preparados uma vez (CIDX); cidMatch monta o teste da consulta uma vez por busca.
   Cada palavra casa pelo início de uma palavra do texto (x.w), como nas ferramentas e nos medicamentos */
let CIDX=null;
const cidW=t=>' '+t.replace(/[^a-z0-9]+/g,' ');
const CIDP=[],cidIRow=r=>{const n=r[1]+(CID_ANTES[r[0]]?' | '+CID_ANTES[r[0]]:'');return {c:r[0].replace('.',''),t:norm(n),w:cidW(normW(n))}};
const cidIdx=()=>{if(!CIDX){for(let i=CIDP.length;i<CID10.length;i++)CIDP.push(cidIRow(CID10[i]));CIDX=CIDP}return CIDX};
function cidMatch(k,ws){const S=CID_SIN[k];if(S){const ps=S.map(p=>' '+cidW(norm(p)).trim());return x=>ps.findIndex(p=>x.w.includes(p))}
  ws=ws.filter(w=>/[a-z0-9]/.test(w));const w2=ws.filter(w=>!CID_STOP.has(w)),al=(w2.length?w2:ws).map(a=>cidAlts(a).map(v=>' '+v.replace(/[^a-z0-9]+/g,' ').trim()));
  return x=>al.length&&al.every(a=>a.some(v=>x.w.includes(v)))?0:-1}
function cidSearch(q,k,max){if(!CID_SIN[k]&&q.includes('-')){const z=norm(q.replace(/-/g,' ').trim());if(CID_SIN[z])k=z}
  const code=q.trim().toUpperCase().replace(/[^A-Z0-9]/g,''),isc=/^[A-Z]\d/.test(code),sy=!!CID_SIN[k],m=cidMatch(k,k.split(/\s+/)),X=cidIdx(),tmp=[];
  for(let i=0;i<X.length;i++){const x=X[i],rk=isc&&x.c.startsWith(code)?0:m(x);if(rk>=0){tmp.push([rk,i]);if(!sy&&tmp.length>=max)break}}
  if(sy)tmp.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);return tmp.slice(0,max).map(x=>CID10[x[1]])}
/* Versão 2019 (em uso no SIM desde 01/2025): o SIGTAP ainda não aceita todos os códigos novos e segue com os que saíram */
const cidNota=c=>{const t=CID_NOVO.has(c)?'Novo na versão 2019. O SUS (SIGTAP) ainda não traz':c in CID_SAIU?'Saiu na versão 2019'+(CID_SAIU[c]?', agora '+CID_SAIU[c]:'')+'. O SUS (SIGTAP) ainda aceita':c in CID_ANTES?'Nome anterior: '+escH(CID_ANTES[c]):'';return t?`<small class="cnv">${t}</small>`:''};
const cidRow=r=>`<button type="button" class="item cid" data-c="${escH(r[0]+' - '+r[1])}"><div><b>${escH(r[0])}</b><span>${escH(r[1])}</span>${cidNota(r[0])}</div><i class="cpi" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8.5" y="8.5" width="11" height="11" rx="3"/><path d="M15.5 8.5V7a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v5.5a3 3 0 0 0 3 3h1.5"/></svg></i></button>`;
let CAPOK=false;function cidCapFix(){if(CAPOK||typeof CID10_CAP==='undefined')return;CAPOK=true;CID10_CAP.forEach(c=>{c[2]=c[2].replace(/\s+-\s+/,': ')})}
cidCapFix();
function cid10(view='',keep){
  const sv=view.startsWith('q:')?view.slice(2):'';
  const chH=t=>{const[c,n]=String(t).split(': ');return `<div class="chh"><small>${escH(c)}</small><b>${escH(n||c)}</b></div>`};
  let body='',back='';
  if(sv){const k=norm(sv.trim());let res=[];
    if(k.length>=2)res=cidSearch(sv,k,100);
    if(k.length<2)body='';
    else{let last=-1;body=res.map(r=>{const ch=cidChap(r[0]);const hd=ch!==last?chH(CID10_CAP[ch]?.[2]||''):'';last=ch;return hd+cidRow(r)}).join('')+(res.length>=100?'<p class="note">Mostrando 100. Refine a busca.</p>':res.length?'':'<p class="note">Nada encontrado. Confira a grafia.</p>')}
  }else if(/^c\d+$/.test(view)&&CID10_CAP[+view.slice(1)]){back='cid10';const n=+view.slice(1),[a,b,t]=CID10_CAP[n];
    body=chH(t)+CID10.filter(r=>r[0].length===3&&r[0]>=a&&r[0]<=b).map(r=>`<a class="item" href="#cid10-${escH(r[0])}"><div><b>${escH(r[0])}</b><span>${escH(r[1])}</span></div><i>›</i></a>`).join('');
  }else if(/^[A-Z]\d\d$/.test(view)&&CID10.some(r=>r[0]===view)){const ch=cidChap(view),rows=CID10.filter(r=>cidCat(r[0])===view);back='cid10-c'+ch;
    body=chH(CID10_CAP[ch]?.[2]||'')+rows.map(cidRow).join('');
  }else{body=CID10_CAP.map(([a,b,t],n)=>{const[c,nm]=t.split(': ');return `<a class="item" href="#cid10-c${n}"><div><small class="chn">${escH(c)}</small><b>${escH(a)} a ${escH(b)}</b><span>${escH(nm||t)}</span></div><i>›</i></a>`}).join('')}
  bar('CID-10',back);
  const st=keep&&$('app').querySelector('.stack');if(st)st.innerHTML=body;else{
  $('app').innerHTML=`<label class="search" aria-label="Buscar na CID-10">${ICON.search}<input id="cq" type="search" placeholder="Código ou termo" value="${escH(sv)}" autocomplete="off">${SCLR}</label>
  <div class="stack">${body}</div>
  <footer>CID-10 oficial do DATASUS, versão 2019, com os códigos de covid-19 do Ministério da Saúde. O SUS (SIGTAP) ainda usa os nomes de 2008 na maior parte dos códigos.</footer>`;
  const qi=$('cq');qi.addEventListener('input',()=>{setQ('cid10',qi.value);typed(()=>{const v=qi.value;cid10(v.trim()?'q:'+v:'',true)})})}
  $('app').querySelectorAll('.cid').forEach(b=>b.onclick=()=>cidCopy(b.dataset.c));
}

const FORMX=[['SOL GOT OFT','colírio'],['SOL GOT','solução em gotas'],['COM REV LIB PROL','comprimido revestido de liberação prolongada'],['COM LIB PROL','comprimido de liberação prolongada'],['COM REV LIB','comprimido revestido de liberação modificada'],['COM REV','comprimido revestido'],['COM ORODISP','comprimido orodispersível'],['COM SUBL','comprimido sublingual'],['COM MAST','comprimido mastigável'],['COM EFEV','comprimido efervescente'],['COM','comprimido'],['CAP GEL DURA','cápsula gelatinosa dura'],['CAP GEL MOLE','cápsula gelatinosa mole'],['CAP DURA LIB','cápsula dura de liberação modificada'],['CAP DURA','cápsula dura'],['CAP MOLE','cápsula mole'],['CAP','cápsula'],['DRG','drágea'],['PO LIOF SOL INJ','pó liofilizado para solução injetável'],['PÓ LIOF SOL INJ','pó liofilizado para solução injetável'],['PO SOL INJ','pó para solução injetável'],['PO SUS OR','pó para suspensão oral'],['PO SOL OR','pó para solução oral'],['PO EFEV','pó efervescente'],['SOL INJ','solução injetável'],['SOL DIL INFUS','solução para diluição e infusão'],['SOL INFUS','solução para infusão'],['SOL GOT OR','solução oral em gotas'],['SOL GOT OFT','colírio'],['SOL OFT','solução oftálmica'],['SOL OR','solução oral'],['SOL NAS','solução nasal'],['SOL INAL','solução para inalação'],['SOL TOP','solução tópica'],['SOL CAPI','solução capilar'],['SUS OR','suspensão oral'],['SUS INJ','suspensão injetável'],['SUS SPR NAS','spray nasal'],['XPE','xarope'],['ELX','elixir'],['EMU','emulsão'],['CREM DERM','creme'],['CREM VAG','creme vaginal'],['CREM','creme'],['POM DERM','pomada'],['POM','pomada'],['GEL','gel'],['ADES TRANSD','adesivo transdérmico'],['SUP','supositório'],['GRAN','granulado'],['AER','aerossol']];
/* Apresentação da CMED por extenso: separa dose e forma e traduz a forma palavra por palavra */
const FN={ANEL:['anel','m'],TINT:['tintura','f'],EMPL:['emplastro','m'],FIL:['filme','m'],ESPONJA:['esponja','f'],COM:['comprimido','m'],CAP:['cápsula','f'],DRG:['drágea','f'],SOL:['solução','f'],SUS:['suspensão','f'],EMU:['emulsão','f'],PO:['pó','m'],'PÓ':['pó','m'],GRAN:['granulado','m'],XPE:['xarope','m'],ELX:['elixir','m'],CREM:['creme','m'],CR:['creme','m'],POM:['pomada','f'],GEL:['gel','m'],LOC:['loção','f'],PAS:['pastilha','f'],PAST:['pastilha','f'],SUP:['supositório','m'],OVL:['óvulo','m'],ADES:['adesivo','m'],AER:['aerossol','m'],SPR:['spray','m'],SHAMP:['xampu','m'],XAMP:['xampu','m'],GOMA:['goma','f'],LIQ:['líquido','m'],ESM:['esmalte','m'],ESP:['espuma','f'],FILM:['filme','m'],IMPL:['implante','m'],LIP:['emulsão lipídica','f'],COMREV:['comprimido revestido','m'],SUSP:['suspensão','f'],COMP:['comprimido','m'],IMPLANTE:['implante','m'],DIU:['dispositivo intrauterino','m'],CUR:['curativo','m'],LIOFI:['liofilizado','m'],SAB:['sabonete','m'],COLUT:['colutório','m'],SPRAY:['spray','m']};
const FM={URET:['uretral','uretral'],UROL:['urológico','urológica'],HF:['para hemofiltração','para hemofiltração'],MICROGRAN:['com microgrânulos','com microgrânulos'],DESGRAD:['de desintegração gradual','de desintegração gradual'],AMARELO:['amarelo','amarela'],LARANJA:['laranja','laranja'],BCO:['branco','branca'],CINZA:['cinza','cinza'],AA:['de aminoácidos','de aminoácidos'],GLIC:['de glicose','de glicose'],REV:['revestido','revestida'],DURA:['duro','dura'],MOLE:['mole','mole'],LIOF:['liofilizado','liofilizada'],OFT:['oftálmico','oftálmica'],DERM:['dermatológico','dermatológica'],DER:['dermatológico','dermatológica'],TOP:['tópico','tópica'],GINEC:['ginecológico','ginecológica'],OTO:['otológico','otológica'],TRANSD:['transdérmico','transdérmica'],INAL:['inalatório','inalatória'],MATRICIAL:['matricial','matricial'],MAST:['mastigável','mastigável'],EFEV:['efervescente','efervescente'],ORODISP:['orodispersível','orodispersível'],SUBL:['sublingual','sublingual'],SUB:['sublingual','sublingual'],'SUB-LING':['sublingual','sublingual'],INJ:['injetável','injetável'],OR:['oral','oral'],ORAL:['oral','oral'],NAS:['nasal','nasal'],NASAL:['nasal','nasal'],VAG:['vaginal','vaginal'],BUC:['bucal','bucal'],CAPI:['capilar','capilar'],CAP2:['capilar','capilar'],RET:['retal','retal'],GOT:['em gotas','em gotas'],INFUS:['para infusão','para infusão'],DIL:['para diluição','para diluição'],HD:['para hemodiálise','para hemodiálise'],HEMO:['para hemodiálise','para hemodiálise'],DP:['para diálise peritoneal','para diálise peritoneal'],IRR:['para irrigação','para irrigação'],GEL2:['gelatinoso','gelatinosa'],OC:['ocular','ocular'],OCU:['ocular','ocular'],AQUOSA:['aquoso','aquosa'],PED:['pediátrico','pediátrica'],INF:['infantil','infantil'],AD:['adulto','adulto'],ADU:['adulto','adulto'],CONTROL:['controlado','controlada'],EXT:['extemporâneo','extemporânea'],DEPOT:['depot','depot'],ACUPHASE:['Acuphase','Acuphase'],REPETABS:['Repetabs','Repetabs']};
const FL={PROL:'prolongada',RETARD:'retardada',MOD:'modificada',CONT:'controlada',CONTROL:'controlada'};
/* Siglas de via pelo Vocabulário Controlado da Anvisa (2011): IA = intra-articular, IAR = intra-arterial. PERI não está nele: é peridural (Naropin 10 mg/mL, só peridural na bula) */
const ROUTE=/^(IV|IM|SC|IT|ICV|IA|IAR|IU|EPI|PERI|ID|IVIT|IVES|IO|IP|IC|INTRAVESICAL)$/,VIA={IA:'intra-articular',IAR:'intra-arterial',IU:'intrauterina',EPI:'epidural',IT:'intratecal',ICV:'intracerebroventricular',IVIT:'intravítrea',IVES:'intravesical',INTRAVESICAL:'intravesical',RET:'retal',ITRAQ:'intratraqueal',IMEDU:'intramedular',INAL:'inalatória',OR:'oral',ET:'endotraqueal',IC:'intracavernosa',PERI:'epidural',INF:'por infiltração'},ROUTE2=/^(RET|ITRAQ|IMEDU|INAL|OR|ET|INF)$/,
  /* Ordem fixa: a planilha escreve IM/IV e IV/IM, e a mesma ampola saía em duas linhas */
  VORD=r=>('IV IM SC ID EPI PERI IT'.split(' ').indexOf(r)+8)%8;
function formPT(f){const tk=f.replace(/\bP\/\s*/g,'P/ ').split(/\s+/).filter(Boolean);let out=[],g='m',noun=0,i=0,routes=[];
  while(i<tk.length){let w=tk[i];
    if(w==='P/'){i++;continue}
    if(w.includes('/')){const v=w.split('/');if(v.some(x=>ROUTE.test(x))&&v.every(x=>ROUTE.test(x)||ROUTE2.test(x))){routes.push(...v);i++;continue}}
    if(ROUTE.test(w)||w==='RET'&&routes.length){routes.push(w);i++;continue}
    if(w==='LIB'){const n=FL[tk[i+1]];out.push('de liberação '+(n||'modificada'));i+=n?2:1;continue}
    if(w==='GEL'&&noun&&out.length&&/cápsula|comprimido/.test(out[out.length-1])){out.push(FM.GEL2[g==='f'?1:0]);i++;continue}
    if(w==='CAP'&&noun&&!/^(DURA|MOLE|GEL)$/.test(tk[i+1])){out.push('capilar');i++;continue}
    if(w==='AER'&&noun){out.push('aerossol');i++;continue}
    if(w.includes('/')){const ps=w.split('/');if(ps.every(x=>FN[x]||FM[x])){out.push(ps.map(x=>FN[x]?FN[x][0]:FM[x][g==='f'?1:0]).join(', ').replace(/, (?=[^,]*$)/,' ou '));i++;continue}}
    if(FN[w]){out.push((noun?'para ':'')+FN[w][0]);g=FN[w][1];noun++;i++;continue}
    if(FM[w]){out.push(FM[w][g==='f'?1:0]);i++;continue}
    if(FL[w]){out.push(FL[w]);i++;continue}
    return null}
  if(!noun)return null;
  let t=out.join(' ').replace('solução oftálmica em gotas','colírio').replace('solução em gotas oftálmica','colírio').replace('suspensão em gotas oftálmica','suspensão oftálmica').replace('suspensão oftálmica em gotas','suspensão oftálmica').replace('solução em gotas oral','solução oral em gotas').replace('para diluição para infusão','para diluição e infusão').replace('solução para diluição injetável','solução injetável para diluição').replace('suspensão em gotas oral','suspensão oral em gotas').replace(/( em gotas)+/,' em gotas').replace('emulsão para emulsão lipídica','emulsão lipídica').replace('para pó inalatório','com pó para inalação').replace(/^(.+) para (cápsula (?:gelatinosa )?(?:dura|mole))$/,'$2 com $1').replace('loção para creme','loção cremosa').replace('gel para creme','gel creme');
  return (t+(routes.length?' '+routes.sort((a,b)=>VORD(a)-VORD(b)).map(r=>VIA[r]||r).join(', ').replace(/, (?=[^,]*$)/,' ou '):'')).replace('implante intravítrea','implante intravítreo')}
/* Milhar sempre com ponto: a planilha traz 5000 UI e 5.000 UI para a mesma dose */
const medForm=s=>medForm0(s).replace(/\bDOSE\b/g,'dose').replace(/\/INAL\b/g,'/inalação').replace(/\/DIA\b/g,'/dia').replace(/\bMMOL\b/g,'mmol').replace(/\bMCL\b/g,'mcL').replace(/\bKBQ\b/g,'kBq').replace(/\bMUI\b/g,'milhões UI').replace(/\bMBQ\b/g,'MBq').replace(/ 24 H$/,' (24 h)').replace(/\bMILHÕES\b/g,'milhões').replace(/\bGLICOSE\b/g,'de glicose').replace(/\/CM2\b/g,'/cm²').replace(/\d[\d.,]*(?=\s?(?:UI|U|mg|mcg|g|mL|mEq|mmol|MBq)\b)/g,t=>/^\d{4,}(,|$)/.test(t)?t.replace(/^\d+/,n=>n.replace(/\B(?=(\d{3})+$)/g,'.')):t);
function medForm0(s){let t=s.replace(/(\d)(MG|MCG|ML|G|UI|MEQ)\b/g,'$1 $2').replace(/\s*\/\s*(?=[A-Z0-9])/g,'/').replace(/\bMCG\b/g,'mcg').replace(/\bMG\b/g,'mg').replace(/\bML\b/g,'mL').replace(/\bG\b/g,'g').replace(/\bMEQ\b/g,'mEq');
  t=t.replace(/\/24H\b/g,'/24 h').replace(/\s*\+\s*/g,' + ').replace(/(\d),0+(?!\d)/g,'$1').replace(/(\d,\d*[1-9])0+(?!\d)/g,'$1').replace(/\(\s+/g,'(').replace(/\s+\)/g,')');
  const one=t=>{const m=t.match(/^(.*?[\d)%]\s*(?:mg|mcg|g|mL|UI|mEq|%|U|MBq|KBQ|MMOL|MCL|MUI|UEL|CH|DH|UFC|UFP|DL50|MU)?(?:\/[\dA-Za-z,]+(?: (?:UI|mg|mcg|mL|MCL))?)*\)?)\s+([A-ZÁÉÍÓÚÂÊÔÃÕÇ][A-ZÁÉÍÓÚÂÊÔÃÕÇ\/\- ]*)$/); if(m){const f=formPT(m[2].trim());if(f)return (m[1]+', '+f).replace(/\s+/g,' ').trim()} if(/^[A-ZÁÉÍÓÚÂÊÔÃÕÇ][A-ZÁÉÍÓÚÂÊÔÃÕÇ\/\- ]*$/.test(t.trim())){const f=formPT(t.trim());if(f)return f.charAt(0).toUpperCase()+f.slice(1)} return null};
  const segs=t.split(/\s*\+\s*(?=\d)/);if(segs.length>1){const rs=segs.map(one);if(rs.every(Boolean))return rs.join(' + ')}
  /* kit com comprimidos diferentes: separa depois de cada forma */
  const kit=t.replace(/([A-Z]{3}| OR)\s*[+\/]\s*(?=[\d(])/g,'$1\n').split('\n');if(kit.length>1){const rs=kit.map(x=>one(x.trim()));if(rs.every(Boolean))return rs.join(' + ')}
  const r1=one(t);if(r1)return r1;
  for(const[a,b]of FORMX){const re=new RegExp('\\b'+a.replace(/ /g,'\\s+')+'\\b');if(re.test(t)){t=t.replace(re,', '+b);break}}
  return t.replace(/\bIV\/IM\b|\bIM\/IV\b/,'IV ou IM').replace(/\s+/g,' ').replace(/\s+,/g,',').trim()}
/* Sinônimos de Medicamentos: texto digitado (sem acento) → trechos do nome do princípio ativo na CMED (começo de palavra).
   Só vale para a consulta inteira; cada trecho tem que existir na base (o checar.py acusa os que não existem) */
const MED_SIN={__proto__:null,
'penicilina':['benzilpenicilina','fenoximetilpenicilina'],'penicilina benzatina':['benzilpenicilina benzatina'],'penicilina g benzatina':['benzilpenicilina benzatina'],'penicilina cristalina':['benzilpenicilina potassica'],'penicilina procaina':['benzilpenicilina procaina'],
'potassio':['cloreto de potassio','citrato de potassio','iodeto de potassio'],'magnesio':['sulfato de magnesio','hidroxido de magnesio'],'calcio':['carbonato de calcio','gliconato de calcio','cloreto de calcio'],'sodio':['cloreto de sodio','bicarbonato de sodio'],
'pvpi':['iodopovidona'],'povidona':['iodopovidona'],'glicerina':['glicerol'],'nitrofurazona':['nitrofural'],'isofana':['insulina humana nph'],'insulina isofana':['insulina humana nph'],'fator 8':['fator viii'],'fator 9':['fator ix'],'fator 13':['fator xiii'],
'triplice viral':['vacina sarampo, caxumba, rubeola (atenuada)'],'tetra viral':['vacina sarampo, caxumba, rubeola e varicela'],'triplice bacteriana':['vacina adsorvida difteria, tetano e pertussis'],'dtp':['vacina adsorvida difteria, tetano e pertussis'],
'dtpa':['vacina adsorvida difteria, tetano e pertussis (acelular)','vacina adsorvida difteria, tetano, pertussis','vacina pentavalente','vacina hexavalente'],'dt':['vacina adsorvida difteria e tetano'],'dupla adulto':['vacina adsorvida difteria e tetano'],'vacina antitetanica':['vacina adsorvida difteria e tetano','vacina adsorvida difteria, tetano'],
'antirrabica':['vacina raiva','imunoglobulina antirrabica'],'vacina antirrabica':['vacina raiva'],'catapora':['vacina varicela'],'vsr':['vacina virus sincicial','nirsevimabe','palivizumabe'],'vip':['vacina poliomielite 1, 2 e 3'],'vop':['vacina poliomielite 1 e 3'],
'cetrimida':['hipromelose'],'dextrana 70':['dextrana + hipromelose'],'cloridrato de hidroxocobalamina':['hidroxocobalamina'],'beladona':['atropa belladonna'],'diu':['levonorgestrel'],'pilula do dia seguinte':['levonorgestrel'],
'soro antiofidico':['imunoglobulina heterologa contra veneno de bothrops','imunoglobulina heterologa contra veneno de crotalus','imunoglobulina heterologa contra veneno de micrurus','imunoglobulina heterologa contra o veneno de lachesis'],'antiofidico':['imunoglobulina heterologa contra veneno de bothrops','imunoglobulina heterologa contra veneno de crotalus','imunoglobulina heterologa contra veneno de micrurus','imunoglobulina heterologa contra o veneno de lachesis'],
'silimarina':['silybum marianum'],'cardo mariano':['silybum marianum'],'sene':['senna alexandrina'],'maracuja':['passiflora'],'isoflavona':['glycine max'],'hiperico':['hypericum'],'guaco':['mikania glomerata'],'psyllium':['plantago ovata'],'garra do diabo':['harpagophytum'],
'metimazol':['tiamazol'],'orlipastat':['orlistate'],'flurandrenolida':['fludroxicortida'],'carboximetilcelulose':['carmelose'],'eritropoetina':['alfaepoetina'],'eritropoietina':['alfaepoetina'],'levedura':['saccharomyces'],'hidrobrometo de citalopram':['bromidrato de citalopram'],'maleato acido de timolol':['maleato de timolol'],'trometamol cetorolaco':['cetorolaco'],'lisinato de clonixina':['clonixinato'],
'aas':['acido acetilsalicilico'],'aspirina':['acido acetilsalicilico'],'hctz':['hidroclorotiazida'],'sf':['cloreto de sodio'],'soro fisiologico':['cloreto de sodio'],
'nacl':['cloreto de sodio'],'sg':['glicose'],'soro glicosado':['glicose'],'ringer lactato':['ringer com lactato'],'ringer':['ringer'],'rl':['ringer com lactato'],'npt':['nutricao parenteral'],'nifedipina':['nifedipino'],'clorfenamina':['maleato de clorfeniramina'],'gonadotrofina':['gonadotropina'],'messalazina':['mesalazina'],'glicazida':['gliclazida'],
'kcl':['cloreto de potassio'],'mgso4':['sulfato de magnesio'],'ntg':['nitroglicerina'],'gluconato de calcio':['gliconato de calcio'],'gluconato':['gliconato de calcio'],
'vitamina c':['acido ascorbico'],'vit c':['acido ascorbico'],'vitamina b12':['cianocobalamina'],'vit b12':['cianocobalamina'],'b12':['cianocobalamina'],
'vitamina b1':['tiamina'],'vitamina b2':['riboflavina'],'vitamina b3':['nicotinamida'],'vitamina b5':['pantotenato'],'vitamina b6':['piridoxina'],
'vitamina b9':['acido folico','levomefolato'],'folato':['acido folico','levomefolato'],'vitamina d':['colecalciferol'],'vitamina a':['retinol'],
'vitamina e':['racealfatocoferol','tocoferol'],'vitamina k':['fitomenadiona'],
'acetaminofeno':['paracetamol'],'acetaminophen':['paracetamol'],'metamizol':['dipirona'],'metamizole':['dipirona'],'adrenalina':['epinefrina'],
'epinephrine':['epinefrina'],'noradrenalina':['norepinefrina'],'norepinephrine':['norepinefrina'],'albuterol':['salbutamol'],'furosemide':['furosemida'],
'warfarin':['varfarina'],'lidocaine':['lidocaina'],'metoclopramide':['metoclopramida'],'dexamethasone':['dexametasona'],'prednisone':['prednisona'],
'levothyroxine':['levotiroxina'],'simvastatin':['sinvastatina'],'amlodipine':['anlodipino'],'amlodipina':['anlodipino'],'insulina regular':['insulina humana regular'],'insulina nph':['insulina humana nph'],'spironolactone':['espironolactona'],'omeprazole':['omeprazol'],
'ketoconazole':['cetoconazol'],'nystatin':['nistatina'],'penicilina g':['benzilpenicilina'],'penicillin g':['benzilpenicilina'],'ceftriaxone':['ceftriaxona'],
'azithromycin':['azitromicina'],'vancomycin':['vancomicina'],'fluconazole':['fluconazol'],'acyclovir':['aciclovir'],'morphine':['morfina'],'codeine':['codeina'],
'nitroglycerin':['nitroglicerina'],'isosorbide':['isossorbida'],'amiodarone':['amiodarona'],'atropine':['atropina'],'naloxone':['naloxona'],'dobutamine':['dobutamina'],
'dopamine':['dopamina'],'hydrocortisone':['hidrocortisona'],'methylprednisolone':['metilprednisolona'],'oxytocin':['ocitocina'],'terbutaline':['terbutalina'],
'ipratropium':['ipratropio'],'budesonide':['budesonida'],'hydrochlorothiazide':['hidroclorotiazida'],'bisacodyl':['bisacodil'],'metronidazole':['metronidazol'],
'cephalexin':['cefalexina'],'ceftazidime':['ceftazidima'],'albendazole':['albendazol'],'fentanyl':['fentanila'],'clindamycin':['clindamicina'],
'amoxicillin':['amoxicilina'],'piperacillin':['piperacilina'],'rifampin':['rifampicina'],'doxycycline':['doxiciclina'],'sertraline':['sertralina'],
'fluoxetine':['fluoxetina'],'amitriptyline':['amitriptilina'],'carbamazepine':['carbamazepina'],'phenytoin':['fenitoina'],'phenobarbital':['fenobarbital'],
'valproate':['valproato','divalproato'],'tranexamic acid':['acido tranexamico']
};
/* Busca pela classe ("betabloqueador" não achava nada): o termo do dia a dia vira trechos da classe; as outras palavras casam direto com o texto dela */
const CLS_SIN={__proto__:null,'corticoide':'corticosteroid','anticoncepcional':'contracept','betabloqueador':'betabloq|bloqueadores alfa e beta','ibp':'inibidores da bomba','ieca':'inibidores da eca','aine':'aine|outros anti ?inflam|anti ?inflamat',
'antiinflamatorio':'aine|outros anti ?inflam|anti ?inflamat','anti inflamatorio':'aine|outros anti ?inflam|anti ?inflamat','antialergico':'antialergic|anti ?histaminic','opioide':'opioid|analgesicos narcotic','quinolona':'fluoroquinolon','bifosfonato':'bisfosfonat',
'anticoagulante':'heparinas|antagonistas da vitamina k|inibidores diretos d','broncodilatador':'agonistas beta|anticolinergicos inalat|anticolinergicos com|antiasmaticos/dpoc xantin','vermifugo':'anti ?helmintic|esquistoss','antiparasitario':'anti ?helmintic|esquistoss|outros antiparasit|outros antiprotozo|nitroimidaz|ectoparasit',
'antihipertensivo':'anti ?hipertensivos de|inibidores da eca|bloqueadores do receptor de angio|antagonistas da angio|bloqueadores dos canais|antagonistas do calcio assoc|betabloqueadores (?!oft)|diureticos (?:tiaz|sulf)','anti hipertensivo':'anti ?hipertensivos de|inibidores da eca|bloqueadores do receptor de angio|antagonistas da angio|bloqueadores dos canais|antagonistas do calcio assoc|betabloqueadores (?!oft)|diureticos (?:tiaz|sulf)',
'anticonvulsivante':'anticonvuls|antiepilep|gabapentin','antiepileptico':'anticonvuls|antiepilep|gabapentin','hipoglicemiante':'antidiabetic|associacoes de antidiab|associacoes de inibidores dpp|associacao de antidiab|combinacoes antidiab|insulinas','antidepressivo':'antidepressiv|outros antidepressiv|inibidores seletivos da recapt','antiviral':'antivira|outros antivira|inibidores da neuram','diuretico':'diuretic|outros diuretic|agentes diuretic|antagonistas da aldost','imunossupressor':'imunossupress|outros imunossup|inibidores da calcineurina|inibidores de mtor|inibidores da dhodh|inibidores de jak \\(imuno',
'contraste':'agente diagnostico','vasopressor':'estimulantes cardiacos|vasopressina'};
function clsTest(k,tudo){const s=k.replace(/s$/,'');
  if(/^(antibiotico|antimicrobiano)$/.test(s))return(t,i)=>/antimicrobiano/.test(MED.d[i][3][1]);
  if(CLS_SIN[s]){const r=new RegExp('(^|\\| )(?:'+CLS_SIN[s]+')');return t=>r.test(t)}
  const ws=wsOf(k).filter(w=>!STOPW.has(w));if(k.length<3||!ws.length)return null;
  const rs=k.length<4?[new RegExp('(^|[^a-z0-9])'+k+'($|[^a-z0-9])')]:ws.map(w=>wre(w.length>4?w.replace(/l$/,''):w)),p=ws[0].length>4?ws[0].replace(/l$/,''):ws[0];
  return t=>rs.every(r=>r.test(t))&&(tudo||t.startsWith(p)||t.includes('| '+p))}
/* Busca de medicamentos: textos sem acento preparados uma vez (MEDX) */
let MEDX=null;
/* c: princípios ativos sem o sal ("cloridrato de metformina" → "metformina"; "cloreto de sódio" fica inteiro); p: marcas, a de referência vale mais; v: nº de produtos */
const SALM=/^\S+(?:ato|eto|ito)(?: (?:di|mono)?sodico)? de (?!(?:sodio|potassio|calcio|magnesio|zinco|litio|aluminio|amonio|bario|prata|ferro)\b)/;
const MEDP=[],medRow=m=>{const n=norm(m[0]),cl=String(m[1]);return{k:norm(cl)+' | '+norm(cl.replace(/-/g,' ')),h:normW(m[0]+' '+m[2].map(p=>p[0]).join(' ')),w:' '+n,c:n.split(' + ').map(x=>x.replace(SALM,'')),p:m[2].filter(p=>p[1]!=='Genérico').map(p=>[norm(p[0]),p[1]==='Referência'?8:2]),v:m[2].length}};
const medIdx=()=>{if(!MEDX){for(let i=MEDP.length;i<MED.d.length;i++)MEDP.push(medRow(MED.d[i]));MEDX=MEDP}return MEDX};
/* Índices preparados em fatias de até 8 ms depois da primeira tela (não trava o toque em celular lento).
   Se a busca chegar antes do fim, cidIdx e medIdx completam o que falta na hora */
function idxWarm(){const t0=performance.now();
  while(performance.now()-t0<8){
    if(!CIDX){for(let n=0;n<40&&CIDP.length<CID10.length;n++)CIDP.push(cidIRow(CID10[CIDP.length]));if(CIDP.length>=CID10.length)CIDX=CIDP}
    else if(!MEDX){for(let n=0;n<10&&MEDP.length<MED.d.length;n++)MEDP.push(medRow(MED.d[MEDP.length]));if(MEDP.length>=MED.d.length)MEDX=MEDP}
    else return}
  setTimeout(idxWarm,16)}
/* tudo: na página de Medicamentos a palavra pode estar no meio da classe ("glaucoma"); na tela inicial, só no começo ("hipertensão arterial" não traz remédio de hipertensão pulmonar) */
function medSearch(k,tudo){k=k.replace(/ (?:hemi|mono|sesqui|di|tri|tetra|penta|hexa|hepta)[ -]?h?idratad[oa]\b| (?:anidr|micronizad)[oa]\b/g,'');const X=medIdx(),S=MED_SIN[k];
  if(S){const P=S.map(p=>' '+p),res=[];X.forEach((x,i)=>{const j=P.findIndex(p=>x.w.includes(p));if(j>=0)res.push([j,i])});
    return res.sort((a,b)=>a[0]-b[0]||MED.d[a[1]][0].length-MED.d[b[1]][0].length).map(a=>a[1])}
  /* Ordem: nome ou marca igual ao digitado; depois, quem começa com o texto, primeiro o remédio com mais produtos à venda (o mais usado); associação vale metade; por último, quem só casa pela classe */
  const ws=wsOf(k),rs=ws.map(wre),a=ws[0],res=[],cl=clsTest(k,tudo);
  if(a)X.forEach((x,i)=>{if(!rs.every(r=>r.test(x.h))){if(cl&&cl(x.k,i))res.push([i,x.v/1e3-1]);return}const so=x.c.length<2;
    res.push([i,(so&&x.c[0]===k||x.p.some(p=>p[0]===k)?1e4:0)+(x.c.some(c=>c.startsWith(a)||c.startsWith('acido '+a)||c.startsWith('insulina '+a))?x.v*(so?1:.5):0)+Math.max(0,...x.p.map(p=>p[0].startsWith(k)?p[1]:0))+x.v/1e3])});
  return res.sort((a,b)=>b[1]-a[1]||MED.d[a[0]][0].length-MED.d[b[0]][0].length).map(r=>r[0])}
function med(view='',keep){
  if(/^\d+$/.test(view))return medDetail(+view);
  if(!keep)bar('Medicamentos','');
  const q=view.startsWith('q:')?view.slice(2):'';const k=norm(q.trim());
  let res=[];
  if(k.length>=2)res=medSearch(k,1);
  const lista=`${k.length<2?'':res.length?res.slice(0,60).map(i=>{const m=MED.d[i];const b=[...new Set(m[2].filter(p=>p[1]!=='Genérico').map(p=>tc(p[0])))];return `<a class="item" href="#med-${i}"><div><b>${escH(nm(m[0]))}</b><span>${escH(b.join(', ')||'Genéricos')}</span></div><i>›</i></a>`}).join('')+(res.length>60?`<p class="note">Mostrando 60 de ${res.length}. Refine a busca.</p>`:''):'<p class="note">Nada encontrado. Confira a grafia.</p>'}`;
  const s0=keep&&$('app').querySelector('.stack');if(s0){s0.innerHTML=lista;return}
  $('app').innerHTML=`<label class="search" aria-label="Buscar medicamento">${ICON.search}<input id="mq" type="search" placeholder="Nome, marca ou classe" value="${escH(q)}" autocomplete="off">${SCLR}</label>
  <div class="stack">${lista}</div>
  <div class="legend">
  <div><span class="tag">Referência</span><span>Marca eleita pela ANVISA como padrão de comparação para genéricos e similares.</span></div>
  <div><span class="tag">Genérico</span><span>Mesmo princípio ativo, dose e forma do referência, com bioequivalência comprovada. Leva o nome do princípio ativo.</span></div>
  <div><span class="tag">Similar</span><span>Mesmo princípio ativo, dose e forma do referência, mas com nome comercial próprio.</span></div>
  <div><span class="tag">Novo</span><span>Registrado como medicamento novo, mas fora da lista de referência.</span></div>
  <div><span class="tag">Biológico</span><span>Vem de organismo vivo ou de biotecnologia, como vacinas, insulinas e anticorpos.</span></div>
  <div><span class="tag">Específico</span><span>Soros, vitaminas, minerais e outros sem genérico correspondente.</span></div>
  <div><span class="tag">Hospitalar</span><span>Apresentação de uso restrito a hospitais e clínicas.</span></div></div>
  <footer>Lista CMED/ANVISA (${escH(MED.pub.replace('Publicada em ','publicada em ').replace(/\s\d+h\d+min\.?/,''))})</footer>`;
  const qi=$('mq');qi.addEventListener('input',()=>{setQ('med',qi.value);typed(()=>{const v=qi.value;med(v.trim()?'q:'+v:'',true)})});
}
const sc=s=>{s=String(s).toLowerCase();return s.replace(/[a-zà-ú]/,c=>c.toUpperCase())};
/* Classe terapêutica: os dados já vêm revisados; texto cru da CMED (com código) é limpo aqui */
const ACR=new Set(['BPH','HIV','ECA','JAK','EGFR','RSV','HPV','HDAC','PCSK9','CFTR','TNF','DPOC','HCV','HBV','CGRP','AINE','AINES','SNC','UV','II','III','IV','DNA','RNA','GABA','MAO','HER2','PD-1','PD-L1','ALK','BRAF','MEK','PARP','VEGF','IL','CDK','BTK','SGLT2','PDE4','PDE5','B1','B2','B6','B12','GLP-1','DPP-4','LHRH','GNRH','TSH','FSH','LH','HCG','ACTH','ADH','EPO','IGF','5-ARI']);
const clsTxt=t=>{if(!/^[A-Z0-9]+ - /.test(t))return t;const o=String(t).replace(/^[A-Z0-9]+ - /,'').replace(/\s*\((?:[A-Z]\d+[A-Z0-9]*|<=?\s*\d+\s*ML)\)/gi,'').trim();
  return sc(o).replace(/[A-Za-zÀ-ú0-9][A-Za-zÀ-ú0-9\-]*/g,w=>ACR.has(w.toUpperCase())?w.toUpperCase():w)};
/* Nome do princípio ativo: os dados já vêm com siglas, gêneros e autores na grafia certa; só a 1ª letra sobe */
const nm=s=>s.replace(/[a-zà-ú]/i,c=>c.toUpperCase());
/* Marca (a CMED manda tudo em maiúscula): Glifage XR, Cloreto de Sódio, Depo-Provera. Sigla sem vogal de 2 a 4 letras fica maiúscula; as com vogal estão na lista */
const TCMIN=/^(?:d[aeo]s?|e|com|para|em|sem|por|contra)$/,TCU={mg:'mg',mcg:'mcg',ml:'mL',meq:'mEq',g:'g',ui:'UI',l:'L'},
  TCSIG=/^(?:aas|asa|odt|ec|er|od|iv|im|ev|ap|ipv|acwy|ad|ii+|vii+|ix|ade|abc|hfa|tiv|es|pi|ems|odc|ba|lqfex|laqfa)$/;
const tc=s=>s.toLowerCase().replace(/[a-zà-ú\dº]+/g,(w,i,t)=>{const a=t.slice(0,i),d=t.slice(i+w.length);
  if(TCU[w]&&/\d ?$|\/$/.test(a))return TCU[w];
  if(/^\d[ab]$|^\d\dh$/.test(w)||a&&d&&!/-$/.test(a)&&(TCMIN.test(w)||w==='a'&&/^ \d/.test(d)))return w;
  return TCSIG.test(w)||w.length>1&&w.length<5&&!/[aeiouyà-ú\dº]/.test(w)?w.toUpperCase():w.replace(/[a-zà-ú]/,c=>c.toUpperCase())});
let MEDBACK='med';
/* Validade e quantidade por receita (Portaria 344, arts. 41 a 60): rx[4] = dias de tratamento; 'M' = parte controle especial, parte Notificação A */
function rxLim(m){const l=m[3][4],inj=m[2].some(p=>p[4].some(a=>/INJ|INFUS/.test(a))),amp=inj?'5 ampolas ou, nas outras formas, ':'';
  return 'Validade: 30 dias. Quantidade: até '+amp+(l==='M'?'60 dias de tratamento no controle especial e 30 dias na Notificação A':l===180?'6 meses de tratamento':l+' dias de tratamento')+'.'+(m[3][0]==='B2'||m[0]==='cloridrato de fenfluramina'?'':' Para quantidade maior, justificar com CID ou diagnóstico e posologia.')}
/* Aviso de segurança embaixo de Apresentações: só quando a mesma página junta formas que a bula diz não serem equivalentes */
const MEDAV={__proto__:null,'cloridrato de fexofenadina + cloridrato de pseudoefedrina':'Não partir nem mastigar. No Allegra D, a pseudoefedrina é de liberação prolongada; as bulas atuais do Allexofedrin D e do genérico da EMS só dizem "camada dupla".','anfotericina B':'A lipossomal (AmBisome) e a desoxicolato (Anforicin B) têm doses diferentes: não trocar uma pela outra.',
'cloridrato de doxorrubicina':'A lipossomal peguilada (suspensão de liberação prolongada) e a convencional não são intercambiáveis.',
'cloridrato de irinotecano':'O lipossomal (Onivyde) não é equivalente ao convencional: não trocar um pelo outro.',
'nimesulida betaciclodextrina':'400 mg do complexo equivalem a 100 mg de nimesulida.',
'metotrexato':'100 mg/mL é hipertônico: a bula do Fauldmetro proíbe a via intratecal nessa concentração.'};
function medDetail(i){const m=MED.d[i];if(!m)return med();
  bar('Medicamento',MEDBACK);
  /* Uma linha por apresentação, em ordem de dose (0,25 antes de 0,5; mcg e g comparados em mg) */
  const nS=d=>(d.split(', ')[0].match(/[\d.]*\d(?:,\d+)?/g)||[]).map(x=>+x.replace(/\./g,'').replace(',','.')),nU=d=>{const v=nS(d)[0]||0;return /^[^a-zµ]*mcg/i.test(d)?v/1000:/^[^a-z]*g\b/i.test(d)?v*1000:v};
  const porDose=(a,b)=>{const x=nS(a),y=nS(b);let r=nU(a)-nU(b);for(let j=1;!r&&j<Math.min(x.length,y.length);j++)r=x[j]-y[j];return r||a.localeCompare(b,'pt',{numeric:true})},chD=a=>a.replace(/[\d.]*\d(?:,\d+)? (?:g|mg|mcg)(?=[,/ ])/g,d=>+nU(d).toFixed(6)+' mg'),dose={};
  /* Mesma dose escrita em duas unidades (1 g e 1.000 mg; 50 mcg e 0,05 mg) fica em uma linha só, na forma mais curta */
  for(const a of new Set(m[2].flatMap(p=>p[4].map(medForm)))){const k=chD(a);if(!dose[k]||a.length<dose[k].length)dose[k]=a}
  /* "10 mg/g, creme" sai quando existe "10 mg/g, creme dermatológico": é a mesma, sem a via escrita na planilha (fica se houver também vaginal ou outra) */
  const todas=Object.values(dose),semVia=a=>{const v=todas.filter(b=>b.startsWith(a+' ')).map(b=>b.slice(a.length+1));return v.length&&v.every(x=>/^(oral( em gotas)?|creme|dermatológic[oa]|tópic[oa]|transdérmico|inalatória oral)$/.test(x))};
  const pres=todas.filter(a=>!semVia(a)).sort(porDose);
  /* Marcas por tipo: uma caixa por grupo, laboratório à vista; genéricos viram só a lista de laboratórios */
  const gen=[],GR=[['Referência',['Referência']],['Novos',['Novo']],['Biológicos',['Biológico']],['Similares',['Similar']],['Específicos',['Específico']],['Fitoterápicos',['Fitoterápico']],['Outros',null]].map(g=>({t:g[0],k:g[1],p:[]}));
  for(const p of m[2])(p[1]==='Genérico'?gen:(GR.find(g=>g.k&&g.k.includes(p[1]))||GR[6]).p).push(p);
  {const u={};gen.splice(0).forEach(p=>{const q=u[p[2]];if(q){q[3]=q[3]&&p[3];q[4]=[...new Set([...q[4],...p[4]])]}else gen.push(u[p[2]]=[...p])})}
  const az=(a,b)=>a.localeCompare(b,'pt'),hosp=p=>p[3]?'<span class="tag">Hospitalar</span>':'',paOf=p=>[...new Set(p[4].map(medForm))].sort(porDose).map(a=>`<div class="pa">${escH(a)}</div>`).join('');
  const linha=(p,n,sub)=>`<details class="prod"><summary><span class="pn">${escH(n)}${sub?`<small>${escH(sub)}</small>`:''}</span><span class="ptags">${hosp(p)}</span><span class="chev" aria-hidden="true">›</span></summary>${paOf(p)}</details>`;
  const grupo=(t,l,h)=>l.length?`<section class="mgr"><h3>${t} <span class="mgn">${l.length}</span></h3><div class="mgl">${h}</div></section>`:'';
  const marcas=GR.map(g=>{g.p.sort((a,b)=>az(a[0],b[0])||az(a[2],b[2]));return grupo(g.t,g.p,g.p.map(p=>linha(p,tc(p[0]),p[2])).join(''))}).join('')+grupo('Genéricos',gen.sort((a,b)=>az(a[2],b[2])),gen.map(p=>linha(p,p[2],'')).join(''));
  const rx=m[3];
  const chips=[];if(rx&&rx[3])chips.push(/^[ABC]/.test(rx[3])?'Lista '+rx[3]+' (Portaria 344)':rx[3]);if(rx&&/com retenção|^Receita com retenção/.test(rx[1]))chips.push('Retém receita');
  $('app').innerHTML=`<header class="medh"><h2>${escH(nm(m[0]))}</h2>${[].concat(m[1]).map(c=>`<p class="note">${escH(clsTxt(c))}</p>`).join('')}</header>
  <div class="rx2"><div class="rxh"><div><b>${escH(rx?rx[1]:'Sem informação de receita')}</b></div></div>
  ${chips.length?`<div class="rxc">${chips.map(c=>`<span>${escH(c)}</span>`).join('')}</div>`:''}${rx&&rx[2]?`<p class="rxn">${escH(rx[2])}</p>`:''}${rx&&rx[4]?`<p class="rxn">${rxLim(m)}</p>`:''}${rx&&/antimicrobiano/.test(rx[1])&&!/hospitalar/.test(rx[2])?'<p class="rxn">Tratamento acima de 30 dias: a receita vale por 90 dias se indicar uso contínuo e a quantidade para cada 30 dias (RDC 471/2021).</p>':''}</div>
  <p class="sec tit">Apresentações</p>${MEDAV[m[0]]?`<p class="note">${MEDAV[m[0]]}</p>`:''}${MED.ord.includes(i)?'<p class="note">Doses na ordem da embalagem, que pode ser diferente da ordem do nome.</p>':''}<div class="plist">${pres.map(x=>`<div>${escH(x)}</div>`).join('')}</div>
  <p class="sec tit">Marcas e fabricantes</p><div class="stack">${marcas}</div>
  <footer>${rx&&/2 vias/.test(rx[1])?'As 2 vias valem para a receita em papel. A eletrônica dispensa a 2ª via (RDC 1.000/2025).<br>':''}Fontes: lista CMED/ANVISA; receita pela Portaria 344/1998, RDC 1.036/2026, IN 360/2025 e IN 285/2024</footer>`;window.scrollTo(0,0)}

/* Instalação no celular */
const SITE='https://rictav27.github.io/medprumo/';
const SHARE_IC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8l7.4-4.4M8.3 13.2l7.4 4.4"/></svg>';
const shareRow=()=>`<button type="button" class="slink" id="shbt" aria-haspopup="dialog"><span class="sli">${SHARE_IC}</span><span class="slt">Compartilhar o app<small>QR code e link</small></span><i aria-hidden="true">›</i></button>`;
function shareBox(opener){
  showBox('Compartilhar',`<div class="qrbox">${QR_SVG}<span class="note">Aponte a câmera do celular para abrir o app</span></div>
  <div class="lnkbox"><span class="lnk">${SITE.replace('https://','').replace('.io/','.io/<wbr>').replace('27.','27.<wbr>')}</span><button type="button" class="cpy" id="cpy">Copiar link</button></div>${navigator.share?'<button type="button" class="cpy shnat" id="shnat">Enviar por outro app</button>':''}`,opener);
  $('cpy').onclick=()=>{const ok=()=>{$('cpy').textContent='Copiado';toast('Link copiado')};
    copyText(SITE,ok)};
  const n=$('shnat');if(n)n.onclick=()=>navigator.share({title:'MedPrumo',text:'Calculadoras, escores, medicamentos e CID-10',url:SITE}).catch(()=>{});
}
let INSTALL_EVT=null,INST_TAB='';
addEventListener('beforeinstallprompt',e=>{e.preventDefault();INSTALL_EVT=e;if(location.hash==='#instalar')instalar()});
addEventListener('appinstalled',()=>{INSTALL_EVT=null;if(location.hash==='#instalar')instalar()});
function isInstalled(){return (window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true}
/* Desenhos dos passos de instalação: esquemas do navegador, com o ponto de toque em destaque */
const IG=()=>{
  const svg=(h,x)=>`<svg class="ig" viewBox="0 0 300 ${h}" aria-hidden="true"><rect class="g-bg" width="300" height="${h}" rx="14"/>${x}</svg>`;
  const ring=(x,y,r)=>`<circle class="g-ring" cx="${x}" cy="${y}" r="${r}"/>`;
  const ringR=(x,y,w,h)=>`<rect class="g-ring" x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(h/2,12)}"/>`;
  const share=(x,y)=>`<path class="g-as" transform="translate(${x-12} ${y-12})" d="M8.5 10H6v10h12V10h-2.5M12 3.5v10.5M8.5 7 12 3.5 15.5 7"/>`;
  const logo=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s/512})"><rect width="512" height="512" rx="110" fill="#1f3158"/><path d="M256 77.81A12.36 12.36 0 0 0 247.4 81.29L117.62 206.95A12.36 12.36 0 0 0 115.76 222.42L245.54 428.42A12.36 12.36 0 0 0 256 434.19Z" fill="#fff"/><path d="M256 77.81A12.36 12.36 0 0 1 264.6 81.29L394.38 206.95A12.36 12.36 0 0 1 396.24 222.42L266.46 428.42A12.36 12.36 0 0 1 256 434.19Z" fill="#a8bfe3"/></g>`;
  const url=(x,y,w)=>`<rect class="g-sf" x="${x}" y="${y}" width="${w}" height="32" rx="16"/><text class="g-mt" x="${x+16}" y="${y+20.5}">rictav27.github.io</text>`;
  const ph=(x,y,w)=>`<rect class="g-ph" x="${x}" y="${y}" width="${w}" height="8" rx="4"/>`;
  const sheet=(x,y,w,h)=>`<rect class="g-sf" x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/>`;
  const dlg=svg(112,sheet(20,8,260,96)+logo(36,22,34)+`<text class="g-tx g-b" x="80" y="37">MedPrumo</text><text class="g-mt g-sm" x="80" y="52">rictav27.github.io</text><text class="g-mt" x="130" y="85">Cancelar</text><rect class="g-ac" x="196" y="66" width="72" height="30" rx="15"/><text class="g-on g-b" x="232" y="85.5" text-anchor="middle">Instalar</text>`+ringR(191,61,82,40));
  return {dlg,
    /* Safari com barra compacta (iOS 26): ••• e depois Compartilhar */
    iosMore:svg(124,sheet(118,8,172,66)+`<rect class="g-hl" x="123" y="13" width="162" height="28" rx="9"/>`+share(141,27)+`<text class="g-tx g-b" x="160" y="31.5">Compartilhar</text>`+ph(134,54,96)+ringR(121,11,166,32)+
      `<circle class="g-sf" cx="28" cy="100" r="16"/><path class="g-ln" d="M31 93l-7 7 7 7"/>`+url(52,84,196)+`<circle class="g-sf" cx="272" cy="100" r="16"/><circle class="g-dot" cx="265" cy="100" r="2"/><circle class="g-dot" cx="272" cy="100" r="2"/><circle class="g-dot" cx="279" cy="100" r="2"/>`+ring(272,100,20)),
    /* Safari com barra de botões: Compartilhar no meio */
    iosBar:svg(64,`<path class="g-ln" d="M34 24l-8 8 8 8M86 24l8 8-8 8"/>`+share(150,31)+ring(150,32,20)+`<path class="g-ln" d="M200 24h9a5 5 0 0 1 5 5v13a5 5 0 0 0-5-3h-9zM228 24h-9a5 5 0 0 0-5 5"/><rect class="g-ln" x="262" y="26" width="13" height="13" rx="3"/><path class="g-ln" d="M266 22h10a3 3 0 0 1 3 3v10"/>`),
    /* Chrome do iPhone: Compartilhar na barra de endereço */
    iosChrome:svg(64,url(14,16,272)+share(262,31)+ring(262,32,19)),
    iosSheet:svg(128,sheet(14,8,272,112)+`<path class="g-div" d="M14 44h272M14 84h272"/>`+ph(30,22,120)+`<rect class="g-ph" x="250" y="17" width="18" height="18" rx="5"/><rect class="g-hl" x="19" y="49" width="262" height="30" rx="9"/><text class="g-tx g-b" x="30" y="68.5">Adicionar à Tela de Início</text><rect class="g-as" x="250" y="55" width="18" height="18" rx="5"/><path class="g-as" d="M259 60v8M255 64h8"/>`+ph(30,98,90)+`<rect class="g-ph" x="250" y="93" width="18" height="18" rx="5"/>`+ringR(17,47,266,34)),
    iosAdd:web=>svg(web?128:92,sheet(14,8,272,web?112:76)+`<text class="g-mt" x="30" y="33">Cancelar</text><text class="g-ax g-b" x="270" y="33" text-anchor="end">Adicionar</text>`+ringR(196,15,82,28)+`<path class="g-div" d="M14 48h272"/>`+logo(30,56,22)+`<text class="g-tx" x="62" y="71.5">MedPrumo</text>`+(web?`<path class="g-div" d="M14 86h272"/><text class="g-tx" x="30" y="107.5">Abrir como app web</text><rect class="g-ac" x="234" y="92" width="38" height="22" rx="11"/><circle class="g-kn" cx="261" cy="103" r="9"/>`:'')),
    /* Chrome do Android: menu ⋮ no alto */
    andBar:svg(64,url(14,16,214)+`<rect class="g-ln" x="240" y="23" width="18" height="18" rx="5"/><circle class="g-dot" cx="279" cy="24" r="2.2"/><circle class="g-dot" cx="279" cy="32" r="2.2"/><circle class="g-dot" cx="279" cy="40" r="2.2"/>`+ring(279,32,19)),
    andMenu:svg(128,`<rect class="g-sf" x="76" y="8" width="210" height="112" rx="10"/>`+ph(92,24,110)+`<rect class="g-hl" x="81" y="49" width="200" height="30" rx="8"/><rect class="g-as" x="92" y="55" width="12" height="18" rx="3"/><path class="g-as" d="M98 60v7M95 64l3 3 3-3"/><text class="g-tx g-b" x="114" y="68.5">Adicionar à tela inicial</text>`+ph(92,98,84)+ringR(79,47,204,34)),
    andOpt:svg(112,sheet(20,8,260,96)+`<rect class="g-hl" x="26" y="16" width="248" height="38" rx="9"/><rect class="g-as" x="38" y="25" width="14" height="20" rx="3"/><path class="g-as" d="M45 30v8M42 35l3 3 3-3"/><text class="g-tx g-b" x="64" y="39.5">Instalar app</text>`+ringR(24,14,252,42)+`<path class="g-div" d="M20 60h260"/><rect class="g-ln" x="38" y="72" width="14" height="14" rx="4"/><text class="g-mt" x="64" y="83.5">Criar atalho</text>`),
    /* Computador: ícone de instalar na barra de endereço */
    pcBar:svg(64,url(14,16,272)+`<rect class="g-as" x="252" y="24" width="20" height="13" rx="3"/><path class="g-as" d="M257 41h10M262 27v6M259 31l3 3 3-3"/>`+ring(262,32,19))};
};
function instalar(){bar('Instalar o app','');
  const ua=navigator.userAgent,ipad=/iPad/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),ios=/iPhone|iPod/.test(ua)||ipad,and=/Android/.test(ua);
  const dev=ios?'ios':and?'and':'pc',tab=INST_TAB||dev,mine=tab===dev,installed=isInstalled();
  const inapp=/Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|LinkedInApp|Snapchat|Line\/|GSA\/|; wv\)/.test(ua);
  const sv=+(ua.match(/Version\/(\d+)/)||[])[1]||0,old=ios&&sv>0&&sv<26;
  /* Navegador em uso (só vale na aba do próprio aparelho) */
  const br=!mine?'':ios?(/CriOS/.test(ua)?'chrome':/FxiOS|EdgiOS|OPT\/|DuckDuckGo/.test(ua)?'outro':'safari'):and?(/SamsungBrowser/.test(ua)?'samsung':/Firefox\//.test(ua)?'firefox':/EdgA/.test(ua)?'edge':/OPR\//.test(ua)?'outro':'chrome'):(/Firefox\//.test(ua)?'firefox':/^((?!chrome|android|crios|edg).)*safari/i.test(ua)?'safari':'chrome');
  const IGS=IG();
  const steps=l=>`<ol class="isteps">${l.map((s,i)=>`<li><div class="ist"><b class="inum" aria-hidden="true">${i+1}</b><p>${s[0]}${s[2]?`<small>${s[2]}</small>`:''}</p></div>${s[1]||''}</li>`).join('')}</ol>`;
  const T={
    ios:()=>{
      const chrome=br==='chrome',outro=br==='outro',web=!old&&!chrome&&!outro;
      const first=chrome?['Toque em <b>Compartilhar</b>, na barra de endereço',IGS.iosChrome]:outro?['Toque em <b>Compartilhar</b> ou em <b>•••</b>']:ipad&&mine?['Toque em <b>Compartilhar</b>, na barra de cima',IGS.iosChrome]:old?['Toque em <b>Compartilhar</b>, na barra de baixo',IGS.iosBar]:['Toque em <b>•••</b> e depois em <b>Compartilhar</b>',IGS.iosMore];
      return steps([first,['Toque em <b>Adicionar à Tela de Início</b>',IGS.iosSheet,'Não aparece? Role a lista ou toque em Mais'],[web?'Deixe <b>Abrir como app web</b> ligado e toque em <b>Adicionar</b>':'Toque em <b>Adicionar</b>',IGS.iosAdd(web)]])+(outro?'<p class="inote">Não encontrou a opção? Abra o link no Safari.</p>':'')},
    and:()=>{
      if(br==='samsung')return steps([['Toque no menu <b>(três linhas)</b>'],['Toque em <b>Adicionar página a</b> e depois em <b>Tela inicial</b>'],['Confirme em <b>Adicionar</b>']]);
      if(br==='firefox')return steps([['Toque no menu <b>(três pontos na vertical)</b>'],['Toque em <b>Instalar</b> ou <b>Adicionar à tela inicial</b>'],['Confirme em <b>Adicionar</b>']]);
      if(br==='edge')return steps([['Toque no menu <b>(três pontos)</b>'],['Toque em <b>Adicionar ao telefone</b>'],['Confirme em <b>Adicionar</b>']]);
      if(br==='outro')return steps([['Abra o menu do navegador'],['Toque em <b>Adicionar à tela inicial</b> ou <b>Instalar</b>']])+'<p class="inote">Não encontrou a opção? Abra o link no Chrome.</p>';
      return steps([['Toque no menu <b>(três pontos na vertical)</b>, no canto de cima',IGS.andBar],['Toque em <b>Adicionar à tela inicial</b>',IGS.andMenu],['Toque em <b>Instalar app</b> e confirme em <b>Instalar</b>',IGS.andOpt,'Criar atalho não instala o app']])},
    pc:()=>`<div class="iqr">${QR_SVG}<p><b>Para usar no celular</b>Aponte a câmera para o código</p></div>`+(br==='firefox'?'<p class="inote">O Firefox no computador não instala apps. Use o Chrome ou o Edge.</p>':`<p class="sec tit">Neste computador</p>`+steps([['Clique no ícone de <b>instalar</b>, no fim da barra de endereço',IGS.pcBar,'Sem o ícone? Menu (três pontos) → Instalar MedPrumo'],['Confirme em <b>Instalar</b>',IGS.dlg]]))};
  const tabs=[['ios','iPhone'],['and','Android'],['pc','Computador']];
  $('app').innerHTML=`${installed?'<div class="rx instok"><b>O app já está instalado neste aparelho.</b></div>':''}
  ${inapp&&!installed?`<div class="rx iwarn"><b>Abra primeiro no ${ios?'Safari':'Chrome'}</b><span>Este navegador não instala. Copie o link e abra no ${ios?'Safari':'Chrome'}.</span><button type="button" class="cpy" id="icpy">Copiar link</button></div>`:''}
  ${INSTALL_EVT&&!installed?'<div class="inow"><button type="button" class="ibtn" id="ibtn">Instalar agora</button><p class="note">O app é adicionado à tela inicial com um toque</p></div>':''}
  ${installed?'':`<div class="itabs" role="group" aria-label="Aparelho">${tabs.map(t=>`<button type="button" data-t="${t[0]}" aria-pressed="${t[0]===tab}">${t[1]}</button>`).join('')}</div>
  ${T[tab]()}`}
  <details class="srcs safe"><summary>É seguro?</summary><ul>${SAFE}</ul></details>`;
  document.querySelectorAll('.itabs button').forEach(b=>b.onclick=()=>{INST_TAB=b.dataset.t;instalar();document.querySelector('.itabs [aria-pressed="true"]')?.focus()});
  const c=$('icpy');if(c)c.onclick=()=>copyText(SITE,()=>toast('Link copiado'));
  const b=$('ibtn');if(b)b.onclick=async()=>{const e=INSTALL_EVT;if(!e)return;e.prompt();await e.userChoice.catch(()=>{});INSTALL_EVT=null;instalar()};
}
const GRIP='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="9" cy="6" r="1.8"/><circle cx="15" cy="6" r="1.8"/><circle cx="9" cy="12" r="1.8"/><circle cx="15" cy="12" r="1.8"/><circle cx="9" cy="18" r="1.8"/><circle cx="15" cy="18" r="1.8"/></svg>';
/* Apresentações de eletrólitos (CMED/ANVISA): [nome, mEq/mL, mg do sal por mL, íon, [extra: rótulo, por mL, unidade], nota, origem]. Massa molar: KCl 74,55; NaCl 58,44; NaHCO₃ 84,01; MgSO₄·7H₂O 246,47; CaCl₂·2H₂O 147,01 */
const AMPM=(n,pc,mw,v,ion,o)=>[n,pc*10*v/mw,pc*10,ion,null,'',o||'Massa molar '+String(mw).replace('.',',')+' g/mol'];
const AMP=[AMPM('Cloreto de potássio 10%',10,74.55,1,'K⁺'),AMPM('Cloreto de potássio 15%',15,74.55,1,'K⁺'),AMPM('Cloreto de potássio 19,1%',19.1,74.55,1,'K⁺'),
 AMPM('Cloreto de sódio 0,9%',.9,58.44,1,'Na⁺'),AMPM('Cloreto de sódio 10%',10,58.44,1,'Na⁺'),AMPM('Cloreto de sódio 20%',20,58.44,1,'Na⁺'),
 AMPM('Bicarbonato de sódio 8,4%',8.4,84.01,1,'Na⁺ e HCO₃⁻'),AMPM('Bicarbonato de sódio 10%',10,84.01,1,'Na⁺ e HCO₃⁻'),
 AMPM('Sulfato de magnésio 10%',10,246.47,2,'Mg²⁺'),AMPM('Sulfato de magnésio 50%',50,246.47,2,'Mg²⁺'),
 AMPM('Cloreto de cálcio 10%',10,147.01,2,'Ca²⁺'),
 ['Gliconato de cálcio 10%',.465,100,'Ca²⁺',null,'Há rótulo com 0,496 mEq/mL (Blau): se for o caso, use "Outra concentração".','Rótulo (Fresenius Kabi, Isofarma)'],
 ['Glicerofosfato de sódio 21,6%',2,216,'Na⁺',['Fosfato',1,'mmol'],'','Rótulo: 1 mmol de fosfato e 2 mmol de sódio por mL'],
 ['Fosfato de potássio',2,null,'K⁺',null,'','Rótulo'],
 ['Acetato de sódio',2,null,'Na⁺',null,'','Rótulo'],
 ['Outra concentração',null,null,'',null,'','']];
/* Grupos da tela: [nome, índices em AMP] */
const AMPG=[['Cloreto de potássio',[0,1,2]],['Cloreto de sódio',[3,4,5]],['Bicarbonato de sódio',[6,7]],['Sulfato de magnésio',[8,9]],['Cloreto de cálcio 10%',[10]],['Gliconato de cálcio 10%',[11]],['Glicerofosfato de sódio 21,6%',[12]],['Fosfato de potássio (2 mEq/mL)',[13]],['Acetato de sódio (2 mEq/mL)',[14]],['Outra concentração',[15]]];
function mqPick(){const v=segVal('mqs'),g=v!=null?AMPG[+v]:null;if(!g)return null;if(g[1].length>1){const pv=segVal('mqp'+v);return pv!=null?AMP[+pv]:null}return AMP[g[1][0]]}
/* Dosagem: atalhos para os cálculos de preparo e administração */
const DOSES=[['Preparar a dose',['dosekg','gotas','dil','meq']],['Infundir',['got','infusao']]];
function dosesView(){bar('Dosagem','','Dose, gotas, diluição, eletrólitos e infusão');$('app').innerHTML=`<div class="stack">${DOSES.map(([n,ids])=>`<div class="group"><h2>${n}</h2><div class="glist">${ids.map(id=>toolRow(TOOLS.find(t=>t.id===id))).join('')}</div></div>`).join('')}</div>`}
function favView(){bar('Favoritos','');const fv=getFav().map(id=>TOOLS.find(t=>t.id===id)).filter(Boolean);
  $('app').innerHTML=fv.length?`<div class="stack" id="favl">${fv.map(t=>`<div class="favit" data-id="${t.id}"><button type="button" class="grip" aria-label="Mover ${escH(t.name)}. Use as setas para cima e para baixo para reordenar">${GRIP}</button>${toolRow(t)}</div>`).join('')}</div>`:`<div class="fempty"><span class="hic">${ICON.star}</span><b>Nenhum favorito ainda</b><p>Toque na estrela de uma ferramenta para fixar aqui</p></div>`}
/* Reordenar favoritos: arrastar pelo ícone (ponteiro) ou setas do teclado; a ordem é salva ao soltar */
function favSave(){const ids=[...document.querySelectorAll('#favl .favit')].map(e=>e.dataset.id);setFav([...ids,...getFav().filter(x=>!ids.includes(x))])}
document.addEventListener('pointerdown',e=>{
  const g=e.target.closest&&e.target.closest('.grip');if(!g||location.hash!=='#fav'||(e.pointerType==='mouse'&&e.button!==0))return;
  const row=g.closest('.favit'),list=row.parentElement;e.preventDefault();
  const r0=row.getBoundingClientRect(),grab=e.clientY-r0.top;let y=e.clientY,raf=0;
  try{g.setPointerCapture(e.pointerId)}catch(_){}
  row.classList.add('drag');
  const place=()=>{
    row.style.transform='none';
    const others=[...list.children].filter(c=>c!==row);
    const nxt=others.find(c=>{const r=c.getBoundingClientRect();return y<r.top+r.height/2});
    if(nxt){if(row.nextElementSibling!==nxt)list.insertBefore(row,nxt)}else if(list.lastElementChild!==row)list.appendChild(row);
    const L=list.getBoundingClientRect(),R=row.getBoundingClientRect(),top=Math.min(Math.max(y-grab,L.top),L.bottom-R.height);
    row.style.transform='translateY('+Math.round(top-R.top)+'px)'};
  const tick=()=>{if(y<80)window.scrollBy(0,-12);else if(y>innerHeight-80)window.scrollBy(0,12);place();raf=requestAnimationFrame(tick)};
  const mv=ev=>{y=ev.clientY;place()};
  const end=()=>{cancelAnimationFrame(raf);g.removeEventListener('pointermove',mv);g.removeEventListener('pointerup',end);g.removeEventListener('pointercancel',end);
    row.classList.remove('drag');row.style.transform='';favSave()};
  g.addEventListener('pointermove',mv);g.addEventListener('pointerup',end);g.addEventListener('pointercancel',end);
  place();raf=requestAnimationFrame(tick)});
document.addEventListener('keydown',e=>{
  const g=e.target.closest&&e.target.closest('.grip');if(!g||location.hash!=='#fav'||(e.key!=='ArrowUp'&&e.key!=='ArrowDown'))return;
  e.preventDefault();const row=g.closest('.favit'),list=row.parentElement;
  if(e.key==='ArrowUp'&&row.previousElementSibling)list.insertBefore(row,row.previousElementSibling);
  else if(e.key==='ArrowDown'&&row.nextElementSibling)list.insertBefore(row.nextElementSibling,row);
  favSave();g.focus()});
const LOGO='<svg viewBox="0 0 512 512" aria-hidden="true"><rect width="512" height="512" rx="110" fill="#1f3158"/><path d="M256 77.81A12.36 12.36 0 0 0 247.4 81.29L117.62 206.95A12.36 12.36 0 0 0 115.76 222.42L245.54 428.42A12.36 12.36 0 0 0 256 434.19Z" fill="#fff"/><path d="M256 77.81A12.36 12.36 0 0 1 264.6 81.29L394.38 206.95A12.36 12.36 0 0 1 396.24 222.42L266.46 428.42A12.36 12.36 0 0 1 256 434.19Z" fill="#a8bfe3"/></svg>';
/* QR code do endereço do app (correção de erro alta, logo no centro) */
const QR_SVG=`<svg viewBox="-3 -3 43 43" role="img" aria-label="QR code do endereço do app"><rect x="-3" y="-3" width="43" height="43" rx="2" fill="#fff"/><path fill="#1f3158" d="M0 0h7v1h-7zM8 0h1v1h-1zM10 0h3v1h-3zM14 0h1v1h-1zM17 0h1v1h-1zM20 0h5v1h-5zM26 0h2v1h-2zM30 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM12 1h2v1h-2zM16 1h1v1h-1zM18 1h3v1h-3zM23 1h1v1h-1zM25 1h4v1h-4zM30 1h1v1h-1zM36 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM9 2h2v1h-2zM14 2h2v1h-2zM17 2h2v1h-2zM20 2h3v1h-3zM24 2h1v1h-1zM27 2h1v1h-1zM30 2h1v1h-1zM32 2h3v1h-3zM36 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h1v1h-1zM12 3h3v1h-3zM16 3h1v1h-1zM18 3h1v1h-1zM20 3h1v1h-1zM22 3h1v1h-1zM24 3h1v1h-1zM26 3h2v1h-2zM30 3h1v1h-1zM32 3h3v1h-3zM36 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h2v1h-2zM14 4h1v1h-1zM16 4h1v1h-1zM21 4h8v1h-8zM30 4h1v1h-1zM32 4h3v1h-3zM36 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM9 5h1v1h-1zM17 5h1v1h-1zM19 5h3v1h-3zM26 5h3v1h-3zM30 5h1v1h-1zM36 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM24 6h1v1h-1zM26 6h1v1h-1zM28 6h1v1h-1zM30 6h7v1h-7zM11 7h1v1h-1zM17 7h1v1h-1zM19 7h4v1h-4zM24 7h1v1h-1zM28 7h1v1h-1zM2 8h1v1h-1zM4 8h3v1h-3zM8 8h4v1h-4zM14 8h3v1h-3zM18 8h1v1h-1zM20 8h5v1h-5zM27 8h1v1h-1zM29 8h1v1h-1zM33 8h1v1h-1zM36 8h1v1h-1zM0 9h1v1h-1zM2 9h1v1h-1zM4 9h1v1h-1zM7 9h2v1h-2zM10 9h1v1h-1zM14 9h1v1h-1zM16 9h1v1h-1zM21 9h1v1h-1zM24 9h1v1h-1zM27 9h1v1h-1zM29 9h1v1h-1zM32 9h1v1h-1zM34 9h3v1h-3zM0 10h7v1h-7zM9 10h5v1h-5zM20 10h1v1h-1zM22 10h2v1h-2zM25 10h1v1h-1zM30 10h1v1h-1zM33 10h4v1h-4zM1 11h1v1h-1zM3 11h1v1h-1zM9 11h1v1h-1zM11 11h1v1h-1zM13 11h1v1h-1zM16 11h1v1h-1zM19 11h1v1h-1zM21 11h1v1h-1zM24 11h4v1h-4zM29 11h1v1h-1zM32 11h1v1h-1zM0 12h1v1h-1zM3 12h5v1h-5zM9 12h8v1h-8zM18 12h1v1h-1zM21 12h1v1h-1zM23 12h3v1h-3zM28 12h3v1h-3zM35 12h2v1h-2zM0 13h1v1h-1zM8 13h1v1h-1zM10 13h1v1h-1zM14 13h4v1h-4zM19 13h1v1h-1zM22 13h3v1h-3zM26 13h1v1h-1zM28 13h1v1h-1zM30 13h1v1h-1zM33 13h2v1h-2zM36 13h1v1h-1zM0 14h3v1h-3zM4 14h3v1h-3zM8 14h3v1h-3zM12 14h3v1h-3zM18 14h1v1h-1zM23 14h2v1h-2zM26 14h1v1h-1zM30 14h3v1h-3zM34 14h3v1h-3zM0 15h3v1h-3zM4 15h1v1h-1zM7 15h1v1h-1zM10 15h1v1h-1zM13 15h1v1h-1zM15 15h4v1h-4zM20 15h1v1h-1zM25 15h8v1h-8zM36 15h1v1h-1zM0 16h1v1h-1zM2 16h1v1h-1zM4 16h1v1h-1zM6 16h3v1h-3zM10 16h2v1h-2zM15 16h2v1h-2zM23 16h3v1h-3zM27 16h2v1h-2zM30 16h2v1h-2zM33 16h1v1h-1zM36 16h1v1h-1zM1 17h5v1h-5zM7 17h1v1h-1zM9 17h3v1h-3zM14 17h1v1h-1zM16 17h1v1h-1zM18 17h3v1h-3zM22 17h1v1h-1zM25 17h2v1h-2zM28 17h1v1h-1zM30 17h2v1h-2zM35 17h2v1h-2zM1 18h1v1h-1zM3 18h4v1h-4zM8 18h2v1h-2zM11 18h2v1h-2zM14 18h2v1h-2zM17 18h2v1h-2zM20 18h5v1h-5zM28 18h2v1h-2zM34 18h3v1h-3zM2 19h3v1h-3zM9 19h1v1h-1zM12 19h2v1h-2zM16 19h1v1h-1zM19 19h1v1h-1zM21 19h2v1h-2zM24 19h2v1h-2zM28 19h1v1h-1zM30 19h1v1h-1zM35 19h1v1h-1zM1 20h1v1h-1zM4 20h5v1h-5zM11 20h3v1h-3zM17 20h3v1h-3zM25 20h1v1h-1zM27 20h2v1h-2zM30 20h2v1h-2zM35 20h2v1h-2zM10 21h1v1h-1zM17 21h1v1h-1zM19 21h1v1h-1zM21 21h1v1h-1zM23 21h4v1h-4zM29 21h2v1h-2zM33 21h1v1h-1zM35 21h2v1h-2zM1 22h1v1h-1zM4 22h3v1h-3zM8 22h1v1h-1zM10 22h3v1h-3zM15 22h1v1h-1zM20 22h3v1h-3zM24 22h1v1h-1zM26 22h1v1h-1zM28 22h1v1h-1zM30 22h1v1h-1zM32 22h1v1h-1zM35 22h2v1h-2zM0 23h3v1h-3zM7 23h1v1h-1zM10 23h1v1h-1zM12 23h2v1h-2zM15 23h1v1h-1zM17 23h2v1h-2zM20 23h7v1h-7zM33 23h1v1h-1zM3 24h1v1h-1zM6 24h2v1h-2zM9 24h9v1h-9zM26 24h3v1h-3zM30 24h1v1h-1zM32 24h1v1h-1zM35 24h2v1h-2zM2 25h1v1h-1zM4 25h2v1h-2zM10 25h4v1h-4zM16 25h1v1h-1zM18 25h4v1h-4zM23 25h1v1h-1zM25 25h4v1h-4zM31 25h1v1h-1zM34 25h1v1h-1zM36 25h1v1h-1zM0 26h1v1h-1zM2 26h6v1h-6zM9 26h3v1h-3zM15 26h6v1h-6zM22 26h1v1h-1zM25 26h4v1h-4zM30 26h2v1h-2zM33 26h1v1h-1zM35 26h2v1h-2zM1 27h2v1h-2zM8 27h2v1h-2zM11 27h1v1h-1zM19 27h2v1h-2zM22 27h2v1h-2zM25 27h1v1h-1zM28 27h1v1h-1zM30 27h1v1h-1zM32 27h2v1h-2zM35 27h1v1h-1zM0 28h1v1h-1zM2 28h2v1h-2zM5 28h3v1h-3zM13 28h2v1h-2zM16 28h1v1h-1zM18 28h1v1h-1zM20 28h1v1h-1zM25 28h1v1h-1zM27 28h6v1h-6zM8 29h1v1h-1zM10 29h3v1h-3zM14 29h4v1h-4zM19 29h1v1h-1zM24 29h2v1h-2zM27 29h2v1h-2zM32 29h1v1h-1zM35 29h2v1h-2zM0 30h7v1h-7zM12 30h1v1h-1zM14 30h1v1h-1zM17 30h2v1h-2zM21 30h1v1h-1zM24 30h1v1h-1zM27 30h2v1h-2zM30 30h1v1h-1zM32 30h1v1h-1zM34 30h3v1h-3zM0 31h1v1h-1zM6 31h1v1h-1zM8 31h1v1h-1zM12 31h2v1h-2zM15 31h1v1h-1zM19 31h2v1h-2zM25 31h1v1h-1zM28 31h1v1h-1zM32 31h1v1h-1zM0 32h1v1h-1zM2 32h3v1h-3zM6 32h1v1h-1zM8 32h2v1h-2zM13 32h1v1h-1zM17 32h6v1h-6zM24 32h2v1h-2zM28 32h6v1h-6zM0 33h1v1h-1zM2 33h3v1h-3zM6 33h1v1h-1zM9 33h4v1h-4zM14 33h6v1h-6zM23 33h3v1h-3zM28 33h2v1h-2zM31 33h3v1h-3zM35 33h2v1h-2zM0 34h1v1h-1zM2 34h3v1h-3zM6 34h1v1h-1zM8 34h2v1h-2zM11 34h2v1h-2zM14 34h2v1h-2zM17 34h1v1h-1zM19 34h1v1h-1zM21 34h4v1h-4zM26 34h2v1h-2zM29 34h1v1h-1zM31 34h4v1h-4zM36 34h1v1h-1zM0 35h1v1h-1zM6 35h1v1h-1zM9 35h1v1h-1zM13 35h3v1h-3zM17 35h1v1h-1zM19 35h3v1h-3zM24 35h2v1h-2zM27 35h2v1h-2zM31 35h2v1h-2zM35 35h1v1h-1zM0 36h7v1h-7zM11 36h2v1h-2zM14 36h1v1h-1zM17 36h1v1h-1zM21 36h3v1h-3zM25 36h1v1h-1zM28 36h2v1h-2zM31 36h1v1h-1zM33 36h1v1h-1zM35 36h2v1h-2z"/><rect x="13.5" y="13.5" width="10" height="10" rx="2.2" fill="#fff"/>${LOGO.replace('<svg ','<svg x="14.5" y="14.5" width="8" height="8" ')}</svg>`;
const SAFE=`
   <li>O MedPrumo é um site que fica salvo na tela inicial, como um atalho, e quem instala é o próprio navegador</li>
   <li>O app não pede acesso a câmera, fotos, contatos, localização ou arquivos</li>
   <li>Sem cadastro: o app não pede nome, e-mail nem senha</li>
   <li>Gratuito e sem anúncios</li>
   <li>Os cálculos são feitos no próprio celular. O que você digita não sai do aparelho, e os favoritos e o cronômetro ficam guardados só nele</li>
   <li>O app conta acessos pelo GoatCounter, sem cookies: envia só a tela aberta, nunca o que você digita</li>
   <li>Como em qualquer site, o GoatCounter e o GitHub Pages, onde o app fica, recebem o endereço IP e o tipo de navegador</li>
   <li>Com "não rastrear" ligado no navegador, o app não conta o acesso</li>
   <li>O endereço tem o cadeado do navegador (HTTPS), e o código está aberto no GitHub para quem quiser conferir</li>
   <li>Para remover, mantenha o ícone pressionado e escolha remover, como em qualquer app</li>
  `;
function sobre(){
  bar('Sobre o app','');
  const I={inst:ICON.dl,mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></svg>',gh:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 7.5 4 12l4.5 4.5M15.5 7.5 20 12l-4.5 4.5M13.5 5.5l-3 13"/></svg>'};
  const row=(href,ic,t,ext,sub)=>`<a class="slink" href="${href}"${ext?' target="_blank" rel="noopener"':''}><span class="sli">${I[ic]}</span><span class="slt">${t}${sub?`<small>${sub}</small>`:''}</span><i aria-hidden="true">›</i></a>`;
  const mail=`mailto:${CONTATO}?subject=${encodeURIComponent('MedPrumo: erro ou sugestões')}&body=${encodeURIComponent('O que aconteceu:\n\n\nEm qual tela ou ferramenta:\n\n\nVersão do app: '+APP_VERSION)}`;
  $('app').innerHTML=`<div class="stack"><header class="shero"><span class="slogo">${LOGO}</span><div><h2>Med<em>Prumo</em></h2><button type="button" class="ver" id="verbt" aria-haspopup="dialog">Versão ${APP_VERSION} Beta<span class="vchev" aria-hidden="true">›</span></button></div></header>
  <p class="lead">Calculadoras, escores, dosagem, medicamentos, <span class="nw">CID-10</span> e cronômetros para profissionais e estudantes da saúde. Grátis, sem anúncios e offline.</p>
  <div class="dev2"><div><span class="note">Desenvolvido por</span><b>Ricardo Jardim T. Privado</b><span class="note">Médico, CRM-GO 42094</span></div></div>
  <div class="slinks">${shareRow()}${row('#instalar','inst','Instalar o app')}</div>
  <div class="slinks">${row(mail,'mail','Erros ou sugestões',0,'Enviar por e-mail')}${row('https://github.com/RicTav27/medprumo','gh','Abrir no GitHub',1)}</div>
  <details class="srcs safe"><summary>É seguro?</summary><ul>${SAFE}</ul></details>
  <details class="srcs"><summary>Fontes</summary><p class="ssub">Bases de dados</p><div class="plist"><div><b>Medicamentos:</b> lista CMED/ANVISA (${MED.pub.replace('Publicada em ','').replace(/\s\d+h\d+min\.?/,'')}), classe farmacológica pela ATC/OMS</div><div><b>Receitas:</b> Portaria SVS/MS 344/1998 consolidada e IN 360/2025</div><div><b>CID-10:</b> tabela oficial DATASUS, com os códigos novos da versão 2019 e os de covid-19 do Ministério da Saúde</div><div><b>Crescimento:</b> tabelas LMS oficiais da OMS</div></div><p class="ssub">Ferramentas</p>${[...TOOLS].sort((a,b)=>a.name.localeCompare(b.name,'pt')).map(t=>`<p class="src"><b>${t.name}:</b> ${t.src}</p>`).join('')}</details>
  <p class="thanks">Agradecimentos ao <b>MedKit</b>, de Pedro H. Affonso e Rodolfo A. Xavier, pela inspiração.</p>
  <footer class="sfoot">${DISCH}</footer></div>`;
  $('shbt').onclick=()=>shareBox($('shbt'));
  $('verbt').onclick=()=>novidades($('verbt'));
}
/* Novidades (patch notes): versões em ordem, lista única por versão. since: só as versões depois dessa */
function novidades(opener,since){
  const n=v=>v.split('.').map(Number),gt=(a,b)=>{a=n(a);b=n(b);for(let i=0;i<3;i++)if(a[i]!==b[i])return a[i]>b[i];return false};
  const e=x=>x.replace(/&/g,'&amp;').replace(/</g,'&lt;');
  const L=CHANGES.filter(c=>!since||gt(c[0],since));
  showBox('Novidades',`<div class="chbox">${(L.length?L:CHANGES.slice(0,1)).map(([v,d,cs])=>`<div class="chv"><p><b>${v} Beta</b><span>${d.split('-').reverse().join('/')}</span></p><ul>${cs.map(x=>`<li>${e(x)}</li>`).join('')}</ul></div>`).join('')}</div>`,opener);
}
/* Troca qualquer lista suspensa visível por botões, no padrão do app */
function enhanceSelects(app){
  app.querySelectorAll('select:not([hidden])').forEach(s=>{
    const lab=s.closest('label');if(!lab)return;const title=([...lab.childNodes].filter(n=>n.nodeName!=='SELECT').map(n=>n.textContent).join('')||'').trim();
    const opts=[...s.options].map(o=>[o.value,o.textContent]);
    const burn=opts[0]&&opts[0][0]==='0'&&/^Nada$/.test(opts[0][1]);
    const box=document.createElement('div');
    if(burn){s.value='0';box.className='full rg';
      box.innerHTML=`<span class="rgl">${title}</span><div class="seg4" role="group" aria-label="${title}">${opts.slice(1).map(o=>`<button type="button" aria-pressed="false" data-v="${o[0]}">${o[1]}</button>`).join('')}</div>`;
      box.querySelectorAll('button').forEach(b=>b.onclick=()=>{const on=b.getAttribute('aria-pressed')!=='true';box.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b&&on));s.value=on?b.dataset.v:'0';s.dispatchEvent(new Event('change'))});
    }else{s.insertAdjacentHTML('afterbegin','<option value=""></option>');s.value='';s.removeAttribute('data-cfg');box.className='pick full';
      box.innerHTML=`<div class="pl">${title}</div><div class="po" role="radiogroup" aria-label="${title}">${opts.map(o=>`<button type="button" role="radio" aria-checked="false" data-for="${s.id}" data-v="${o[0]}"><span>${o[1]}</span></button>`).join('')}</div>`}
    s.hidden=true;s.tabIndex=-1;lab.replaceWith(box);box.appendChild(s);
  })}
/* Listas sem pontuação: mesma caixa dos grupos de opção (título em cima, opções embaixo) */
function pickToBox(root){root.querySelectorAll('.pick:not(.step)').forEach(p=>{const bs=[...p.querySelectorAll('.po button')];if(!bs.length||bs.some(b=>b.querySelector('b')?.textContent.trim()))return;
  const pl=p.querySelector('.pl'),n=pl.querySelector('.pln'),f=document.createElement('fieldset');f.className='pickfs full';
  const lg=document.createElement('legend');n?.remove();lg.innerHTML=pl.innerHTML;f.appendChild(lg);
  if(n){const q=document.createElement('p');q.className='note';q.innerHTML=n.innerHTML;f.appendChild(q)}
  [...p.children].filter(c=>c!==pl).forEach(c=>f.appendChild(c));p.replaceWith(f)})}
/* Pontos à esquerda: cada grupo de opções ganha a largura do maior valor (--pw, em ch) */
function ptsW(root){const G=new Set();root.querySelectorAll('.po button>b,.opt>b').forEach(b=>G.add(b.closest('.po')||b.parentElement.parentElement));
  G.forEach(g=>{const m=Math.max(0,...[...g.querySelectorAll(':scope>button>b,:scope>label.opt>b')].map(b=>b.textContent.trim().length));if(m){g.classList.add('ptw');g.style.setProperty('--pw',m)}})}
/* Instruções do formulário: uma frase por linha (passos numerados: um passo por linha), como no "Cálculo e interpretação" */
function noteLines(root){root.querySelectorAll('.note,.pln').forEach(e=>{if(e.closest('#out,details,footer,.src')||e.querySelector('br,ul,ol,table,.nl'))return;
  const h=e.innerHTML.trim(),p=/^1\.\s/.test(h)&&/\s2\.\s/.test(h)?h.split(/\s+(?=\d+\.\s)/):splS(h).reduce((r,x)=>{r.length&&/\?$/.test(r[r.length-1].trim())?r[r.length-1]+=' '+x:r.push(x);return r},[]);
  if(p.length>1)e.innerHTML=p.map(x=>`<span class="nl">${x.trim()}</span>`).join(' ')})}
/* Interpretação: parágrafo com várias frases vira lista, uma frase por linha */
/* Sem lookbehind (Safari < 16.4 não abre o app.js inteiro): o ponto final é conferido pelo texto antes dele */
const SPL=/[.!?]\s+(?=[A-ZÁÉÍÓÚÂÊÔÃÕÇ0-9≥≤&<"(])/g,SPLN=/^\d+\.$|(?:^|[^A-Za-zÀ-ú])(?:al|máx|mín|ex|exsang|aprox|vs|cf)\.$/;
const splS=t=>{const r=[];let a=0,m;SPL.lastIndex=0;while((m=SPL.exec(t))){const e=m.index+1;if(!SPLN.test(t.slice(0,e))){r.push(t.slice(a,e));a=m.index+m[0].length}}r.push(t.slice(a));return r};
const lines=h=>h.replace(/<p>((?:(?!<\/p>)[\s\S])*)<\/p>/g,(m,t)=>{if(/<br|<ul|<table/.test(t))return m;
  const p=[];for(const x of splS(t)){const o=p.length?p[p.length-1]:'';if(p.length&&(o.split('(').length>o.split(')').length))p[p.length-1]=o+' '+x;else p.push(x)}
  return p.length<2?m:`<ul class="lines">${p.map(x=>`<li>${x.trim().replace(/(^|[^.])\.$/,'$1')}</li>`).join('')}</ul>`});
/* Campos salvos ao atualizar a página (sessionStorage 'ff': some ao fechar o app). Só volta após atualizar, na ferramenta aberta */
const FG={seg:'.seg button',errs:'.errs button',po:'.po button',rg:'.rg .seg4 button',nb:'#nonebt'};
const FRELOAD=(()=>{try{return performance.getNavigationTiming?.().type==='reload'||performance.getEntriesByType('navigation')[0]?.type==='reload'}catch(e){return false}})();
let FRESTORE=FRELOAD;
function ffAll(){try{const o=JSON.parse(sessionStorage.getItem('ff')||'{}');return o&&typeof o==='object'&&!Array.isArray(o)?o:{}}catch(e){return {}}}
function ffPut(id,v){const o=ffAll();if(v&&v.length)o[id]=v;else delete o[id];try{sessionStorage.setItem('ff',JSON.stringify(o))}catch(e){}}
function ffGrab(root){const r=[];
  root.querySelectorAll('input[id]').forEach(i=>{if(i.type==='checkbox'){if(i.checked)r.push(['c',i.id])}else if(i.type==='radio'){}else if(i.value!=='')r.push(['v',i.id,i.value])});
  root.querySelectorAll('input[type=radio]:checked').forEach(i=>{if(i.name)r.push(['r',i.name,i.value])});
  Object.entries(FG).forEach(([g,q])=>root.querySelectorAll(q).forEach((b,k)=>{if(b.getAttribute(g==='po'?'aria-checked':'aria-pressed')==='true')r.push(['b',g,k])}));
  return r}
function ffOk(a){return Array.isArray(a)&&a.length<=400&&a.every(x=>Array.isArray(x)&&x.length>=2&&x.length<=3&&typeof x[0]==='string'&&typeof x[1]!=='object'&&(x[2]===undefined||typeof x[2]==='string'||typeof x[2]==='number')&&(x[0]!=='v'||String(x[2]).length<=40))}
function ffApply(root,a){if(!ffOk(a))return false;let n=0;
  const fire=(el,t)=>el.dispatchEvent(new Event(t,{bubbles:true}));
  a.forEach(([t,k,v])=>{try{
    if(t==='v'){const el=document.getElementById(k);if(el&&root.contains(el)&&el.tagName==='INPUT'&&el.type!=='checkbox'&&el.type!=='radio'){el.value=v;fire(el,'input');n++}}
    else if(t==='c'){const el=document.getElementById(k);if(el&&root.contains(el)&&el.type==='checkbox'&&!el.checked){el.checked=true;fire(el,'change');n++}}
    else if(t==='r'){const el=[...root.querySelectorAll('input[type=radio]')].find(x=>x.name===k&&x.value===String(v));if(el){el.checked=true;fire(el,'change');n++}}
    else if(t==='b'&&FG[k]&&Number.isInteger(v)){const b=root.querySelectorAll(FG[k])[v];if(b&&b.getAttribute(k==='po'?'aria-checked':'aria-pressed')!=='true'){b.click();n++}}
  }catch(e){}});
  return n>0}
function tool(t){
  bar(t.name,'esp',t.sub);
  $('app').innerHTML=`<div class="tf">${t.form()}</div><div class="result" aria-live="polite" id="out"></div>
  <details><summary>${SCORES.includes(t.id)?'Pontuação e interpretação':'Cálculo e interpretação'}</summary>${lines(t.how())}</details>
  <p class="src">Fonte: ${t.src}</p>
  <footer>${DISCH}</footer>`;
  enhanceSelects($('app'));pickToBox($('app'));ptsW($('app'));noteLines($('app'));
  $('app').classList.toggle('calcmode',!SCORES.includes(t.id));
  let touched=false,ready=false;
  const run=(ev)=>{run0(ev);if(ready)ffPut(t.id,ffGrab($('app')))};
  /* Opção escolhida marcada também por classe: sem :has() (Safari < 15.4, Chrome < 105) o círculo oculto não mostraria a escolha */
  const run0=(ev)=>{$('app').querySelectorAll('fieldset .opt>input[type=radio]').forEach(i=>i.parentNode.classList.toggle('on',i.checked));if(ev)touched=true;if(t.sync)t.sync();
    if(!touched)return out('acc','','','','Preencha os dados para calcular.');
    const bad=validate();if(bad.length)return out('neu','','','Valor fora do limite',(bad.length>1?'Corrija os campos destacados:':'Corrija o campo destacado:')+'<br>'+bad.join('<br>'));
    const miss=missing();if(miss.length)return falta();
    try{t.calc()}catch(e){out('bad','','','Não foi possível calcular','Confira os valores digitados.')}};
  $('app').querySelectorAll('input.num').forEach(i=>{const L=LIM[i.id]||[0,100000];i.min=L[0];i.max=L[1];if(isInt(i.id,(i.closest('label')?.textContent||'').trim()))i.inputMode='numeric'});
  $('app').querySelectorAll('input,select').forEach(i=>i.addEventListener(['radio','checkbox','select-one'].includes(i.type)?'change':'input',run));
  $('app').querySelectorAll('.seg button').forEach(b=>b.addEventListener('click',e=>{b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));run(e)}));
  $('app').querySelectorAll('.errs button').forEach(b=>b.addEventListener('click',e=>{const g=b.parentElement,none=b.dataset.none!=null,on=b.getAttribute('aria-pressed')!=='true';
    if(none)g.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b&&on));else{b.setAttribute('aria-pressed',on);g.querySelector('[data-none]').setAttribute('aria-pressed','false')}run(e)}));
  /* Só caixas de marcar: botão 'Nenhum se aplica' permite ver o resultado negativo sem marcar e desmarcar */
  const A=$('app'),boxes=[...A.querySelectorAll('input[type=checkbox]')];
  if(boxes.length&&!A.querySelector('select,input.num,input[type=date],.seg,.errs')&&![...A.querySelectorAll('input[type=radio]')].some(r=>!r.closest('fieldset[data-opt]'))){
    const last=[...A.querySelectorAll('fieldset')].filter(f=>f.querySelector('input[type=checkbox]')).pop();
    last.insertAdjacentHTML('afterend','<button type="button" class="nonebt" id="nonebt" aria-pressed="false">Nenhum se aplica</button>');
    const nb=$('nonebt');
    nb.onclick=()=>{const on=nb.getAttribute('aria-pressed')!=='true';nb.setAttribute('aria-pressed',on);
      if(on){boxes.forEach(c=>c.checked=false);run(true)}else{touched=false;run()}};
    boxes.forEach(c=>c.addEventListener('change',()=>{if(c.checked)nb.setAttribute('aria-pressed','false')}));
  }
  run();
  if(FRESTORE){const a=ffAll()[t.id];if(a)ffApply($('app'),a)}
  FRESTORE=false;ready=true;ffPut(t.id,ffGrab($('app')));window.scrollTo(0,0);
  /* Tela larga ou celular deitado: formulário à esquerda e resultado fixo à direita (CSS .split) */
  A.classList.add('split');
}
/* Itens obrigatórios ainda não escolhidos: listas, grupos de opção e botões de seleção */
function missing(){const m=[],lab=el=>((p=>{if(!p)return '';const c=p.cloneNode(true);c.querySelectorAll('.pln').forEach(x=>x.remove());return c.textContent})(el.closest('.pick')?.querySelector('.pl'))||el.closest('label')?.textContent||el.closest('fieldset')?.querySelector('legend')?.textContent||'item').trim();
  $('app').querySelectorAll('#app select:not([data-cfg]):not([data-opt])').forEach(s=>{if(s.value===''&&!s.parentElement.closest('[hidden]'))m.push(lab(s))});
  const names=new Set();$('app').querySelectorAll('input[type=radio]').forEach(r=>names.add(r.name));
  names.forEach(n=>{if(document.querySelector(`input[name="${n}"]`).closest('fieldset[data-opt]'))return;if(!document.querySelector(`input[name="${n}"]:checked`))m.push(document.querySelector(`input[name="${n}"]`).closest('fieldset').querySelector('legend').textContent)});
  $('app').querySelectorAll('.seg').forEach(s=>{if(!s.closest('[hidden]')&&!s.closest('[data-opt]')&&!s.querySelector('[aria-pressed="true"]'))m.push(s.parentElement.querySelector('label')?.textContent||'Seleção')});
  return m}
/* Limites de digitação (plausibilidade física, não são valores de referência clínica) */
const LIM={spa:[3,110],sph:[80,230],spf:[.1,10],spv:[.1,10],spf2:[.1,10],spv2:[.1,10],rma:[18,110],rmi:[1,300],rme:[1,400],bdw:[1,300],bdh:[1,40],bda:[2,45],gsa1:[.5,7],gsa2:[0,7],gsa3:[0,10],tsfe:[1,1000],tsct:[50,1000],eg1:[3,20],smw:[40,250],smt:[10,10000],smh:[5,250],smps:[50,300],smpd:[20,200],smg:[20,3000],bcw:[11,44],bcp:[100,6500],bcdv:[.1,6],bcd:[0,6],bcu1:[.1,6],bcu2:[.1,6],bcua:[.1,6],bcmc:[.1,6],acid:[10,60],acfi:[0,20],msp:[20,700],msf:[21,100],msc:[.1,30],icfc:[20,300],icps:[20,300],asgw0:[20,300],asgw1:[20,300],asgid:[0,52],asgfd:[0,52],tca:[18,100],tcw:[20,300],tch:[100,230],tcd:[1,1500],tcf1:[30,220],tcf2:[30,250],cpoc:[0,32],cpop:[0,32],cpoo:[0,32],ceoc:[0,20],ceoe:[0,20],ceoo:[0,20],goc:[.001,100000],gon:[1,100],gog:[.0001,100000],god:[.0001,100000],mqe:[.001,100000],mql:[.001,5000],mqg:[.001,1000000],mqc:[.001,20],dlq:[.001,100000],dlv:[.1,5000],dld:[.001,100000],dkw:[.3,400],dkd:[.001,10000],dkq:[.001,100000],dkv:[.1,5000],dkm:[.001,1000000],fri:[0,60],frp:[.3,60],frn:[300,6000],lr1:[0,1000],lr2:[0,200000],lr3:[1,25],lr4:[90,200],lr5:[0.1,20],lr6:[10,2000],pf2:[0,100000],pf3:[0,500],itbbd:[30,300],itbbe:[30,300],itbtd:[0,350],itbpd:[0,350],itbte:[0,350],itbpe:[0,350],tugs:[1,300],tmw:[20,400],tmh:[100,250],tma:[18,120],iab:[0,40],iah:[0,400],icb:[0,40],ich:[0,336],icc:[22,40],rxs:[50,100],rxf:[21,100],rxr:[1,80],mdp:[8,200],mdc:[8,20],mdb:[.1,80],lia:[18,120],lial:[.5,7],lib0:[.1,80],lib7:[.1,80],lipt:[5,200],rcs:[22,45],rcd:[0,6],rcw:[200,7000],pva:[30,79],pvtc:[130,320],pvhd:[20,100],pvsb:[90,180],pvim:[18.5,39.9],pvtf:[15,140],crh:[10,70],crc:[1,250],crf:[20,300],crp:[40,300],ap1:[20,45],ap2:[10,250],ap3:[0,300],ap4:[0,80],ap5:[21,100],ap6:[20,700],ap7:[0,700],ap8:[6.5,8],ap9:[90,200],ap10:[1,10],ap11:[.1,20],ap12:[5,80],ap13:[0,200],ap14:[3,15],ap15:[14,120],s3g:[3,15],s3sb:[0,300],s3hr:[0,300],s3tp:[20,45],s3cr:[.1,30],s3b:[.1,80],s3w:[0,500],s3p:[0,2000],s3ph:[6.5,8],gdv:[5,150],ir1:[1,100],ir2:[10,3000],mv1:[10,3000],mv2:[0,40],mv3:[1,80],mv4:[1,100],mv5:[1,200],am1:[1,200],am2:[1,90],gdeo:[0,5000],il1:[0,30],il2:[0,30],il3:[0,30],il4:[0,30],ilb:[0,30],gwp:[25,250],gwh:[120,210],gwa:[25,250],hdc:[50,400],hda:[40,450],hdf:[5,90],pfp:[20,700],pff:[21,100],pfs:[50,100],pfe:[0,30],pxp:[20,700],pxs:[50,100],pxf:[21,100],pxl:[0,30],pxm:[5,200],icg:[22,42],icd:[0,6],icw:[0,260],gtv:[1,10000],gtt:[.1,72],gtm:[1,4320],hsw:[.5,200],hvw:[20,400],cdd:[.01,5000],pms:[40,300],pmd:[10,250],pih:[100,250],piw:[20,400],cuc:[1,1000],cuv:[50,10000],cpc:[.1,20],raa:[0,20000],rac2:[1,1000],hog:[20,1000],hoi:[.1,1000],gzw:[1,300],gza:[1,25],gzt:[5,20],fda:[18,120],fdw:[20,400],fdh:[100,250],fdc:[40,250],cr:[.1,20],age:[0,120],na:[100,200],cl:[50,160],hco3:[1,70],alb:[.5,7],cat:[3.5,20],alb2:[.5,7],na2:[100,200],gli:[20,3000],
 rv2:[1,300],ct:[30,1500],hdl:[5,250],tg:[10,10000],qt:[150,800],fc:[20,300],d1:[-50,50],avf:[-50,50],wt:[.3,400],ht:[25,250],
 bil:[.1,80],crm:[.1,20],inr:[.5,20],nam:[100,200],albm:[.5,7],usw:[4,42],usd:[0,6],pa:[0,17],pm:[0,11],pw:[.3,200],
 owt:[.3,250],oht:[35,230],ohc:[20,70],scw:[.3,400],sch:[25,250],qw:[.3,400],qa:[0,120],cga:[18,120],cgw:[20,400],cgc:[.1,20],
 osn:[100,200],osg:[20,3000],osu:[1,700],osmm:[150,500],adn:[90,200],adw:[2,400],adk:[0,100],adt:[0,20],
 gph:[6.5,8],gpc:[5,200],ghc:[1,70],gna:[100,200],gcl:[50,160],gal:[.5,7],ifm:[.001,100000],ifv:[1,2000],ifw:[.3,400],ifx:[.0001,10000],ifr:[.01,10000],
 vmh:[100,250],lrb:[.1,20],lra:[.1,30],lrd:[0,20],lrh:[0,168],feu:[0,3000],fep:[.1,3000],feuc:[1,1000],fepc:[.1,30],
 tku:[0,300],tkp:[1,15],tkuo:[20,1500],tkpo:[200,450],tkna:[0,400],lpp:[0,10],lps:[1,15],llp:[1,20000],lls:[10,10000],lln:[50,1000],
 psa:[18,120],gage:[18,120],ghr:[20,300],gsbp:[40,300],gcr:[.1,20],ai5:[.1,200],ai6:[0,100],ai7:[0,1000],nfr:[1,80],nsp:[50,100],npa:[30,300],nfc:[20,250],nt:[25,45],bur:[1,700],bhb:[1,25],bpa:[30,300],awn:[100,200],awt:[100,200],aww:[.3,400],vti:[.25,6],vtau:[4,72],vc1:[.1,200],vt1:[0,24],vc2:[.1,200],vdt:[.25,48],fba:[18,120],fbs:[1,10000],fbl:[1,10000],fbp:[1,2000]};
/* Só número inteiro: Glasgow e idade em anos de adulto (os escores contam anos completos; idade que aceita 0 aceita fração de ano) */
const INTF=['acfi','ap14','s3g','cpoc','cpop','cpoo','ceoc','ceoe','ceoo'],isInt=(id,lab)=>INTF.includes(id)||/^Idade(:| \()\s?anos/.test(lab)&&limOf(id)[0]>=1;
const fmtL=n=>n.toLocaleString('pt-BR',{maximumFractionDigits:4}).replace(/^-/,'−');
function validate(){const bad=[];
  $('app').querySelectorAll('input.num').forEach(i=>{const L=limOf(i.id),v=i.value.trim();
    if(v===''||i.closest('[hidden]')){i.classList.remove('bad');i.removeAttribute('aria-invalid');return}
    const lab=(i.closest('label')?.textContent||'Campo').trim(),int=isInt(i.id,lab),n=numOf(i),ok=isFinite(n)&&n>=L[0]&&n<=L[1]&&(!int||Number.isInteger(n));
    i.classList.toggle('bad',!ok);ok?i.removeAttribute('aria-invalid'):i.setAttribute('aria-invalid','true');
    if(!ok)bad.push(`<b>${lab}</b>: aceito ${int?'número inteiro ':''}de ${fmtL(L[0])} a ${fmtL(L[1])}`)});
  $('app').querySelectorAll('input[type=date]').forEach(i=>{const d=parseDay(i.value),ok=!i.value||(d&&d.getFullYear()>1900&&daysBetween(d,new Date())>-400);
    i.classList.toggle('bad',!ok);if(!ok)bad.push(`<b>${(i.closest('label')?.textContent||'Data').trim()}</b>: data inválida`)});
  return bad}
let lastList='';
/* Contador de acessos anônimo (GoatCounter): sem cookies, sem nada do que é digitado.
   Só conta no site publicado. Respeita "não rastrear" do navegador. Medicamento e CID contam só a seção.
   Endereço desconhecido conta como tela inicial (é o que abre), sem enviar o texto do endereço. */
const GC_CODE='rictav27',PAGES=['esp','calc','esc','cron','fav','dosagem','med','cid10','sobre','instalar'];
function hit(h){try{
  if(location.hostname!=='rictav27.github.io'||navigator.doNotTrack==='1'||navigator.globalPrivacyControl)return;
  const p='/'+(h.startsWith('med-')?'med':h.startsWith('cid10-')?'cid10':PAGES.includes(h)||TOOLS.some(t=>t.id===h)?h:'');
  new Image().src=`https://${GC_CODE}.goatcounter.com/count?p=${encodeURIComponent(p)}&rnd=${Math.random().toString(36).slice(2)}`;
}catch(e){}}
document.querySelector('.skip')?.addEventListener('click',e=>{e.preventDefault();$('app').focus()});
function route(){document.querySelector('.dlg')?.remove();$('app').classList.remove('split');
  CRON_PAINT=null;clearTimeout(TYPED); // busca digitada pendente não redesenha a tela anterior por cima da nova
  const h=location.hash.slice(1);
  if(h==='lund'){QPRE='l';location.replace('#queim');return}
  const need=h.startsWith('med')||h==='sobre'?['med']:h.startsWith('cid10')?['cid']:h==='oms'?['gs']:[];
  if(need.some(k=>!hasData(k))){const gb=GOBACK,again=()=>{if(location.hash.slice(1)!==h)return;GOBACK=gb;route();GOBACK=false;focoTit()};
    bar('','');$('app').innerHTML='<p class="note" role="status">Carregando…</p>';
    loadData(need).then(again,()=>{if(location.hash.slice(1)!==h)return;$('app').innerHTML='<p class="note" role="alert">Não foi possível carregar os dados. Verifique a conexão e tente novamente.</p><button type="button" class="ibtn" id="dretry">Tentar novamente</button>';$('dretry').onclick=again});return}
  hit(h);
  
  if(h==='esp'||h==='calc'||h==='esc'){lastList='esp';if(!GOBACK||h!=='esp'){setQ('ftipo',h==='calc'?'Calculadora':h==='esc'?'Escore':'');setQ('fcat','');setQ('ftxt','')}return toolsView()}
  if(h==='cron'){if(!CR.r.run&&!elapsed(CR.r))CR.r.rit='';return cron()}
  if(h==='fav'){lastList='fav';return favView()}
  if(h==='dosagem'){lastList='dosagem';return dosesView()}
  if(h==='med')return med(lastQ('med'));
  if(h.startsWith('med-')){const pv=NAV[NAV.length-2];MEDBACK=pv==='#'||pv===''?'':'med';return med(h.slice(4))}
  if(h==='cid10')return cid10(lastQ('cid10'));
  if(h.startsWith('cid10-'))return cid10(h.slice(6));
  if(h==='sobre')return sobre();
  if(h==='instalar')return instalar();
  const t=TOOLS.find(x=>x.id===h);
  if(t){tool(t);bar(t.name,lastList,t.sub);
    const b=document.createElement('button');b.type='button';b.className='fav';
    const paint=()=>{const on=getFav().includes(t.id);b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Remover dos favoritos':'Adicionar aos favoritos')};
    b.onclick=()=>{const f=getFav();setFav(f.includes(t.id)?f.filter(x=>x!==t.id):[...f,t.id]);paint()};
    b.innerHTML=ICON.star;paint();const br=document.querySelector('#bar .bar');br.appendChild(b);return}
  lastList='';home(lastQ('home').slice(2));
}

/* Aviso fixo no fim de todas as páginas */
function ensureDisc(){const app=$('app');if(!app||app.textContent.includes(DISC))return;
  const f=[...app.children].reverse().find(e=>e.tagName==='FOOTER');
  if(f){const p=document.createElement('span');p.className='disc dl';p.dataset.disc='1';p.textContent=DISC;f.appendChild(p);return}
  const n=document.createElement('footer');n.dataset.disc='1';n.innerHTML=DISCH;app.appendChild(n)}
/* Número e unidade, e sinal e número, nunca separados em linhas diferentes (espaço inquebrável) */
const GLUE=/(\d) (mg|g|kg|mcg|µg|mL|L|dL|cm|mm|m|m²|mmHg|cmH₂O|bpm|irpm|anos?|meses|mês|semanas?|dias?|h|min|s|%|°C|mEq|mmol|UI|U|J|pontos?)(?![\wÀ-ÿ])|(≥|≤|<|>|=|±|×|÷) (?=[\d−-])/g;
/* Termos com hífen que não podem quebrar no meio da linha (D-dímero). Pai flex ou grid fica como está: o span viraria outro item */
const NOBR=/(D-d[ií]mero|MELD-Na|CAM-ICU|CKD-EPI|FIB-4|CID-10|T-ACE|C-spine|angio-TC)(?![a-zà-ÿ])/i;
function noBreak(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),ns=[];let n;
  while(n=w.nextNode()){const p=n.parentElement;if(NOBR.test(n.data)&&p&&!p.closest('.nw,option,textarea')&&!/flex|grid/.test(getComputedStyle(p).display))ns.push(n)}
  for(let t of ns){let m;while(m=NOBR.exec(t.data)){const a=t.splitText(m.index);t=a.splitText(m[0].length);const e=document.createElement('span');e.className='nw nb';a.replaceWith(e);e.append(a)}}}
function glue(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement?.closest('script,style,textarea,code')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});let n;
  while((n=w.nextNode())){const t=n.data;if(!/[\d≥≤<>=±×÷] /.test(t))continue;const v=t.replace(GLUE,(m,d,u,op)=>op?op+' ':d+' '+u);if(v!==t)n.data=v}}
/* Busca digitada volta ao usar Voltar ou ao atualizar a página; ao entrar de novo pelo menu, começa vazia */
let GOBACK=true;const QS=(()=>{try{const o=JSON.parse(sessionStorage.getItem('qs')||'{}');return o&&typeof o==='object'&&!Array.isArray(o)?o:{}}catch(e){return {}}})();
function setQ(k,v){QS[k]=v;try{sessionStorage.setItem('qs',JSON.stringify(QS))}catch(e){}}
let KEEPQ='';
function lastQ(k){if(!GOBACK&&KEEPQ!==k)setQ(k,'');if(KEEPQ===k)KEEPQ='';const v=typeof QS[k]==='string'&&QS[k].trim()?QS[k]:'';return v?'q:'+v:''}
/* Voltar restaura a posição de rolagem da página anterior */
const NAV=[location.hash||'#'],POS={};let REPL=false;
/* Seta de voltar: volta no histórico quando a página anterior é o destino; senão troca a página atual (sem criar ida e volta em loop) */
document.addEventListener('click',e=>{const a=e.target.closest('#bar a[aria-label="Voltar"]');if(!a)return;e.preventDefault();
  const t=a.getAttribute('href')||'#';if(NAV.length>1&&NAV[NAV.length-2]===t)return history.back();
  if((location.hash||'#')===t)return;REPL=true;location.replace(t)});
/* Tela nova: o link tocado sumiu e o foco caía no nada. Vai para o título, que o leitor de tela lê */
/* Troca de tela: o conteúdo surge em 140 ms (só opacidade; nada fica esperando a animação) */
const entra=()=>{const a=$('app');if(a.animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches)a.animate([{opacity:0},{opacity:1}],{duration:140,easing:'ease-out'})};
function focoTit(){const a=document.activeElement,t=document.querySelector('#bar h1');if(t&&(!a||a===document.body)){t.tabIndex=-1;t.focus({preventScroll:true})}}
window.addEventListener('hashchange',e=>{const old=new URL(e.oldURL).hash||'#',h=location.hash||'#';POS[old]=window.scrollY;
  let back=NAV.length>1&&NAV[NAV.length-2]===h;if(REPL){REPL=false;NAV[NAV.length-1]=h;back=true}else if(back)NAV.pop();else NAV.push(h);
  GOBACK=back;route();GOBACK=false;entra();focoTit();const y=back?(POS[h]||0):0;requestAnimationFrame(()=>window.scrollTo(0,y))});
/* Títulos em maiúsculas não podem mudar símbolos nem unidades: pH, PaO₂, Na⁺, µL (viraria ΜL, lido como mL) ficam como escritos */
const SYM=/(^|[^A-Za-zÀ-ÿ])(pH|pCO₂|PaO₂|PaCO₂|FiO₂|SpO₂|SaO₂|Na⁺|Cl⁻|Ca²⁺|Mg²⁺|HbA1c|TFGe|ClCr|aVF|ceo-d|mg\/dL|kg\/m²|µL|mL|dL)(?![a-zà-ÿ])|(\d\s)(min|h|s)(?![A-Za-zÀ-ÿ])/g;
function keepCase(root){root.querySelectorAll('label,legend,.pl,.sec,.pill,.ssub').forEach(el=>{const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),ns=[];let n;
  while(n=w.nextNode())if(!n.parentElement.closest('.sym,.u,.pln')&&(SYM.lastIndex=0,SYM.test(n.textContent)))ns.push(n);
  ns.forEach(n=>{const f=document.createElement('span');f.innerHTML=n.textContent.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])).replace(SYM,(m,a='',b,c='',d)=>`${a}${c}<span class="sym">${b||d}</span>`);n.replaceWith(f)})})}
/* Um só observador da página: aviso de rodapé, espaço inquebrável e símbolos */
new MutationObserver(ms=>{const app=$('app');if(ms.some(m=>m.target===app))ensureDisc();
  /* Telas que usam duas colunas no celular deitado e em tela larga: barra e conteúdo na mesma largura (CSS body.wide) */
  document.body.classList.toggle('wide',!!app.querySelector(':scope>.tf,:scope>.stack>a.item,.group>a.item,.glist>a.item,:scope>#cv'));
  for(const m of ms)for(const x of m.addedNodes)if(x.nodeType===1)glue(x);else if(x.nodeType===3&&x.parentElement)glue(x.parentElement);
  noBreak(app);keepCase(app)}).observe($('app'),{childList:true,subtree:true});
route();GOBACK=false;
/* Depois da primeira tela: carrega CID-10 e medicamentos (a busca da home usa os dois) e refaz a busca da home se já houver texto */
setTimeout(()=>loadData(['cid','med']).then(()=>{setTimeout(idxWarm,30);const q=$('q');if(q&&q.value.trim().length>=2)homeUpdate(q.value)},()=>{}),50);
