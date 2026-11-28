import { discountPercent, verdictInfo } from './score.js';

export function uniqueValues(deals, key) {
  return [...new Set(deals.map((deal) => deal[key]))].sort((a, b) => a.localeCompare(b));
}

export function filterDeals(deals, state) {
  const query = state.query.trim().toLowerCase();
  const minimum = Number(state.discount) || 0;
  return deals.filter((deal) => {
    if (state.category && deal.category !== state.category) return false;
    if (state.store && deal.store !== state.store) return false;
    if (discountPercent(deal) < minimum) return false;
    if (!query) return true;
    const haystack = [deal.product, deal.store, deal.category, deal.evidence, deal.condition, verdictInfo(deal).label].join(' ').toLowerCase();
    return haystack.includes(query);
  });
}

export function sortDeals(deals, mode) {
  const copy = deals.slice();
  const off = (deal) => discountPercent(deal);
  if (mode === 'discount') return copy.sort((a, b) => off(b) - off(a) || b.was - a.was);
  if (mode === 'price') return copy.sort((a, b) => a.sale - b.sale || off(b) - off(a));
  if (mode === 'savings') return copy.sort((a, b) => b.was - b.sale - (a.was - a.sale));
  if (mode === 'store') return copy.sort((a, b) => a.store.localeCompare(b.store) || off(b) - off(a));
  return copy.sort((a, b) => b.score - a.score || off(b) - off(a));
}

export function buildChips(state) {
  const chips = [];
  if (state.query.trim()) chips.push(`Search: ${state.query.trim()}`);
  if (state.category) chips.push(`Category: ${state.category}`);
  if (state.store) chips.push(`Store: ${state.store}`);
  if (Number(state.discount)) chips.push(`${state.discount}% and up`);
  return chips;
}
