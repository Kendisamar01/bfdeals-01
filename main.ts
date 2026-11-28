import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const root = resolve(fileURLToPath(new URL('.', import.meta.url)));
const output = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const appDestination = join(output, 'app');
const shotDestination = join(output, 'screenshots');

mkdirSync(output, { recursive: true });
rmSync(appDestination, { recursive: true, force: true });
rmSync(shotDestination, { recursive: true, force: true });
cpSync(join(root, 'app'), appDestination, { recursive: true });
mkdirSync(shotDestination, { recursive: true });
if (existsSync(join(root, 'screenshots'))) {
  cpSync(join(root, 'screenshots'), shotDestination, { recursive: true });
}

writeFileSync(
  join(output, 'dossier.json'),
  buildDossier(output, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216
  })
);
