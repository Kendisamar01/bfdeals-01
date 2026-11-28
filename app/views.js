import { discountPercent, savedDollars, scoreExplanation, verdictInfo } from './score.js';

const WHOLE = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const CENTS = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 });
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

function safe(value) {
  return String(value).replace(/[&<>"']/g, (char) => ESCAPES[char]);
}

export function money(amount) {
  return (Number.isInteger(amount) ? WHOLE : CENTS).format(amount);
}

function utcStamp(iso, includeYear) {
  const date = new Date(iso);
  const pad = (part) => String(part).padStart(2, '0');
  const day = `${pad(date.getUTCDate())} ${MONTHS[date.getUTCMonth()]}`;
  const hour = `${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())} UTC`;
  return includeYear ? `${day} ${date.getUTCFullYear()}, ${hour}` : `${day}, ${hour}`;
}

export function checkedTime(iso) {
  return utcStamp(iso, true);
}

function shortTime(iso) {
  const date = new Date(iso);
  const pad = (part) => String(part).padStart(2, '0');
  return `${pad(date.getUTCDate())} ${MONTHS[date.getUTCMonth()]} ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}Z`;
}

function sourceTag(deal) {
  const [name] = String(deal.source).split(' · ');
  const [, month, day] = String(deal.sourceDate).split('-');
  return `${name} · ${Number(day)} ${MONTHS[Number(month) - 1]}`;
}

function peerLinks(deal, lookup) {
  return (deal.compareIds ?? [])
    .map((id) => lookup.get(id))
    .filter(Boolean)
    .map((peer) => `<a class="compare-flag" href="${safe(peer.url)}" target="_blank" rel="noopener noreferrer">compare ${safe(peer.store)} ${money(peer.sale)} ↗</a>`)
    .join('');
}

function cardFooter(deal) {
  return `<div class="card-foot">
      <a class="store-link" href="${safe(deal.url)}" target="_blank" rel="noopener noreferrer">Check at ${safe(deal.store)} ↗</a>
      <a class="source-link" href="${safe(deal.sourceUrl)}" target="_blank" rel="noopener noreferrer">Receipt ↗</a>
      <button type="button" data-detail-id="${safe(deal.id)}" aria-label="Open details for ${safe(deal.product)}">Details</button>
    </div>`;
}

export function renderCard(deal, lookup = new Map()) {
  const verdict = verdictInfo(deal);
  const cut = discountPercent(deal);
  const savings = money(savedDollars(deal));
  const ending = deal.expires ? `Ends ${safe(deal.expires)}` : 'No end date published';
  const why = safe(deal.evidence);
  return `<article class="deal-card" data-verdict="${safe(deal.verdict)}" data-id="${safe(deal.id)}" data-discount="${cut}" data-store="${safe(deal.store)}">
    <div class="card-head">
      <span class="merchant">${safe(deal.store)}</span>
      <span class="category-tag">${safe(deal.category)}</span>
      <span class="verdict-tag" title="${safe(verdict.detail)}">${safe(verdict.badge)}</span>
      <span class="score" title="${safe(scoreExplanation(deal))}"><b>${safe(deal.score)}</b><small>score</small></span>
    </div>
    <h3 class="product">${safe(deal.product)}</h3>
    <div class="price-line">
      <span class="now">${money(deal.sale)}</span>
      <span class="was"><small>Was</small> ${money(deal.was)}</span>
      <span class="off">${cut}% off</span>
      <span class="saved">save ${savings}</span>
    </div>
    <p class="why" title="${why}"><b>Why it's good:</b> ${why}</p>
    <div class="proof-line" title="Source: ${safe(deal.source)} · Checked ${safe(checkedTime(deal.checked))}">
      <span>Read from <b>${safe(sourceTag(deal))}</b></span>
      <span>Checked ${safe(shortTime(deal.checked))}</span>
    </div>
    <div class="condition-line">
      <div class="condition-row"><span class="expiry">${ending}</span>${peerLinks(deal, lookup)}</div>
      <span class="condition" title="${safe(deal.condition)}">${safe(deal.condition)}</span>
    </div>
    ${cardFooter(deal)}
  </article>`;
}

export function renderCards(deals, lookup = new Map()) {
  if (deals.length === 0) {
    return `<div class="empty-state"><h3>No deals match those filters</h3><p>Lower the discount floor, clear the store or verdict, or try a shorter search. Every offer on this board is sourced and checked; widening the filters will bring verified deals back.</p><button type="button" class="empty-reset" id="empty-reset">Clear filters</button></div>`;
  }
  const peers = lookup.size ? lookup : new Map(deals.map((deal) => [deal.id, deal]));
  return deals.map((deal) => renderCard(deal, peers)).join('');
}

export function renderPick(deal, position) {
  const verdict = verdictInfo(deal);
  const reason = String(deal.evidence).split(/(?<=[.!?])\s+/)[0].slice(0, 116);
  return `<a class="pick-row" href="${safe(deal.url)}" target="_blank" rel="noopener noreferrer" aria-label="Check ${safe(deal.product)} at ${safe(deal.store)}">
    <span class="pick-rank">${position + 1}</span>
    <span class="pick-body">
      <b>${safe(deal.product)}</b>
      <span>${safe(deal.store)} · ${safe(verdict.title)} · score ${safe(deal.score)}</span>
      <small>${safe(reason)}</small>
    </span>
    <span class="pick-price"><strong>${money(deal.sale)}</strong><small>${discountPercent(deal)}% off</small></span>
  </a>`;
}

function listRow(deal, caption) {
  return `<li><span>${safe(caption)}</span><a href="${safe(deal.url)}" target="_blank" rel="noopener noreferrer">${money(deal.sale)} ↗</a></li>`;
}

export function renderDialog(deal, catalog) {
  const verdict = verdictInfo(deal);
  const twins = (deal.compareIds ?? []).map((id) => catalog.find((item) => item.id === id)).filter(Boolean);
  const cousinDeals = catalog
    .filter((item) => item.category === deal.category && item.id !== deal.id)
    .filter((item) => twins.every((twin) => twin.id !== item.id))
    .sort((left, right) => right.score - left.score)
    .slice(0, 3);
  const twinBlock = twins.length ? `<div class="peer-block"><h3>Same product at another checked store</h3><ul>${twins.map((peer) => listRow(peer, peer.store)).join('')}</ul></div>` : '';
  const cousinBlock = cousinDeals.length ? `<div class="peer-block"><h3>Other checked ${safe(deal.category.toLowerCase())} deals</h3><ul>${cousinDeals.map((peer) => listRow(peer, `${peer.store} · ${peer.product}`)).join('')}</ul></div>` : '';

  return `<div class="dialog-top">
      <div>
        <p class="eyebrow">${safe(deal.store)} · ${safe(deal.category)} · ${safe(verdict.title)}</p>
        <h2>${safe(deal.product)}</h2>
      </div>
      <button class="dialog-close" type="button" aria-label="Close detail">×</button>
    </div>
    <div class="price-line dialog-price">
      <span class="now">${money(deal.sale)}</span>
      <span class="was"><small>Was</small> ${money(deal.was)}</span>
      <span class="off">${discountPercent(deal)}% off</span>
      <span class="saved">save ${money(savedDollars(deal))}</span>
    </div>
    <div class="dialog-verdict">
      <strong>${safe(verdict.title)} — score ${safe(deal.score)}</strong>
      <p><b>Why it's good:</b> ${safe(deal.evidence)}</p>
      <small>${safe(verdict.detail)}</small>
    </div>
    <div class="dialog-meta">
      <div><span>Price checked</span><b>${safe(checkedTime(deal.checked))}</b></div>
      <div><span>Price source</span><b><a href="${safe(deal.sourceUrl)}" target="_blank" rel="noopener noreferrer">${safe(deal.source)} ↗</a></b></div>
      <div><span>Source published</span><b>${safe(deal.sourceDate)}</b></div>
      <div><span>Published end</span><b>${deal.expires ? safe(deal.expires) : 'None published'}</b></div>
      <div><span>Score math</span><b>${safe(scoreExplanation(deal))}</b></div>
      <div><span>Condition / code</span><b>${safe(deal.condition)}</b></div>
    </div>
    ${twinBlock}
    ${cousinBlock}
    <div class="dialog-actions">
      <a href="${safe(deal.url)}" target="_blank" rel="noopener noreferrer">Check price at ${safe(deal.store)} ↗</a>
      <a class="secondary" href="${safe(deal.sourceUrl)}" target="_blank" rel="noopener noreferrer">Read price record ↗</a>
    </div>`;
}
