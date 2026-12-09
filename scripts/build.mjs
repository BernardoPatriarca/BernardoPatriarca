// build.mjs — gera os SVGs de assets/ (temas escuro e claro) e o README.md.
//
//   node scripts/build.mjs          usa os dados em cache (scripts/data.json), funciona offline
//   node scripts/build.mjs --live   busca dados novos na API do GitHub antes (precisa de GITHUB_TOKEN)
//
// Zero dependência: só Node 18+. Falha se passar do orçamento de tamanho.
import { mkdirSync, readFileSync, writeFileSync, readdirSync, unlinkSync } from 'node:fs';
import * as cards from './cards/index.mjs';
import { fetchLive } from './live.mjs';
import { readme } from './readme.mjs';

const OUT = new URL('../assets/', import.meta.url);
const DATA = new URL('./data.json', import.meta.url);
const ROOT = new URL('../', import.meta.url);
const BUDGET = { total: 700 * 1024, each: 90 * 1024 };
const args = process.argv.slice(2);
const cfg = JSON.parse(readFileSync(new URL('./config.json', import.meta.url), 'utf8'));

let data = JSON.parse(readFileSync(DATA, 'utf8'));
if (args.includes('--live')) {
  const login = process.env.GH_LOGIN || cfg.login, token = process.env.GITHUB_TOKEN;
  try {
    if (!token) throw new Error('GITHUB_TOKEN não definido');
    const fresh = await fetchLive(login, token);
    // "updated" só muda quando algum dado exibido mudou: sem isso o bot commitaria todo dia à toa
    const { updated, ...old } = data;
    const same = JSON.stringify(old) === JSON.stringify(fresh);
    data = { ...fresh, updated: same ? updated : new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' }) };
    writeFileSync(DATA, JSON.stringify(data));
    console.log(`dados de @${login}: ${data.repos} repositórios${same ? ' (sem mudanças)' : ''}`);
  } catch (err) {
    console.warn(`::warning::não consegui atualizar os dados (${err.message}), usando o cache`);
  }
}

const file = n => n.replace(/[A-Z]/g, c => '-' + c.toLowerCase());   // chipEmail → chip-email
mkdirSync(OUT, { recursive: true });
const want = new Set();
let total = 0, over = [];
for (const [name, make] of Object.entries(cards)) {
  for (const theme of ['dark', 'light']) {
    const svg = String(make(theme, data, cfg)), fn = `${file(name)}-${theme}.svg`;
    writeFileSync(new URL(fn, OUT), svg); want.add(fn);
    const size = Buffer.byteLength(svg);
    total += size;
    if (size > BUDGET.each) over.push(`${fn} (${(size / 1024).toFixed(0)} KB)`);
    console.log(fn.padEnd(30), (size / 1024).toFixed(1).padStart(6) + ' KB');
  }
}
for (const f of readdirSync(OUT)) if (f.endsWith('.svg') && !want.has(f)) unlinkSync(new URL(f, OUT));   // sobras de cards removidos
writeFileSync(new URL('README.md', ROOT), readme(data));
console.log('total'.padEnd(30), (total / 1024).toFixed(0).padStart(6) + ' KB', `· ${want.size / 2} imagens`);
if (total > BUDGET.total) over.push(`total ${(total / 1024).toFixed(0)} KB > ${BUDGET.total / 1024} KB`);
if (over.length) { console.error('Orçamento estourado: ' + over.join(', ')); process.exit(1); }
