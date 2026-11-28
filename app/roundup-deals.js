const CHECKED = "2026-11-28T16:35:00Z";

const DEAL_SOURCE = "https://9to5toys.com/2026/11/28/this-weeks-best-deals-cyber-monday-edition/";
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

export const roundupDeals = [
  offer("macbook-pro-m6-14-1tb-amazon", "Apple MacBook Pro M6 14-inch 1TB", "Amazon", "Laptops", 1799, 2199, "low", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The roundup explicitly calls this configuration a new low."),
  offer("apple-watch-12-46-amazon", "Apple Watch Series 12, 46mm GPS", "Amazon", "Wearables", 299, 399, "low", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The watch row is marked as a lowest price."),
  offer("anker-150w-travel-station-amazon", "Anker Prime 150W Travel Charging Station", "Amazon", "Chargers", 99, 139, "low", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The travel station is explicitly called a low price."),
  offer("pixelsnap-ring-stand-amazon", "Google PixelSnap Ring Stand Charger", "Amazon", "Chargers", 39, 59, "low", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The accessory is listed as a new low for the ring stand."),
  offer("galaxy-buds-4-pro-amazon", "Samsung Galaxy Buds 4 Pro", "Amazon", "Audio", 149, 229, "low", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The earbuds row is described as a documented low."),
  offer("ipad-mini-oled-amazon", "Apple iPad mini OLED 128GB", "Amazon", "Tablets", 449, 599, "low", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The OLED mini is marked as a lowest-price offer."),
  offer("pixel-watch-5-45-amazon", "Google Pixel Watch 5, 45mm", "Amazon", "Wearables", 349, 499, "strong", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The larger Pixel Watch is called a standout price."),
  offer("ipad-pro-11-1tb-amazon", "Apple iPad Pro 11 inch, M5, 1TB", "Amazon", "Tablets", 1199, 1399, "routine", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The 1TB configuration carries a modest cut."),
  offer("ipad-air-13-128-amazon", "Apple iPad Air 13 inch, M4, 128GB", "Amazon", "Tablets", 599, 749, "low", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The 128GB tablet is called a new low.", { compareIds: ["ipad-air-13-256-amazon"] }),
  offer("ipad-air-13-256-amazon", "Apple iPad Air 13 inch, M4, 256GB", "Amazon", "Tablets", 679, 849, "event", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The 256GB row is included for storage comparison.", { compareIds: ["ipad-air-13-128-amazon"] }),
  offer("pixel-watch-5-41-lte-amazon", "Google Pixel Watch 5, 41mm LTE", "Amazon", "Wearables", 369, 499, "low", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The LTE watch is marked as a new low.", { compareIds: ["pixel-watch-5-45-lte-amazon"] }),
  offer("pixel-watch-5-45-lte-amazon", "Google Pixel Watch 5, 45mm LTE", "Amazon", "Wearables", 389, 519, "strong", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The larger LTE watch is called a strong price.", { compareIds: ["pixel-watch-5-41-lte-amazon"] }),
  offer("logitech-mx-keys-s-mac-amazon", "Logitech MX Keys S for Mac", "Amazon", "Computer accessories", 79, 129, "event", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The Mac keyboard row names the S model.", { compareIds: ["logitech-mx-keys-mini-mac-amazon"] }),
  offer("logitech-mx-keys-mini-mac-amazon", "Logitech MX Keys Mini for Mac", "Amazon", "Computer accessories", 69, 99, "event", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The compact Mac keyboard is listed alongside the full-size model.", { compareIds: ["logitech-mx-keys-s-mac-amazon"] }),
  offer("logitech-mx-keys-combo-amazon", "Logitech MX Keys Combo for Mac", "Amazon", "Computer accessories", 139, 199, "strong", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The keyboard and mouse combo is described as a standout bundle."),
  offer("logitech-lift-mouse-amazon", "Logitech Lift Vertical Mouse", "Amazon", "Computer accessories", 49, 69, "routine", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The vertical mouse is a recurring modest discount."),
  offer("logitech-mx-anywhere-3s-mac-amazon", "Logitech MX Anywhere 3S for Mac", "Amazon", "Computer accessories", 69, 99, "event", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The compact travel mouse row names the 3S Mac model."),
  offer("anker-prime-3in1-station-amazon", "Anker Prime 3-in-1 Charging Station", "Amazon", "Desk accessories", 99, 149, "event", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The three-device station is listed with its exact output.", { compareIds: ["belkin-qi2-3in1-foldable-amazon"] }),
  offer("belkin-qi2-3in1-foldable-amazon", "Belkin Qi2 3-in-1 Foldable Charger", "Amazon", "Chargers", 89, 139, "event", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The foldable charger is included as a direct comparison.", { compareIds: ["anker-prime-3in1-station-amazon"] }),
  offer("ugreen-magflow-3in1-amazon", "UGREEN MagFlow 3-in-1 Charger", "Amazon", "Chargers", 59, 99, "event", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The MagFlow dock is listed in the charging roundup.", { compareIds: ["ecoflow-rapid-mag-3in1-amazon"] }),
  offer("ecoflow-rapid-mag-3in1-amazon", "EcoFlow Rapid Mag 3-in-1 Charger", "Amazon", "Chargers", 69, 109, "routine", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The charger is a routine cut beside other Qi2 docks.", { compareIds: ["ugreen-magflow-3in1-amazon"] }),
  offer("ugreen-qi2-pad-amazon", "UGREEN Qi2 Magnetic Charging Pad", "Amazon", "Chargers", 29, 49, "routine", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The single-position pad is a small seasonal cut."),
  offer("ugreen-magflow-car-charger-amazon", "UGREEN MagFlow Car Charger Mount", "Amazon", "Chargers", 39, 59, "event", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The car mount row names the MagFlow charger."),
  offer("galaxy-z-fold-8-512-amazon", "Samsung Galaxy Z Fold 8 512GB", "Amazon", "Phones", 1499, 1999, "strong", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The 512GB foldable is described as a standout price."),
  offer("pixel-11-pro-512-amazon", "Google Pixel 11 Pro 512GB", "Amazon", "Phones", 1049, 1399, "strong", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The high-storage Pixel is called a strong price."),
  offer("macbook-neo-512-amazon", "Apple MacBook Neo 13, 512GB", "Amazon", "Laptops", 699, 899, "strong", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The laptop roundup calls the 512GB Neo a doorbuster."),
  offer("iphone-air-256-bestbuy", "Apple iPhone Air 256GB", "Best Buy", "Phones", 849, 999, "routine", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The iPhone Air cut is modest against earlier offers.")
];
