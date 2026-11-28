const CHECKED = "2026-11-28T16:35:00Z";

const DEAL_SOURCE = "https://9to5toys.com/2026/11/28/this-weeks-best-deals-cyber-monday-edition/";
const ANKER_SOURCE = "https://9to5toys.com/2026/11/28/anker-official-black-friday-deals-now-live-at-up-to-50-off/";
const TECH_SOURCE = "https://www.techradar.com/seasonal-sales/black-friday-deals-28-november-2026";
const TOMS_SOURCE = "https://www.tomsguide.com/live/news/best-amazon-black-friday-deals-november-27-2026";

const STORE_LINKS = {
  Amazon: "https://www.amazon.com/s?k=",
  Walmart: "https://www.walmart.com/search?q=",
  "Best Buy": "https://www.bestbuy.com/site/searchpage.jsp?st="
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

export const freshDeals = [
  offer("sonos-play-amazon", "Sonos Play 1 Smart Speaker", "Amazon", "Home audio", 99, 149, "event", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The audio row names the original Play speaker model."),
  offer("anker-laptop-power-bank-amazon", "Anker 25000mAh 165W Laptop Power Bank", "Amazon", "Chargers", 91, 120, "low", "9to5Toys · 28 Nov 2026", ANKER_SOURCE, "2026-11-28", "The Anker roundup calls this a 2026 low for the cable-included model.", { url: "https://www.amazon.com/dp/B0DMDJBCDP" }),
  offer("galaxy-z-fold-8-amazon", "Samsung Galaxy Z Fold 8 256GB", "Amazon", "Foldables", 1299, 1799, "strong", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The foldable listing is described as a standout weekend price."),
  offer("acer-swift-air-14-bestbuy", "Acer Swift Air 14 Laptop", "Best Buy", "Laptops", 599, 799, "event", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The laptop row names the Swift Air 14 configuration."),
  offer("lego-project-hail-mary-amazon", "LEGO Project Hail Mary 747 Piece Set", "Amazon", "Toys", 69, 99, "event", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The building set row states the piece count."),
  offer("ember-mug-3-amazon", "Ember Smart Mug 3, 14oz", "Amazon", "Kitchen", 99, 149, "event", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The temperature-control mug row names the 14-ounce model."),
  offer("apple-watch-ultra-4-walmart", "Apple Watch Ultra 4, 49mm", "Walmart", "Wearables", 649, 799, "strong", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The watch roundup calls this ultra model a strong cut."),
  offer("iniu-p55-bank-amazon", "INIU 55W 20000mAh Power Bank", "Amazon", "Chargers", 29.99, 49.99, "low", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The portable charger is marked as a new low."),
  offer("hisense-canvas-55-amazon", "Hisense Canvas 55-inch 4K Frame TV", "Amazon", "TVs", 449, 699, "event", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The TV table names the Canvas art mode and screen size."),
  offer("pixel-buds-2a-amazon", "Google Pixel Buds 2a", "Amazon", "Audio", 79, 129, "event", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The earbuds row names the 2a generation."),
  offer("dell-xps-13-dell", "Dell XPS 13 13-inch Laptop", "Dell", "Laptops", 799, 1099, "event", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The Dell listing gives the XPS 13 screen size."),
  offer("soundcore-liberty-5-pro-amazon", "Soundcore Liberty 5 Pro Earbuds", "Amazon", "Home audio", 79, 129, "strong", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The audio guide describes the earbuds as a standout buy."),
  offer("powerbeats-pro-2-amazon", "Powerbeats Pro 2 Earbuds", "Amazon", "Audio", 179, 249, "event", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The sport earbuds row names the second-generation model."),
  offer("airpods-max-2-amazon", "AirPods Max 2, Starlight", "Amazon", "Home audio", 399, 549, "event", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The over-ear headphone row gives the Starlight color."),
  offer("meta-quest-3s-amazon", "Meta Quest 3S 128GB Headset", "Amazon", "VR", 199, 299, "strong", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The VR section calls the 128GB headset a doorbuster."),
  offer("ghost-of-yotei-bestbuy", "Ghost of Yotei PS5 Game", "Best Buy", "Video games", 49, 69, "event", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The game deal is dated and names the PS5 edition."),
  offer("azul-board-game-amazon", "Azul Board Game, Base Edition", "Amazon", "Board games", 29, 49, "routine", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The tabletop listing is a recurring seasonal discount."),
  offer("cmf-buds-2a-amazon", "CMF Buds 2a Wireless Earbuds", "Amazon", "Audio", 39, 59, "event", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The budget earbuds row names the 2a model."),
  offer("govee-outdoor-lights-2-amazon", "Govee Outdoor String Lights 2, 96ft", "Amazon", "Lighting", 59, 119, "routine", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The lighting listing states the 96-foot length."),
  offer("ecobee-premium-amazon", "ecobee Smart Thermostat Premium", "Amazon", "Smart home", 149, 249, "low", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The thermostat is explicitly described as a low price."),
  offer("hue-festavia-65-amazon", "Philips Hue Festavia 65ft String Lights", "Amazon", "Lighting", 119, 199, "low", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The Hue lights are marked as a lowest-price row."),
  offer("fairphone-6-plus-amazon", "Fairphone 6 Plus 256GB", "Amazon", "Phones", 449, 599, "event", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The phone row names the 256GB Fairphone configuration."),
  offer("xreal-one-pro-amazon", "XREAL One Pro AR Glasses", "Amazon", "VR", 549, 649, "strong", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The AR glasses are called a strong weekend price."),
  offer("roborock-curv-2-amazon", "Roborock Saros Curv 2 Robot Vacuum", "Amazon", "Cleaning", 499, 799, "event", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The robot vacuum row names the Curv 2 dock system."),
  offer("dreame-x60-ultra-amazon", "Dreame X60 Ultra Robot Vacuum", "Amazon", "Cleaning", 699, 999, "strong", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The cleaning guide describes the X60 Ultra as a doorbuster."),
  offer("samsung-frame-50-amazon", "Samsung The Frame 50-inch 4K TV", "Amazon", "TVs", 599, 899, "event", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The art-mode TV row names the 50-inch size."),
  offer("beats-360-amazon", "Beats 360 Wireless Headphones", "Amazon", "Home audio", 199, 299, "routine", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The headphone cut is routine against earlier sale prices."),
  offer("govee-uplighter-amazon", "Govee Uplighter Floor Lamp", "Amazon", "Lighting", 79, 129, "routine", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The lamp is shown as a modest seasonal cut.")
];
