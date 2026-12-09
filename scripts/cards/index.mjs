// Cada export é um card: (theme, data, cfg) => Doc. O nome do arquivo SVG é a chave.
import { readFileSync } from 'node:fs';
import { Doc, W, PAD, BODY, BOLD, DISPLAY, MONO, measure, fmt, logo, cell, chip, chipFlow } from '../kit.mjs';
import * as C from '../content.mjs';

const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const ddmm = iso => { const [, m, d] = iso.slice(0, 10).split('-'); return `${d}/${m}`; };
const arrow = (x, y, s, color) =>
  `<path d="M${fmt(x)} ${fmt(y + s)}L${fmt(x + s)} ${fmt(y)}M${fmt(x + s * 0.2)} ${fmt(y)}h${fmt(s * 0.8)}v${fmt(s * 0.8)}" stroke="${color}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`;

/* ---------- 1. hero ---------- */
export function hero(theme) {
  const d = new Doc(W, 10, theme), t = d.t;
  d.frame({ glow: true });
  d.style('.core{transform-box:fill-box;transform-origin:center;animation:cp 3.4s ease-in-out infinite}@keyframes cp{50%{transform:scale(1.5)}}' +
    '.dot{animation:dp 2.4s ease-in-out infinite}@keyframes dp{50%{opacity:.35}}');
  d.add(logo(d, PAD, 40, 72, { pulse: true }));
  const tx = PAD + 96;
  d.add(d.text(C.hero.name, { font: DISPLAY, size: 38, x: tx, y: 76, ls: -0.02 }));
  d.add(d.text(C.hero.role, { font: DISPLAY, size: 15, x: tx, y: 104, fill: t.accentText }));
  const sw = measure(C.hero.status, BOLD, 12.5) + 38;
  d.add(`<rect x="${tx}" y="122" width="${fmt(sw)}" height="26" rx="13" fill="${t.accentSoft}" stroke="${t.accent}"/><circle class="dot" cx="${tx + 14}" cy="135" r="3.5" fill="${t.accent}"/>` +
    d.text(C.hero.status, { font: BOLD, size: 12.5, x: tx + 26, y: 139.5, fill: t.accentText }));
  const p1 = d.para(C.hero.value, { x: PAD, y: 200, width: 790, size: 20, lh: 1.45 });
  const p2 = d.para(C.hero.now, { x: PAD, y: 200 + p1.height + 12, width: 790, size: 15, fill: t.muted });
  d.add(p1.svg, p2.svg);
  d.h = 200 + p1.height + 12 + p2.height + 24;
  return d;
}

/* ---------- 2. chips de links ---------- */
function linkChip(id) {
  return theme => {
    const L = C.links.find(l => l.id === id), primary = id === 'portfolio';
    const size = 13, w = Math.ceil(measure(L.label, BOLD, size) + 54), d = new Doc(w, 38, theme), t = d.t;
    const fg = primary ? t.accentInk : t.text;
    d.add(`<rect x=".5" y=".5" width="${w - 1}" height="37" rx="19" fill="${primary ? t.accentSurface : t.surface}" stroke="${primary ? t.accentSurface : t.line2}"/>` +
      d.text(L.label, { font: BOLD, size, x: 20, y: 24, fill: fg }) + arrow(w - 30, 13, 9, fg));
    return d;
  };
}
export const chipPortfolio = linkChip('portfolio'), chipLinkedin = linkChip('linkedin'),
  chipEmail = linkChip('email'), chipCurriculo = linkChip('curriculo');

/* ---------- 3. números do cargo atual ---------- */
export function metrics(theme) {
  const d = new Doc(W, 10, theme), t = d.t, gap = 12, cw = (W - gap * 3) / 4;
  const paras = C.metrics.map(([, txt]) => d.para(txt, { width: cw - 36, size: 12, lh: 1.45, fill: t.muted }));
  const lines = Math.max(...paras.map(p => p.lines)), h = 62 + lines * 12 * 1.45 + 14;
  C.metrics.forEach(([num, txt], i) => {
    const x = i * (cw + gap);
    d.add(cell(d, x + 0.5, 0.5, cw - 1, h - 1) + d.text(num, { font: DISPLAY, size: 28, x: x + 18, y: 46, fill: t.accentText, ls: -0.02 }) +
      d.para(txt, { x: x + 18, y: 70, width: cw - 36, size: 12, lh: 1.45, fill: t.muted }).svg);
  });
  d.h = h;
  return d;
}

