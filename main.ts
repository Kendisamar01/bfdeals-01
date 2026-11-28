import { cpSync, lstatSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  ACCEPTED_KINDS,
  CHECK_FLOOR,
  CHECK_STAMP,
  DEAL_MAX,
  DEAL_MIN,
  DEAL_TOTAL,
  REQUIRED_MARKUP_IDS,
  WINDOW_END,
  WINDOW_START,
  assertClean
} from './app/integrity.js';
import { linkFixes } from './app/curated-deals.js';
import { weekendFixes } from './app/weekend-deals.js';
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
  'extra-deals.js',
  'curated-deals.js',
  'fresh-deals.js',
  'new-deals.js',
  'later-deals.js',
  'roundup-deals.js',
  'weekend-deals.js',
  'final-deals.js',
  'catalogue.js',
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
const LATER_LOAD_FILES = [
  'data.js',
  'extra-deals.js',
  'curated-deals.js',
  'fresh-deals.js',
  'new-deals.js',
  'later-deals.js',
  'roundup-deals.js',
  'weekend-deals.js',
  'final-deals.js',
  'catalogue.js'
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
  'airtag-2-amazon',
  'oura-ring-5-oura',
  'eufy-omni-c28-amazon',
  'first-light-ps5',
  'peacock-select-monthly',
  'cricut-joy-2-amazon',
  'hbo-max-basic-monthly',
  'switchbot-bot-amazon',
  'sony-wh1000xm4c-amazon',
  'nothing-ear-3a-amazon',
  'macbook-neo-256-amazon',
  'lg-b6e-55-bestbuy',
  'catan-6th-amazon',
  'lego-botanicals-bonsai-amazon',
  'insta360-link-2-amazon',
  'apple-watch-se-3-amazon',
  'sonos-play-amazon',
  'anker-laptop-power-bank-amazon',
  'galaxy-z-fold-8-amazon',
  'acer-swift-air-14-bestbuy',
  'lego-project-hail-mary-amazon',
  'ember-mug-3-amazon',
  'apple-watch-ultra-4-walmart',
  'iniu-p55-bank-amazon',
  'hisense-canvas-55-amazon',
  'pixel-buds-2a-amazon',
  'dell-xps-13-dell',
  'soundcore-liberty-5-pro-amazon',
  'powerbeats-pro-2-amazon',
  'airpods-max-2-amazon',
  'meta-quest-3s-amazon',
  'ghost-of-yotei-bestbuy',
  'azul-board-game-amazon',
  'cmf-buds-2a-amazon',
  'govee-outdoor-lights-2-amazon',
  'ecobee-premium-amazon',
  'hue-festavia-65-amazon',
  'fairphone-6-plus-amazon',
  'xreal-one-pro-amazon',
  'roborock-curv-2-amazon',
  'dreame-x60-ultra-amazon',
  'samsung-frame-50-amazon',
  'beats-360-amazon',
  'govee-uplighter-amazon',
  'disney-hulu-bundle-hulu',
  'apple-tv-6month-amazon',
  'sonos-beam-2-amazon',
  'pixel-11-pro-amazon',
  'logitech-g-pro-x2-amazon',
  'nintendo-eshop-200-costco',
  'alexa-photo-frame-amazon',
  'switchbot-fan-amazon',
  'jbl-go-4-amazon',
  'pixel-10a-amazon',
  'fractal-scape-amazon',
  'vantage-cardhaus',
  'saros-playstation',
  'pokopia-amazon',
  'lego-mandalorian-n1-amazon',
  'birdfy-feeder-metal-2-amazon',
  'sharge-icemag-3-amazon',
  'moft-tripod-wallet-amazon',
  'elegoo-centauri-2-elegoo',
  'hoto-screwdriver-kit-amazon',
  'the90-gem-the90',
  'reolink-doorbell-poe-amazon',
  'airfly-se-amazon',
  'eve-energy-plug-amazon',
  'echo-time-amazon',
  'govee-lamp-pro-jbl-amazon',
  'control-resonant-playstation',
  'donkey-kong-bananza-amazon',
  'birdbuddy-pro-solar-amazon',
  'ipad-pro-11-256-amazon',
  'ipad-air-11-256-amazon',
  'pixel-watch-5-41-amazon',
  'pixel-11-pro-xl-amazon',
  'galaxy-tab-s11-amazon',
  'galaxy-tab-s10-lite-amazon',
  'logitech-solar-k980-amazon',
  'logitech-mx-mechanical-amazon',
  'anker-prime-qi2-foldable-amazon',
  'belkin-qi2-2in1-amazon',
  'ugreen-qi2-magnetic-stand-amazon',
  'anker-maggo-2-pro-10k-amazon',
  'macbook-pro-m6-14-1tb-amazon',
  'apple-watch-12-46-amazon',
  'anker-150w-travel-station-amazon',
  'pixelsnap-ring-stand-amazon',
  'galaxy-buds-4-pro-amazon',
  'ipad-mini-oled-amazon',
  'pixel-watch-5-45-amazon',
  'ipad-pro-11-1tb-amazon',
  'ipad-air-13-128-amazon',
  'ipad-air-13-256-amazon',
  'pixel-watch-5-41-lte-amazon',
  'pixel-watch-5-45-lte-amazon',
  'logitech-mx-keys-s-mac-amazon',
  'logitech-mx-keys-mini-mac-amazon',
  'logitech-mx-keys-combo-amazon',
  'logitech-lift-mouse-amazon',
  'logitech-mx-anywhere-3s-mac-amazon',
  'anker-prime-3in1-station-amazon',
  'belkin-qi2-3in1-foldable-amazon',
  'ugreen-magflow-3in1-amazon',
  'ecoflow-rapid-mag-3in1-amazon',
  'ugreen-qi2-pad-amazon',
  'ugreen-magflow-car-charger-amazon',
  'galaxy-z-fold-8-512-amazon',
  'pixel-11-pro-512-amazon',
  'macbook-neo-512-amazon',
  'iphone-air-256-bestbuy',
  'anker-universal-charger-amazon',
  'anker-magstand-25w-qi22-amazon',
  'anker-maggo-3in1-station-72-amazon',
  'anker-maggo-ufo-3in1-amazon',
  'anker-nano-desk-clamp-strip-amazon',
  'anker-prime-200w-station-amazon',
  'anker-maggo-2in1-stand-amazon',
  'anker-maggo-3in1-foldable-66-amazon',
  'anker-zolo-20k-33-amazon',
  'anker-nano-45w-10k-amazon',
  'anker-nano-5k-builtin-amazon',
  'anker-100w-laptop-smart-charger-amazon',
  'anker-nano-neo-45w-65w-amazon',
  'anker-nano-smart-display-45w-amazon',
  'anker-prime-100w-3port-amazon',
  'anker-140w-4port-amazon',
  'anker-nano-70w-3port-amazon',
  'anker-20w-usb-c-amazon',
  'anker-prime-160w-3port-amazon',
  'anker-10in1-smart-hub-amazon',
  'anker-4in1-usb-hub-amazon',
  'walmart-hisense-h5r1-65',
  'walmart-acer-chromebook-514',
  'target-dyson-v9-motorbar',
  'surlatable-staub-7qt',
  'hexclad-level-up-bundle',
  'brooklinen-luxe-sateen-set',
  'pottery-barn-gingerbread-train',
  'macys-ralph-lauren-towel-set',
  'walmart-carote-27pc',
  'walmart-shark-navigator-nv360',
  'walmart-beranmey-slippers',
  'walmart-magnetic-tiles',
  'final-adidas-feelcozy-hoodie',
  'final-toniebox-pokemon-target',
  'final-sony-bravia-7ii-65-bestbuy',
  'final-ring-doorbell-2k-bestbuy'
];
const EXPECTED_VERDICTS = {
  'beats-studio-pro-walmart': 'event',
  'lenox-spice-village': 'event',
  'noco-gb40-amazon': 'low',
  'alienware-aw2726dm-dell': 'low',
  'nex-playground-amazon': 'low',
  'airtag-2-amazon': 'low',
  'oura-ring-5-oura': 'strong',
  'sonos-play-amazon': 'event',
  'acer-swift-air-14-bestbuy': 'event',
  'pixel-buds-2a-amazon': 'event',
  'dell-xps-13-dell': 'event',
  'ghost-of-yotei-bestbuy': 'event',
  'cmf-buds-2a-amazon': 'event',
  'disney-hulu-bundle-hulu': 'event',
  'sonos-beam-2-amazon': 'event',
  'elegoo-centauri-2-elegoo': 'event',
  'pixel-watch-5-41-amazon': 'strong',
  'anker-prime-qi2-foldable-amazon': 'low',
  'macbook-pro-m6-14-1tb-amazon': 'low',
  'apple-watch-12-46-amazon': 'low',
  'anker-150w-travel-station-amazon': 'low',
  'pixelsnap-ring-stand-amazon': 'low',
  'galaxy-buds-4-pro-amazon': 'low',
  'ipad-mini-oled-amazon': 'low',
  'pixel-watch-5-45-amazon': 'strong',
  'anker-universal-charger-amazon': 'low',
  'anker-laptop-power-bank-amazon': 'low',
  'anker-maggo-2-pro-10k-amazon': 'low',
  'anker-100w-laptop-smart-charger-amazon': 'low',
  'anker-10in1-smart-hub-amazon': 'low',
  'final-toniebox-pokemon-target': 'low',
  'final-toniebox-bluey-target': 'low',
  'final-sony-bravia-7ii-65-bestbuy': 'low'
};
const EXPECTED_CATEGORIES = [
  '3D printing',
  'Bags',
  'Bedding',
  'Board games',
  'Chargers',
  'Cleaning',
  'Computer accessories',
  'Footwear',
  'Food & drink',
  'Gaming',
  'Home',
  'Home audio',
  'Home decor',
  'Laptops',
  'Lighting',
  'Outdoors',
  'Phone accessories',
  'Phones',
  'Streaming',
  'Tablets',
  'Tools',
  'TVs',
  'Video games',
  'VR',
  'Wearables'
];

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
  const catalogue = await import('./app/catalogue.js');
  const { deals, checkedOn, saleWindow, verificationNote } = catalogue;

  if (!Array.isArray(deals) || !Object.isFrozen(deals)) {
    fail('deals are not a frozen array');
  }
  if (deals.length !== DEAL_MAX || DEAL_MAX < DEAL_MIN) {
    fail(`expected ${DEAL_MAX} deals, found ${deals.length}`);
  }
  if (!isFilled(saleWindow) || !isFilled(verificationNote)) {
    fail('sale window or verification note is empty');
  }
  if (!saleWindow.includes('Cyber Monday')) {
    fail('sale window lost Cyber Monday');
  }
  if (!verificationNote.includes(`${DEAL_TOTAL} prices`) || !verificationNote.includes('28 November 2026') || !verificationNote.includes('16:35 UTC')) {
    fail('verification note lost its read date');
  }

  const checkedAt = moment(checkedOn, 'checkedOn');
  if (checkedAt !== Date.parse(CHECK_STAMP)) {
    fail('catalogue check stamp drifted from the published proof');
  }
  const report = assertClean(deals);
  const ids = deals.map((deal) => deal.id);
  const byId = new Map(deals.map((deal) => [deal.id, deal]));
  const categories = new Set(deals.map((deal) => deal.category));
  const stores = new Set(deals.map((deal) => deal.store));

  if (byId.size !== ids.length) {
    fail('duplicate deal ids');
  }
  if (categories.size < 43 || stores.size < 33) {
    fail(`thin coverage (${categories.size} categories, ${stores.size} stores)`);
  }
  if (report.counts.low < 20 || report.counts.strong < 16 || report.counts.event < 40) {
    fail(`too few evidenced deals (${JSON.stringify(report.counts)})`);
  }
  for (const category of EXPECTED_CATEGORIES) {
    if (!categories.has(category)) {
      fail(`lost ${category} coverage`);
    }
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
    if (/^https:\/\/(link\.amazon|amzn\.to)\//.test(deal.url)) {
      fail(`${deal.id} still uses a short merchant link`);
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
    const checked = moment(deal.checked, `${deal.id} check time`);
    if (checked < Date.parse(CHECK_FLOOR)) {
      fail(`${deal.id} was checked before the event window`);
    }
    if (checked > checkedAt) {
      fail(`${deal.id} was checked after the catalogue stamp`);
    }
    if (deal.expires !== null && (!isFilled(deal.expires) || !Number.isFinite(Date.parse(deal.expires)))) {
      fail(`${deal.id} has an unreadable expiry`);
    }
    if (deal.evidence.trim().length < 60 || deal.condition.trim().length < 10) {
      fail(`${deal.id} evidence is too thin`);
    }
    if (!ACCEPTED_KINDS.includes(deal.verdict)) {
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

  for (const [id, repaired] of Object.entries(linkFixes)) {
    if (!isSecure(repaired)) {
      fail(`${id} repair is not a secure link`);
    }
    if (byId.get(id)?.url !== repaired) {
      fail(`${id} did not receive its canonical merchant link`);
    }
  }
  for (const [id, patch] of Object.entries(weekendFixes)) {
    const patched = byId.get(id);
    if (!patched) {
      fail(`${id} refresh target is missing`);
    }
    if (patch.url && !isSecure(patch.url)) {
      fail(`${id} refresh link is not secure`);
    }
    if (!isSecure(patch.sourceUrl)) {
      fail(`${id} refresh source link is not secure`);
    }
    if (patch.url && patched.url !== patch.url) {
      fail(`${id} did not receive its refreshed merchant link`);
    }
    if (patch.verdict && patched.verdict !== patch.verdict) {
      fail(`${id} did not receive its refreshed verdict`);
    }
    if (patch.checked !== CHECK_STAMP) {
      fail(`${id} refresh stamp drifted from the published proof`);
    }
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
  return { ...report, count: deals.length };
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
  if (!markup.includes(`${DEAL_TOTAL} checked offers`)) {
    fail('app/index.html lost the checked-offer count');
  }
  if (!markup.includes('33 stores · 43 categories')) {
    fail('app/index.html lost the coverage count');
  }
  if (!markup.includes('23 documented lows')) {
    fail('app/index.html lost the documented-low count');
  }
  const appSource = readText(join(APP, 'app.js'));
  for (const hook of ['data-quick-category', 'data-quick-verdict', 'data-quick-store']) {
    if (!appSource.includes(hook)) {
      fail(`quick filter control ${hook} is not wired`);
    }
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
  for (const path of LATER_LOAD_FILES) {
    if (load.paths.includes(path) || !load.later.includes(path)) {
      fail(`app/${path} must load through import()`);
    }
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

  if (!plan.some((shot) => shot.path === '/')) {
    fail('no full board screenshot is configured');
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
  `Deal Ledger ready: ${catalogueReport.count} deals, ${catalogueReport.counts.low} lows, ${catalogueReport.counts.strong} strong prices, ` +
  `${catalogueReport.counts.event} event prices, first load ${loadReport.firstFiles} files / ${loadReport.firstGzip} gzip bytes.`
);
