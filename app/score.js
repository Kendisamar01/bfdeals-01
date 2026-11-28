const RULES = Object.freeze({
  low: {
    title: 'Documented low',
    badge: 'LOW',
    evidencePoints: 30,
    priority: 0,
    detail: 'The cited source explicitly calls this a new, record, best-ever or lowest-of-year price.'
  },
  strong: {
    title: 'Strong price',
    badge: 'STRONG',
    evidencePoints: 22,
    priority: 1,
    detail: 'The source reports a doorbuster, its own best price seen, or a price clearly below recent offers.'
  },
  event: {
    title: 'Event price',
    badge: 'EVENT',
    evidencePoints: 11,
    priority: 2,
    detail: 'A dated Black Friday price without an independent low-price claim. It is not presented as a record.'
  },
  routine: {
    title: 'Routine sale',
    badge: 'ROUTINE',
    evidencePoints: 2,
    priority: 3,
    detail: 'A recurring or inflated-looking cut, listed for context below better-evidenced offers.'
  }
});

export const verdicts = RULES;

export function discountPercent(deal) {
  const fraction = 1 - deal.sale / deal.was;
  return Math.round(fraction * 100);
}

export function savedDollars(deal) {
  const difference = deal.was - deal.sale;
  return Math.round(difference * 100) / 100;
}

export function verdictInfo(deal) {
  return RULES[deal.verdict] ?? RULES.event;
}

function freshnessPoints(isoDate) {
  if (isoDate >= '2026-11-27') {
    return 6;
  }
  if (isoDate >= '2026-11-25') {
    return 4;
  }
  if (isoDate >= '2026-11-20') {
    return 2;
  }
  return 1;
}

export function scoreParts(deal) {
  const limitedCut = Math.min(discountPercent(deal), 70);
  const cutPoints = Math.round(limitedCut * 0.42);
  const evidencePoints = verdictInfo(deal).evidencePoints;
  const datePoints = freshnessPoints(deal.sourceDate);
  const endPoints = deal.expires ? 3 : 0;
  return {
    cut: cutPoints,
    evidence: evidencePoints,
    freshness: datePoints,
    deadline: endPoints,
    total: Math.min(99, cutPoints + evidencePoints + datePoints + endPoints)
  };
}

export function scoreDeal(deal) {
  return scoreParts(deal).total;
}

export function scoreExplanation(deal) {
  const parts = scoreParts(deal);
  const pieces = [
    `${parts.cut} for the cut`,
    `${parts.evidence} for evidence`,
    `${parts.freshness} for the source date`,
    `${parts.deadline} for a published end date`
  ];
  return `${parts.total} = ${pieces.join(' + ')}`;
}

export function compareVerdicts(left, right) {
  return verdictInfo(left).priority - verdictInfo(right).priority;
}

export function buildCatalog(source) {
  return source.map((deal) => ({
    ...deal,
    discount: discountPercent(deal),
    saved: savedDollars(deal),
    score: scoreDeal(deal)
  }));
}
