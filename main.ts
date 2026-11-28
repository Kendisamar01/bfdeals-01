import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const root = resolve(fileURLToPath(new URL('.', import.meta.url)));
const output = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const appDir = join(root, 'app');
const shotDir = join(root, 'screenshots');

const fail = (message) => {
  throw new Error(`entry check: ${message}`);
};

const fileText = (path) => {
  if (!existsSync(path) || !statSync(path).isFile()) fail(`${path} is not a file`);
  return readFileSync(path, 'utf8');
};

const matches = (text, pattern) => [...text.matchAll(pattern)].map((match) => match[1]);

function checkDeals() {
  const text = fileText(join(appDir, 'data.js'));
  const ids = matches(text, /^    id: '([^']+)',$/gm);
  const sales = matches(text, /^    sale: ([\d.]+),$/gm);
  const wases = matches(text, /^    was: ([\d.]+),$/gm);
  const categories = matches(text, /^    category: '([^']+)',$/gm);
  const urls = matches(text, /^    url: '([^']+)',$/gm);
  const sourceRefs = [...text.matchAll(/^    sourceUrl: (?:'([^']+)'|([A-Z0-9_]+)),$/gm)].map((match) => match[1] ?? match[2]);
  const constants = Object.fromEntries([...text.matchAll(/^const ([A-Z0-9_]+) = '(https:\/\/[^']+)';$/gm)].map((match) => [match[1], match[2]]));
  const sourceUrls = sourceRefs.map((ref) => constants[ref] ?? ref);
  const checked = matches(text, /^    checked: '([^']+)',$/gm);

  if (!text.includes('export const deals = Object.freeze([')) fail('data.js does not export a deals array');
  if (ids.length !== 40 || new Set(ids).size !== 40) fail('data.js must hold 40 unique deal ids');
  if (sales.length !== 40 || wases.length !== 40 || categories.length !== 40) fail('data.js prices and categories are incomplete');
  if (urls.length !== 40 || sourceUrls.length !== 40 || checked.length !== 40) fail('data.js links and check times are incomplete');
  if (!ids.includes('hogwarts-bundle-switch')) fail('data.js lost the dialog shot deal');
  if (urls.some((url) => !url.startsWith('https://'))) fail('a store link is not https');
  if (sourceUrls.some((url) => !url.startsWith('https://'))) fail('a price source link is not https');
  if (checked.some((value) => Number.isNaN(Date.parse(value)))) fail('a check time is not an ISO date');
  if (sales.some((sale, i) => Number(sale) >= Number(wases[i]))) fail('a sale price is not below the prior price');

  const discount = (i) => Math.round((1 - Number(sales[i]) / Number(wases[i])) * 100);
  const kitchenStrong = categories.filter((category, i) => category === 'Kitchen' && discount(i) >= 40).length;
  const toys = categories.filter((category) => category === 'Toys').length;
  const airPods = matches(text, /^    product: '([^']*AirPods[^']*)',$/gmi).length;
  if (kitchenStrong < 7 || toys < 5) fail('data.js lost a filtered screenshot category');
  if (airPods !== 1) fail('data.js must have exactly one AirPods search result');
}

function checkAppRefs() {
  fileText(join(appDir, 'index.html'));
  const html = fileText(join(appDir, 'index.html'));
  for (const ref of matches(html, /\/([a-z0-9.\/-]+)"/gi)) {
    if (!existsSync(join(appDir, ref))) fail(`index.html references a missing file: ${ref}`);
  }
  for (const name of readdirSync(appDir)) {
    if (!/\.js$/.test(name)) continue;
    const code = fileText(join(appDir, name));
    for (const spec of matches(code, /from '(\.[^']+)'/g)) {
      const target = resolve(dirname(join(appDir, name)), spec);
      if (!existsSync(target)) fail(`${name} imports missing module ${spec}`);
    }
  }
  for (const name of ['score.js', 'filters.js', 'views.js', 'app.js', 'main.js', 'style.css', 'data.js', 'favicon.svg']) {
    fileText(join(appDir, name));
  }
}

function checkShots() {
  const shots = JSON.parse(fileText(join(root, 'shots.json')));
  if (!Array.isArray(shots) || shots.length !== 4) fail('shots.json must name four screenshots');
  for (const shot of shots) {
    const path = join(shotDir, shot.file);
    const bytes = readFileSync(path);
    if (bytes.length > 262144) fail(`${shot.file} is over the 256 KiB screenshot cap`);
    if (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) fail(`${shot.file} is not a JPEG`);
  }
}

checkDeals();
checkAppRefs();
checkShots();

mkdirSync(output, { recursive: true });
rmSync(join(output, 'app'), { recursive: true, force: true });
rmSync(join(output, 'screenshots'), { recursive: true, force: true });
cpSync(appDir, join(output, 'app'), { recursive: true });
mkdirSync(join(output, 'screenshots'), { recursive: true });
cpSync(shotDir, join(output, 'screenshots'), { recursive: true });

writeFileSync(
  join(output, 'dossier.json'),
  buildDossier(output, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216
  })
);
