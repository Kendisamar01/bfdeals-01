import { applyFilters, buildChips, categoryCounts, sortLabel, verdictLabel } from './filters.js';
import { assertBrowserContract, assertClean, describeIntegrity } from './integrity.js';
import { buildCatalog, discountPercent, verdicts } from './score.js';
import { checkedTime, renderCards, renderDialog, renderPick } from './views.js';

function addChoices(select, choices, ariaName) {
  for (const choice of choices) {
    const option = document.createElement('option');
    option.value = choice.value ?? choice;
    option.textContent = choice.name ?? choice;
    select.append(option);
  }
  select.setAttribute('aria-label', ariaName);
}

function chooseIfPresent(select, wanted, fallback) {
  const exists = [...select.options].some((option) => option.value === wanted);
  select.value = exists ? wanted : fallback;
}

function distinct(catalog, field) {
  return [...new Set(catalog.map((deal) => deal[field]))].sort((left, right) => left.localeCompare(right));
}

function makeButton(label, attributes) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  for (const [key, value] of Object.entries(attributes)) {
    button.setAttribute(key, value);
  }
  return button;
}

export async function start() {
  const data = await import('./data.js');
  const { deals, saleWindow, verificationNote, checkedOn } = data;
  assertBrowserContract();
  assertClean(deals);
  const catalog = buildCatalog(deals);
  const lookup = new Map(catalog.map((deal) => [deal.id, deal]));
  const params = new URLSearchParams(location.search);

  const fields = {
    search: document.querySelector('#search'),
    category: document.querySelector('#category'),
    store: document.querySelector('#store'),
    discount: document.querySelector('#discount'),
    verdict: document.querySelector('#verdict'),
    sort: document.querySelector('#sort')
  };
  const board = document.querySelector('#deal-grid');
  const chipRow = document.querySelector('#chips');
  const countLabel = document.querySelector('#result-count');
  const contextLabel = document.querySelector('#result-context');
  const dialog = document.querySelector('#deal-dialog');
  const dialogBody = document.querySelector('#dialog-inner');
  const categoryQuick = document.querySelector('#category-quick');
  const verdictQuick = document.querySelector('#verdict-quick');

  const categories = distinct(catalog, 'category');
  const stores = distinct(catalog, 'store');
  addChoices(fields.category, categories, 'Category');
  addChoices(fields.store, stores, 'Store');
  addChoices(
    fields.verdict,
    Object.entries(verdicts).map(([key, rule]) => ({ value: key, name: rule.title })),
    'Verdict'
  );

  chooseIfPresent(fields.category, params.get('category') ?? '', '');
  chooseIfPresent(fields.store, params.get('store') ?? '', '');
  chooseIfPresent(fields.verdict, params.get('verdict') ?? '', '');
  chooseIfPresent(fields.discount, params.get('discount') ?? '0', '0');
  chooseIfPresent(fields.sort, params.get('sort') ?? 'score', 'score');
  fields.search.value = params.get('q') ?? '';

  categoryQuick.append(makeButton('All categories', { 'data-quick-category': '' }));
  for (const entry of categoryCounts(catalog, 7)) {
    categoryQuick.append(makeButton(`${entry.name} (${entry.count})`, { 'data-quick-category': entry.name }));
  }

  const widestCut = Math.max(...catalog.map(discountPercent));
  document.querySelector('#stat-deals').textContent = catalog.length;
  document.querySelector('#stat-stores').textContent = stores.length;
  document.querySelector('#stat-categories').textContent = categories.length;
  document.querySelector('#stat-discount').textContent = `${widestCut}%`;
  document.querySelector('#header-date').textContent = `Checked ${checkedTime(checkedOn)}`;
  document.querySelector('#footer-date').textContent = describeIntegrity(deals, checkedOn);
  document.querySelector('#checked-note').textContent = verificationNote;
  document.querySelector('#sale-window').textContent = saleWindow;
  document.querySelector('#top-picks').innerHTML = catalog
    .slice(0, 3)
    .map((deal, position) => renderPick(deal, position))
    .join('');

  function readState() {
    return {
      query: fields.search.value,
      category: fields.category.value,
      store: fields.store.value,
      discount: Number(fields.discount.value),
      verdict: fields.verdict.value,
      sort: fields.sort.value
    };
  }

  function writeUrl(state) {
    const next = new URLSearchParams();
    if (state.query.trim()) next.set('q', state.query.trim());
    if (state.category) next.set('category', state.category);
    if (state.store) next.set('store', state.store);
    if (state.discount > 0) next.set('discount', String(state.discount));
    if (state.verdict) next.set('verdict', state.verdict);
    if (state.sort !== 'score') next.set('sort', state.sort);
    const suffix = next.toString();
    history.replaceState(null, '', location.pathname + (suffix ? `?${suffix}` : ''));
  }

  function drawChips(labels) {
    chipRow.replaceChildren(...labels.map((label) => {
      const chip = document.createElement('span');
      chip.className = 'chip';
      chip.textContent = label;
      return chip;
    }));
  }

  function markShortcuts(state) {
    for (const button of categoryQuick.querySelectorAll('[data-quick-category]')) {
      const active = button.dataset.quickCategory === state.category;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    }
    for (const button of verdictQuick.querySelectorAll('[data-quick-verdict]')) {
      const active = button.dataset.quickVerdict === state.verdict;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    }
  }

  function describeScope(state) {
    const pieces = [];
    if (state.category) pieces.push(state.category);
    if (state.store) pieces.push(state.store);
    if (state.verdict) pieces.push(verdictLabel(state.verdict));
    if (state.discount > 0) pieces.push(`${state.discount}% and up`);
    if (!pieces.length) {
      return `across ${categories.length} categories and ${stores.length} stores`;
    }
    return `in ${pieces.join(' · ')}`;
  }

  function draw() {
    const state = readState();
    const visible = applyFilters(catalog, state);
    board.innerHTML = renderCards(visible, lookup);
    countLabel.textContent = String(visible.length);
    contextLabel.textContent = describeScope(state);
    drawChips(buildChips(state));
    markShortcuts(state);
    writeUrl(state);
  }

  function showDeal(id) {
    const deal = lookup.get(id);
    if (!deal) {
      return;
    }
    dialogBody.innerHTML = renderDialog(deal, catalog);
    dialog.showModal();
  }

  function clearAll() {
    fields.search.value = '';
    fields.category.value = '';
    fields.store.value = '';
    fields.discount.value = '0';
    fields.verdict.value = '';
    fields.sort.value = 'score';
    draw();
  }

  for (const control of Object.values(fields)) {
    control.addEventListener('input', draw);
    control.addEventListener('change', draw);
  }
  document.querySelector('#filters').addEventListener('submit', (event) => event.preventDefault());
  document.querySelector('#reset').addEventListener('click', clearAll);

  categoryQuick.addEventListener('click', (event) => {
    const button = event.target.closest('[data-quick-category]');
    if (!button) {
      return;
    }
    fields.category.value = button.dataset.quickCategory;
    draw();
    document.querySelector('#deals').scrollIntoView({ block: 'start' });
  });

  verdictQuick.addEventListener('click', (event) => {
    const button = event.target.closest('[data-quick-verdict]');
    if (!button) {
      return;
    }
    fields.verdict.value = button.dataset.quickVerdict;
    draw();
    document.querySelector('#deals').scrollIntoView({ block: 'start' });
  });

  board.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-detail-id]');
    if (trigger) {
      showDeal(trigger.dataset.detailId);
    }
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target.matches('.dialog-close')) {
      dialog.close();
    }
  });

  draw();
  if (params.get('deal')) {
    showDeal(params.get('deal'));
  }
  document.documentElement.dataset.ready = 'true';
}
