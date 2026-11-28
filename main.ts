import { cpSync, lstatSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertClean } from './app/integrity.js';
import {
  buildDossier,
  firstLoadOf,
  gzipBytes,
  htmlFacts,
  readAppTree
} from './vendor/makefun-frontend.ts';

const HERE = resolve(fileURLToPath(new URL('.', import.meta.url)));
const OUT = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const APP = join(HERE, 'app');
const SHOTS = join(HERE, 'screenshots');
const WINDOW_START = '2026-11-16';
const WINDOW_END = '2026-11-28';
const VERDICTS = ['low', 'strong', 'event', 'routine'];
const REQUIRED_APP_FILES = [
  'index.html',
  'style.css',
  'main.js',
  'app.js',
  'filters.js',
  'integrity.js',
  'score.js',
  'views.js',
  'data.js',
  'favicon.svg'
];
const FIRST_LOAD_FILES = [
  'index.html',
  'style.css',
  'main.js',
  'app.js',
  'filters.js',
  'integrity.js',
  'score.js',
  'views.js'
];
const REQUIRED_MARKUP_IDS = [
  'search',
  'category',
  'store',
  'discount',
  'verdict',
  'sort',
  'reset',
  'filters',
  'category-quick',
  'verdict-quick',
  'deal-grid',
  'result-count',
  'result-context',
  'chips',
  'checked-note',
  'sale-window',
  'header-date',
  'footer-date',
  'top-picks',
  'stat-deals',
  'stat-stores',
  'stat-categories',
  'stat-discount',
  'deal-dialog',
  'dialog-inner'
];
const REQUIRED_DEAL_IDS = [
  'airpods-pro-3-walmart',
  'airpods-pro-3-amazon',
  'hexclad-10-inch-pan',
  'nike-jordan-trunner-nike',
  'hogwarts-bundle-switch',
  'martha-stewart-mixer',
  'cuisinart-toa55',
  'noco-gb40-amazon',
  'alienware-aw2726dm-dell',
  'nex-playground-amazon',
  'airtag-2-amazon'
];
const EXPECTED_VERDICTS = {
  'beats-studio-pro-walmart': 'event',
  'lenox-spice-village': 'event',
  'noco-gb40-amazon': 'low',
  'alienware-aw2726dm-dell': 'low',
  'nex-playground-amazon': 'low',
  'airtag-2-amazon': 'low'
};

function fail(message) {
  throw new Error(`entry check: ${message}`);
}

