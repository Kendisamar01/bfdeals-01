import { discountPercent, scoreParts, verdictInfo } from './score.js';

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}

export function money(value) {
  return Number.isInteger(value) ? `$${value}` : currency.format(value);
}

export function checkedTime(iso) {
  const date = new Date(iso);
  const pad = (value) => String(value).padStart(2, '0');
  return `${pad(date.getUTCDate())} ${months[date.getUTCMonth()]} ${date.getUTCFullYear()}, ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())} UTC`;
}

function shortCheck(iso) {
  const date = new Date(iso);
  const pad = (value) => String(value).padStart(2, '0');
  return `${pad(date.getUTCDate())} ${months[date.getUTCMonth()]}, ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())} UTC`;
}

function savedAmount(deal) {
  return money(Math.round((deal.was - deal.sale) * 100) / 100);
}

export function renderCard(deal) {
  const verdict = verdictInfo(deal);
  const off = discountPercent(deal);
  return `<article class="deal-card" data-verdict="${escapeHtml(deal.verdict)}">
    <div class="card-head">
      <span class="merchant">${escapeHtml(deal.store)}</span>
      <span class="category-tag">${escapeHtml(deal.category)}</span>
      <span class="score"><b>${deal.score}</b><small>score</small></span>
    </div>
    <h3 class="product">${escapeHtml(deal.product)}</h3>
    <div class="price-line">
      <span class="now">${money(deal.sale)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="off">${off}% off</span>
    </div>
    <div class="proof-line">
      <span class="verdict-tag">${escapeHtml(verdict.short)}</span>
      <span>Save ${savedAmount(deal)}${deal.expires ? ` · ends ${escapeHtml(deal.expires)}` : ''}</span>
    </div>
    <p class="why"><b>Why:</b> ${escapeHtml(deal.evidence)}</p>
    <div class="source-line">Source: ${escapeHtml(deal.source)}</div>
    <div class="card-foot">
      <span class="checked">Checked ${escapeHtml(shortCheck(deal.checked))}</span>
      <span class="card-links">
        <a href="${escapeHtml(deal.sourceUrl)}" target="_blank" rel="noopener noreferrer">source ↗</a>
        <a class="store-link" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener noreferrer">store ↗</a>
        <button type="button" data-detail-id="${escapeHtml(deal.id)}">details</button>
      </span>
    </div>
  </article>`;
}

export function renderCards(deals) {
  if (!deals.length) {
    return '<div class="empty-state"><h3>No deals match those filters</h3><p>Try a wider discount, another store or a different search.</p></div>';
  }
  return deals.map(renderCard).join('');
}

export function renderDialog(deal, catalog) {
  const verdict = verdictInfo(deal);
  const off = discountPercent(deal);
  const parts = scoreParts(deal);
  const peers = catalog
    .filter((item) => item.category === deal.category && item.id !== deal.id)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
  const peerRows = peers.map((item) => `<li><span>${escapeHtml(item.store)} · ${escapeHtml(item.product)}</span><a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${money(item.sale)} ↗</a></li>`).join('');
  return `<div class="dialog-top">
      <div>
        <p class="eyebrow">${escapeHtml(deal.store)} · ${escapeHtml(deal.category)} · score ${deal.score}</p>
        <h2>${escapeHtml(deal.product)}</h2>
      </div>
      <button class="dialog-close" type="button" aria-label="Close detail">×</button>
    </div>
    <div class="price-line dialog-price">
      <span class="now">${money(deal.sale)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="off">${off}% off</span>
      <span class="saved">Save ${savedAmount(deal)}</span>
    </div>
    <div class="dialog-verdict">
      <strong>${escapeHtml(verdict.label)}</strong>
      <p>${escapeHtml(deal.evidence)}</p>
      <small>${escapeHtml(verdict.explanation)}</small>
    </div>
    <div class="dialog-meta">
      <div><span>Price checked</span><b>${escapeHtml(checkedTime(deal.checked))}</b></div>
      <div><span>Price source</span><b><a href="${escapeHtml(deal.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(deal.source)} ↗</a></b></div>
      <div><span>Published end</span><b>${deal.expires ? escapeHtml(deal.expires) : 'None published'}</b></div>
      <div><span>Score math</span><b>${parts.total} = ${parts.discount} cut + ${parts.evidence} evidence + ${parts.freshness} source date + ${parts.expiry} expiry</b></div>
      <div><span>Condition</span><b>${escapeHtml(deal.condition)}</b></div>
    </div>
    ${peerRows ? `<div class="peer-block"><h3>Other checked ${escapeHtml(deal.category.toLowerCase())} deals</h3><ul>${peerRows}</ul></div>` : ''}
    <div class="dialog-actions">
      <a href="${escapeHtml(deal.url)}" target="_blank" rel="noopener noreferrer">Open at ${escapeHtml(deal.store)} ↗</a>
      <a class="secondary" href="${escapeHtml(deal.sourceUrl)}" target="_blank" rel="noopener noreferrer">Read price record ↗</a>
    </div>`;
}
