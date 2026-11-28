const VERGE = 'https://www.theverge.com/gadgets/1039190/best-black-friday-2026-deals-tech-gadgets-gift-ideas';

export const checkedOn = '2026-11-28T10:12:00Z';

export const linkFixes = Object.freeze({
  'kindle-paperwhite-amazon': 'https://www.amazon.com/dp/B0CFPTK5JG',
  'jbl-tune-buds-amazon': 'https://www.amazon.com/dp/B0C1QWWZR4',
  'ring-doorbell-2k-amazon': 'https://www.amazon.com/dp/B0FHJ7TKZM',
  'beats-studio-buds-plus-amazon': 'https://www.amazon.com/dp/B0C2W1KLSS',
  'blink-outdoor-4-amazon': 'https://www.amazon.com/dp/B0B1N7LJD3'
});

function offer(fields) {
  return { expires: null, compareIds: [], ...fields };
}

export const curatedDeals = Object.freeze([
  offer({
    id: 'hbo-max-basic-monthly',
    product: 'HBO Max Basic, one month with ads',
    store: 'HBO Max',
    category: 'Streaming',
    sale: 5,
    was: 11,
    verdict: 'event',
    evidence: "The Verge's 28 November table prints HBO Max at $5 from $11, 55% off, and its note says the ad-supported monthly rate runs at $5.49 until December 1.",
    source: 'The Verge · 28 Nov 2026',
    sourceUrl: VERGE,
    sourceDate: '2026-11-28',
    checked: '2026-11-28T10:00:00Z',
    expires: '1 Dec 2026',
    condition: 'The verification card rounds the monthly rate to $5; the prose says $5.49. Confirm the live rate and renewal terms at HBO Max.',
    url: 'https://www.hbomax.com/'
  }),
  offer({
    id: 'switchbot-bot-amazon',
    product: 'SwitchBot Bot rechargeable smart button, white',
    store: 'Amazon',
    category: 'Smart home',
    sale: 24,
    was: 34,
    verdict: 'event',
    evidence: "The Verge's 28 November guide lists the white rechargeable SwitchBot Bot at $24 down from $34, a 29% cut, and also gives code BFCMX30 for SwitchBot direct.",
    source: 'The Verge · 28 Nov 2026',
    sourceUrl: VERGE,
    sourceDate: '2026-11-28',
    checked: '2026-11-28T10:01:00Z',
    condition: 'The $24 card is the white Amazon model; the source gives the coupon for the direct SwitchBot offer.',
    url: 'https://www.amazon.com/dp/B0GQPWD5BT/?tag=theverge02-20'
  }),
  offer({
    id: 'sony-wh1000xm4c-amazon',
    product: 'Sony WH-1000XM4C headphones, Black',
    store: 'Amazon',
    category: 'Audio',
    sale: 198,
    was: 300,
    verdict: 'event',
    evidence: "The Verge's 28 November table reads “Sony WH-1000XM4C — $198 — $300 — 34% off” and lists the same price at Walmart with a $200 Best Buy offer.",
    source: 'The Verge · 28 Nov 2026',
    sourceUrl: VERGE,
    sourceDate: '2026-11-28',
    checked: '2026-11-28T10:02:00Z',
    condition: 'This is the 2026 XM4C model, distinct from the WH-1000XM6 already on the board; confirm colour before checkout.',
    url: 'https://www.amazon.com/dp/B0HFB8N519/?tag=theverge02-20'
  }),
  offer({
    id: 'nothing-ear-3a-amazon',
    product: 'Nothing Ear 3A wireless earbuds',
    store: 'Amazon',
    category: 'Audio',
    sale: 69,
    was: 99,
    verdict: 'event',
    evidence: "The Verge's 28 November table prints Nothing Ear 3A at $69 from $99, 30% off, and lists the same $69 price at Walmart and Best Buy.",
    source: 'The Verge · 28 Nov 2026',
    sourceUrl: VERGE,
    sourceDate: '2026-11-28',
    checked: '2026-11-28T10:03:00Z',
    condition: 'The source card covers the Ear 3A with active noise cancellation; confirm colour and stock at Amazon.',
    url: 'https://www.amazon.com/Nothing-Ear-3a-Cancelling-Recording/dp/B0GZW1BYJF/?th=1&tag=theverge02-20'
  }),
  offer({
    id: 'macbook-neo-256-amazon',
    product: 'Apple MacBook Neo 13, 256GB',
    store: 'Amazon',
    category: 'Laptops',
    sale: 599,
    was: 699,
    verdict: 'event',
    evidence: "The Verge's 28 November table reads “MacBook Neo — $599 — $699 — 14% off” and its offer list names the $599 Amazon model as the 256GB version.",
    source: 'The Verge · 28 Nov 2026',
    sourceUrl: VERGE,
    sourceDate: '2026-11-28',
    checked: '2026-11-28T10:04:00Z',
    condition: 'This is the 256GB Amazon variant; the 512GB Touch ID model and the Best Buy 256GB model are priced separately in the source.',
    url: 'https://www.amazon.com/dp/B0GR6F79MT/?tag=theverge02-20'
  }),
  offer({
    id: 'lg-b6e-55-bestbuy',
    product: 'LG B6E 55-inch OLED 4K TV (2026)',
    store: 'Best Buy',
    category: 'TVs',
    sale: 700,
    was: 1400,
    verdict: 'event',
    evidence: "The Verge's 28 November table prints the 55-inch LG B6E OLED at $700 from $1,400, a 50% cut, and lists four HDMI 2.1 ports and a 120Hz panel.",
    source: 'The Verge · 28 Nov 2026',
    sourceUrl: VERGE,
    sourceDate: '2026-11-28',
    checked: '2026-11-28T10:05:00Z',
    condition: 'This card is the 55-inch model; the source prices the 65-inch at $1,000 and the 77-inch at $1,500.',
    url: 'https://www.bestbuy.com/product/lg-55-class-b6e-oled-ai-4k-smart-webos-tv-with-perfect-black-and-vivid-color-2026/JJ8VPZZ7PZ/sku/6680628'
  }),
  offer({
    id: 'catan-6th-amazon',
    product: 'Catan, sixth edition board game',
    store: 'Amazon',
    category: 'Board games',
    sale: 25,
    was: 55,
    verdict: 'event',
    evidence: "The Verge's 28 November table reads “Catan (6th Edition) — $25 — $55 — 55% off” and describes a trading game for up to four players.",
    source: 'The Verge · 28 Nov 2026',
    sourceUrl: VERGE,
    sourceDate: '2026-11-28',
    checked: '2026-11-28T10:06:00Z',
    condition: 'The Verge rounds the price to $25; Amazon showed $24.98 when checked, so confirm the live offer.',
    url: 'https://www.amazon.com/dp/B0DYK1ZH2D?tag=theverge02-20'
  }),
  offer({
    id: 'lego-botanicals-bonsai-amazon',
    product: 'LEGO Botanicals Mini Bonsai Trees set',
    store: 'Amazon',
    category: 'Toys',
    sale: 45,
    was: 65,
    verdict: 'event',
    evidence: "The Verge's 28 November guide lists the 709-piece LEGO Botanicals Mini Bonsai Trees set at $45 from $65, 31% off, with three buildable trees and displays.",
    source: 'The Verge · 28 Nov 2026',
    sourceUrl: VERGE,
    sourceDate: '2026-11-28',
    checked: '2026-11-28T10:07:00Z',
    condition: 'The price is for the three-tree 709-piece set; confirm piece count and stock on Amazon.',
    url: 'https://www.amazon.com/dp/B0DRW8G3WK?tag=theverge02-20'
  }),
  offer({
    id: 'insta360-link-2-amazon',
    product: 'Insta360 Link 2 AI 4K webcam',
    store: 'Amazon',
    category: 'Cameras',
    sale: 150,
    was: 200,
    verdict: 'event',
    evidence: "The Verge's 28 November table reads “Insta360 Link 2 — $150 — $200 — 25% off” and lists the same $150 price at Best Buy and B&H Photo.",
    source: 'The Verge · 28 Nov 2026',
    sourceUrl: VERGE,
    sourceDate: '2026-11-28',
    checked: '2026-11-28T10:08:00Z',
    condition: 'Confirm the Link 2 model and black colour; the source describes group tracking and no-follow zones.',
    url: 'https://www.amazon.com/Insta360-Link-Tracking-Noise-Canceling-Streaming/dp/B0DDTH3HX8/?tag=theverge02-20'
  }),
  offer({
    id: 'apple-watch-se-3-amazon',
    product: 'Apple Watch SE 3, 40mm GPS',
    store: 'Amazon',
    category: 'Wearables',
    sale: 179,
    was: 249,
    verdict: 'event',
    evidence: "The Verge's 28 November table reads “Apple Watch SE 3 — $179 — $249 — 28% off” and lists a $179 Walmart offer alongside the Amazon card.",
    source: 'The Verge · 28 Nov 2026',
    sourceUrl: VERGE,
    sourceDate: '2026-11-28',
    checked: '2026-11-28T10:09:00Z',
    condition: 'The source card is the 40mm GPS model; check size, band and colour on the Amazon listing.',
    url: 'https://www.amazon.com/dp/B0HJ9ZNRKT?tag=theverge02-20'
  })
]);
