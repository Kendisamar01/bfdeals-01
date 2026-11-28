const numberFormat = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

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
  return Number.isInteger(value) ? `$${value}` : numberFormat.format(value);
}

export function checkedTime(iso) {
  const date = new Date(iso);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const pad = (value) => String(value).padStart(2, '0');
  return `${pad(date.getUTCDate())} ${months[date.getUTCMonth()]} ${date.getUTCFullYear()}, ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())} UTC`;
}

export function renderCard(deal, index) {
  return `<article class="deal-card" data-verdict="${escapeHtml(deal.verdict)}">
    <div class="card-top">
      <div>
        <div class="store-line">${escapeHtml(deal.store)}</div>
        <div class="category-line">${escapeHtml(deal.category)} · #${String(index + 1).padStart(2, '0')}</div>
      </div>
      <span class="verdict-badge">${escapeHtml(deal.verdictLabel)}</span>
    </div>
    <h3 class="product-name">${escapeHtml(deal.product)}</h3>
    <div class="price-row">
      <span class="sale-price">${money(deal.sale)}</span>
      <span class="was-price">${money(deal.was)}</span>
      <span class="discount-tag">${deal.discount}% off</span>
    </div>
    <div class="source-line">Source: ${escapeHtml(deal.source.split(' ')[0])} · <a href="${escapeHtml(deal.sourceUrl)}" target="_blank" rel="noopener noreferrer">price record</a></div>
    <p class="evidence">${escapeHtml(deal.evidence)}</p>
    <div class="card-meta">
      <span>Checked ${checkedTime(deal.checked)}</span>
      <span class="card-links">
        <button type="button" data-detail-id="${escapeHtml(deal.id)}">Evidence</button>
        <a href="${escapeHtml(deal.url)}" target="_blank" rel="noopener noreferrer">Store</a>
      </span>
    </div>
  </article>`;
}

export function renderCards(deals) {
  if (!deals.length) {
    return '<div class="empty-state"><h3>No deals match those filters</h3><p>Try a wider discount range, another store, or a different search term.</p></div>';
  }
  return deals.map(renderCard).join('');
}

export function renderDialog(deal) {
  return `<div class="dialog-top">
      <div>
        <p class="eyebrow">${escapeHtml(deal.store)} · ${escapeHtml(deal.category)}</p>
        <h2>${escapeHtml(deal.product)}</h2>
      </div>
      <button class="dialog-close" type="button" aria-label="Close detail">×</button>
    </div>
    <div class="price-row">
      <span class="sale-price">${money(deal.sale)}</span>
      <span class="was-price">${money(deal.was)}</span>
      <span class="discount-tag">${deal.discount}% off</span>
    </div>
    <div class="dialog-evidence">
      <strong>${escapeHtml(deal.verdictLabel)}</strong>
      <p>${escapeHtml(deal.evidence)}</p>
    </div>
    <div class="dialog-meta">
      <div><span>Price checked</span><span>${checkedTime(deal.checked)}</span></div>
      <div><span>Source</span><span>${escapeHtml(deal.source)}</span></div>
      <div><span>Condition</span><span>${escapeHtml(deal.condition)}</span></div>
      <div><span>Savings</span><span>${money(deal.was - deal.sale)} off tracked price</span></div>
    </div>
    <div class="dialog-actions">
      <a href="${escapeHtml(deal.url)}" target="_blank" rel="noopener noreferrer">Open at ${escapeHtml(deal.store)}</a>
      <a href="${escapeHtml(deal.sourceUrl)}" target="_blank" rel="noopener noreferrer">Read source record</a>
    </div>`;
}
