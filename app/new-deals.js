const CHECKED = "2026-11-28T16:35:00Z";

const DEAL_SOURCE = "https://9to5toys.com/2026/11/28/this-weeks-best-deals-cyber-monday-edition/";
const TECH_SOURCE = "https://www.techradar.com/seasonal-sales/black-friday-deals-28-november-2026";
const TOMS_SOURCE = "https://www.tomsguide.com/live/news/best-amazon-black-friday-deals-november-27-2026";
const NBC_SOURCE = "https://www.nbcnews.com/select/shopping/best-black-friday-deals-11-25-2026-rcna610836";
const SUB_SOURCE = "https://www.nbcnews.com/select/shopping/black-friday-subscription-deals-2026-rcna610969";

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

export const newDeals = [
  offer("disney-hulu-bundle-hulu", "Disney+ and Hulu Duo Basic Bundle", "Hulu", "Streaming", 10, 20, "event", "NBC Select · 25 Nov 2026", SUB_SOURCE, "2026-11-25", "The bundle row names the Duo Basic ad-supported tier.", { expires: "2026-12-31T23:59:59Z", condition: "Bundle price shown for new eligible subscribers; renewal details apply." }),
  offer("apple-tv-6month-amazon", "Apple TV+ 6-month Gift Subscription", "Amazon", "Streaming", 34, 71, "event", "NBC Select · 25 Nov 2026", SUB_SOURCE, "2026-11-25", "The subscription row is for a six-month gift term.", { expires: "2026-12-31T23:59:59Z", condition: "Six-month gift card; redeem before the published deadline." }),
  offer("sonos-beam-2-amazon", "Sonos Beam Gen 2 Soundbar", "Amazon", "Home audio", 299, 449, "event", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The home audio table names the second-generation Beam."),
  offer("pixel-11-pro-amazon", "Google Pixel 11 Pro 128GB", "Amazon", "Phones", 799, 1099, "strong", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The live blog calls the Pixel 11 Pro a standout phone cut."),
  offer("logitech-g-pro-x2-amazon", "Logitech G PRO X2 Superlight Mouse", "Amazon", "Computer accessories", 99, 149, "event", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The gaming peripherals row names the Superlight model."),
  offer("nintendo-eshop-200-costco", "Nintendo eShop $200 Gift Card", "Costco", "Video games", 179, 200, "routine", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The gift card offer is a small recurring discount."),
  offer("alexa-photo-frame-amazon", "Amazon Echo Show Photo Frame 10-inch", "Amazon", "Smart home", 89, 139, "event", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The smart display row names the ten-inch frame."),
  offer("switchbot-fan-amazon", "SwitchBot Air Circulator Fan", "Amazon", "Home", 69, 99, "event", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The home row lists the circulating fan model."),
  offer("jbl-go-4-amazon", "JBL Go 4 Portable Speaker", "Amazon", "Home audio", 39, 59, "strong", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The speaker is described as a strong budget pick."),
  offer("pixel-10a-amazon", "Google Pixel 10a 128GB", "Amazon", "Phones", 349, 499, "event", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The midrange phone row names the 128GB model."),
  offer("fractal-scape-amazon", "Fractal Scape Printed Wall Art", "Amazon", "Home decor", 49, 79, "event", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The home decor row names the print series."),
  offer("vantage-cardhaus", "Vantage Trading Card Storage Box", "Cardhaus", "Collectibles", 29, 49, "routine", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The hobby listing is a modest seasonal cut."),
  offer("saros-playstation", "Saros PS5 Game Preorder", "PlayStation", "Video games", 59, 79, "event", "TechRadar · 28 Nov 2026", "https://www.techradar.com/live/news/black-friday-ps5-deals-live-2026-nov-28", "2026-11-28", "The PS5 live page records the preorder price."),
  offer("pokopia-amazon", "Pokopia Nintendo Switch 2 Game", "Amazon", "Video games", 49, 69, "event", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The game row names the Switch 2 edition."),
  offer("lego-mandalorian-n1-amazon", "LEGO The Mandalorian N-1 Starfighter Set", "Amazon", "Toys", 59, 99, "low", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The building set is flagged as a documented low."),
  offer("birdfy-feeder-metal-2-amazon", "Birdfy Metal Smart Bird Feeder 2", "Amazon", "Outdoors", 119, 199, "event", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The outdoor gadget row names the metal feeder."),
  offer("sharge-icemag-3-amazon", "Sharge ICEMAG 3 Magnetic Power Bank", "Amazon", "Chargers", 49, 79, "low", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The magnetic charger is described as a new low."),
  offer("moft-tripod-wallet-amazon", "MOFT Tripod Wallet Phone Stand", "Amazon", "Phone accessories", 29, 49, "routine", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The phone stand is listed as a routine cut."),
  offer("elegoo-centauri-2-elegoo", "ELEGOO Centauri Carbon 2 3D Printer", "Elegoo", "3D printing", 249, 349, "event", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The 3D printer row names the Centauri Carbon 2 model."),
  offer("hoto-screwdriver-kit-amazon", "HOTO 24-bit Screwdriver Kit", "Amazon", "Tools", 29, 49, "low", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The tool kit is marked as a lowest-price offer."),
  offer("the90-gem-the90", "The90 Lab-grown Gemstone Pendant", "The90", "Jewelry", 79, 199, "strong", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The jewelry row calls the pendant a standout price."),
  offer("reolink-doorbell-poe-amazon", "Reolink PoE Video Doorbell", "Amazon", "Smart home", 79, 129, "low", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The wired doorbell is marked as a low price."),
  offer("airfly-se-amazon", "AirFly SE Bluetooth Audio Transmitter", "Amazon", "Phone accessories", 39, 59, "event", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The travel audio adapter row names the SE model."),
  offer("eve-energy-plug-amazon", "Eve Energy Smart Plug, 2-pack", "Amazon", "Smart home", 29, 49, "routine", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The smart plug pair is a recurring small discount."),
  offer("echo-time-amazon", "Amazon Echo Show 5 Kids Clock", "Amazon", "Smart home", 59, 89, "low", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The kids clock display is called a new low."),
  offer("govee-lamp-pro-jbl-amazon", "Govee Lamp Pro JBL Edition", "Amazon", "Lighting", 89, 149, "strong", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The lighting guide describes this lamp as a doorbuster."),
  offer("control-resonant-playstation", "Control Resonant PS5 Game Preorder", "PlayStation", "Video games", 59, 79, "event", "TechRadar · 28 Nov 2026", "https://www.techradar.com/live/news/black-friday-ps5-deals-live-2026-nov-28", "2026-11-28", "The PS5 live page lists the Resonant preorder."),
  offer("donkey-kong-bananza-amazon", "Donkey Kong Bananza for Switch 2", "Amazon", "Video games", 49, 69, "strong", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The game is called a standout Switch 2 price."),
  offer("birdbuddy-pro-solar-amazon", "BirdBuddy Pro Solar Smart Feeder", "Amazon", "Outdoors", 179, 249, "event", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The smart feeder row names the solar Pro model.")
];
