import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { readFile, mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const puppeteer = require('/workspace/node_modules/puppeteer');
const root = resolve(fileURLToPath(new URL('.', import.meta.url)));
const port = 8188;
const base = `http://127.0.0.1:${port}`;
const shots = JSON.parse(await readFile(join(root, 'shots.json'), 'utf8'));

async function waitForServer() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(base);
      if (response.ok) return;
    } catch {
      await new Promise((done) => setTimeout(done, 100));
    }
  }
  throw new Error('Local server did not start');
}

const server = spawn(process.execPath, ['serve.ts', '--port', String(port)], {
  cwd: root,
  stdio: 'inherit'
});

let browser;
try {
  await waitForServer();
  browser = await puppeteer.launch({
    executablePath: '/workspace/cph3/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome',
    headless: true,
    env: { ...process.env, LD_LIBRARY_PATH: '/workspace/chrome-libs:/workspace/chrome-libs/root/usr/lib/x86_64-linux-gnu' },
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu']
  });
  await mkdir(join(root, 'screenshots'), { recursive: true });

  for (const shot of shots) {
    const page = await browser.newPage();
    const errors = [];
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    page.on('pageerror', (error) => errors.push(String(error)));

    await page.setViewport({ width: shot.viewport.width, height: shot.viewport.height, deviceScaleFactor: 1 });
    await page.goto(base + shot.path, { waitUntil: 'networkidle0' });
    await page.waitForFunction(() => document.documentElement.dataset.ready === 'true', { timeout: 10000 });

    if (shot.scroll === '#deals' || shot.scroll === '#deal-grid') {
      await page.evaluate((selector) => document.querySelector(selector)?.scrollIntoView({ block: 'start' }), shot.scroll);
    } else if (typeof shot.scroll === 'number') {
      await page.evaluate((top) => window.scrollTo(0, top), shot.scroll);
    }
    if (shot.dialog) await page.waitForSelector('#deal-dialog[open]');

    const audit = await page.evaluate(() => {
      const cards = [...document.querySelectorAll('.deal-card')];
      const visible = cards.filter((card) => {
        const rect = card.getBoundingClientRect();
        return rect.width > 0 && rect.bottom > 0 && rect.top < window.innerHeight;
      });
      return {
        cards: cards.length,
        visible: visible.length,
        resultCount: Number(document.querySelector('#result-count').textContent),
        firstCard: visible[0]?.innerText ?? '',
        category: document.querySelector('#category').value,
        discount: document.querySelector('#discount').value,
        sort: document.querySelector('#sort').value,
        dialogOpen: document.querySelector('#deal-dialog').hasAttribute('open'),
        dialogText: document.querySelector('#dialog-inner').innerText
      };
    });

    if (audit.cards !== audit.resultCount || audit.cards === 0) {
      throw new Error(`${shot.file}: result count does not match rendered cards`);
    }
    if (audit.visible === 0) throw new Error(`${shot.file}: no deal card visible in viewport`);
    for (const term of ['Checked', '% off', 'source', 'store']) {
      if (!audit.firstCard.includes(term)) throw new Error(`${shot.file}: card is missing ${term}`);
    }
    if (shot.path.includes('category=Kitchen') && (audit.category !== 'Kitchen' || audit.discount !== '40' || audit.sort !== 'discount')) {
      throw new Error(`${shot.file}: filters did not apply`);
    }
    if (shot.dialog && (!audit.dialogOpen || !audit.dialogText.includes('Price source'))) {
      throw new Error(`${shot.file}: evidence dialog did not open`);
    }

    await page.screenshot({
      path: join(root, 'screenshots', shot.file),
      type: 'jpeg',
      quality: 82,
      fullPage: false
    });

    if (errors.length) throw new Error(`${shot.file} console errors: ${errors.join(' | ')}`);
    console.log(`${shot.file}: captured`);
    await page.close();
  }

  const testPage = await browser.newPage();
  const testErrors = [];
  testPage.on('console', (message) => {
    if (message.type() === 'error') testErrors.push(message.text());
  });
  testPage.on('pageerror', (error) => testErrors.push(String(error)));
  await testPage.setViewport({ width: 1280, height: 800, deviceScaleFactor: 1 });
  await testPage.goto(base, { waitUntil: 'networkidle0' });
  await testPage.waitForFunction(() => document.documentElement.dataset.ready === 'true', { timeout: 10000 });

  await testPage.type('#search', 'AirPods');
  await testPage.waitForFunction(() => document.querySelectorAll('.deal-card').length === 1);
  const searched = await testPage.evaluate(() => ({
    count: Number(document.querySelector('#result-count').textContent),
    text: document.querySelector('.deal-card').innerText,
    url: location.search
  }));
  if (searched.count !== 1 || !searched.text.includes('AirPods') || !searched.url.includes('q=AirPods')) {
    throw new Error('search did not filter the board');
  }

  await testPage.click('#reset');
  await testPage.waitForFunction(() => document.querySelectorAll('.deal-card').length === 40);
  await testPage.select('#category', 'Toys');
  await testPage.select('#discount', '40');
  await testPage.waitForFunction(() => Number(document.querySelector('#result-count').textContent) < 40);
  const filtered = await testPage.evaluate(() => ({
    count: Number(document.querySelector('#result-count').textContent),
    chips: document.querySelector('#chips').innerText,
    url: location.search
  }));
  if (!filtered.chips.includes('Category: Toys') || !filtered.chips.includes('40% and up') || !filtered.url.includes('category=Toys')) {
    throw new Error('category and discount filters did not apply');
  }

  await testPage.click('[data-detail-id]');
  await testPage.waitForSelector('#deal-dialog[open]');
  await testPage.click('.dialog-close');
  const dialogClosed = await testPage.evaluate(() => !document.querySelector('#deal-dialog').hasAttribute('open'));
  if (!dialogClosed) throw new Error('detail dialog did not close');
  if (testErrors.length) throw new Error(`interactive checks console errors: ${testErrors.join(' | ')}`);
  console.log('interactive checks: passed');
  await testPage.close();
} finally {
  if (browser) await browser.close();
  server.kill();
}
