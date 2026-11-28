export function uniqueValues(deals, key) {
  return [...new Set(deals.map((deal) => deal[key]))].sort((a, b) => a.localeCompare(b));
}

export function filterDeals(deals, state) {
  const query = state.query.trim().toLowerCase();
  const minimum = Number(state.discount) || 0;
  return deals.filter((deal) => {
    if (state.category && deal.category !== state.category) return false;
    if (state.store && deal.store !== state.store) return false;
    if (deal.discount < minimum) return false;
    if (!query) return true;
    const haystack = [deal.product, deal.store, deal.category, deal.verdictLabel, deal.evidence]
      .join(' ')
      .toLowerCase();
    return haystack.includes(query);
  });
}

export function sortDeals(deals, mode) {
  const copy = deals.slice();
  if (mode === 'discount') return copy.sort((a, b) => b.discount - a.discount || b.was - a.was);
  if (mode === 'price') return copy.sort((a, b) => a.sale - b.sale || b.discount - a.discount);
  if (mode === 'savings') return copy.sort((a, b) => b.was - b.sale - (a.was - a.sale));
  const rank = { 'record-low': 2, 'inflated-was': 0 };
  return copy.sort((a, b) => (rank[b.verdict] ?? 1) - (rank[a.verdict] ?? 1) || b.discount - a.discount);
}

export function buildChips(state) {
  const chips = [];
  if (state.query.trim()) chips.push(`Search: ${state.query.trim()}`);
  if (state.category) chips.push(`Category: ${state.category}`);
  if (state.store) chips.push(`Store: ${state.store}`);
  if (Number(state.discount)) chips.push(`${state.discount}% and up`);
  return chips;
}
