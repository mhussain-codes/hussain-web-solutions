// Blog images stored as base64 text parts (<90KB each) so GitHub and
// Vercel connector uploads can carry them; decode before Vite build.
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'blog');
if (existsSync(dir)) {
  const names = readdirSync(dir);
  const bases = [...new Set(names.filter(n => /\.webp\.b64\.\d+$/.test(n)).map(n => n.replace(/\.b64\.\d+$/, '')))];
  for (const base of bases) {
    const parts = names.filter(n => n.startsWith(base + '.b64.')).sort((a,b)=>Number(a.split('.').pop())-Number(b.split('.').pop()));
    writeFileSync(join(dir, base), Buffer.from(parts.map(n => readFileSync(join(dir,n),'utf-8').trim()).join(''), 'base64'));
  }
}
