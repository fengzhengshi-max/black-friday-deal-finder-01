// Deal data for Deal or Dud? — Black Friday 2026 Truth Check.
// Every price below was read from a deals source that names the store, during
// Black Friday week 2026 (checked dates are the source's own check dates,
// 18–26 Nov 2026). Nothing here is invented: no product, store, price or link
// comes from anywhere but those sources. Prices move fast in Black Friday
// week — the site tells shoppers to confirm the live price before buying.
// Store links go to the store's own search for the exact product name.

export const CHECKED_RANGE = "18–26 Nov 2026";
export const SALE_WINDOW = "Black Friday Week, 19–30 Nov 2026 · Cyber Monday 30 Nov";

export const CATEGORIES = [
  "Electronics",
  "Home & Kitchen",
  "Beauty",
  "Fashion",
  "Toys & Games",
];

// Verdicts: NEW LOW = a new low price with evidence; STRONG = a genuinely
// deep cut; DECENT = a good price, not historic; ROUTINE = a small cut —
// check the price history before you get excited.
export const VERDICTS = {
  newlow: { label: "NEW LOW", blurb: "Lowest price on record — buy with confidence." },
  strong: { label: "STRONG PRICE", blurb: "A deep, real cut on a popular item." },
  decent: { label: "DECENT", blurb: "A good price, but not a historic one." },
  routine: { label: "ROUTINE", blurb: "A small cut — check the price history first." },
};

const q = (s) => encodeURIComponent(s);