/* ---------- 4. Zela ---------- */
export function zela(theme) {
  const d = new Doc(W, 10, theme), t = d.t;
  d.frame({ glow: true });
  const img = readFileSync(new URL('../img/zela.jpg', import.meta.url)).toString('base64');
  const [iw, ih] = [720, 344];           // dimensões reais de scripts/img/zela.jpg
  const colW = 360, ix = PAD + colW + 28, w = W - PAD - ix, h = Math.round((w * ih) / iw);
  let y = 52;
  d.add(d.label('Projeto em destaque', { x: PAD, y }));
  d.add(d.text(C.zela.name, { font: DISPLAY, size: 40, x: PAD, y: y + 50, ls: -0.02 }));
  const sw = measure(C.zela.status, BOLD, 12) + 34;
  d.add(`<rect x="${PAD}" y="${y + 68}" width="${fmt(sw)}" height="24" rx="12" fill="${t.accentSoft}" stroke="${t.accent}"/><circle cx="${PAD + 13}" cy="${y + 80}" r="3.2" fill="${t.accent}"/>` +
    d.text(C.zela.status, { font: BOLD, size: 12, x: PAD + 24, y: y + 84, fill: t.accentText }));
  const p = d.para(C.zela.lead, { x: PAD, y: y + 122, width: colW, size: 15, lh: 1.5 });
  d.add(p.svg);
  const cf = chipFlow(d, C.zela.stack, PAD, y + 122 + p.height + 4, colW, { h: 22, size: 11 });
  d.add(cf.svg);
  const bottom = y + 122 + p.height + 4 + cf.h;
  const iy = Math.max(40, (bottom + 36 - h) / 2 + 8), clip = d.id('c');
  d.def(`<clipPath id="${clip}"><rect x="${ix}" y="${fmt(iy)}" width="${w}" height="${h}" rx="12"/></clipPath>`);
  d.add(`<g clip-path="url(#${clip})"><image href="data:image/jpeg;base64,${img}" x="${ix}" y="${fmt(iy)}" width="${w}" height="${h}"/></g>` +
    `<rect x="${ix + .5}" y="${fmt(iy + .5)}" width="${w - 1}" height="${h - 1}" rx="12" stroke="${t.line2}"/>`);
  d.h = Math.max(bottom + 36, iy + h + 36);
  return d;
}

/* ---------- 5. tecnologias ---------- */
export function tecnologias(theme) {
  const IN = 22, d = new Doc(W, 10, theme), t = d.t, gap = 12, cols = 3, cw = (W - IN * 2 - gap * (cols - 1)) / cols;
  d.frame();
  const lg = chip(d, 'Java', 0, 0, { daily: true, h: 22, size: 11 });
  const lx2 = lg.w + 10 + measure('uso diário no trabalho', BODY, 12) + 24, lg2 = chip(d, 'Kafka', lx2, 0, { h: 22, size: 11 });
  const out = [lg.svg, d.text('uso diário no trabalho', { size: 12, x: lg.w + 10, y: 15, fill: t.muted }), lg2.svg,
    d.text('já usei em projetos reais', { size: 12, x: lx2 + lg2.w + 10, y: 15, fill: t.muted })];
  const heights = Array(cols).fill(38);
  for (const [name, items] of C.skills) {
    const c = heights.indexOf(Math.min(...heights)), x = c * (cw + gap), y = heights[c];
    const f = chipFlow(d, items, x + 16, y + 40, cw - 32, { h: 22, size: 11 });
    const h = 40 + f.h + 16;
    out.push(cell(d, x + .5, y + .5, cw - 1, h - 1) + d.label(name, { x: x + 16, y: y + 26, fill: t.text }) + f.svg);
    heights[c] += h + gap;
  }
  d.add(`<g transform="translate(${IN} ${IN})">${out.join('')}</g>`);
  d.h = Math.max(...heights) - gap + IN * 2;
  return d;
}

