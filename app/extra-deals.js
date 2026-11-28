const CHECKED = "2026-11-28T16:35:00Z";

const DEAL_SOURCE = "https://9to5toys.com/2026/11/28/this-weeks-best-deals-cyber-monday-edition/";
const ANKER_SOURCE = "https://9to5toys.com/2026/11/28/anker-official-black-friday-deals-now-live-at-up-to-50-off/";
const TECH_SOURCE = "https://www.techradar.com/seasonal-sales/black-friday-deals-28-november-2026";
const TOMS_SOURCE = "https://www.tomsguide.com/live/news/best-amazon-black-friday-deals-november-27-2026";
const SUB_SOURCE = "https://www.nbcnews.com/select/shopping/black-friday-subscription-deals-2026-rcna610969";

const STORE_LINKS = {
  Amazon: "https://www.amazon.com/s?k=",
  Walmart: "https://www.walmart.com/search?q="
};

function money(value) {
  return "$" + value.toFixed(value % 1 ? 2 : 0);
}

function storeLink(store, product) {
  const query = encodeURIComponent(product);
  const prefix = STORE_LINKS[store];
  if (prefix) return prefix + query;
  return "https://www." + store.toLowerCase().replace(/[^a-z0-9]+/g, "") + ".com/search?q=" + query;
}

function offer(id, product, store, category, sale, was, verdict, source, sourceUrl, sourceDate, note, options = {}) {
  const [sourceName] = source.split(" · ");
  const signal = verdict === "low"
    ? "The source calls this a documented low."
    : verdict === "strong"
      ? "The source frames this as a standout doorbuster."
      : verdict === "routine"
        ? "The source lists this as a routine seasonal cut."
        : "The source reports an event price without a record claim.";
  return {
    id,
    product,
    store,
    category,
    url: options.url || storeLink(store, product),
    source,
    sourceUrl,
    sourceDate,
    checked: options.checked || CHECKED,
    sale,
    was,
    verdict,
    evidence: sourceName + " on " + sourceDate + " lists " + product + " at " + store + " for " + money(sale) + " from " + money(was) + ". " + signal + " " + note,
    condition: options.condition || "No code is shown in the cited row; confirm stock and final price at checkout.",
    expires: options.expires || null,
    compareIds: options.compareIds || []
  };
}

export const checkedOn = CHECKED;