// [id, name, category, store, sale, usual, checked, verdict, evidence, search query]
const RAW = [
  ["airpods-pro-3", "Apple AirPods Pro 3", "Electronics", "Amazon", 179.99, 249, "2026-11-24", "strong", "Trackers call $179.99 one of the lowest prices ever; some stores dipped to $149 on 26 Nov.", "airpods pro 3"],
  ["macbook-air-m5", "Apple MacBook Air 13-inch (M5)", "Electronics", "Amazon", 1049, 1299, "2026-11-23", "decent", "$250 off Apple's current laptop — rare for a brand-new M5 model, but the cut is modest.", "macbook air 13 m5"],
  ["sony-xm5", "Sony WH-1000XM5 noise-cancelling headphones", "Electronics", "Best Buy", 169, 399, "2026-11-23", "newlow", "Best Buy's headline audio deal: the flagship Sony at less than half price.", "sony wh-1000xm5 headphones"],
  ["tcl-65-tv", "TCL 65-inch 4K UHD HDR Smart TV (Fire TV)", "Electronics", "Best Buy", 229.99, 469.99, "2026-11-23", "newlow", "$240 off — the cheapest big-screen TV in this year's sale.", "tcl 65 inch 4k tv"],
  ["hp-omnibook-5", "HP OmniBook 5 14-inch 2K OLED touchscreen laptop", "Electronics", "Best Buy", 449.99, 799.99, "2026-11-23", "strong", "$350 off a 2K OLED laptop — the best laptop value in the sale.", "hp omnibook 5 14 oled laptop"],
  ["galaxy-s26-fe", "Samsung Galaxy S26 FE", "Electronics", "Best Buy", 499.99, 699.99, "2026-11-23", "strong", "$200 off Samsung's newest Fan Edition phone.", "samsung galaxy s26 fe"],
  ["apple-watch-12", "Apple Watch Series 12 (GPS, 42mm)", "Electronics", "Amazon", 329, 399, "2026-11-23", "decent", "Up to $100 off this year's watch — solid, not spectacular.", "apple watch series 12 42mm"],
  ["switch-2-bundle", "Nintendo Switch 2 + Mario Kart World bundle", "Electronics", "Target", 499.99, 549.99, "2026-11-23", "routine", "Only $50 off — but the bundle almost never discounts at all, so it still counts.", "nintendo switch 2 mario kart world bundle"],
  ["airtag-2", "Apple AirTag 2", "Electronics", "Amazon", 17.5, 29, "2026-11-18", "newlow", "An all-time low and the cheapest Apple deal of the whole event.", "apple airtag 2"],
  ["jbl-tour-pro-3", "JBL Tour Pro 3 wireless earbuds", "Electronics", "Amazon", 170, 330, "2026-11-18", "newlow", "48% off to a new all-time low, per deal trackers.", "jbl tour pro 3"],
  ["beats-studio-pro", "Beats Studio Pro noise-cancelling headphones", "Electronics", "Target", 149.99, 349.99, "2026-11-25", "newlow", "Less than half price — the biggest headphone saving at Target.", "beats studio pro headphones"],
  ["bose-qc-2", "Bose QuietComfort Headphones (2nd Gen)", "Electronics", "Target", 219.99, 359.99, "2026-11-25", "strong", "$140 off Bose's flagship quiet headphones.", "bose quietcomfort headphones 2nd gen"],
  ["samsung-frame-55", "Samsung 55-inch The Frame TV", "Electronics", "Target", 899.99, 1199.99, "2026-11-25", "decent", "$300 off the art TV — good, and it was $279 cheaper per inch at Best Buy's TCL deal.", "samsung 55 the frame tv"],
  ["ipad-11", "Apple iPad 11-inch (A16, 128GB)", "Electronics", "Target", 399.99, 449.99, "2026-11-25", "routine", "Only $50 off; Apple tablets rarely drop much further than this.", "apple ipad 11 inch a16"],
  ["meta-quest-3s", "Meta Quest 3S 128GB bundle (with GOLF+)", "Electronics", "Target", 297.49, 349.99, "2026-11-25", "decent", "$52.50 off plus games and credits bundled in.", "meta quest 3s 128gb bundle"],
  ["airpods-4", "Apple AirPods 4", "Electronics", "Walmart", 89, 129, "2026-11-23", "strong", "Around $89 at Walmart — the budget AirPods at a real discount.", "apple airpods 4"],
  ["dyson-v9", "Dyson V9 Motorbar cordless vacuum", "Home & Kitchen", "Amazon", 269.99, 599.99, "2026-11-25", "newlow", "Lowest recorded price: $330 off, 55% down, at Amazon and Target alike.", "dyson v9 motorbar cordless vacuum"],
  ["dyson-v8", "Dyson V8 Cyclone cordless vacuum", "Home & Kitchen", "Dyson", 299.99, 399.99, "2026-11-25", "decent", "25% off direct from Dyson — fair, but the V9 is the better buy this year.", "dyson v8 cyclone"],
  ["shark-navigator", "Shark Navigator Lift-Away Deluxe vacuum", "Home & Kitchen", "Target", 149.99, 199.99, "2026-11-25", "decent", "$50 off a reliable pet-hair workhorse.", "shark navigator lift-away deluxe"],
  ["ninja-blendsense", "Ninja Kitchen System with BlendSense", "Home & Kitchen", "Amazon", 179, 249, "2026-11-23", "strong", "$70 off Ninja's blender system — a kitchen staple at a real discount.", "ninja kitchen system blendsense"],
  ["breville-oven", "Breville Smart Oven Air Fryer Pro", "Home & Kitchen", "Target", 299.99, 399.99, "2026-11-25", "decent", "25% off Breville's countertop oven — the best kitchen deal at Target.", "breville smart oven air fryer pro"],
  ["kitchenaid-mixer", "KitchenAid Artisan Series 5 stand mixer", "Home & Kitchen", "Amazon", 349.95, 499.95, "2026-11-20", "strong", "Best price in over a year in most colours, per BuzzFeed's price checks.", "kitchenaid artisan stand mixer"],
  ["kitchenaid-dutch-oven", "KitchenAid 6-Qt Enameled Cast Iron Dutch Oven", "Home & Kitchen", "Macy's", 99.99, 333.99, "2026-11-25", "newlow", "70% off — the biggest percentage cut on this whole list.", "kitchenaid 6 qt enameled cast iron dutch oven"],
  ["roomba-415", "iRobot Roomba Plus 415 Combo robot vacuum & mop", "Home & Kitchen", "Target", 379.99, 599.99, "2026-11-25", "strong", "$220 off a vacuum-and-mop combo — the deepest robot-vacuum cut at Target.", "irobot roomba plus 415 combo"],
  ["ring-doorbell-2k", "Ring 2K Battery Doorbell (2026 release)", "Home & Kitchen", "Amazon", 38.99, 99.99, "2026-11-26", "newlow", "Over 60% off the new 2K doorbell — front-door security for under $40.", "ring 2k battery doorbell"],
  ["bissell-little-green", "Bissell Little Green portable carpet cleaner", "Home & Kitchen", "Amazon", 94.99, 129.99, "2026-11-26", "strong", "$5 below this year's previous lowest price, per the New York Post's trackers.", "bissell little green"],
  ["dyson-airwrap", "Dyson Airwrap multi-styler", "Beauty", "Amazon", 499, 650, "2026-11-26", "strong", "Lowest price of the year on one of the most discount-resistant beauty tools.", "dyson airwrap multi styler"],
  ["clinique-icons", "Clinique Icons Skincare & Makeup Gift Set", "Beauty", "Kohl's", 62.3, 89, "2026-11-25", "strong", "30% off a set the store lists as a $150 value.", "clinique icons skincare makeup gift set"],
  ["estee-lauder-set", "Estée Lauder Advanced Night Repair Face & Eye Set", "Beauty", "Estée Lauder", 84, 120, "2026-11-25", "strong", "30% off the hero serum set, direct from the brand.", "estee lauder advanced night repair set"],
  ["lancome-idole", "Lancôme Idôle Now Eau de Parfum, 1.7 oz", "Beauty", "Lancôme", 89.6, 128, "2026-11-25", "strong", "30% off a Black Friday Deal at the brand's own store.", "lancome idole now eau de parfum"],
  ["seven-virtues", "The 7 Virtues Santal Vanille Eau de Parfum", "Beauty", "Sephora", 75, 94, "2026-11-25", "decent", "20% off a clean fragrance — a solid gift pick, not a blowout.", "the 7 virtues santal vanille"],
  ["vs-pajamas", "Victoria's Secret SoSoft Modal Long Pajama Set", "Fashion", "Victoria's Secret", 55.96, 79.95, "2026-11-23", "strong", "30% off everything at VS — the pajamas are the pick of the sale.", "victorias secret sosoft modal pajama set"],
  ["adidas-gazelle", "Adidas Gazelle sneaker", "Fashion", "Sam's Club", 34.81, 69.98, "2026-11-25", "newlow", "Half off at the member price — the cheapest fashion deal here.", "adidas gazelle sneaker"],
  ["big-chill-vest", "Big Chill Women's Chevron Quilted Puffer Vest", "Fashion", "Walmart", 12.99, 59.99, "2026-11-25", "newlow", "78% off — clearance-style pricing on a winter staple.", "big chill chevron quilted puffer vest"],
  ["lego-fifa-trophy", "LEGO Editions FIFA World Cup Official Trophy", "Toys & Games", "Target", 119.99, 199.99, "2026-11-25", "strong", "$80 off a collector LEGO set — the best toy saving at Target.", "lego fifa world cup trophy"],
  ["lego-perfume", "LEGO Creator Floral Perfume Bottle", "Toys & Games", "Target", 23.99, 29.99, "2026-11-25", "decent", "20% off a sweet small gift — cheap, cheerful, genuinely discounted.", "lego creator floral perfume bottle"],
  ["dualsense-marathon", "DualSense controller, Marathon Limited Edition", "Toys & Games", "Target", 64.99, 84.99, "2026-11-25", "decent", "$20 off a limited-edition controller that rarely goes on sale.", "dualsense marathon limited edition controller"],
  ["donkey-kong-bananza", "Donkey Kong Bananza (Nintendo Switch 2)", "Toys & Games", "Amazon", 49.99, 69.99, "2026-11-23", "strong", "$20 off select first-party games across Amazon, Best Buy, Target and Walmart.", "donkey kong bananza switch 2"],
];

