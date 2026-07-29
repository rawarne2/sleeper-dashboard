import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const src = fileURLToPath(new URL('../../sleeper-backend/openapi.json', import.meta.url));
const destDir = fileURLToPath(new URL('../openapi/', import.meta.url));
const dest = fileURLToPath(new URL('../openapi/openapi.json', import.meta.url));

if (!existsSync(src)) {
  console.log('no ../sleeper-backend/openapi.json found, keeping vendored copy');
  process.exit(0);
}
mkdirSync(destDir, { recursive: true });
copyFileSync(src, dest);
console.log('synced backend openapi.json -> openapi/openapi.json');
