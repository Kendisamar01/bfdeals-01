import { buildChips, filterDeals, sortDeals, uniqueValues } from './filters.js';
import { scoreDeal } from './score.js';
import { money, renderCards, renderDialog } from './views.js';

function fillSelect(select, values, label) {
  values.forEach((value) => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value;
    select.append(option);
  });
  select.setAttribute('aria-label', label);
}

export async function start() {
  const { deals, saleWindow, verificationNote } = await import('./data.js');
  const scored = deals
    .map((deal) => ({ ...deal, score: scoreDeal(deal) }))
    .sort((a, b) => b.score - a.score || a.store.localeCompare(b.store));
  const params = new URLSearchParams(location.search);
  const controls = {
    search: document.querySelector('#search'),
    category: document.querySelector('#category'),
    store: document.querySelector('#store'),
    discount: document.querySelector('#discount'),
    sort: document.querySelector('#sort')
  };
  const grid = document.querySelector('#deal-grid');
  const chips = document.querySelector('#chips');
  const resultCount = document.querySelector('#result-count');
  const resultContext = document.querySelector('#result-context');
  const dialog = document.querySelector('#deal-dialog');
  const dialogInner = document.querySelector('#dialog-inner');

  const categories = uniqueValues(scored, 'category');
  const stores = uniqueValues(scored, 'store');
  fillSelect(controls.category, categories, 'Category');
  fillSelect(controls.store, stores, 'Store');

  controls.search.value = params.get('q') ?? '';
  controls.category.value = params.get('category') ?? '';
  controls.store.value = params.get('store') ?? '';
  controls.discount.value = params.get('discount') ?? '0';
  controls.sort.value = params.get('sort') ?? 'score';

  document.querySelector('#stat-deals').textContent = scored.length;
  document.querySelector('#stat-stores').textContent = stores.length;
  document.querySelector('#stat-discount').textContent = `${Math.max(...scored.map((deal) => Math.round((1 - deal.sale / deal.was) * 100)))}%`;
  document.querySelector('#header-date').textContent = 'Checked 28 Nov 2026';
  document.querySelector('#checked-note').textContent = verificationNote;
  document.querySelector('#sale-window').textContent = saleWindow;
  document.querySelector('#top-product').textContent = scored[0].product;
  document.querySelector('#top-price').textContent = money(scored[0].sale);
  document.querySelector('#top-store').textContent = scored[0].store;
  document.querySelector('#top-score').textContent = String(scored[0].score);

  function readState() {
    return {
      query: controls.search.value,
      category: controls.category.value,
      store: controls.store.value,
      discount: controls.discount.value,
      sort: controls.sort.value
    };
  }

  function update() {
    const state = readState();
    const shown = sortDeals(filterDeals(scored, state), state.sort);
    grid.innerHTML = renderCards(shown);
    resultCount.textContent = shown.length;

    const labels = buildChips(state);
    chips.replaceChildren(...labels.map((label) => {
      const chip = document.createElement('span');
      chip.className = 'chip';
      chip.textContent = label;
      return chip;
    }));

    const parts = [];
    if (state.category) parts.push(state.category);
    if (state.store) parts.push(state.store);
    if (Number(state.discount)) parts.push(`${state.discount}% and up`);
    resultContext.textContent = parts.length ? `in ${parts.join(' · ')}` : `across ${categories.length} categories and ${stores.length} stores`;

    const next = new URLSearchParams();
    if (state.query.trim()) next.set('q', state.query.trim());
    if (state.category) next.set('category', state.category);
    if (state.store) next.set('store', state.store);
    if (Number(state.discount)) next.set('discount', state.discount);
    if (state.sort !== 'score') next.set('sort', state.sort);
    const query = next.toString();
    history.replaceState(null, '', location.pathname + (query ? `?${query}` : ''));
  }

  function openDeal(id) {
    const deal = scored.find((item) => item.id === id);
    if (!deal) return;
    dialogInner.innerHTML = renderDialog(deal, scored);
    dialog.showModal();
  }

  Object.values(controls).forEach((control) => {
    control.addEventListener('input', update);
    control.addEventListener('change', update);
  });

  document.querySelector('#filters').addEventListener('submit', (event) => event.preventDefault());

  document.querySelector('#reset').addEventListener('click', () => {
    controls.search.value = '';
    controls.category.value = '';
    controls.store.value = '';
    controls.discount.value = '0';
    controls.sort.value = 'score';
    update();
  });

  grid.addEventListener('click', (event) => {
    const button = event.target.closest('[data-detail-id]');
    if (button) openDeal(button.dataset.detailId);
  });

  dialog.addEventListener('click', (event) => {
    if (event.target.matches('.dialog-close') || event.target === dialog) dialog.close();
  });

  update();
  if (params.get('deal')) openDeal(params.get('deal'));
  document.documentElement.dataset.ready = 'true';
}
