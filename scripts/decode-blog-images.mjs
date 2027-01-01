// Blog images are stored as base64 text so GitHub connector pushes (UTF-8
// only) can carry them; decode back to real WebP files before Vite build.
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'blog');
if (existsSync(dir)) {
  for (const name of readdirSync(dir)) {
    if (name.endsWith('.webp.b64')) {
      writeFileSync(join(dir, name.slice(0, -4)), Buffer.from(readFileSync(join(dir, name), 'utf-8').trim(), 'base64'));
    }
  }
}
