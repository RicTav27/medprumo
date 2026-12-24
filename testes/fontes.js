// Fontes: o PMID/DOI guardado leva ao artigo que a ferramenta cita, e as fontes que mudam têm prazo de revisão.
// Sem rede (padrão, roda no checar.py):
//   1. cada linha de fontes_pmid.json aponta para uma ferramenta que existe, e o src dela cita o mesmo autor e ano;
//   2. fontes_revisao.json: validade de cada fonte ("revisar até") pelo ciclo dela. Vencida ou a vencer em 30 dias só avisa;
//      ferramenta com fonte médica sem validade, ou prazo maior que o do ciclo, é erro. Regras: docs/fontes.md, seção 6;
//   3. fontes_registro.json: toda ferramenta tem uma linha com o tipo e a data da última conferência de fonte (faltar = erro).
//      Tipos: P primária lida, A resumo do original com todos os itens, pontos e cortes do app, R primária só no resumo ou em trecho, S secundária, ? conferida sem anotar o tipo, C só conta, N nunca conferida.
// Com rede (node fontes.js --rede, à mão, por exemplo na revisão mensal): busca cada PMID no PubMed e cada DOI no
//   Crossref e confere o primeiro autor e o ano do registro com o src da ferramenta. Autor e ano diferentes = artigo errado.
// Adaptado de scripts/check-citation-agreement.mjs e check-citation-cadence.mjs do sophiewell.com
// (MIT, Copyright (c) 2026 Clay Good): norm(), regra de ano ±1 e "duas discordâncias = registro errado".
// Uso: node fontes.js [--rede] [--fila] [--agenda] [--id ferramenta] [--hoje AAAA-MM-DD]   (de dentro de testes/; --fila lista o que falta
//   conferir na primária, --agenda todas as validades por data, --id a validade de uma ferramenta)
const fs = require('fs');
const SRC = fs.readFileSync('../assets/js/app.js', 'utf8');
const PM = JSON.parse(fs.readFileSync('fontes_pmid.json', 'utf8'));
const REV = JSON.parse(fs.readFileSync('fontes_revisao.json', 'utf8'));
const REG = JSON.parse(fs.readFileSync('fontes_registro.json', 'utf8'));
const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };

