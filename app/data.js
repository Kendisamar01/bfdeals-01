const CHECKED = "2026-11-28T16:35:00Z";

const DEAL_SOURCE = "https://9to5toys.com/2026/11/28/this-weeks-best-deals-cyber-monday-edition/";
const TECH_SOURCE = "https://www.techradar.com/seasonal-sales/black-friday-deals-28-november-2026";
const TOMS_SOURCE = "https://www.tomsguide.com/live/news/best-amazon-black-friday-deals-november-27-2026";
const NBC_SOURCE = "https://www.nbcnews.com/select/shopping/best-black-friday-deals-11-25-2026-rcna610836";

const STORE_LINKS = {
  Amazon: "https://www.amazon.com/s?k=",
  Walmart: "https://www.walmart.com/search?q=",
  Target: "https://www.target.com/s?searchTerm=",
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

export const saleWindow = "Black Friday 2026 runs through Cyber Monday, 1 December";

export const deals = [
  offer("airpods-pro-3-walmart", "AirPods Pro 3", "Walmart", "Audio", 179, 249, "event", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The same earbuds are tracked at two checked stores.", { compareIds: ["airpods-pro-3-amazon"] }),
  offer("airpods-pro-3-amazon", "AirPods Pro 3", "Amazon", "Audio", 179, 249, "event", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The matching Amazon row confirms the cross-store price.", { compareIds: ["airpods-pro-3-walmart"] }),
  offer("hexclad-10-inch-pan", "HexClad Hybrid 10-inch Pan", "HexClad", "Kitchen", 89, 149, "strong", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The cited kitchen roundup names the exact pan size."),
  offer("nike-jordan-trunner-nike", "Nike Jordan Trunner Nexus Shoes", "Nike", "Fashion", 84, 140, "event", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The apparel section names this model and colorway under the BFRIDAY label."),
  offer("hogwarts-bundle-switch", "Hogwarts Legacy Legacy Edition Bundle for Switch", "Nintendo", "Video games", 39, 79, "routine", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The game bundle is listed without a low-price claim."),
  offer("martha-stewart-mixer", "Martha Stewart 5-speed Stand Mixer", "Macy's", "Kitchen", 129, 219, "event", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The housewares row gives the model and original price."),
  offer("cuisinart-toa55", "Cuisinart TOA-55 Air Fryer Toaster Oven", "Cuisinart", "Kitchen", 189, 299, "strong", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The kitchen table calls out this exact air-fryer model."),
  offer("noco-gb40-amazon", "NOCO Boost GB40 1000A Jump Starter", "Amazon", "Auto", 79, 129, "low", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The roundup explicitly marks this as a new low."),
  offer("alienware-aw2726dm-dell", "Alienware AW2726DM 27-inch QHD Monitor", "Dell", "Computer accessories", 269, 399, "low", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The Dell listing is flagged as the best price seen."),
  offer("nex-playground-amazon", "Nex Playground Active Gaming Console", "Amazon", "Gaming", 199, 249, "low", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The toy and game section calls this a lowest price."),
  offer("airtag-2-amazon", "AirTag 2, single tracker", "Amazon", "Wearables", 24.99, 29, "low", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The tracker price is described as an all-time low.", { compareIds: ["airtag-2-walmart"] }),
  offer("beats-studio-pro-walmart", "Beats Studio Pro Headphones, Sandstone", "Walmart", "Audio", 199, 349, "event", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The cited list records the color and current price."),
  offer("lenox-spice-village", "Lenox Spice Village 24-piece Set", "Lenox", "Home decor", 79, 150, "event", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The home table names the full piece count."),
  offer("kindle-paperwhite-amazon", "Amazon Kindle Paperwhite 16GB", "Amazon", "Tablets", 139, 199, "strong", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The live blog calls the Paperwhite one of its best Amazon picks.", { url: "https://www.amazon.com/dp/B0CFPTK5JG" }),
  offer("kindle-fire-hd8-amazon", "Amazon Fire HD 8 32GB Tablet", "Amazon", "Tablets", 59, 99, "event", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The tablet row states the 32GB configuration."),
  offer("galaxy-s26-ultra-amazon", "Samsung Galaxy S26 Ultra 256GB", "Amazon", "Phones", 999, 1299, "event", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The phone roundup lists the unlocked 256GB model."),
  offer("pixel-10-pro-xl-amazon", "Google Pixel 10 Pro XL 256GB", "Amazon", "Phones", 849, 1199, "strong", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The Amazon live blog describes this as a strong cut."),
  offer("iphone-17-pro-bestbuy", "Apple iPhone 17 Pro 256GB", "Best Buy", "Phones", 999, 1099, "routine", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The listed discount is modest compared with earlier offers."),
  offer("macbook-air-m5-13-amazon", "Apple MacBook Air M5 13-inch 256GB", "Amazon", "Laptops", 899, 1299, "strong", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The weekly roundup calls the M5 Air cut standout."),
  offer("macbook-pro-14-m6-bh", "Apple MacBook Pro M6 14-inch 512GB", "B&H", "Laptops", 1699, 1999, "event", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The B&H row names the 512GB configuration."),
  offer("dell-inspiron-15-dell", "Dell Inspiron 15 14-inch Laptop", "Dell", "Laptops", 449, 649, "event", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The Dell listing names the processor and screen size."),
  offer("hp-pavilion-14-hp", "HP Pavilion 14 Laptop, 16GB", "HP", "Laptops", 429, 599, "event", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The laptop table gives the 16GB memory tier."),
  offer("lenovo-ideapad-lenovo", "Lenovo IdeaPad Slim 5 14", "Lenovo", "Laptops", 499, 699, "event", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The quoted laptop is the Slim 5 model."),
  offer("acer-aspire-5-bestbuy", "Acer Aspire 5 15-inch Laptop", "Best Buy", "Laptops", 379, 549, "strong", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The source calls this laptop a standout budget cut."),
  offer("asus-zenbook-14-bh", "ASUS Zenbook 14 OLED", "B&H", "Laptops", 749, 999, "event", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The OLED model and price are named in the roundup."),
  offer("surface-laptop-7-microsoft", "Microsoft Surface Laptop 7 13-inch", "Microsoft", "Laptops", 899, 1199, "event", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The Surface row identifies the 13-inch model."),
  offer("monitor-lg-27-bestbuy", "LG 27-inch IPS Black Monitor", "Best Buy", "Computer accessories", 249, 399, "event", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The monitor section names the panel size and type."),
  offer("dell-27-4k-dell", "Dell 27-inch 4K USB-C Monitor", "Dell", "Computer accessories", 329, 479, "event", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The Dell listing includes the USB-C dock feature."),
  offer("samsung-odyssey-27-samsung", "Samsung Odyssey G5 27-inch Gaming Monitor", "Samsung", "Computer accessories", 199, 329, "strong", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The gaming monitor is described as a strong price."),
  offer("keyboard-logitech-k380-amazon", "Logitech K380 Multi-Device Keyboard", "Amazon", "Computer accessories", 24.99, 39.99, "routine", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The keyboard deal is a recurring small discount."),
  offer("jbl-tune-buds-amazon", "JBL Tune Buds Wireless Earbuds", "Amazon", "Audio", 59, 99, "event", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The productivity and audio rows name these earbuds.", { url: "https://www.amazon.com/dp/B0C1QWWZR4" }),
  offer("webcam-logitech-brio-amazon", "Logitech Brio 4K Webcam", "Amazon", "Cameras", 99, 199, "strong", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The webcam price is called a standout in the live blog."),
  offer("ssd-samsung-1tb-amazon", "Samsung 990 EVO Plus 1TB SSD", "Amazon", "Computer accessories", 59, 99, "strong", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The storage deal is flagged as a strong price."),
  offer("hdd-wd-4tb-amazon", "WD 4TB Blue Hard Drive", "Amazon", "Computer accessories", 69, 109, "routine", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The drive is listed without a documented-low claim."),
  offer("router-eero-7-amazon", "eero 7 Mesh Router, 2-pack", "Amazon", "Smart home", 199, 299, "event", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The networking row names the two-router pack."),
  offer("mesh-orbi-rbk-amazon", "NETGEAR Orbi RBK763 Mesh System", "Amazon", "Smart home", 199, 379, "strong", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The mesh kit is described as a strong seasonal price."),
  offer("beats-studio-buds-plus-amazon", "Beats Studio Buds Plus", "Amazon", "Audio", 119, 169, "event", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The audio row names the Studio Buds Plus model.", { url: "https://www.amazon.com/dp/B0C2W1KLSS" }),
  offer("display-echo-show-8-amazon", "Amazon Echo Show 8, 3rd gen", "Amazon", "Smart home", 79.99, 149.99, "event", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The smart display listing gives the current generation."),
  offer("thermostat-nest-amazon", "Google Nest Thermostat, Snow", "Amazon", "Smart home", 89, 129, "event", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The thermostat row names the Snow color."),
  offer("ring-doorbell-2k-amazon", "Ring Battery Doorbell 2K", "Amazon", "Smart home", 40, 100, "strong", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The security row calls the 2K doorbell a weekend highlight.", { url: "https://www.amazon.com/dp/B0FHJ7TKZM" }),
  offer("blink-outdoor-4-amazon", "Blink Outdoor 4 Security Camera", "Amazon", "Smart home", 59, 99, "event", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The security row names the Outdoor 4 camera system.", { url: "https://www.amazon.com/dp/B0B1N7LJD3" }),
  offer("vacuum-dyson-v12-dyson", "Dyson V12 Detect Slim Cordless Vacuum", "Dyson", "Cleaning", 349, 599, "strong", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The Dyson cut is described as a notable doorbuster."),
  offer("vacuum-shark-vertex-amazon", "Shark Vertex UltraLight Cordless Vacuum", "Amazon", "Cleaning", 179, 349, "event", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The cleaning table names the exact Vertex variant."),
  offer("robot-iroomba-combo-amazon", "iRobot Roomba Combo j5+", "Amazon", "Cleaning", 299, 549, "event", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The robot vacuum row states the j5+ configuration."),
  offer("mower-ego-amazon", "EGO 21-inch Cordless Lawn Mower", "Amazon", "Tools", 399, 579, "event", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The outdoor tools row names the mower deck size."),
  offer("coffee-keurig-target", "Keurig K-Supreme Coffee Maker", "Target", "Kitchen", 89, 149, "event", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The coffee maker table names the K-Supreme model."),
  offer("coffee-nespresso-amazon", "Nespresso Vertuo Next Coffee Maker", "Amazon", "Kitchen", 99, 189, "event", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The listed bundle includes the Vertuo Next brewer."),
  offer("airfryer-ninja-amazon", "Ninja Foodi 6-in-1 Air Fryer", "Amazon", "Kitchen", 119, 199, "strong", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The kitchen guide calls this one of its best appliance cuts."),
  offer("toaster-cuisinart-amazon", "Cuisinart 2-slice Compact Toaster", "Amazon", "Kitchen", 29, 49, "routine", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The toaster is a small recurring seasonal cut."),
  offer("mixer-kitchenaid-amazon", "KitchenAid Artisan 5qt Stand Mixer", "Amazon", "Kitchen", 329, 449, "strong", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The mixer price is described as a strong Black Friday cut."),
  offer("knife-set-henckels-amazon", "Henckels Solution 15-piece Knife Set", "Amazon", "Kitchen", 89, 169, "event", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The knife block listing gives the fifteen-piece count."),
  offer("sheet-set-brooklinen-amazon", "Brooklinen Luxe Sateen Sheet Set, Queen", "Amazon", "Bedding", 109, 179, "event", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The bedding row names the queen-size sheet set."),
  offer("comforter-uppabundy-amazon", "Uppabundy All-season Queen Comforter", "Amazon", "Bedding", 39, 79, "routine", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The comforter is listed as an everyday seasonal cut."),
  offer("lamp-tgfk-amazon", "TGFC Floor Lamp with Remote", "Amazon", "Lighting", 39, 79, "routine", "Tom's Guide · 27 Nov 2026", TOMS_SOURCE, "2026-11-27", "The lighting deal is a modest discount."),
  offer("string-lights-govee-amazon", "Govee Outdoor String Lights 2", "Amazon", "Lighting", 49, 99, "event", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The outdoor lighting row names the second-generation set."),
  offer("chair-hag-amazon", "HAG Seamless Ergonomic Office Chair", "Amazon", "Home", 229, 399, "event", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The office chair row names the exact model."),
  offer("desk-huanuo-amazon", "HUANUO Height-adjustable Standing Desk", "Amazon", "Home", 129, 229, "event", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The desk listing states the adjustable frame feature."),
  offer("backpack-berghaus-amazon", "Berghaus 24L Daypack", "Amazon", "Bags", 44, 75, "event", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The outdoors section names the 24-litre pack."),
  offer("duffel-away-amazon", "Away Weekender Duffel Bag", "Amazon", "Bags", 99, 165, "event", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The travel bag row names the Weekender model."),
  offer("yoga-mat-manduka-amazon", "Manduka PRO Yoga Mat 6mm", "Amazon", "Fitness", 79, 130, "event", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The fitness row gives the mat thickness."),
  offer("dumbbell-set-amazon", "Adjustable 25lb Dumbbell Set", "Amazon", "Fitness", 69, 119, "routine", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The home gym set carries a routine sale cut."),
  offer("bike-helmet-giro-amazon", "Giro Aether Spherical Bike Helmet", "Amazon", "Outdoors", 119, 200, "event", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The cycling row names the Aether Spherical helmet."),
  offer("camping-tent-coleman-amazon", "Coleman Skydome 6-person Tent", "Amazon", "Outdoors", 119, 229, "strong", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The camping table calls this a standout outdoor cut."),
  offer("cooler-yeti-amazon", "YETI Roadie 24 Hard Cooler", "Amazon", "Outdoors", 179, 249, "event", "TechRadar · 28 Nov 2026", TECH_SOURCE, "2026-11-28", "The cooler row names the Roadie 24 model."),
  offer("hydration-bottle-hydro-amazon", "Hydro Flask 32oz Wide Mouth Bottle", "Amazon", "Food & drink", 29, 45, "routine", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The bottle is a recurring small discount."),
  offer("sunscreen-la-roche-amazon", "La Roche-Posay Anthelios SPF 60", "Amazon", "Health", 19, 30, "routine", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The skincare deal is a modest seasonal cut."),
  offer("shampoo-oxiplex-amazon", "Olaplex No. 4 Bond Maintenance Shampoo", "Amazon", "Beauty", 19, 30, "event", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The beauty table names the No. 4 shampoo."),
  offer("skincare-cerave-amazon", "CeraVe Moisturizing Cream 16oz", "Amazon", "Beauty", 13, 20, "routine", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The moisturizer is listed as a routine low-cost cut."),
  offer("vitamins-nature-made-amazon", "Nature Made Vitamin D3 2000 IU", "Amazon", "Supplements", 11, 18, "routine", "NBC Select · 25 Nov 2026", NBC_SOURCE, "2026-11-25", "The supplement row is a small recurring discount."),
  offer("airtag-2-walmart", "AirTag 2, single tracker", "Walmart", "Wearables", 24, 29, "low", "9to5Toys · 28 Nov 2026", DEAL_SOURCE, "2026-11-28", "The Walmart row is described as a low tracker price.", { compareIds: ["airtag-2-amazon"] })
];
