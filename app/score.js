export function discountPercent(deal) {
  return Math.round((1 - deal.sale / deal.was) * 100);
}

export const verdicts = Object.freeze({
  low: {
    label: 'New low',
    short: 'LOW',
    explanation: 'The cited source explicitly calls this a new, record or all-time low price.'
  },
  strong: {
    label: 'Strong price',
    short: 'STRONG',
    explanation: 'The cited source reports a clearly better price than recent offers or a verified doorbuster.'
  },
  event: {
    label: 'Event price',
    short: 'EVENT',
    explanation: 'A dated Black Friday sale price. No independent low-price claim was published.'
  },
  routine: {
    label: 'Routine sale',
    short: 'ROUTINE',
    explanation: 'A modest or recurring cut, not a rare low. It is shown for context, not promoted as exceptional.'
  }
});

const evidenceWeight = { low: 26, strong: 18, event: 9, routine: 2 };

export function scoreParts(deal) {
  const discount = Math.min(discountPercent(deal), 70) * 0.45;
  const evidence = evidenceWeight[deal.verdict] ?? 0;
  const freshness = deal.sourceDate >= '2026-11-27' ? 5 : deal.sourceDate >= '2026-11-25' ? 3 : 1;
  const expiry = deal.expires ? 2 : 0;
  return {
    discount: Math.round(discount),
    evidence,
    freshness,
    expiry,
    total: Math.min(99, Math.round(discount + evidence + freshness + expiry))
  };
}

export function scoreDeal(deal) {
  return scoreParts(deal).total;
}

export function verdictInfo(deal) {
  return verdicts[deal.verdict] ?? verdicts.event;
}
