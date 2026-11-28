import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { mkdir, readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const puppeteer = require('/workspace/node_modules/puppeteer');
const ROOT = resolve(fileURLToPath(new URL('.', import.meta.url)));
const PORT = 8188;
const ORIGIN = `http://127.0.0.1:${PORT}`;
const SHOT_PLAN = JSON.parse(await readFile(join(ROOT, 'shots.json'), 'utf8'));
const { deals: sourceDeals } = await import('./app/catalogue.js');
const TOTAL_DEALS = sourceDeals.length;

async function awaitServer() {
  for (let tries = 0; tries < 60; tries += 1) {
    try {
      const answer = await fetch(ORIGIN);
      if (answer.ok) {
        return;
      }
    } catch {
      await new Promise((done) => setTimeout(done, 100));
    }
  }
  throw new Error('Local server did not start');
}

function collectErrors(page) {
  const seen = [];
  page.on('console', (message) => {
    if (message.type() === 'error') {
      seen.push(message.text());
    }
  });
  page.on('pageerror', (failure) => seen.push(String(failure)));
  return seen;
}

async function visit(page, path) {
  await page.goto(ORIGIN + path, { waitUntil: 'networkidle0' });
  await page.waitForFunction(() => document.documentElement.dataset.ready === 'true', { timeout: 10000 });
}

function clickInPage(page, selector) {
  return page.evaluate((target) => {
    const node = document.querySelector(target);
    if (!node) {
      throw new Error(`capture: missing ${target}`);
    }
    node.click();
  }, selector);
}

function captureView(page) {
  return page.evaluate(() => {
    const cards = [...document.querySelectorAll('.deal-card')];
    const onScreen = cards.filter((card) => {
      const box = card.getBoundingClientRect();
      return box.width > 0 && box.bottom > 0 && box.top < window.innerHeight;
    });
    const complete = onScreen.filter((card) => {
      const box = card.getBoundingClientRect();
      return box.top >= 0 && box.bottom <= window.innerHeight;
    });
    const hero = document.querySelector('h1')?.getBoundingClientRect();
    return {
      totalCards: cards.length,
      onScreen: onScreen.length,
      complete: complete.length,
      boardTop: Math.round(document.querySelector('#deal-grid')?.getBoundingClientRect().top ?? -1),
      heroVisible: Boolean(hero && hero.top >= 0 && hero.bottom <= window.innerHeight),
      firstText: complete[0]?.innerText ?? onScreen[0]?.innerText ?? '',
      category: document.querySelector('#category').value,
      store: document.querySelector('#store').value,
      discount: document.querySelector('#discount').value,
      verdict: document.querySelector('#verdict').value,
      sort: document.querySelector('#sort').value,
      chipText: document.querySelector('#chips').innerText,
      shortcutCount: document.querySelectorAll('[data-quick-category]').length,
      storeShortcuts: document.querySelectorAll('[data-quick-store]').length,
      bannerCount: Number(document.querySelector('#result-count').textContent),
      modalOpen: document.querySelector('#deal-dialog').hasAttribute('open'),
      modalText: document.querySelector('#dialog-inner').innerText,
      overflow: document.documentElement.scrollWidth - window.innerWidth
    };
  });
}

function verifyShot(shot, view) {
  if (view.totalCards !== view.bannerCount || view.totalCards === 0) {
    throw new Error(`${shot.file}: card count disagrees with the result count`);
  }
  if (view.onScreen === 0 || view.complete === 0) {
    throw new Error(`${shot.file}: no complete deal card is visible`);
  }
  if (view.shortcutCount < 5 || view.storeShortcuts < 5) {
    throw new Error(`${shot.file}: quick filters are missing`);
  }
  if (view.overflow > 1) {
    throw new Error(`${shot.file}: page overflows by ${view.overflow}px`);
  }
  const cardText = view.firstText.toLowerCase();
  for (const word of ['was', 'checked', '% off', 'read from', 'receipt', 'check at']) {
    if (!cardText.includes(word)) {
      throw new Error(`${shot.file}: visible card is missing ${word}`);
    }
  }
  if (shot.path === '/' && !view.heroVisible) {
    throw new Error(`${shot.file}: the hero is not visible`);
  }
  if (shot.path === '/' && view.totalCards !== TOTAL_DEALS) {
    throw new Error(`${shot.file}: the full board is not shown`);
  }
  if (shot.path.includes('category=Kitchen')) {
    if (view.category !== 'Kitchen' || view.discount !== '40' || view.sort !== 'discount') {
      throw new Error(`${shot.file}: kitchen filters did not apply`);
    }
    if (!view.chipText.includes('Category: Kitchen') || !view.chipText.includes('40% and up')) {
      throw new Error(`${shot.file}: filter chips did not update`);
    }
  }
  if (shot.path.includes('category=Toys')) {
    if (view.category !== 'Toys' || view.discount !== '40' || view.verdict !== 'event') {
      throw new Error(`${shot.file}: phone filters did not apply`);
    }
  }
  if (shot.path.includes('verdict=low') && view.verdict !== 'low') {
    throw new Error(`${shot.file}: verdict filter did not apply`);
  }
  if (shot.dialog && (
    !view.modalOpen ||
    !view.modalText.includes('Price source') ||
    !view.modalText.includes('Score math') ||
    !view.modalText.includes('BFRIDAY')
  )) {
    throw new Error(`${shot.file}: evidence dialog did not open with its price record`);
  }
}

const server = spawn(process.execPath, ['serve.ts', '--port', String(PORT)], {
  cwd: ROOT,
  stdio: 'inherit'
});

let browser;
try {
  await awaitServer();
  browser = await puppeteer.launch({
    executablePath: '/workspace/cph3/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome',
    headless: true,
    env: {
      ...process.env,
      LD_LIBRARY_PATH: '/workspace/chrome-libs:/workspace/chrome-libs/root/usr/lib/x86_64-linux-gnu'
    },
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu']
  });
  await mkdir(join(ROOT, 'screenshots'), { recursive: true });

  for (const shot of SHOT_PLAN) {
    const page = await browser.newPage();
    const errors = collectErrors(page);
    await page.setViewport({
      width: shot.viewport.width,
      height: shot.viewport.height,
      deviceScaleFactor: 1
    });
    await visit(page, shot.path);

    if (typeof shot.scroll === 'number') {
      await page.evaluate((top) => window.scrollTo(0, top), shot.scroll);
    } else if (shot.scroll) {
      await page.evaluate(
        (selector) => document.querySelector(selector)?.scrollIntoView({ block: 'start' }),
        shot.scroll
      );
    }
    if (shot.scroll !== undefined) {
      await new Promise((done) => setTimeout(done, 150));
    }
    if (shot.dialog) {
      await page.waitForSelector('#deal-dialog[open]');
    }

    const view = await captureView(page);
    verifyShot(shot, view);
    await page.screenshot({
      path: join(ROOT, 'screenshots', shot.file),
      type: 'jpeg',
      quality: 76,
      fullPage: false
    });
    if (errors.length) {
      throw new Error(`${shot.file} console errors: ${errors.join(' | ')}`);
    }
    console.log(
      `${shot.file}: captured (${view.onScreen} visible, ${view.complete} complete, ` +
      `board at ${view.boardTop}px, ${view.overflow}px overflow)`
    );
    await page.close();
  }

  const page = await browser.newPage();
  const errors = collectErrors(page);
  await page.setViewport({ width: 1280, height: 800, deviceScaleFactor: 1 });
  await visit(page, '');

  await page.type('#search', 'AirPods Pro 3');
  await page.waitForFunction(() => document.querySelectorAll('.deal-card').length === 2);
  const searchResult = await page.evaluate(() => ({
    count: Number(document.querySelector('#result-count').textContent),
    text: document.querySelector('.deal-card').innerText,
    url: location.search
  }));
  if (searchResult.count !== 2 || !searchResult.text.includes('AirPods') || !searchResult.text.toLowerCase().includes('was') || !searchResult.url.includes('q=AirPods+Pro+3')) {
    throw new Error('search did not find both checked AirPods stores');
  }

  await clickInPage(page, '[data-detail-id]');
  await page.waitForSelector('#deal-dialog[open]');
  const twinText = await page.evaluate(() => document.querySelector('#dialog-inner').innerText);
  if (!twinText.includes('Same product at another checked store')) {
    throw new Error('cross-store comparison did not render');
  }
  await clickInPage(page, '.dialog-close');
  await page.waitForFunction(() => !document.querySelector('#deal-dialog').hasAttribute('open'));

  await visit(page, '/?q=BFRIDAY');
  await page.waitForFunction(() => document.querySelectorAll('.deal-card').length === 1);
  const proofResult = await page.evaluate(() => ({
    count: Number(document.querySelector('#result-count').textContent),
    query: document.querySelector('#search').value,
    text: document.querySelector('.deal-card').innerText,
    url: location.search
  }));
  if (proofResult.count !== 1 || proofResult.query !== 'BFRIDAY' || !proofResult.text.includes('BFRIDAY') || !proofResult.url.includes('q=BFRIDAY')) {
    throw new Error('search did not reach source and condition text');
  }

  await visit(page, '');
  await clickInPage(page, '[data-quick-category="Kitchen"]');
  await page.waitForFunction(() => document.querySelector('#category').value === 'Kitchen');
  const quickResult = await page.evaluate(() => ({
    count: Number(document.querySelector('#result-count').textContent),
    active: document.querySelector('[data-quick-category="Kitchen"]').classList.contains('is-active'),
    url: location.search
  }));
  if (quickResult.count >= TOTAL_DEALS || !quickResult.active || !quickResult.url.includes('category=Kitchen')) {
    throw new Error('quick category filter did not apply');
  }

  await clickInPage(page, '#reset');
  await clickInPage(page, '[data-quick-store="Amazon"]');
  await page.waitForFunction(() => document.querySelector('#store').value === 'Amazon');
  const quickStoreResult = await page.evaluate(() => ({
    count: Number(document.querySelector('#result-count').textContent),
    active: document.querySelector('[data-quick-store="Amazon"]').classList.contains('is-active'),
    url: location.search
  }));
  if (quickStoreResult.count === 0 || !quickStoreResult.active || !quickStoreResult.url.includes('store=Amazon')) {
    throw new Error('quick store filter did not apply');
  }

  await page.select('#store', 'Amazon');
  await page.waitForFunction(() => document.querySelector('#store').value === 'Amazon');
  const storeResult = await page.evaluate(() => ({
    count: Number(document.querySelector('#result-count').textContent),
    chips: document.querySelector('#chips').innerText,
    url: location.search
  }));
  if (storeResult.count === 0 || !storeResult.chips.includes('Store: Amazon') || !storeResult.url.includes('store=Amazon')) {
    throw new Error('store filter did not apply');
  }

  await clickInPage(page, '#reset');
  await page.select('#verdict', 'low');
  await page.waitForFunction(() => document.querySelectorAll('.deal-card').length > 0);
  const verdictState = await page.evaluate(() => ({
    kinds: [...document.querySelectorAll('.deal-card')].map((card) => card.dataset.verdict),
    chips: document.querySelector('#chips').innerText,
    url: location.search
  }));
  if (!verdictState.kinds.every((kind) => kind === 'low') || !verdictState.chips.includes('Verdict:') || !verdictState.url.includes('verdict=low')) {
    throw new Error('verdict filter did not apply');
  }

  await clickInPage(page, '[data-quick-verdict="strong"]');
  await page.waitForFunction(() =>
    [...document.querySelectorAll('.deal-card')].every((card) => card.dataset.verdict === 'strong')
  );

  await clickInPage(page, '[data-quick-verdict="event"]');
  await page.waitForFunction(() =>
    [...document.querySelectorAll('.deal-card')].every((card) => card.dataset.verdict === 'event')
  );

  await clickInPage(page, '#reset');
  await page.select('#sort', 'discount');
  await page.waitForFunction(() => document.querySelector('#sort').value === 'discount');
  const sorted = await page.evaluate(() => [...document.querySelectorAll('.deal-card')].map((card) => Number(card.dataset.discount)));
  if (sorted.some((value, index) => index > 0 && sorted[index - 1] < value)) {
    throw new Error('discount sort did not order cards');
  }

  await clickInPage(page, '#reset');
  await page.waitForFunction(
    (expected) => document.querySelectorAll('.deal-card').length === expected,
    {},
    TOTAL_DEALS
  );
  await clickInPage(page, '[data-detail-id]');
  await page.waitForSelector('#deal-dialog[open]');
  await clickInPage(page, '.dialog-close');
  const isClosed = await page.evaluate(() => !document.querySelector('#deal-dialog').hasAttribute('open'));
  if (!isClosed) {
    throw new Error('detail dialog did not close');
  }
  if (errors.length) {
    throw new Error(`interactive checks console errors: ${errors.join(' | ')}`);
  }
  console.log(`interactive checks: passed (${TOTAL_DEALS} deals, ${sorted.length} sorted)`);
  await page.close();
} finally {
  if (browser) {
    await browser.close();
  }
  server.kill();
}