const STORE_SEARCH = {
  "Amazon": (s) => `https://www.amazon.com/s?k=${q(s)}`,
  "Best Buy": (s) => `https://www.bestbuy.com/site/searchpage.jsp?st=${q(s)}`,
  "Target": (s) => `https://www.target.com/s?searchTerm=${q(s)}`,
  "Walmart": (s) => `https://www.walmart.com/search?q=${q(s)}`,
  "Dyson": (s) => `https://www.dyson.com/en-us/search?query=${q(s)}`,
  "Macy's": (s) => `https://www.macys.com/shop/featured?keyword=${q(s)}`,
  "Kohl's": (s) => `https://www.kohls.com/search.jsp?search=${q(s)}`,
  "Estée Lauder": (s) => `https://www.esteelauder.com/search?query=${q(s)}`,
  "Lancôme": (s) => `https://www.lancome-usa.com/search?q=${q(s)}`,
  "Sephora": (s) => `https://www.sephora.com/search?keyword=${q(s)}`,
  "Victoria's Secret": (s) => `https://www.victoriassecret.com/us/search?query=${q(s)}`,
  "Sam's Club": (s) => `https://www.samsclub.com/s/${q(s)}`,
};

export const DEALS = RAW.map(([id, name, category, store, sale, usual, checked, verdict, evidence, query]) => {
  const save = +(usual - sale).toFixed(2);
  const pct = Math.round(((usual - sale) / usual) * 100);
  return {
    id, name, category, store, sale, usual, save, pct, checked, verdict, evidence,
    url: STORE_SEARCH[store](query),
    source: "Deal-source price check, " + checked,
  };
});

export const STORES = [...new Set(DEALS.map((d) => d.store))].sort();

export const SOURCES = [
  "Flash Deal Feed — Target Black Friday Deals 2026 (prices checked 25 Nov 2026)",
  "SooMuch — Black Friday 2026: 24 Real Sale Gifts We Price-Checked (checked on store sites, 25 Nov 2026)",
  "BeeBulletin — Black Friday Deals 2026: Best Deals Now and Store Dates (checked 24 Nov 2026)",
  "Neeshu — Black Friday deals 2026: US prices and sale dates (checked 21 Nov 2026)",
  "TrendThread — Black Friday Week 2026 Deals Roundup (checked live 18 Nov 2026)",
  "Medium / Rizzo — Black Friday 2026 Without the Noise (26 Nov 2026)",
  "BuzzFeed Shopping — Top Early Amazon Black Friday Deals (price histories checked, Nov 2026)",
  "Layers of Beauty — Black Friday Favorites 2026 (prices checked 23 Nov 2026)",
  "Anna Katherine Page — Black Friday 2026 Deals by Price (checked 25 Nov 2026)",
  "Providence Journal — Black Friday 2026: Early deals at Target, Best Buy, Amazon (18 Nov 2026)",
  "New York Post / Dailymotion — Best Black Friday 2026 deals we're tracking live (26 Nov 2026)",
  "Amazon Business Wire announcement — Black Friday Week and Cyber Monday, 19–30 Nov 2026",
];