function isFilled(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function isSecure(value) {
  return isFilled(value) && /^https:\/\/\S+$/.test(value);
}

function moment(value, label) {
  const parsed = Date.parse(value);
  if (!isFilled(value) || !Number.isFinite(parsed)) {
    fail(`${label} is not a readable timestamp`);
  }
  return parsed;
}

function readText(path) {
  let info;
  try {
    info = lstatSync(path);
  } catch {
    fail(`${path} is missing`);
  }
  if (!info.isFile()) {
    fail(`${path} is not a regular file`);
  }
  return readFileSync(path, 'utf8');
}

function byteSize(path) {
  return lstatSync(path).size;
}

async function auditCatalogue() {
  const catalogue = await import('./app/data.js');
  const { deals, checkedOn, saleWindow, verificationNote } = catalogue;

  if (!Array.isArray(deals) || !Object.isFrozen(deals)) {
    fail('deals are not a frozen array');
  }
  if (deals.length < 60 || deals.length > 80) {
    fail(`expected 60 to 80 deals, found ${deals.length}`);
  }
  if (!isFilled(saleWindow) || !isFilled(verificationNote)) {
    fail('sale window or verification note is empty');
  }
  if (!saleWindow.includes('Cyber Monday')) {
    fail('sale window lost Cyber Monday');
  }
  if (!verificationNote.includes('28 November 2026')) {
    fail('verification note lost its read date');
  }

  const checkedAt = moment(checkedOn, 'checkedOn');
  const report = assertClean(deals);
  const ids = deals.map((deal) => deal.id);
  const byId = new Map(deals.map((deal) => [deal.id, deal]));
  const categories = new Set(deals.map((deal) => deal.category));
  const stores = new Set(deals.map((deal) => deal.store));

  if (byId.size !== ids.length) {
    fail('duplicate deal ids');
  }
  if (categories.size < 14 || stores.size < 14) {
    fail(`thin coverage (${categories.size} categories, ${stores.size} stores)`);
  }
  if (report.counts.low < 5 || report.counts.strong < 10 || report.counts.event < 20) {
    fail(`too few evidenced deals (${JSON.stringify(report.counts)})`);
  }

  const listingKeys = new Set();
  for (const deal of deals) {
    if (!/^[a-z0-9-]+$/.test(deal.id ?? '')) {
      fail(`${deal.id || 'unnamed deal'} has an invalid id`);
    }
    for (const field of ['product', 'store', 'category', 'source', 'sourceDate', 'checked', 'verdict', 'evidence', 'condition']) {
      if (!isFilled(deal[field])) {
        fail(`${deal.id} is missing ${field}`);
      }
    }
    if (!isSecure(deal.url) || !isSecure(deal.sourceUrl)) {
      fail(`${deal.id} has a non-secure link`);
    }
    if (!Number.isFinite(deal.sale) || !Number.isFinite(deal.was) || deal.sale <= 0 || deal.sale >= deal.was) {
      fail(`${deal.id} prices do not add up`);
    }
    const cut = Math.round((1 - deal.sale / deal.was) * 100);
    if (cut < 9 || cut > 92) {
      fail(`${deal.id} has an implausible cut`);
    }
    if (!/^2026-11-\d\d$/.test(deal.sourceDate) || deal.sourceDate < WINDOW_START || deal.sourceDate > WINDOW_END) {
      fail(`${deal.id} source date is outside the event window`);
    }
    if (moment(deal.checked, `${deal.id} check time`) > checkedAt) {
      fail(`${deal.id} was checked after the catalogue stamp`);
    }
    if (deal.expires !== null && (!isFilled(deal.expires) || !Number.isFinite(Date.parse(deal.expires)))) {
      fail(`${deal.id} has an unreadable expiry`);
    }
    if (deal.evidence.trim().length < 60 || deal.condition.trim().length < 10) {
      fail(`${deal.id} evidence is too thin`);
    }
    if (!VERDICTS.includes(deal.verdict)) {
      fail(`${deal.id} has an unknown verdict`);
    }
    if (!Array.isArray(deal.compareIds)) {
      fail(`${deal.id} has no comparison list`);
    }
    for (const other of deal.compareIds) {
      const peer = byId.get(other);
      if (!peer || other === deal.id) {
        fail(`${deal.id} has a bad comparison`);
      }
      if (!(peer.compareIds ?? []).includes(deal.id)) {
        fail(`${deal.id} comparison is not mutual`);
      }
      if (Math.abs(peer.sale - deal.sale) / deal.sale > 0.2) {
        fail(`${deal.id} comparison prices are too far apart`);
      }
    }
    const listingKey = `${deal.store.toLowerCase()}|${deal.product.toLowerCase()}`;
    if (listingKeys.has(listingKey)) {
      fail(`${deal.id} repeats a store product`);
    }
    listingKeys.add(listingKey);
  }

  for (const required of REQUIRED_DEAL_IDS) {
    if (!byId.has(required)) {
      fail(`lost ${required}`);
    }
  }
  for (const [id, verdict] of Object.entries(EXPECTED_VERDICTS)) {
    if (byId.get(id)?.verdict !== verdict) {
      fail(`${id} no longer carries the ${verdict} verdict`);
    }
  }
  if (deals.filter((deal) => deal.product.includes('AirPods Pro 3')).length !== 2) {
    fail('lost the cross-store AirPods comparison');
  }
  return report;
}

function auditApp() {
  const tree = readAppTree(APP, {
    app_max_files: 993,
    app_max_bytes: 16777216,
    app_path_max_bytes: 1000
  });
  const files = new Set(tree.files.map((file) => file.path));
  for (const name of REQUIRED_APP_FILES) {
    if (!files.has(name)) {
      fail(`app/${name} is missing`);
    }
  }
  if (byteSize(join(APP, 'index.html')) > 1024 * 1024) {
    fail('index.html is too large');
  }

  const markup = readText(join(APP, 'index.html'));
  for (const id of REQUIRED_MARKUP_IDS) {
    if (!markup.includes(`id="${id}"`)) {
      fail(`app/index.html lost #${id}`);
    }
  }
  const appSource = readText(join(APP, 'app.js'));
  if (!appSource.includes('data-quick-category') || !appSource.includes('data-quick-verdict')) {
    fail('quick filter controls are not wired');
  }

  const facts = htmlFacts(markup);
  const load = firstLoadOf(tree, facts, (path) => readText(join(APP, path)));
  if (load.missing.length) {
    fail(`first load has broken references: ${load.missing.map((item) => item.ref).join(', ')}`);
  }
  if (load.laterMissing.length) {
    fail(`later load has broken references: ${load.laterMissing.map((item) => item.ref).join(', ')}`);
  }
  for (const path of FIRST_LOAD_FILES) {
    if (!load.paths.includes(path)) {
      fail(`app/${path} is not in the first load`);
    }
  }
  if (load.paths.includes('data.js') || !load.later.includes('data.js')) {
    fail('deal data must load through import()');
  }

  const textOf = (path) => readFileSync(join(APP, path));
  const firstBytes = load.paths.reduce((sum, path) => sum + textOf(path).length, 0);
  const firstGzip = load.paths.reduce((sum, path) => sum + gzipBytes(textOf(path)), 0);
  if (firstBytes > 150000 || firstGzip > 60000) {
    fail(`first load is too heavy (${firstBytes} raw, ${firstGzip} gzip)`);
  }
  return { firstFiles: load.paths.length, firstBytes, firstGzip, laterFiles: load.later.length };
}

function jpegSize(bytes) {
  let cursor = 2;
  while (cursor + 9 < bytes.length) {
    if (bytes[cursor] !== 0xff) {
      cursor += 1;
      continue;
    }
    const marker = bytes[cursor + 1];
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      cursor += 2;
      continue;
    }
    const length = bytes.readUInt16BE(cursor + 2);
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { height: bytes.readUInt16BE(cursor + 5), width: bytes.readUInt16BE(cursor + 7) };
    }
    cursor += 2 + length;
  }
  fail('a screenshot has no JPEG header');
}

