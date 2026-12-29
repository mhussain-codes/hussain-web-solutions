// The GarbTogs screenshot is stored as base64 text (binary push is not
// available through the GitHub connector) and decoded before every build.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const name = 'garbtogs-industry-custom-apparel-manufacturer-website-sialkot.webp';
const data = Buffer.from(readFileSync(join(root, 'src/assets/images/garbtogs-image.b64'), 'utf-8'), 'base64');
for (const dir of ['src/assets/images', 'public/images']) {
  const out = join(root, dir, name);
  mkdirSync(dirname(out), { recursive: true });
  if (!existsSync(out)) writeFileSync(out, data);
}