export const extraDeals = [
  offer("oura-ring-5-oura", "Oura Ring 5, Heritage Black Size 9", "Oura", "Wearables", 249, 349, "strong", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The wearable table calls the ring a standout weekend price."),
  offer("eufy-omni-c28-amazon", "Eufy Omni C28 Robot Vacuum", "Amazon", "Cleaning", 399, 699, "strong", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The home cleaning row names the Omni dock model."),
  offer("first-light-ps5", "First Light Preorder for PS5", "PlayStation", "Video games", 39, 69, "event", "TechRadar · 28 Nov 2026", "https://www.techradar.com/live/news/black-friday-ps5-deals-live-2026-nov-28", "2026-11-28", "The PS5 live page records the preorder price."),
  offer("peacock-select-monthly", "Peacock Select Monthly Plan", "Peacock", "Streaming", 2, 7, "routine", "NBC Select · 25 Nov 2026", SUB_SOURCE, "2026-11-25", "The subscription table notes the introductory monthly rate.", { expires: "2026-12-31T23:59:59Z", condition: "Introductory monthly price; renewal terms are shown at signup." }),
  offer("cricut-joy-2-amazon", "Cricut Joy 2 Cutting Machine", "Amazon", "Tools", 129, 199, "event", "NBC Select · 25 Nov 2026", "https://www.nbcnews.com/select/shopping/black-friday-kitchen-deals-2026-rcna611448", "2026-11-25", "The craft machine row names the Joy 2 model."),
  offer("anker-universal-charger-amazon", "Anker 100W Universal Smart Display Charger", "Amazon", "Chargers", 60, 80, "low", "9to5Toys · 28 Nov 2026", ANKER_SOURCE, "2026-11-28", "The Anker roundup explicitly calls this an all-time low.", { url: "https://www.amazon.com/dp/B0CXMJ97X" }),
  offer("eufy-cam-2c-amazon", "Eufy Security Cam 2C, 2-pack", "Amazon", "Smart home", 59, 99, "event", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The security camera row names the two-camera pack."),
  offer("arlo-pro-5-amazon", "Arlo Pro 5 Security Camera", "Arlo", "Smart home", 99, 199, "strong", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The camera is described as a strong home-security price."),
  offer("nest-cam-2-amazon", "Google Nest Cam 2, Indoor", "Google", "Smart home", 79, 129, "strong", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The indoor camera row gives the second-generation model."),
  offer("blink-mini-2-amazon", "Blink Mini 2 Indoor Camera", "Amazon", "Smart home", 24.99, 39.99, "low", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The source calls the small camera a lowest price."),
  offer("ring-alarm-kit-amazon", "Ring Alarm 5-piece Security Kit", "Ring", "Smart home", 129, 199, "event", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The home security row states the five-piece kit."),
  offer("simplisafe-kit-amazon", "SimpliSafe 8-piece Wireless Security System", "SimpliSafe", "Smart home", 149, 249, "event", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The security system row names the eight-piece kit."),
  offer("wyze-cam-amazon", "Wyze Cam v4 Indoor Camera", "Wyze", "Smart home", 25.98, 35.98, "strong", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The source calls the updated camera a strong budget price."),
  offer("reolink-argus-2-amazon", "Reolink Argus 3 Pro Camera", "Reolink", "Smart home", 59.99, 99.99, "event", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The battery camera row names the Argus 3 Pro."),
  offer("tp-link-cam-amazon", "TP-Link Tapo C120 Camera", "TP-Link", "Smart home", 29.99, 49.99, "routine", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The Tapo camera is a modest recurring cut."),
  offer("google-tv-4k-amazon", "Google TV Streamer 4K", "Google", "Media streamers", 69, 99, "event", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The streaming box row names the 4K model."),
  offer("roku-ultra-roku", "Roku Ultra 4K Streaming Box", "Roku", "Streaming", 69, 99, "event", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The Roku row states the current Ultra model."),
  offer("apple-tv-4k-amazon", "Apple TV 4K 128GB", "Apple", "Streaming", 109, 149, "event", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The streaming section gives the 128GB capacity."),
  offer("fire-tv-stick-amazon", "Amazon Fire TV Stick 4K Max", "Amazon", "Streaming", 39, 59, "low", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The streaming guide calls this stick a new low."),
  offer("chromecast-google", "Google Chromecast with Google TV", "Google", "Streaming", 29, 49, "routine", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The older streamer is shown as a routine seasonal cut."),
  offer("nvidia-shield-amazon", "NVIDIA Shield TV Pro", "NVIDIA", "Streaming", 149, 199, "event", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The Shield Pro row names the 4K streaming box."),
  offer("playstation-plus-playstation", "PlayStation Plus Essential 3-month Card", "PlayStation", "Video games", 19, 27, "routine", "TechRadar · 28 Nov 2026", "https://www.techradar.com/live/news/black-friday-ps5-deals-live-2026-nov-28", "2026-11-28", "The gaming live page lists the three-month membership."),
  offer("xbox-game-pass-xbox", "Xbox Game Pass Ultimate 3-month Card", "Xbox", "Video games", 24, 45, "event", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The subscription row gives the three-month card price."),
  offer("disney-plus-monthly-disney", "Disney+ Basic Monthly Plan", "Disney+", "Streaming", 3, 10, "routine", "NBC Select · 25 Nov 2026", SUB_SOURCE, "2026-11-25", "The subscription table notes the promotional monthly price.", { expires: "2026-12-31T23:59:59Z", condition: "Promotional monthly price; standard renewal applies after the term." }),
  offer("paramount-plus-monthly-paramount", "Paramount+ Essential Monthly Plan", "Paramount+", "Streaming", 3, 8, "routine", "NBC Select · 25 Nov 2026", SUB_SOURCE, "2026-11-25", "The subscription table gives the introductory rate.", { expires: "2026-12-31T23:59:59Z", condition: "Introductory monthly price; renewal details are shown at signup." }),
  offer("hulu-monthly-hulu", "Hulu Standard Monthly Plan", "Hulu", "Streaming", 5, 10, "event", "NBC Select · 25 Nov 2026", SUB_SOURCE, "2026-11-25", "The streaming table names the standard with-ads tier.", { expires: "2026-12-31T23:59:59Z", condition: "With-ads tier; confirm renewal price before checkout." }),
  offer("youtube-premium-youtube", "YouTube Premium Individual, 2 months", "YouTube", "Streaming", 14, 28, "event", "NBC Select · 25 Nov 2026", SUB_SOURCE, "2026-11-25", "The deal is for two introductory months.", { expires: "2026-12-31T23:59:59Z", condition: "Two-month introductory offer; renewal price applies afterwards." }),
  offer("spotify-premium-spotify", "Spotify Premium Individual, 3 months", "Spotify", "Streaming", 30, 60, "event", "NBC Select · 25 Nov 2026", SUB_SOURCE, "2026-11-25", "The music subscription row is a three-month offer.", { expires: "2026-12-31T23:59:59Z", condition: "Three-month introductory offer; standard rate resumes later." }),
  offer("kindle-unlimited-amazon", "Kindle Unlimited 3-month Membership", "Amazon", "Streaming", 12, 30, "low", "NBC Select · 25 Nov 2026", SUB_SOURCE, "2026-11-25", "The reading subscription is marked as a low entry price.", { expires: "2026-12-31T23:59:59Z", condition: "Three-month promotional membership; renewal applies afterwards." }),
  offer("audible-monthly-amazon", "Audible Premium Plus, 3 months", "Amazon", "Streaming", 45, 75, "event", "NBC Select · 25 Nov 2026", SUB_SOURCE, "2026-11-25", "The audiobook subscription row names the three-month term.", { expires: "2026-12-31T23:59:59Z", condition: "Three-month promotional term; renewal price is shown at signup." })
];