/* ---------- 6. GitHub ao vivo ---------- */
export function github(theme, data, cfg) {
  const d = new Doc(W, 10, theme), t = d.t;
  d.frame();
  d.style('.lv{animation:lv 2s ease-in-out infinite}@keyframes lv{50%{opacity:.3}}');
  d.add(d.label('GitHub ao vivo', { x: PAD, y: 44, fill: t.text }));
  const st = `Atualizado em ${ddmm(data.updated)}`, sw = measure(st.toUpperCase(), DISPLAY, 10, 0.12);
  d.add(d.label(st, { x: W - PAD, y: 44, anchor: 'end' }) + `<circle class="lv" cx="${fmt(W - PAD - sw - 12)}" cy="40.5" r="3.5" fill="${t.accent}"/>`);

  /* números */
  const stats = [[data.repos, 'Repositórios públicos'], [data.stars, 'Estrelas'], [data.followers, 'Seguidores'], [data.since, 'No GitHub desde']];
  const gap = 12, cw = (W - PAD * 2 - gap * 3) / 4, sy = 64;
  stats.forEach(([n, l], i) => {
    const x = PAD + i * (cw + gap);
    d.add(cell(d, x + .5, sy + .5, cw - 1, 74, { fill: t.surface }) + d.text(String(n), { font: DISPLAY, size: 28, x: x + 16, y: sy + 38, ls: -0.02 }) + d.label(l, { x: x + 16, y: sy + 58, size: 9 }));
  });

  /* contribuições dos últimos meses */
  const cols = [];
  for (const [date, lvl, n] of data.contrib.days) {
    const wd = new Date(date + 'T00:00:00Z').getUTCDay();
    if (!cols.length || wd === 0) cols.push([]);
    cols[cols.length - 1].push({ date, lvl, n, wd });
  }
  const use = cols.slice(-Math.round(cfg.months * 4.35) - 1);
  const total = use.flat().reduce((s, c) => s + c.n, 0), active = use.flat().filter(c => c.n > 0).length;
  const hy = sy + 74 + 34, S = 13, G = 3, STEP = S + G, gx = PAD;
  d.add(d.label(`Contribuições · últimos ${cfg.months} meses`, { x: PAD, y: hy }));
  let grid = '', months = '', last = -1;
  use.forEach((col, ci) => {
    const m = +col[0].date.slice(5, 7) - 1;
    if (m !== last) { months += d.label(MES[m], { x: gx + ci * STEP, y: hy + 24, size: 9 }); last = m; }
    for (const c of col) grid += `<rect x="${gx + ci * STEP}" y="${hy + 34 + c.wd * STEP}" width="${S}" height="${S}" rx="3" fill="${t.ramp[c.lvl]}"/>`;
  });
  d.add(months + grid);
  const rx = gx + use.length * STEP + 36;
  d.add(d.text(String(total), { font: DISPLAY, size: 44, x: rx, y: hy + 74, fill: t.accentText, ls: -0.02 }) +
    d.text(`contribuições em ${cfg.months} meses`, { size: 13, x: rx, y: hy + 98, fill: t.muted }) +
    d.text(String(active), { font: DISPLAY, size: 28, x: rx, y: hy + 150, ls: -0.02 }) +
    d.text('dias com atividade', { size: 13, x: rx, y: hy + 172, fill: t.muted }));

  /* linguagens (sem os repositórios da lista de exclusão) */
  const ly = hy + 34 + 7 * STEP + 52, bytes = {};
  for (const [repo, ls] of Object.entries(data.repoLangs)) if (!cfg.langExclude.includes(repo)) for (const [n, b] of Object.entries(ls)) bytes[n] = (bytes[n] || 0) + b;
  const all = Object.entries(bytes).sort((a, b) => b[1] - a[1]), sum = all.reduce((s, l) => s + l[1], 0) || 1;
  const segs = all.slice(0, 6).map(([name, b]) => ({ name, pct: (b / sum) * 100 }));
  const rest = all.slice(6).reduce((s, l) => s + l[1], 0);
  if (rest) segs.push({ name: 'Outras', pct: (rest / sum) * 100 });
  const bw = W - PAD * 2, clip = d.id('c');
  d.def(`<clipPath id="${clip}"><rect x="${PAD}" y="${ly + 14}" width="${bw}" height="10" rx="5"/></clipPath>`);
  let bar = '', x = PAD, leg = '', lgx = PAD;
  segs.forEach((s, i) => {
    const w = (bw * s.pct) / 100, col = t.bars[i];
    bar += `<rect x="${fmt(x)}" y="${ly + 14}" width="${fmt(Math.max(w - 2, 1))}" height="10" fill="${col}"/>`; x += w;
    const pct = (s.pct >= 10 ? String(Math.round(s.pct)) : s.pct.toFixed(1).replace('.', ',')) + '%';
    leg += `<circle cx="${fmt(lgx + 4)}" cy="${ly + 44}" r="4" fill="${col}"/>` + d.text(s.name, { font: BOLD, size: 12.5, x: lgx + 14, y: ly + 48.5 }) +
      d.text(pct, { size: 12, x: lgx + 20 + measure(s.name, BOLD, 12.5), y: ly + 48.5, fill: t.muted });
    lgx += 20 + measure(s.name, BOLD, 12.5) + measure(pct, BODY, 12) + 22;
  });
  d.add(d.label('Linguagens em repositórios de trabalho e estudo', { x: PAD, y: ly }) + `<g clip-path="url(#${clip})">${bar}</g>` + leg);

  /* repositórios recentes */
  const ry = ly + 86, rw = (W - PAD * 2 - gap * 2) / 3, rh = 58;
  d.add(d.label('Atividade recente', { x: PAD, y: ry }));
  const li = n => segs.findIndex(s => s.name === n);
  const rec = data.recent.filter(r => !cfg.recentExclude.includes(r.name)).slice(0, 6);
  rec.forEach((r, i) => {
    const cx = PAD + (i % 3) * (rw + gap), cy = ry + 14 + Math.floor(i / 3) * (rh + gap), k = li(r.lang);
    d.add(cell(d, cx + .5, cy + .5, rw - 1, rh - 1) + d.text(r.name, { font: BOLD, size: 14, x: cx + 16, y: cy + 25 }) +
      `<circle cx="${cx + 20}" cy="${cy + 42}" r="3.5" fill="${k >= 0 ? t.bars[k] : t.muted}"/>` + d.text(r.lang || '—', { size: 12, x: cx + 30, y: cy + 46, fill: t.muted }) +
      d.text(relative(r.pushed, data.updated), { size: 12, x: cx + rw - 16, y: cy + 46, fill: t.muted, anchor: 'end' }));
  });
  d.h = ry + 14 + Math.ceil(rec.length / 3) * (rh + gap) - gap + 30;
  return d;
}

function relative(iso, ref) {
  const days = Math.max(0, Math.round((Date.parse(ref + 'T12:00:00Z') - Date.parse(iso)) / 864e5));
  if (days < 1) return 'hoje';
  if (days < 7) return `há ${days} dia${days > 1 ? 's' : ''}`;
  if (days < 30) { const w = Math.round(days / 7); return `há ${w} semana${w > 1 ? 's' : ''}`; }
  const m = Math.round(days / 30); return `há ${m} ${m > 1 ? 'meses' : 'mês'}`;
}

/* ---------- 7. rodapé ---------- */
export function footer(theme) {
  const d = new Doc(W, 72, theme), t = d.t;
  d.frame();
  d.add(logo(d, PAD, 18, 36));
  d.add(d.text('© 2026 Bernardo Patriarca · Pato Branco, BR', { font: BOLD, size: 13, x: PAD + 52, y: 32 }));
  d.add(d.text('Gerado por scripts/build.mjs e atualizado todo dia pelo GitHub Actions', { size: 12, x: PAD + 52, y: 51, fill: t.muted }));
  return d;
}
