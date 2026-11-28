import { buildChips, filterDeals, sortDeals, uniqueValues } from './filters.js';
import { checkedTime, money, renderCards, renderDialog } from './views.js';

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
  const { deals } = await import('./data.js');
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

  fillSelect(controls.category, uniqueValues(deals, 'category'), 'Category');
  fillSelect(controls.store, uniqueValues(deals, 'store'), 'Store');

  document.querySelector('#stat-deals').textContent = deals.length;
  document.querySelector('#stat-stores').textContent = uniqueValues(deals, 'store').length;
  const totalSavings = deals.reduce((sum, deal) => sum + deal.was - deal.sale, 0);
  document.querySelector('#stat-savings').textContent = money(Math.round(totalSavings));
  document.querySelector('#header-date').textContent = `Checked ${checkedTime(deals[0].checked).split(',')[0]}`;
  document.querySelector('#checked-note').textContent = `All ${deals.length} prices stamped ${checkedTime(deals[0].checked)}`;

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
    const shown = sortDeals(filterDeals(deals, state), state.sort);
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
    resultContext.textContent = parts.length ? `in ${parts.join(' · ')}` : 'across all categories and stores';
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
    controls.sort.value = 'signal';
    update();
  });

  grid.addEventListener('click', (event) => {
    const button = event.target.closest('[data-detail-id]');
    if (!button) return;
    const deal = deals.find((item) => item.id === button.dataset.detailId);
    if (!deal) return;
    dialogInner.innerHTML = renderDialog(deal);
    dialog.showModal();
  });

  dialog.addEventListener('click', (event) => {
    if (event.target.matches('.dialog-close') || event.target === dialog) dialog.close();
  });

  update();
}