// Autor sem acento e sem pontuação ("Jiménez" = "Jimenez", "van Swieten" = "van swieten")
const norm = s => (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();

// src de cada ferramenta (id → texto)
const srcs = {};
for (const m of SRC.matchAll(/\{id:'([a-z0-9_]+)',[^\n]*\n\s*src:'((?:[^'\\]|\\.)*)'/g)) srcs[m[1]] = m[2];

// Discordâncias entre o registro (autor, ano) e o texto da fonte. Ano vale ±1 (publicação online antes da impressa).
function discorda(src, rec) {
  const out = [];
  if (rec.ano && ![rec.ano - 1, rec.ano, rec.ano + 1].some(y => src.includes(String(y)))) out.push('ano ' + rec.ano);
  if (rec.autor && rec.autor.length > 2 && !norm(src).includes(norm(rec.autor))) out.push('autor ' + rec.autor);
  return out;
}

const erros = [], avisos = [];
// 1. Tabela local contra o src
for (const [id, e] of Object.entries(PM)) {
  if (!(id in srcs)) { erros.push(id + ': ferramenta não existe mais (tirar de fontes_pmid.json)'); continue; }
  if (!/^\d+$/.test(e.pmid || '')) erros.push(id + ': PMID inválido');
  const d = discorda(srcs[id], e);
  if (d.length) erros.push(id + ': a fonte da ferramenta não cita mais ' + e.autor + ' ' + e.ano + ' (' + d.join(', ') + ')');
}
// 2. Prazo de revisão
const hoje = arg('--hoje') || new Date().toISOString().slice(0, 10);
const br = d => d.split('-').reverse().join('/');
const emDias = n => new Date(Date.parse(hoje) + n * 864e5).toISOString().slice(0, 10);
const vencidas = REV.filter(r => r.revisar_ate < hoje);
const aVencer = REV.filter(r => r.revisar_ate >= hoje && r.revisar_ate <= emDias(30));
// Prazo máximo de cada ciclo, em dias depois da conferência
const CICLO = { mensal: 31, pendente: 184, anual: 366, diretriz: 366, classica: 731 };
const validade = {};
for (const r of REV) {
  for (const id of r.ids) { if (validade[id]) erros.push('revisão: ' + id + ' está em duas linhas'); validade[id] = r; }
  const dias = (Date.parse(r.revisar_ate) - Date.parse(r.conferida)) / 864e5;
  if (!(r.ciclo in CICLO)) erros.push('revisão: ' + r.nome + ' com ciclo inválido');
  else if (!(dias > 0 && dias <= CICLO[r.ciclo])) erros.push('revisão: ' + r.nome + ' com prazo fora do ciclo ' + r.ciclo + ' (' + dias + ' dias)');
}
for (const r of REV) for (const id of r.ids) if (!(id in srcs)) avisos.push('revisão: ' + r.nome + ' cita ' + id + ', que não está no app (pendente?)');

// 3. Registro da última conferência de cada ferramenta
const TIPOS = { P: 'primária lida', A: 'resumo do original com tudo que o app usa', R: 'só resumo ou trecho', S: 'secundária', '?': 'tipo não anotado', C: 'só conta', N: 'nunca conferida' }, porTipo = {};
for (const id of Object.keys(srcs)) {
  const e = REG[id];
  if (!e) { erros.push(id + ': sem linha em fontes_registro.json'); continue; }
  if (!(e.tipo in TIPOS)) erros.push(id + ': tipo inválido em fontes_registro.json');
  if (e.tipo !== 'N' && !/^\d{4}-\d\d-\d\d$/.test(e.data || '')) erros.push(id + ': sem data em fontes_registro.json');
  if (e.tipo !== 'C' && !validade[id]) erros.push(id + ': sem validade em fontes_revisao.json');
  (porTipo[e.tipo] = porTipo[e.tipo] || []).push(id);
}
for (const id of Object.keys(REG)) if (!(id in srcs)) erros.push(id + ': está em fontes_registro.json e não existe no app');

async function rede() {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const ids = Object.keys(PM).filter(id => id in srcs), recs = {};
  const pmids = ids.map(id => PM[id].pmid);
  for (let i = 0; i < pmids.length; i += 150) {
    const ch = pmids.slice(i, i + 150);
    try {
      const j = await (await fetch('https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&retmode=json&id=' + ch.join(','))).json();
      for (const p of ch) { const r = j.result && j.result[p]; if (r) recs[p] = { ano: Number((r.pubdate || '').slice(0, 4)), autor: (r.sortfirstauthor || (r.authors && r.authors[0] && r.authors[0].name) || '').replace(/ [A-Z]+$/, ''), titulo: r.title } }
    } catch (e) { erros.push('PubMed não respondeu: ' + e.message) }
    await sleep(500);
  }
  let conf = 0;
  for (const id of ids) {
    const e = PM[id], r = recs[e.pmid];
    if (!r) { avisos.push(id + ': PMID ' + e.pmid + ' sem registro no PubMed'); continue; }
    conf++;
    const d = discorda(srcs[id], r);
    if (d.length >= 2) erros.push(id + ': PMID ' + e.pmid + ' abre outro artigo ("' + (r.titulo || '').slice(0, 70) + '"; ' + d.join(', ') + ')');
    else if (d.length) avisos.push(id + ': PMID ' + e.pmid + ' difere em ' + d[0] + ' (conferir)');
  }
  // DOI: Crossref, em grupos de 25
  const dois = ids.filter(id => PM[id].doi);
  for (let i = 0; i < dois.length; i += 25) {
    const ch = dois.slice(i, i + 25);
    const url = 'https://api.crossref.org/works?rows=25&select=DOI,issued,author&filter=' + ch.map(id => 'doi:' + PM[id].doi).join(',');
    try {
      const j = await (await fetch(url, { headers: { 'User-Agent': 'medprumo-fontes/1.0' } })).json();
      const got = {};
      for (const it of (j.message && j.message.items) || []) got[it.DOI.toLowerCase()] = { ano: it.issued && it.issued['date-parts'] && it.issued['date-parts'][0][0], autor: it.author && it.author[0] && it.author[0].family };
      for (const id of ch) {
        const r = got[PM[id].doi.toLowerCase()];
        if (!r) { avisos.push(id + ': DOI ' + PM[id].doi + ' sem registro no Crossref'); continue; }
        const d = discorda(srcs[id], r);
        if (d.length >= 2) erros.push(id + ': DOI ' + PM[id].doi + ' abre outro artigo (' + d.join(', ') + ')');
      }
    } catch (e) { erros.push('Crossref não respondeu: ' + e.message) }
    await sleep(700);
  }
  console.log('conferidos no PubMed', conf);
}

(async () => {
  if (process.argv.includes('--rede')) await rede();
  console.log('ferramentas com PMID', Object.keys(PM).length, 'de', Object.keys(srcs).length, 'problemas', erros.length);
  erros.forEach(x => console.log('  ERRO', x));
  avisos.forEach(x => console.log('  aviso', x));
  console.log('registro de fontes: ' + Object.keys(TIPOS).map(t => (porTipo[t] || []).length + ' ' + TIPOS[t]).join(', '));
  if (process.argv.includes('--fila')) for (const t of ['N', '?', 'S', 'R']) console.log('  ' + TIPOS[t] + ': ' + (porTipo[t] || []).join(' '));
  const linha = r => br(r.revisar_ate) + ', ' + r.ciclo + ': ' + r.nome + ' (' + r.fonte + '). ' + r.motivo;
  if (process.argv.includes('--agenda')) [...REV].sort((a, b) => a.revisar_ate < b.revisar_ate ? -1 : a.revisar_ate > b.revisar_ate ? 1 : 0).forEach(r => console.log('  ' + linha(r)));
  const um = arg('--id');
  if (um) console.log('  ' + um + ': ' + (validade[um] ? 'conferida em ' + br(validade[um].conferida) + ', válida até ' + linha(validade[um]) : REG[um] ? 'só conta, sem validade' : 'não existe'));
  console.log('revisão das fontes: ' + vencidas.length + ' vencida(s) em ' + hoje + ', ' + aVencer.length + ' a vencer em 30 dias');
  aVencer.forEach(r => console.log('  a vencer: ' + linha(r)));
  vencidas.forEach(r => console.log('  vencida: ' + r.nome + ' (' + r.fonte + '), revisar até ' + br(r.revisar_ate) + '. ' + r.motivo));
  process.exit(erros.length ? 1 : 0);
})();
