const CHECKED = "2026-11-28T16:35:00Z";

const ANKER_SOURCE = "https://9to5toys.com/2026/11/28/anker-official-black-friday-deals-now-live-at-up-to-50-off/";
const DEAL_SOURCE = "https://9to5toys.com/2026/11/28/this-weeks-best-deals-cyber-monday-edition/";
const NBC_WALMART = "https://www.nbcnews.com/select/shopping/walmart-black-friday-deals-2026-rcna611473";
const NBC_TARGET = "https://www.nbcnews.com/select/shopping/target-black-friday-deals-2026-rcna611469";
const NBC_KITCHEN = "https://www.nbcnews.com/select/shopping/black-friday-kitchen-deals-2026-rcna611448";

const STORE_LINKS = {
  Amazon: "https://www.amazon.com/s?k=",
  Walmart: "https://www.walmart.com/search?q=",
  Target: "https://www.target.com/s?searchTerm="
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

export const weekendDeals = [
  offer("anker-magstand-25w-qi22-amazon", "Anker MagStand 25W Qi2.2 Stand", "Amazon", "Chargers", 45, 65, "strong", "9to5Toys · 28 Nov 2026", ANKER_SOURCE, "2026-11-28", "The Anker roundup calls this magnetic stand a standout."),
  offer("anker-maggo-3in1-station-72-amazon", "Anker MagGo 3-in-1 Station, 72W", "Amazon", "Chargers", 72, 100, "low", "9to5Toys · 28 Nov 2026", ANKER_SOURCE, "2026-11-28", "The 72W station is marked as a documented low.", { compareIds: ["anker-maggo-3in1-foldable-66-amazon"] }),
  offer("anker-maggo-ufo-3in1-amazon", "Anker MagGo UFO 3-in-1 Charger", "Amazon", "Chargers", 59, 89, "event", "9to5Toys · 28 Nov 2026", ANKER_SOURCE, "2026-11-28", "The UFO charger row names its three charging positions."),
  offer("anker-nano-desk-clamp-strip-amazon", "Anker Nano Desk Clamp Power Strip", "Amazon", "Chargers", 39, 59, "event", "9to5Toys · 28 Nov 2026", ANKER_SOURCE, "2026-11-28", "The clamp strip listing names the desk-mount design."),
  offer("anker-prime-200w-station-amazon", "Anker Prime 200W Charging Station", "Amazon", "Chargers", 139, 199, "strong", "9to5Toys · 28 Nov 2026", ANKER_SOURCE, "2026-11-28", "The high-output station is described as a doorbuster."),
  offer("anker-maggo-2in1-stand-amazon", "Anker MagGo 2-in-1 Stand, 15W", "Amazon", "Chargers", 29, 45, "routine", "9to5Toys · 28 Nov 2026", ANKER_SOURCE, "2026-11-28", "The two-device stand is a routine seasonal cut."),
  offer("anker-maggo-3in1-foldable-66-amazon", "Anker MagGo 3-in-1 Foldable, 66W", "Amazon", "Chargers", 66, 99, "event", "9to5Toys · 28 Nov 2026", ANKER_SOURCE, "2026-11-28", "The foldable station is priced beside the fixed 72W dock.", { compareIds: ["anker-maggo-3in1-station-72-amazon"] }),
  offer("anker-zolo-20k-33-amazon", "Anker Zolo 20000mAh 33W Power Bank", "Amazon", "Chargers", 33, 55, "event", "9to5Toys · 28 Nov 2026", ANKER_SOURCE, "2026-11-28", "The Zolo power bank row names the 33W output."),
  offer("anker-nano-45w-10k-amazon", "Anker Nano 45W 10000mAh Power Bank", "Amazon", "Chargers", 39, 65, "low", "9to5Toys · 28 Nov 2026", ANKER_SOURCE, "2026-11-28", "The compact battery is marked as a new low."),
  offer("anker-nano-5k-builtin-amazon", "Anker Nano 5K with Built-in Cable", "Amazon", "Chargers", 22, 35, "strong", "9to5Toys · 28 Nov 2026", ANKER_SOURCE, "2026-11-28", "The cable-included model is called a strong price."),
  offer("anker-100w-laptop-smart-charger-amazon", "Anker 100W Laptop Smart Charger", "Amazon", "Chargers", 60, 100, "low", "9to5Toys · 28 Nov 2026", ANKER_SOURCE, "2026-11-28", "The laptop charger is explicitly marked as a low price."),
  offer("anker-nano-neo-45w-65w-amazon", "Anker Nano Neo 45W / 65W Charger", "Amazon", "Chargers", 35, 55, "event", "9to5Toys · 28 Nov 2026", ANKER_SOURCE, "2026-11-28", "The dual-output listing gives both charging rates."),
  offer("anker-nano-smart-display-45w-amazon", "Anker Nano Smart Display Charger 45W", "Amazon", "Chargers", 45, 70, "strong", "9to5Toys · 28 Nov 2026", ANKER_SOURCE, "2026-11-28", "The display charger is described as a standout weekend price.", { compareIds: ["anker-nano-70w-3port-amazon"] }),
  offer("anker-prime-100w-3port-amazon", "Anker Prime 100W 3-port Charger", "Amazon", "Chargers", 79, 120, "event", "9to5Toys · 28 Nov 2026", ANKER_SOURCE, "2026-11-28", "The three-port charger is listed with its total output.", { compareIds: ["anker-140w-4port-amazon"] }),
  offer("anker-140w-4port-amazon", "Anker 140W 4-port Charger", "Amazon", "Chargers", 90, 130, "strong", "9to5Toys · 28 Nov 2026", ANKER_SOURCE, "2026-11-28", "The four-port model is called a strong desktop-charger price.", { compareIds: ["anker-prime-100w-3port-amazon"] }),
  offer("anker-nano-70w-3port-amazon", "Anker Nano 70W 3-port Charger", "Amazon", "Chargers", 39, 65, "event", "9to5Toys · 28 Nov 2026", ANKER_SOURCE, "2026-11-28", "The compact three-port charger is included as a comparison.", { compareIds: ["anker-nano-smart-display-45w-amazon"] }),
  offer("anker-20w-usb-c-amazon", "Anker 20W USB-C Charger", "Amazon", "Chargers", 13, 22, "routine", "9to5Toys · 28 Nov 2026", ANKER_SOURCE, "2026-11-28", "The small wall charger is a recurring low-cost cut."),
  offer("anker-prime-160w-3port-amazon", "Anker Prime 160W 3-port Charger", "Amazon", "Chargers", 119, 170, "event", "9to5Toys · 28 Nov 2026", ANKER_SOURCE, "2026-11-28", "The high-wall charger row names the 160W output."),
  offer("anker-10in1-smart-hub-amazon", "Anker 10-in-1 Smart USB Hub", "Amazon", "Chargers", 69, 110, "low", "9to5Toys · 28 Nov 2026", ANKER_SOURCE, "2026-11-28", "The smart hub is flagged as a documented low price."),
  offer("anker-4in1-usb-hub-amazon", "Anker 4-in-1 USB-C Hub", "Amazon", "Computer accessories", 25, 40, "routine", "9to5Toys · 28 Nov 2026", ANKER_SOURCE, "2026-11-28", "The compact hub is a routine seasonal discount."),
  offer("walmart-hisense-h5r1-65", "Hisense H5R1 65-inch 4K Fire TV", "Walmart", "Home theater", 298, 449, "event", "NBC Select · 27 Nov 2026", NBC_WALMART, "2026-11-27", "The Walmart TV row names the 65-inch Fire TV model."),
  offer("walmart-acer-chromebook-514", "Acer Chromebook 514, 14-inch", "Walmart", "Laptops", 179, 299, "strong", "NBC Select · 27 Nov 2026", NBC_WALMART, "2026-11-27", "The Chromebook is described as a standout budget pick."),
  offer("target-dyson-v9-motorbar", "Dyson V9 Motorbar Cordless Vacuum", "Target", "Cleaning", 249, 399, "event", "NBC Select · 28 Nov 2026", NBC_TARGET, "2026-11-28", "The Target home row names the V9 Motorbar model."),
  offer("surlatable-staub-7qt", "Staub 7-quart Round Dutch Oven", "Sur La Table", "Kitchen", 199, 349, "low", "NBC Select · 25 Nov 2026", NBC_KITCHEN, "2026-11-25", "The cookware guide explicitly calls this a low price."),
  offer("hexclad-level-up-bundle", "HexClad Level Up Cookware Bundle", "HexClad", "Kitchen", 299, 499, "event", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The bundled pans are named with their piece count."),
  offer("brooklinen-luxe-sateen-set", "Brooklinen Luxe Sateen Sheet Set, King", "Brooklinen", "Bedding", 139, 219, "routine", "NBC Select · 25 Nov 2026", NBC_KITCHEN, "2026-11-25", "The king sheet set is a modest seasonal cut."),
  offer("pottery-barn-gingerbread-train", "Pottery Barn Gingerbread Train Set", "Pottery Barn", "Home decor", 49, 89, "event", "NBC Select · 25 Nov 2026", NBC_KITCHEN, "2026-11-25", "The seasonal decor row names the gingerbread train."),
  offer("macys-ralph-lauren-towel-set", "Ralph Lauren 6-piece Towel Set", "Macy's", "Home", 39, 80, "routine", "NBC Select · 25 Nov 2026", NBC_KITCHEN, "2026-11-25", "The towel set is listed as a routine home cut."),
  offer("walmart-carote-27pc", "CAROTE 27-piece Cookware Set", "Walmart", "Kitchen", 89, 159, "event", "NBC Select · 27 Nov 2026", NBC_WALMART, "2026-11-27", "The Walmart cookware row states the piece count."),
  offer("walmart-shark-navigator-nv360", "Shark Navigator NV360 Upright Vacuum", "Walmart", "Cleaning", 119, 199, "event", "NBC Select · 27 Nov 2026", NBC_WALMART, "2026-11-27", "The upright vacuum row names the NV360 model."),
  offer("walmart-beranmey-slippers", "Beranmey Fuzzy Slippers", "Walmart", "Footwear", 12, 25, "routine", "NBC Select · 27 Nov 2026", NBC_WALMART, "2026-11-27", "The slipper deal is a small recurring discount."),
  offer("walmart-magnetic-tiles", "Magnetic Tiles 100-piece Building Set", "Walmart", "Toys", 29, 59, "event", "NBC Select · 27 Nov 2026", NBC_WALMART, "2026-11-27", "The building-tile set is listed as a seasonal event price.")
];

export const weekendFixes = {
  "anker-maggo-2-pro-10k-amazon": { verdict: "low", sourceUrl: ANKER_SOURCE, checked: CHECKED },
  "anker-laptop-power-bank-amazon": { verdict: "low", sourceUrl: ANKER_SOURCE, url: "https://www.amazon.com/dp/B0DMDJBCDP", checked: CHECKED },
  "anker-universal-charger-amazon": { verdict: "low", sourceUrl: ANKER_SOURCE, url: "https://www.amazon.com/dp/B0CXMJ97X", checked: CHECKED },
  "anker-prime-qi2-foldable-amazon": { verdict: "low", sourceUrl: ANKER_SOURCE, checked: CHECKED }
};
