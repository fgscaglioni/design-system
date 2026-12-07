#!/usr/bin/env node
/* check-tokens.mjs: portão do sistema sem dependências.
   Reprova: hex fora de tokens.css, font-size literal, contraste abaixo
   do piso nos dois temas, colisão de acento alternativo com token
   semântico, e versão divergente na documentação.
   Arquivo de CSS/JS não declara versão no cabeçalho de propósito: um número repetido
   em treze arquivos envelhece (dois estavam três versões atrás) e transforma cada
   release em treze edições sem efeito. A versão vive em package.json, README,
   docs/DESIGN.md e no lockup do índice. */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');
let failures = 0;
let checks = 0;
const fail = (msg) => { failures++; console.log('FAIL ', msg); };
const pass = (msg) => { checks++; console.log('OK   ', msg); };

function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));
}
function lineOf(text, index) {
  return text.slice(0, index).split('\n').length;
}

/* ---------- literais fora de tokens ---------- */
for (const file of ['css/base.css', 'css/componentes.css', 'css/prose.css', 'css/print.css', 'css/graficos.css', 'css/documento.css', 'css/layout.css', 'css/fonts.css', 'css/tailwind.css', 'css/design.css']) {
  let css;
  try { css = stripComments(read(file)); } catch { continue; }
  for (const m of css.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) {
    fail(`${file}:${lineOf(css, m.index)} hex literal ${m[0]} fora de tokens.css`);
  }
  for (const m of css.matchAll(/font-size\s*:\s*([^;]+);/g)) {
    if (!m[1].trim().startsWith('var(')) {
      fail(`${file}:${lineOf(css, m.index)} font-size literal sem token`);
    }
  }
}

