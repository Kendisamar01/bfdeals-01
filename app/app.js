import { applyFilters, buildChips, categoryCounts, createFilterState, sortLabel, storeCounts, verdictLabel } from './filters.js';
import { assertBrowserContract, assertClean, describeIntegrity, strongestSignals } from './integrity.js';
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
  for (const [key, value] of Object.entries(attributes)) button.setAttribute(key, value);
  return button;
}

export async function start() {
  const data = await import('./catalogue.js');
  const { deals, saleWindow, verificationNote, checkedOn } = data;
  assertBrowserContract();
  assertClean(deals);
  const catalog = buildCatalog(deals);
  const lookup = new Map(catalog.map((deal) => [deal.id, deal]));
  const params = new URLSearchParams(location.search);
  const initial = createFilterState(params);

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
  const storeQuick = document.querySelector('#store-quick');

  const categories = distinct(catalog, 'category');
  const stores = distinct(catalog, 'store');
  addChoices(fields.category, categories, 'Category');
  addChoices(fields.store, stores, 'Store');
  addChoices(fields.verdict, Object.entries(verdicts).map(([key, rule]) => ({ value: key, name: rule.title })), 'Verdict');

  fields.search.value = initial.query;
  chooseIfPresent(fields.category, initial.category, '');
  chooseIfPresent(fields.store, initial.store, '');
  chooseIfPresent(fields.verdict, initial.verdict, '');
  chooseIfPresent(fields.discount, String(initial.discount), '0');
  chooseIfPresent(fields.sort, initial.sort, 'score');

  categoryQuick.append(makeButton('all', { 'data-quick-category': '', 'aria-label': 'Show all categories' }));
  for (const entry of categoryCounts(catalog, 6)) {
    categoryQuick.append(makeButton(entry.name, { 'data-quick-category': entry.name, title: `${entry.count} checked offers`, 'aria-label': `Filter by ${entry.name}, ${entry.count} offers` }));
  }
  storeQuick.append(makeButton('all', { 'data-quick-store': '', 'aria-label': 'Show all stores' }));
  for (const entry of storeCounts(catalog, 5)) {
    storeQuick.append(makeButton(entry.name, { 'data-quick-store': entry.name, title: `${entry.count} checked offers`, 'aria-label': `Filter by ${entry.name}, ${entry.count} offers` }));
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
  document.querySelector('#top-picks').innerHTML = strongestSignals(catalog, 3).map((deal, position) => renderPick(deal, position)).join('');

  let activeDeal = null;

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

  function writeUrl(state, dealId) {
    const next = new URLSearchParams();
    if (state.query.trim()) next.set('q', state.query.trim());
    if (state.category) next.set('category', state.category);
    if (state.store) next.set('store', state.store);
    if (state.discount > 0) next.set('discount', String(state.discount));
    if (state.verdict) next.set('verdict', state.verdict);
    if (state.sort !== 'score') next.set('sort', state.sort);
    if (dealId) next.set('deal', dealId);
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

  function markGroup(group, attribute, value) {
    for (const button of group.querySelectorAll(`[${attribute}]`)) {
      const selected = button.getAttribute(attribute) === value;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', String(selected));
    }
  }

  function markShortcuts(state) {
    markGroup(categoryQuick, 'data-quick-category', state.category);
    markGroup(verdictQuick, 'data-quick-verdict', state.verdict);
    markGroup(storeQuick, 'data-quick-store', state.store);
  }

  function describeScope(state) {
    const pieces = [];
    if (state.category) pieces.push(state.category);
    if (state.store) pieces.push(state.store);
    if (state.verdict) pieces.push(verdictLabel(state.verdict));
    if (state.discount > 0) pieces.push(`${state.discount}% and up`);
    if (state.query.trim()) pieces.push(`matching “${state.query.trim()}”`);
    if (!pieces.length) return `across ${categories.length} categories and ${stores.length} stores`;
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
    writeUrl(state, dialog.open ? activeDeal : null);
  }

  function showDeal(id) {
    const deal = lookup.get(id);
    if (!deal) return;
    activeDeal = id;
    dialogBody.innerHTML = renderDialog(deal, catalog);
    dialog.showModal();
    writeUrl(readState(), id);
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

  function jumpToDeals() {
    document.querySelector('#deals').scrollIntoView({ block: 'start' });
  }

  for (const control of Object.values(fields)) control.addEventListener('input', draw);
  document.querySelector('#filters').addEventListener('submit', (event) => event.preventDefault());
  document.querySelector('#reset').addEventListener('click', clearAll);
  board.addEventListener('click', (event) => {
    const emptyReset = event.target.closest('#empty-reset');
    if (emptyReset) { clearAll(); return; }
    const trigger = event.target.closest('[data-detail-id]');
    if (trigger) showDeal(trigger.dataset.detailId);
  });

  categoryQuick.addEventListener('click', (event) => {
    const button = event.target.closest('[data-quick-category]');
    if (!button) return;
    fields.category.value = button.dataset.quickCategory;
    draw();
    jumpToDeals();
  });

  verdictQuick.addEventListener('click', (event) => {
    const button = event.target.closest('[data-quick-verdict]');
    if (!button) return;
    fields.verdict.value = button.dataset.quickVerdict;
    draw();
    jumpToDeals();
  });

  storeQuick.addEventListener('click', (event) => {
    const button = event.target.closest('[data-quick-store]');
    if (!button) return;
    fields.store.value = button.dataset.quickStore;
    draw();
    jumpToDeals();
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target.matches('.dialog-close')) dialog.close();
  });
  dialog.addEventListener('close', () => {
    activeDeal = null;
    writeUrl(readState(), null);
  });

  draw();
  if (params.get('deal')) showDeal(params.get('deal'));
  document.documentElement.dataset.ready = 'true';
}
