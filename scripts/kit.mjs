// kit.mjs — mini motor de SVG do README (sem dependência).
// O GitHub não carrega fonte web dentro de imagem, então todo texto é desenhado com curvas
// de glyphs.json (Inter 400/600, JetBrains Mono 400/700), geradas por scripts/tools/glyphs.py.
import { readFileSync } from 'node:fs';

const FONTS = JSON.parse(readFileSync(new URL('./glyphs.json', import.meta.url), 'utf8'));
export const BODY = 'I4', BOLD = 'I6', MONO = 'M4', DISPLAY = 'M7';

/* tokens da identidade Aurora (os mesmos de assets/css/base/tokens.css do portfólio) */
export const THEMES = {
  dark: {
    name: 'dark', dark: true,
    bg: '#05041A', surface: '#0E0C2B', surface2: '#1A1745',
    text: '#EEF0FF', muted: '#8B8AA8',
    line: 'rgba(139,138,168,.26)', line2: 'rgba(139,138,168,.5)',
    accent: '#2EE6A8', accentText: '#2EE6A8', accentSurface: '#2EE6A8', accentInk: '#05041A',
    accentSoft: 'rgba(46,230,168,.13)', support: '#7C6CFF', logoBg: '#05041A', logoFg: '#EEF0FF', core: '#2EE6A8',
    ramp: ['rgba(139,138,168,.14)', '#0B4F40', '#0B7F5C', '#1FB98A', '#2EE6A8'],
    bars: ['#2EE6A8', '#7C6CFF', '#8B8AA8', '#1FB98A', '#5443E0', '#EEF0FF', '#5E5C80'],
  },
  light: {
    name: 'light', dark: false,
    bg: '#F7F8FF', surface: '#FFFFFF', surface2: '#EEF0FF',
    text: '#05041A', muted: '#5E5C80',
    line: 'rgba(14,12,43,.14)', line2: 'rgba(14,12,43,.32)',
    accent: '#0B7F5C', accentText: '#0B7F5C', accentSurface: '#0B7F5C', accentInk: '#FFFFFF',
    accentSoft: '#D5FBEE', support: '#5443E0', logoBg: '#05041A', logoFg: '#EEF0FF', core: '#2EE6A8',
    ramp: ['#E4E6F6', '#BDEFDB', '#6FD3B0', '#1FA27A', '#0B7F5C'],
    bars: ['#0B7F5C', '#5443E0', '#5E5C80', '#2EE6A8', '#7C6CFF', '#05041A', '#8B8AA8'],
  },
};

export const W = 880, PAD = 36, R = 18;
export const fmt = (v, d = 2) => +(+v).toFixed(d);
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

export function measure(str, font = BODY, size = 14, ls = 0) {
  const F = FONTS[font];
  let w = 0, k = 0;
  for (const c of str) { w += (F.g[c] || F.g['?'])[0]; k++; }
  return ((w + Math.max(k - 1, 0) * ls * F.upm) * size) / F.upm;
}

