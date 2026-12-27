// og.png is a binary file and cannot travel through the text-only snapshot
// push, so it is stored base64-encoded in assets/og.png.b64 and decoded
// into public/og.png at build time. Vite then copies it to dist/og.png,
// which is what the og:image / twitter:image meta tags point to.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const encoded = readFileSync(join(root, 'assets', 'og.png.b64'), 'utf8');
const png = Buffer.from(encoded.replace(/\s+/g, ''), 'base64');
if (png.length < 8 || png.readUInt32BE(0) !== 0x89504e47) {
  throw new Error('assets/og.png.b64 did not decode to a PNG file');
}
mkdirSync(join(root, 'public'), { recursive: true });
writeFileSync(join(root, 'public', 'og.png'), png);
console.log(`og.png generated (${png.length} bytes)`);
