const ACCEPTED_KINDS = Object.freeze(['low', 'strong', 'event', 'routine']);
const WINDOW_START = '2026-11-16';
const WINDOW_END = '2026-11-28';
const REQUIRED_MARKUP_IDS = Object.freeze([
  'search',
  'category',
  'store',
  'discount',
  'verdict',
  'sort',
  'reset',
  'filters',
  'deal-grid',
  'result-count',
  'result-context',
  'chips',
  'checked-note',
  'sale-window',
  'header-date',
  'footer-date',
  'top-picks',
  'stat-deals',
  'stat-stores',
  'stat-categories',
  'stat-discount',
  'deal-dialog',
  'dialog-inner'
]);

function problem(message) {
  throw new Error(`integrity: ${message}`);
}

function filledText(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function secureLink(value) {
  return filledText(value) && /^https:\/\/\S+$/.test(value);
}

function validDay(value) {
  return filledText(value) && /^2026-11-\d\d$/.test(value) && value >= WINDOW_START && value <= WINDOW_END;
}

function validMoment(value) {
  return filledText(value) && Number.isFinite(Date.parse(value));
}

function plausiblePrices(deal) {
  return Number.isFinite(deal.sale) && Number.isFinite(deal.was) && deal.sale > 0 && deal.sale < deal.was;
}

function cutPercent(deal) {
  return Math.round((1 - deal.sale / deal.was) * 100);
}

function dollarsSaved(deal) {
  return Math.round((deal.was - deal.sale) * 100) / 100;
}

function countByKind(deals) {
  const counts = { low: 0, strong: 0, event: 0, routine: 0 };
  for (const deal of deals) {
    if (Object.hasOwn(counts, deal.verdict)) {
      counts[deal.verdict] += 1;
    }
  }
  return counts;
}

function uniqueIn(deals, field) {
  return new Set(deals.map((deal) => deal[field])).size;
}

function repeatedIdentifiers(deals) {
  const seen = new Set();
  const repeats = [];
  for (const deal of deals) {
    if (seen.has(deal.id)) {
      repeats.push(deal.id);
    }
    seen.add(deal.id);
  }
  return repeats;
}

function unknownComparisons(deals) {
  const known = new Set(deals.map((deal) => deal.id));
  return deals.flatMap((deal) => (deal.compareIds ?? []).filter((id) => !known.has(id)));
}

function suspectLinks(deals) {
  return deals
    .filter((deal) => !secureLink(deal.url) || !secureLink(deal.sourceUrl))
    .map((deal) => deal.id);
}

function mispriced(deals) {
  return deals.filter((deal) => !plausiblePrices(deal)).map((deal) => deal.id);
}

function extremeCuts(deals) {
  return deals.filter((deal) => cutPercent(deal) < 9 || cutPercent(deal) > 92).map((deal) => deal.id);
}

function staleRecords(deals) {
  return deals.filter((deal) => !validDay(deal.sourceDate)).map((deal) => deal.id);
}

function badTimestamps(deals) {
  return deals.filter((deal) => !validMoment(deal.checked)).map((deal) => deal.id);
}

function thinEvidence(deals) {
  return deals.filter((deal) => deal.evidence.trim().length < 60 || deal.condition.trim().length < 10).map((deal) => deal.id);
}

function badVerdicts(deals) {
  return deals.filter((deal) => !ACCEPTED_KINDS.includes(deal.verdict)).map((deal) => deal.id);
}

function summarizeIssue(label, offenders) {
  if (offenders.length === 0) {
    return null;
  }
  const preview = offenders.slice(0, 5).join(', ');
  const more = offenders.length > 5 ? ` and ${offenders.length - 5} more` : '';
  return `${label}: ${preview}${more}`;
}

export function auditDeals(deals) {
  const issues = [];
  const checks = [
    ['repeated ids', repeatedIdentifiers(deals)],
    ['unknown comparisons', unknownComparisons(deals)],
    ['non-secure links', suspectLinks(deals)],
    ['bad price pairs', mispriced(deals)],
    ['implausible cuts', extremeCuts(deals)],
    ['stale source dates', staleRecords(deals)],
    ['unreadable check times', badTimestamps(deals)],
    ['thin evidence', thinEvidence(deals)],
    ['unknown verdicts', badVerdicts(deals)]
  ];
  for (const [label, offenders] of checks) {
    const note = summarizeIssue(label, offenders);
    if (note) {
      issues.push(note);
    }
  }
  if (deals.length < 60 || deals.length > 80) {
    issues.push(`deal count outside the expected range: ${deals.length}`);
  }
  const counts = countByKind(deals);
  if (counts.low < 5 || counts.strong < 10 || counts.event < 20) {
    issues.push(`too few evidenced deals: ${JSON.stringify(counts)}`);
  }
  if (uniqueIn(deals, 'category') < 14 || uniqueIn(deals, 'store') < 14) {
    issues.push('coverage is thinner than the board promises');
  }
  return {
    issues,
    counts,
    categories: uniqueIn(deals, 'category'),
    stores: uniqueIn(deals, 'store'),
    widestCut: deals.reduce((best, deal) => Math.max(best, cutPercent(deal)), 0),
    totalSaved: deals.reduce((sum, deal) => sum + dollarsSaved(deal), 0)
  };
}

export function assertClean(deals) {
  const report = auditDeals(deals);
  if (report.issues.length) {
    problem(report.issues.join('; '));
  }
  return report;
}

export function groupByStore(deals) {
  const buckets = new Map();
  for (const deal of deals) {
    const list = buckets.get(deal.store) ?? [];
    list.push(deal);
    buckets.set(deal.store, list);
  }
  return [...buckets.entries()].sort(([left], [right]) => left.localeCompare(right));
}

export function groupByCategory(deals) {
  const buckets = new Map();
  for (const deal of deals) {
    const list = buckets.get(deal.category) ?? [];
    list.push(deal);
    buckets.set(deal.category, list);
  }
  return [...buckets.entries()].sort(([left], [right]) => left.localeCompare(right));
}

export function evidenceSentence(deal) {
  const verdictWord = deal.verdict === 'low' ? 'A documented low' : deal.verdict === 'strong' ? 'A strong price' : deal.verdict === 'routine' ? 'A routine sale' : 'An event price';
  const sourceWord = deal.expires ? `The source publishes an end date of ${deal.expires}.` : 'The source publishes no end date.';
  return `${verdictWord} is claimed for ${deal.product}. ${sourceWord}`;
}

export function strongestSignals(deals, wanted) {
  return [...deals]
    .sort((left, right) => (right.score ?? 0) - (left.score ?? 0))
    .slice(0, wanted);
}

export function biggestCuts(deals, wanted) {
  return [...deals]
    .sort((left, right) => cutPercent(right) - cutPercent(left))
    .slice(0, wanted);
}

export function cheapestOptions(deals, wanted) {
  return [...deals]
    .sort((left, right) => left.sale - right.sale)
    .slice(0, wanted);
}

export function describeIntegrity(deals, checkedOn) {
  const report = assertClean(deals);
  const saved = Math.round(report.totalSaved).toLocaleString('en-US');
  const checked = new Date(checkedOn).toISOString().slice(0, 10);
  return `All ${deals.length} prices read ${checked} from linked sources; ${report.stores} stores, ${report.categories} categories, ${report.counts.low} documented lows, $${saved} total published savings.`;
}

export function catalogueFingerprint(deals) {
  const tokens = deals.map((deal) => `${deal.id}:${deal.sale}:${deal.was}:${deal.sourceDate}`);
  let running = 2166136261;
  for (const token of tokens) {
    for (let index = 0; index < token.length; index += 1) {
      running ^= token.charCodeAt(index);
      running = Math.imul(running, 16777619);
    }
  }
  return (running >>> 0).toString(16).padStart(8, '0');
}

export function marketBreadth(deals) {
  const groups = groupByCategory(deals);
  return groups.map(([name, members]) => ({
    name,
    offers: members.length,
    best: Math.max(...members.map(cutPercent)),
    stores: uniqueIn(members, 'store')
  }));
}

export function verdictSpread(deals) {
  const counts = countByKind(deals);
  return ACCEPTED_KINDS.map((kind) => ({
    kind,
    count: counts[kind],
    share: Math.round((counts[kind] / deals.length) * 100)
  }));
}

export function checkBrowserContract() {
  if (typeof document === 'undefined') {
    return [];
  }
  return REQUIRED_MARKUP_IDS.filter((id) => !document.getElementById(id));
}

export function assertBrowserContract() {
  const missing = checkBrowserContract();
  if (missing.length) {
    problem(`missing interface hooks: ${missing.join(', ')}`);
  }
  return true;
}

export function sourceSummary(deals) {
  const names = new Map();
  for (const deal of deals) {
    names.set(deal.source, (names.get(deal.source) ?? 0) + 1);
  }
  return [...names.entries()]
    .sort((left, right) => right[1] - left[1] || left[0].localeCompare(right[0]))
    .map(([name, uses]) => ({ name, uses }));
}

export function duplicateStoreProducts(deals) {
  const keys = new Map();
  const doubles = [];
  for (const deal of deals) {
    const key = `${deal.store.toLowerCase()}|${deal.product.toLowerCase()}`;
    keys.set(key, (keys.get(key) ?? 0) + 1);
  }
  for (const [key, uses] of keys) {
    if (uses > 1) {
      doubles.push(key);
    }
  }
  return doubles.sort();
}

export function priceRange(deals) {
  const prices = deals.map((deal) => deal.sale).sort((left, right) => left - right);
  return {
    floor: prices[0],
    ceiling: prices[prices.length - 1],
    median: prices[Math.floor(prices.length / 2)]
  };
}

export function discrepancyReport(deals) {
  const doubled = duplicateStoreProducts(deals);
  const range = priceRange(deals);
  const spreads = verdictSpread(deals);
  return {
    duplicateListings: doubled,
    priceFloor: range.floor,
    priceCeiling: range.ceiling,
    medianPrice: range.median,
    spread: spreads
  };
}