export class Doc {
  constructor(w, h, theme) {
    this.w = w; this.h = h; this.t = THEMES[theme];
    this.used = new Map(); this.defs = []; this.css = []; this.body = []; this.seq = 0;
  }
  id(p = 'e') { return p + (this.seq++).toString(36); }
  add(...s) { this.body.push(...s); return this; }
  def(s) { this.defs.push(s); return this; }
  style(s) { this.css.push(s); return this; }
  #glyph(font, ch) {
    const key = font + ch;
    if (!this.used.has(key)) this.used.set(key, 'g' + this.used.size.toString(36));
    return this.used.get(key);
  }

  /** texto em curvas. anchor: start | middle | end */
  text(str, { font = BODY, size = 14, x = 0, y = 0, fill = this.t.text, anchor = 'start', ls = 0, opacity = null, cls = '' } = {}) {
    const F = FONTS[font], s = size / F.upm, w = measure(str, font, size, ls);
    const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
    let pen = 0, uses = '';
    for (const c of str) {
      const ch = F.g[c] ? c : '?';
      if (ch !== ' ') uses += `<use href="#${this.#glyph(font, ch)}"${pen ? ` x="${fmt(pen, 1)}"` : ''}/>`;
      pen += F.g[ch][0] + ls * F.upm;
    }
    return `<g transform="translate(${fmt(x0)} ${fmt(y)}) scale(${fmt(s, 5)} ${fmt(-s, 5)})" fill="${fill}"` +
      `${opacity != null ? ` opacity="${opacity}"` : ''}${cls ? ` class="${cls}"` : ''}>${uses}</g>`;
  }

  /** rótulo mono em caixa alta */
  label(str, o = {}) { return this.text(str.toUpperCase(), { font: DISPLAY, size: 10, ls: 0.12, fill: this.t.muted, ...o }); }

  /** parágrafo com quebra automática → { svg, height, lines } */
  para(str, { x = 0, y = 0, width = 400, size = 14, lh = 1.55, font = BODY, fill = this.t.text } = {}) {
    const lines = [''];
    for (const w of str.split(/\s+/)) {
      const cur = lines[lines.length - 1], next = cur ? cur + ' ' + w : w;
      if (cur && measure(next, font, size) > width) lines.push(w); else lines[lines.length - 1] = next;
    }
    const svg = lines.map((ln, i) => this.text(ln, { font, size, x, y: y + i * size * lh, fill })).join('');
    return { svg, height: lines.length * size * lh, lines: lines.length };
  }

  /** moldura: fundo arredondado próprio (lê bem sobre GitHub claro e escuro) + borda */
  frame({ glow = false } = {}) { this._frame = { glow }; return this; }
  #frame() {
    const t = this.t, h = this.h, clip = this.id('c');
    this.def(`<clipPath id="${clip}"><rect x=".5" y=".5" width="${this.w - 1}" height="${h - 1}" rx="${R}"/></clipPath>`);
    let s = `<g clip-path="url(#${clip})"><rect width="${this.w}" height="${h}" fill="${t.bg}"/>`;
    if (this._frame.glow) {
      const a = this.id('o'), b = this.id('o');
      this.def(`<radialGradient id="${a}"><stop offset="0" stop-color="${t.core}" stop-opacity="${t.dark ? 0.22 : 0.3}"/><stop offset="1" stop-color="${t.core}" stop-opacity="0"/></radialGradient>` +
        `<radialGradient id="${b}"><stop offset="0" stop-color="${t.dark ? '#7C6CFF' : '#7C6CFF'}" stop-opacity="${t.dark ? 0.2 : 0.14}"/><stop offset="1" stop-color="#7C6CFF" stop-opacity="0"/></radialGradient>`);
      this.style('.ga{animation:ga 18s ease-in-out infinite alternate}.gb{animation:gb 24s ease-in-out infinite alternate}@keyframes ga{to{transform:translate(-60px,30px)}}@keyframes gb{to{transform:translate(50px,-24px)}}');
      s += `<circle class="ga" cx="${this.w * 0.86}" cy="0" r="340" fill="url(#${a})"/><circle class="gb" cx="${this.w * 0.1}" cy="${h}" r="300" fill="url(#${b})"/>`;
    }
    return [s, `</g><rect x=".5" y=".5" width="${this.w - 1}" height="${h - 1}" rx="${R}" fill="none" stroke="${t.line}"/>`];
  }

  toString() {
    const h = Math.ceil(this.h); this.h = h;
    const [open, close] = this._frame ? this.#frame() : ['', ''];
    const glyphs = [...this.used].map(([key, id]) => `<path id="${id}" d="${FONTS[key.slice(0, 2)].g[key.slice(2)][1]}"/>`).join('');
    const css = this.css.join('\n') + '\n@media (prefers-reduced-motion:reduce){*{animation:none!important}}';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${this.w} ${h}" width="${this.w}" height="${h}" fill="none">` +
      `<style>${css}</style><defs>${glyphs}${this.defs.join('')}</defs>${open}${this.body.join('')}${close}</svg>\n`;
  }
}

/** Logo A (ligadura b+p), geometria de bp-icone.svg. Núcleo em aurora, opcionalmente pulsando. */
export function logo(d, x, y, size, { pulse = false, bg = true } = {}) {
  const t = d.t, k = size / 64;
  return `<g transform="translate(${fmt(x)} ${fmt(y)}) scale(${fmt(k, 4)})">` +
    (bg ? `<rect width="64" height="64" rx="14" fill="${t.logoBg}"${t.dark ? ` stroke="${t.line2}" stroke-width="1.5"` : ''}/>` : '') +
    `<g fill="none" stroke="${t.logoFg}" stroke-width="7"><path d="M19 8V56"/><path d="M19 22.5H38a9 9 0 0 1 9 9V32.5a9 9 0 0 1 -9 9H19"/></g>` +
    `<rect${pulse ? ' class="core"' : ''} x="28" y="28" width="8" height="8" fill="${t.core}"/></g>`;
}

/** célula (superfície com borda fina) */
export const cell = (d, x, y, w, h, { r = 14, fill = d.t.surface } = {}) =>
  `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}" rx="${r}" fill="${fill}" stroke="${d.t.line}"/>`;

/** chip de tecnologia → { svg, w }. daily = destaque em aurora */
export function chip(d, str, x, y, { h = 22, size = 11.5, daily = false } = {}) {
  const t = d.t, w = measure(str, daily ? BOLD : BODY, size) + 18;
  const svg = `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${h}" rx="${h / 2}" fill="${daily ? t.accentSoft : 'none'}" stroke="${daily ? t.accent : t.line2}"/>` +
    d.text(str, { font: daily ? BOLD : BODY, size, x: x + 9, y: y + h / 2 + size * 0.35, fill: daily ? t.accentText : t.text });
  return { svg, w };
}

/** distribui chips em linhas dentro de uma largura → { svg, h } */
export function chipFlow(d, items, x, y, width, o = {}) {
  const h = o.h || 22, gap = 6;
  let cx = x, cy = y, svg = '';
  for (const it of items) {
    const label = typeof it === 'string' ? it : it.t, daily = typeof it === 'string' ? false : !!it.d;
    const w = measure(label, daily ? BOLD : BODY, o.size || 11.5) + 18;
    if (cx > x && cx + w > x + width) { cx = x; cy += h + gap; }
    const c = chip(d, label, cx, cy, { ...o, daily }); svg += c.svg; cx += c.w + gap;
  }
  return { svg, h: cy + h - y };
}
