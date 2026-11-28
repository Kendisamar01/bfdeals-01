import { deals as coreDeals, saleWindow as coreWindow } from './data.js';
import { checkedOn as addedCheckedOn, extraDeals } from './extra-deals.js';
import { checkedOn as curatedCheckedOn, curatedDeals, linkFixes } from './curated-deals.js';
import { checkedOn as freshCheckedOn, freshDeals } from './fresh-deals.js';
import { checkedOn as newlyCheckedOn, newDeals } from './new-deals.js';
import { checkedOn as laterCheckedOn, laterDeals } from './later-deals.js';
import { checkedOn as roundupCheckedOn, roundupDeals } from './roundup-deals.js';

const repairedDeals = [...coreDeals, ...extraDeals].map((deal) => {
  const replacement = linkFixes[deal.id];
  return replacement ? { ...deal, url: replacement } : deal;
});

export const deals = Object.freeze([
  ...repairedDeals,
  ...curatedDeals,
  ...freshDeals,
  ...newDeals,
  ...laterDeals,
  ...roundupDeals
]);
export const checkedOn = [addedCheckedOn, curatedCheckedOn, freshCheckedOn, newlyCheckedOn, laterCheckedOn, roundupCheckedOn].sort().at(-1);
export const saleWindow = coreWindow;
export const verificationNote = 'All 206 prices were read from dated sources by 28 November 2026, 15:20 UTC. Every card names its source, check time and store link; confirm live prices at checkout.';
