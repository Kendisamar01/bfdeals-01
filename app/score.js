export function discountPercent(deal) {
  return Math.round((1 - deal.sale / deal.was) * 100);
}

export const verdicts = Object.freeze({
  low: {
    label: 'New low',
    short: 'LOW',
    explanation: 'The cited source calls this a new, record or all-time low price.'
  },
  strong: {
    label: 'Strong price',
    short: 'STRONG',
    explanation: 'The cited source reports a clearly better price than recent offers.'
  },
  event: {
    label: 'Event price',
    short: 'EVENT',
    explanation: 'A dated Black Friday sale price. No independent low-price claim was published.'
  },
  routine: {
    label: 'Routine sale',
    short: 'ROUTINE',
    explanation: 'A modest cut or a recurring brand promotion, not a rare low.'
  }
});

const evidenceWeight = { low: 24, strong: 15, event: 8, routine: 2 };

export function scoreDeal(deal) {
  const evidence = evidenceWeight[deal.verdict] ?? 0;
  const dated = deal.sourceDate >= '2026-11-28' ? 3 : deal.sourceDate >= '2026-11-27' ? 2 : 0;
  const expiring = deal.expires ? 2 : 0;
  return Math.min(99, Math.round(discountPercent(deal) * 0.75 + evidence + dated + expiring));
}

export function verdictInfo(deal) {
  return verdicts[deal.verdict] ?? verdicts.event;
}
