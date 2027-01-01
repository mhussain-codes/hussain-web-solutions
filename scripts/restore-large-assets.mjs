import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createHash } from 'node:crypto';
const root = process.cwd();
const manifest = JSON.parse(readFileSync(join(root, 'assets-parts/manifest.json'), 'utf8'));
for (const item of manifest) {
  const data = Buffer.concat(item.parts.map((p) => Buffer.from(readFileSync(join(root, 'assets-parts', p), 'utf8').trim(), 'base64')));
  const sha = createHash('sha1').update(data).digest('hex');
  if (sha !== item.sha1 || data.length !== item.size) throw new Error(`large asset mismatch ${item.sha1}`);
  for (const target of item.targets) {
    mkdirSync(dirname(join(root, target)), { recursive: true });
    writeFileSync(join(root, target), data);
  }
}
console.log(`restored ${manifest.length} large assets`);
