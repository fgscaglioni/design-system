/* Garante que todo specifier do @fgscaglioni/design citado no README
   existe em package.json > exports e aponta para arquivo real.
   Motivo: README citava "@fgscaglioni/design/css/design.css" e o exports
   só declarava "./css/design". O Node recusava e o Vite quebrava o build. */
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath, URL } from 'node:url';
import path from 'node:path';

const root = path.dirname(fileURLToPath(new URL('../package.json', import.meta.url)));
const pkg = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));
const readme = readFileSync(path.join(root, 'README.md'), 'utf8');

const specs = [...new Set(
  [...readme.matchAll(/@fgscaglioni\/design(?:\/[A-Za-z0-9._/-]*)?/g)].map((m) => m[0])
)];

let failures = 0;
const ok = (label, extra = '') => console.log(`OK    ${label}${extra ? ' ' + extra : ''}`);
const fail = (label, extra = '') => { failures++; console.log(`FALHA ${label}${extra ? ' ' + extra : ''}`); };

for (const spec of specs) {
  const key = spec === '@fgscaglioni/design' ? '.' : './' + spec.slice('@fgscaglioni/design/'.length);
  const target = pkg.exports?.[key];
  if (!target) { fail(spec, `exports não declara "${key}"`); continue; }
  if (!existsSync(path.join(root, target))) { fail(spec, `exports aponta para "${target}", que não existe`); continue; }
  ok(spec, `-> ${target}`);
}

console.log(`\ncheck-exports: ${specs.length - failures} ok, ${failures} falha${failures === 1 ? '' : 's'}`);
process.exit(failures ? 1 : 0);