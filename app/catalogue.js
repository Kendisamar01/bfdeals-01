import { deals as coreDeals, saleWindow as coreWindow } from './data.js';
import { checkedOn as addedCheckedOn, extraDeals } from './extra-deals.js';
import { checkedOn as curatedCheckedOn, curatedDeals, linkFixes } from './curated-deals.js';

const repairedDeals = [...coreDeals, ...extraDeals].map((deal) => {
  const replacement = linkFixes[deal.id];
  return replacement ? { ...deal, url: replacement } : deal;
});

export const deals = Object.freeze([...repairedDeals, ...curatedDeals]);
export const checkedOn = curatedCheckedOn > addedCheckedOn ? curatedCheckedOn : addedCheckedOn;
export const saleWindow = coreWindow;
export const verificationNote = 'Every price was read from a named deals source by 28 November 2026, 10:12 UTC. Each card shows when its price was checked and when its source was published, so an older report is never passed off as a fresh one. The five ABC short links were replaced with their canonical Amazon product pages.';
