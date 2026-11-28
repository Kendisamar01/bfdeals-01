import { deals as coreDeals, saleWindow as coreWindow } from './data.js';
import { checkedOn as addedCheckedOn, extraDeals } from './extra-deals.js';
import { checkedOn as curatedCheckedOn, curatedDeals, linkFixes } from './curated-deals.js';
import { checkedOn as freshCheckedOn, freshDeals } from './fresh-deals.js';
import { checkedOn as newlyCheckedOn, newDeals } from './new-deals.js';
import { checkedOn as laterCheckedOn, laterDeals } from './later-deals.js';
import { checkedOn as roundupCheckedOn, roundupDeals } from './roundup-deals.js';
import { checkedOn as weekendCheckedOn, weekendDeals, weekendFixes } from './weekend-deals.js';
import { checkedOn as finalCheckedOn, finalDeals } from './final-deals.js';

const repairedDeals = [...coreDeals, ...extraDeals].map((deal) => {
  const replacement = linkFixes[deal.id];
  return replacement ? { ...deal, url: replacement } : deal;
});

const allDeals = [
  ...repairedDeals,
  ...curatedDeals,
  ...freshDeals,
  ...newDeals,
  ...laterDeals,
  ...roundupDeals,
  ...weekendDeals,
  ...finalDeals
];

export const deals = Object.freeze(allDeals.map((deal) => {
  const patch = weekendFixes[deal.id];
  return patch ? { ...deal, ...patch } : deal;
}));
export const checkedOn = [
  addedCheckedOn,
  curatedCheckedOn,
  freshCheckedOn,
  newlyCheckedOn,
  laterCheckedOn,
  roundupCheckedOn,
  weekendCheckedOn,
  finalCheckedOn
].sort().at(-1);
export const saleWindow = coreWindow;
export const verificationNote = 'All 290 prices were read from dated sources by 28 November 2026, 16:35 UTC. Every card names its source, check time and store link; confirm live prices at checkout.';