/* ---------- leitura de tokens ---------- */
const tokensCss = stripComments(read('css/tokens.css'));
function blockVars(selectorRe) {
  const out = {};
  for (const m of tokensCss.matchAll(selectorRe)) {
    const body = m[1];
    for (const v of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
      out[v[1]] = v[2].trim();
    }
  }
  return out;
}
const light = blockVars(/:root\s*\{([\s\S]*?)\n\}/g);
const darkOnly = blockVars(/\[data-theme="dark"\]\s*\{([\s\S]*?)\n\}/g);
const dark = { ...light, ...darkOnly };
function darkAccent(name) {
  const re = new RegExp(`\\[data-theme="dark"\\]\\[data-accent="${name}"\\]\\s*\\{([^}]*)\\}`);
  const m = tokensCss.match(re);
  if (!m) return null;
  const v = m[1].match(/(--accent)\s*:\s*([^;]+);/);
  return v ? v[2].trim() : null;
}
const hexOf = (theme, name) => {
  const v = theme[name];
  if (!v || !/^#[0-9a-fA-F]{6}$/.test(v)) { fail(`token ${name} sem hex legível: ${v}`); return null; }
  return v.toUpperCase();
};

/* ---------- contraste ---------- */
function lum(hex) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const f = (v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
  return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]);
}
function ratio(a, b) {
  const l1 = lum(a), l2 = lum(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}
function contrastCheck(themeName, theme, fgName, bgName, min) {
  const fg = hexOf(theme, fgName), bg = hexOf(theme, bgName);
  if (!fg || !bg) return;
  const r = ratio(fg, bg);
  if (r < min) fail(`${themeName} ${fgName} sobre ${bgName} = ${r.toFixed(2)}:1 abaixo de ${min}:1`);
  else pass(`${themeName} ${fgName} sobre ${bgName} = ${r.toFixed(2)}:1`);
}
for (const [name, theme] of [['claro', light], ['escuro', dark]]) {
  for (const fg of ['--text', '--text-2', '--text-3']) {
    contrastCheck(name, theme, fg, '--bg', 4.5);
    contrastCheck(name, theme, fg, '--surface', 4.5);
  }
  contrastCheck(name, theme, '--accent', '--bg', 4.5);
  contrastCheck(name, theme, '--bg', '--text', 4.5);
  for (const bg of ['--bg', '--surface', '--sunken']) {
    contrastCheck(name, theme, '--line-strong', bg, 3.0);
  }
  for (const fg of ['--ok', '--warn', '--danger']) {
    contrastCheck(name, theme, fg, '--surface', 4.5);
  }
}

/* ---------- ΔE e simulação de daltonismo ---------- */
function lab(hex) {
  const c = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  const x = (0.4124 * c[0] + 0.3576 * c[1] + 0.1805 * c[2]) / 0.95047;
  const y = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  const z = (0.0193 * c[0] + 0.1192 * c[1] + 0.9505 * c[2]) / 1.08883;
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const fx = f(x), fy = f(y), fz = f(z);
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}
function dE(a, b) {
  const A = lab(a), B = lab(b);
  return Math.sqrt(A.reduce((s, v, i) => s + (v - B[i]) ** 2, 0));
}
const SIMS = {
  protan: [[0.567, 0.433, 0], [0.558, 0.442, 0], [0, 0.242, 0.758]],
  deutan: [[0.625, 0.375, 0], [0.7, 0.3, 0], [0, 0.3, 0.7]],
  tritan: [[0.95, 0.05, 0], [0, 0.433, 0.567], [0, 0.475, 0.525]],
};
function simulate(hex, matrix) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const out = matrix.map((row) =>
    Math.max(0, Math.min(255, Math.round(row[0] * c[0] + row[1] * c[1] + row[2] * c[2]))));
  return '#' + out.map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
}
function distinctCheck(label, a, b) {
  const normal = dE(a, b);
  const sims = Object.entries(SIMS).map(([k, m]) => [k, dE(simulate(a, m), simulate(b, m))]);
  const minSim = Math.min(...sims.map(([, v]) => v));
  const detail = `ΔE ${normal.toFixed(1)} minSim ${minSim.toFixed(1)} (${sims.map(([k, v]) => `${k} ${v.toFixed(1)}`).join(', ')})`;
  if (normal < 15) fail(`${label}: ${detail} abaixo de 15`);
  else if (minSim < 12) fail(`${label}: ${detail} minSim abaixo de 12`);
  else pass(`${label}: ${detail}`);
}
const accentPairs = [
  ['verde claro x --ok claro', light['--accent-verde'], light['--ok']],
  ['brasa claro x --danger claro', light['--accent-brasa'], light['--danger']],
];
for (const [label, a, b] of accentPairs) {
  if (a && b && /^#/.test(a) && /^#/.test(b)) distinctCheck(label, a.toUpperCase(), b.toUpperCase());
  else fail(`${label}: token sem hex`);
}
for (const [label, accentName, semName] of [
  ['verde escuro x --ok escuro', 'verde', '--ok'],
  ['brasa escuro x --danger escuro', 'brasa', '--danger'],
]) {
  const a = darkAccent(accentName);
  const b = dark[semName];
  if (a && b && /^#/.test(a) && /^#/.test(b)) distinctCheck(label, a.toUpperCase(), b.toUpperCase());
  else fail(`${label}: token sem hex (${a} / ${b})`);
}
for (const name of ['brasa', 'verde', 'grafite']) {
  const v = light[`--accent-${name}`];
  if (v && /^#[0-9a-fA-F]{6}$/.test(v)) {
    const r = ratio(v.toUpperCase(), hexOf(light, '--bg'));
    if (r < 4.5) fail(`acento ${name} claro sobre --bg = ${r.toFixed(2)}:1 abaixo de 4.5:1`);
    else pass(`acento ${name} claro sobre --bg = ${r.toFixed(2)}:1`);
  }
  const d = darkAccent(name);
  if (d && /^#[0-9a-fA-F]{6}$/.test(d)) {
    const r = ratio(d.toUpperCase(), hexOf(dark, '--bg'));
    if (r < 4.5) fail(`acento ${name} escuro sobre --bg = ${r.toFixed(2)}:1 abaixo de 4.5:1`);
    else pass(`acento ${name} escuro sobre --bg = ${r.toFixed(2)}:1`);
  }
}

/* ---------- versão unificada ----------
   Só documentação e pacote declaram versão; CSS/JS fica fora (ver cabeçalho). */
const pkg = JSON.parse(read('package.json'));
const version = pkg.version;
for (const [file, re] of [
  ['README.md', new RegExp(`Versão atual:\\s+\\*\\*${version.replace(/\./g, '\\.')}\\*\\*`)],
  ['docs/DESIGN.md', new RegExp(`sistema de design ${version.replace(/\./g, '\\.')}`)],
  ['docs/index.html', new RegExp(`v${version.replace(/\./g, '\\.')}`)],
]) {
  const all = read(file);
  if (re.test(all)) pass(`${file} declara ${version}`);
  else fail(`${file} não declara a versão ${version} do pacote`);
}

/* ---------- versão citada em prosa ----------
   Além de exigir a versão atual, reprova versão antiga escrita em texto:
   "sistema 2.4.0", título "sistema 2.4", "v2.4.0" em prosa. O histórico do
   changelog usa número solto (2.7.0), sem "sistema" nem "v", então não entra aqui. */
const proseChecks = [
  ['docs/index.html', /sistema\s+(\d+\.\d+\.\d+|\d+\.\d+)/g],
  ['docs/index.html', /identidade pessoal<br>\s*v(\d+\.\d+\.\d+)/g],
  ['docs/DESIGN.md', /sistema\s+(?:de\s+design\s+)?(\d+\.\d+\.\d+|\d+\.\d+)/g],
  ['docs/FONTES.md', /sistema\s+(\d+\.\d+\.\d+|\d+\.\d+)/g],
  ['README.md', /\bv(\d+\.\d+\.\d+)\b/g],
];
for (const [file, re] of proseChecks) {
  const text = read(file);
  let m, bad = 0, total = 0;
  while ((m = re.exec(text))) {
    total++;
    if (m[1] !== version) { bad++; fail(`${file}: versão "${m[1]}" em prosa, esperado ${version}`); }
  }
  if (total && !bad) pass(`${file}: ${total} versão(ões) em prosa conferem ${version}`);
}

console.log(`\ncheck-tokens: ${checks} ok, ${failures} falhas`);
process.exit(failures ? 1 : 0);
