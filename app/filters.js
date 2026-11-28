const VERDICT_NAMES = {
  low: 'documented low',
  strong: 'strong price',
  event: 'event price',
  routine: 'routine sale'
};

const SORT_NAMES = {
  score: 'Best score',
  discount: 'Biggest discount',
  price: 'Lowest price',
  savings: 'Most dollars off',
  checked: 'Newest check',
  store: 'Store A–Z'
};

const VALID_SORTS = Object.keys(SORT_NAMES);
const DISCOUNT_STEPS = [0, 20, 40, 50, 60, 70];

function normalizeDiscount(value) {
  const requested = Number(value);
  if (!Number.isFinite(requested)) {
    return 0;
  }
  return DISCOUNT_STEPS.reduce((closest, step) => (
    Math.abs(step - requested) < Math.abs(closest - requested) ? step : closest
  ), 0);
}

export function createFilterState(params = new URLSearchParams()) {
  const requestedSort = params.get('sort') ?? 'score';
  return {
    query: params.get('q') ?? '',
    category: params.get('category') ?? '',
    store: params.get('store') ?? '',
    discount: normalizeDiscount(params.get('discount')),
    verdict: params.get('verdict') ?? '',
    sort: VALID_SORTS.includes(requestedSort) ? requestedSort : 'score'
  };
}

export function discountOf(deal) {
  return Math.round((1 - deal.sale / deal.was) * 100);
}

export function savedOf(deal) {
  return deal.was - deal.sale;
}

function searchable(deal) {
  return [
    deal.product,
    deal.store,
    deal.category,
    deal.verdict,
    VERDICT_NAMES[deal.verdict] ?? '',
    deal.condition,
    deal.evidence,
    deal.source,
    deal.expires ?? ''
  ].join(' ').toLowerCase();
}

export function searchTerms(query) {
  return String(query ?? '').trim().toLowerCase().split(/\s+/).filter(Boolean);
}

function matchesSearch(deal, terms) {
  if (terms.length === 0) {
    return true;
  }
  const haystack = searchable(deal);
  return terms.every((term) => haystack.includes(term));
}

export function applyFilters(catalog, state) {
  const terms = searchTerms(state.query);
  const matches = catalog.filter((deal) => {
    if (state.category && deal.category !== state.category) return false;
    if (state.store && deal.store !== state.store) return false;
    if (state.verdict && deal.verdict !== state.verdict) return false;
    if (state.discount > 0 && discountOf(deal) < state.discount) return false;
    return matchesSearch(deal, terms);
  });

  return matches.sort((left, right) => {
    switch (state.sort) {
      case 'discount':
        return discountOf(right) - discountOf(left) || right.score - left.score;
      case 'price':
        return left.sale - right.sale || right.score - left.score;
      case 'savings':
        return savedOf(right) - savedOf(left) || right.score - left.score;
      case 'checked':
        return Date.parse(right.checked) - Date.parse(left.checked) || right.score - left.score;
      case 'store':
        return left.store.localeCompare(right.store) || right.score - left.score;
      default:
        return right.score - left.score || discountOf(right) - discountOf(left);
    }
  });
}

function rankedCounts(catalog, field, limit) {
  const counts = new Map();
  for (const deal of catalog) {
    counts.set(deal[field], (counts.get(deal[field]) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((left, right) => right[1] - left[1] || left[0].localeCompare(right[0]))
    .slice(0, limit)
    .map(([name, count]) => ({ name, count }));
}

export function categoryCounts(catalog, limit = 8) {
  return rankedCounts(catalog, 'category', limit);
}

export function storeCounts(catalog, limit = 6) {
  return rankedCounts(catalog, 'store', limit);
}

export function buildChips(state) {
  const chips = [];
  if (state.query.trim()) chips.push(`Search: “${state.query.trim()}”`);
  if (state.category) chips.push(`Category: ${state.category}`);
  if (state.store) chips.push(`Store: ${state.store}`);
  if (state.discount > 0) chips.push(`${state.discount}% and up`);
  if (state.verdict) chips.push(`Verdict: ${verdictLabel(state.verdict)}`);
  if (state.sort !== 'score') chips.push(`Sort: ${sortLabel(state.sort)}`);
  return chips;
}

export function verdictLabel(kind) {
  return VERDICT_NAMES[kind] ?? kind;
}

export function sortLabel(kind) {
  return SORT_NAMES[kind] ?? 'Best score';
}