function auditShots() {
  const plan = JSON.parse(readText(join(HERE, 'shots.json')));
  if (!Array.isArray(plan) || plan.length < 3 || plan.length > 4) {
    fail('shots.json must name three or four screenshots');
  }
  const names = plan.map((shot) => shot.file).sort();
  if (plan[0].file !== names[0]) {
    fail('the cover screenshot is not first by name');
  }

  const seen = new Set();
  for (const shot of plan) {
    if (!/^[A-Za-z0-9._-]{1,128}$/.test(shot.file) || shot.file.startsWith('.') || shot.file.startsWith('-')) {
      fail(`invalid screenshot name ${shot.file}`);
    }
    if (seen.has(shot.file)) {
      fail(`duplicate screenshot ${shot.file}`);
    }
    seen.add(shot.file);
    if (!isFilled(shot.path) || !shot.path.startsWith('/')) {
      fail(`${shot.file} has no page path`);
    }
    const viewport = shot.viewport;
    if (!viewport || !Number.isInteger(viewport.width) || !Number.isInteger(viewport.height)) {
      fail(`${shot.file} has no viewport`);
    }

    const bytes = readFileSync(join(SHOTS, shot.file));
    if (bytes.length > 262144 || bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) {
      fail(`bad JPEG ${shot.file}`);
    }
    const size = jpegSize(bytes);
    if (Math.min(size.width, size.height) < 360 || Math.max(size.width, size.height) > 1280) {
      fail(`bad dimensions for ${shot.file}`);
    }
  }

  if (!plan.some((shot) => shot.path.includes('category=') && shot.path.includes('discount='))) {
    fail('no filtered screenshot is configured');
  }
  if (!plan.some((shot) => shot.path.includes('verdict='))) {
    fail('no verdict screenshot is configured');
  }
  if (!plan.some((shot) => shot.dialog === true)) {
    fail('no evidence dialog screenshot is configured');
  }
  if (!plan.some((shot) => shot.viewport.width < 500)) {
    fail('no phone screenshot is configured');
  }
}

function publish() {
  mkdirSync(OUT, { recursive: true });
  rmSync(join(OUT, 'app'), { recursive: true, force: true });
  rmSync(join(OUT, 'screenshots'), { recursive: true, force: true });
  rmSync(join(OUT, 'dossier.json'), { force: true });
  cpSync(APP, join(OUT, 'app'), { recursive: true });
  cpSync(SHOTS, join(OUT, 'screenshots'), { recursive: true });

  const dossier = buildDossier(OUT, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
    app_path_max_bytes: 1000
  });
  writeFileSync(join(OUT, 'dossier.json'), dossier);
}

const catalogueReport = await auditCatalogue();
const loadReport = auditApp();
auditShots();
publish();

console.log(
  `Deal Ledger ready: ${catalogueReport.counts.low} lows, ${catalogueReport.counts.strong} strong prices, ` +
  `${catalogueReport.counts.event} event prices, first load ${loadReport.firstFiles} files / ${loadReport.firstGzip} gzip bytes.`
);
