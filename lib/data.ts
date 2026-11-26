// Placeholder catalogue. Swap these with your own products / CMS data.

export type Product = {
  id: string;
  brand: string;
  name: string;
  price: number;
  compareAt?: number;
  badges?: ("NEW" | "SALE" | "SOLD OUT")[];
  cta?: "SELECT OPTIONS" | "ADD TO CART";
  hue: number;
};

export const BRAND_NAME = "MAISON AURA";

export const announcements = [
  "8000+ Orders Successfully Delivered",
  "Perfumes From Around The World Delivered At Your Door Step",
  "Freebies On All Orders Above 1499",
  "Original Products",
];

export const navRows = [
  ["Middle Eastern Fragrance", "Designer Fragrance", "Niche Fragrance", "Decants"],
  ["Partials", "Miniatures & Vials", "Combos"],
];

export const heroSlides = [
  { title: "BESTSELLING PERFUMES,", subtitle: "NOW AT THEIR LOWEST PRICE", pill: "100% Authentic – Sourced From Authorised Importers", hue: 30 },
  { title: "THE OUD EDIT", subtitle: "RICH, WOODY & UNFORGETTABLE", pill: "Handpicked From The Finest Houses", hue: 18 },
  { title: "DECANTS FROM ₹199", subtitle: "TRY BEFORE YOU COMMIT", pill: "Freshly Decanted On Order", hue: 210 },
  { title: "COMBO SEASON", subtitle: "BUNDLE UP & SAVE MORE", pill: "Save Up To 40% On Combos", hue: 280 },
  { title: "MINIATURES & VIALS", subtitle: "EXPERIENCE MORE. CARRY LESS.", pill: "Travel-Ready Luxury", hue: 340 },
  { title: "NEW ARRIVALS", subtitle: "FRESH FRAGRANCES EVERY WEEK", pill: "Discover Something New", hue: 160 },
];

export const trust = [
  { title: "100% AUTHENTIC", text: "Genuine. Guaranteed.", icon: "badge" },
  { title: "HASSLE-FREE DELIVERY", text: "Fast & Reliable Shipping", icon: "truck" },
  { title: "EASY RETURNS", text: "Hassle Free Returns*", icon: "return" },
  { title: "SECURE PAYMENTS", text: "Safe & Encrypted Payments.", icon: "lock" },
] as const;

export const collections = [
  { title: "Decants", text: "Splits of iconic perfumes, without the full bottle price.", hue: 25 },
  { title: "Attars", text: "Pure, alcohol-free concentrated perfume oils.", hue: 40 },
  { title: "Combos", text: "Build your fragrance wardrobe, bundled.", hue: 15 },
  { title: "Steal Deals On Retail Packs", text: "Full-size bottles at unbeatable prices.", hue: 35 },
];

const houses = ["NOIR ATELIER", "OUDH ROYALE", "AMBERLINE", "VELOUR", "CASA SOLENNE", "DUNE & CO", "ÉCLAT PARIS", "SAFFRON HOUSE", "MAREA", "KASHMIR LANE"];
const notes = ["Amber", "Oud", "Saffron", "Vetiver", "Rose", "Musk", "Vanilla", "Cedar", "Iris", "Leather", "Tobacco", "Bergamot", "Sandal", "Neroli", "Incense", "Fig"];
const moods = ["Noir", "Royale", "Intense", "Elixir", "Absolu", "Nuit", "Velvet", "Gold", "Mirage", "Dusk", "Glacier", "Canyon"];
const types = ["Eau De Parfum For Unisex", "Eau De Parfum For Men", "Extrait De Parfum For Unisex", "Eau De Toilette For Men", "Eau De Parfum For Women"];

function make(seed: number, count: number, opts: Partial<Product> & { sale?: boolean; vials?: boolean } = {}): Product[] {
  return Array.from({ length: count }, (_, i) => {
    const n = seed * 7 + i * 13;
    const price = 229 + ((n * 37) % 800);
    const onSale = opts.sale ?? n % 3 !== 0;
    const name = opts.vials
      ? `${notes[n % notes.length]} ${moods[(n + 3) % moods.length]} Eau De Parfum Vial ${[2, 5, 7.5, 10][n % 4]}ml`
      : `${houses[n % houses.length].split(" ")[0][0]}${houses[n % houses.length].slice(1).split(" ")[0].toLowerCase()} ${notes[n % notes.length]} ${moods[(n + 5) % moods.length]} ${types[n % types.length]}`;
    return {
      id: `p-${seed}-${i}`,
      brand: houses[n % houses.length],
      name,
      price,
      compareAt: onSale ? Math.round(price * (1.3 + ((n % 5) * 0.2))) : undefined,
      badges: opts.badges ?? (onSale ? ["SALE"] : []),
      cta: opts.cta ?? "SELECT OPTIONS",
      hue: (n * 47) % 360,
    };
  });
}

export const justAdded: Product[] = make(1, 14).map((p, i) => ({
  ...p,
  badges: [...(i < 4 ? (["NEW"] as const) : []), ...(i === 10 ? (["SOLD OUT"] as const) : p.badges ?? [])],
}));

export const combos = [
  { title: "Combo Pack Of 3 – Amber Trio Eau De Parfum For Unisex", price: 772 },
  { title: "Combo Pack Of 4 – The Night Out Series", price: 965 },
  { title: "Combo Pack Of 2 – Rose Noir & Saffron Royale", price: 899, compareAt: 1220 },
  { title: "The Spiritual Combo – Oud & Musk – Pack Of 2", price: 599, compareAt: 1027 },
  { title: "The Summer Money Saver Combo Pack Of 4", price: 1199, compareAt: 1839 },
  { title: "Combo Pack Of 4 – Intense Man Collection", price: 1287, compareAt: 2059 },
  { title: "Combo Pack Of 2 – Ice & Citrus Summer Combo", price: 698, compareAt: 1117 },
  { title: "Beginner Level Oud Combo Pack Of 3 Decants", price: 599, compareAt: 1027 },
  { title: "The Ultimate Women Perfumes Combo Pack Of 4", price: 642, compareAt: 1027 },
].map((c, i) => ({ ...c, id: `c-${i}`, hue: (i * 53 + 20) % 360 }));

export const miniatures = make(2, 14, { cta: "ADD TO CART", vials: true, sale: true }).map((p, i) =>
  i === 12 || i === 13 ? { ...p, badges: ["SOLD OUT" as const] } : { ...p, badges: [] },
);

export const brands = houses.slice(0, 8).map((b, i) => ({ name: b, hue: (i * 61 + 15) % 360 }));

export const occasions = [
  { title: "Date Night", hue: 350 },
  { title: "Office & Everyday", hue: 30 },
  { title: "Wedding & Festive", hue: 330 },
  { title: "Gifting", hue: 270 },
];

export const bestsellers = make(3, 14);
export const designer = make(4, 14);

export const reviews = [
  { text: "Lovely packaging and the scent lasts all day. Will order again.", author: "Aarav S.", product: "Amber Noir Eau De Parfum", stars: 5 },
  { text: "Great projection for the price. Perfect for cooler evenings.", author: "Meera K.", product: "Oud Royale Extrait", stars: 4 },
  { text: "Fast delivery and the freebies were a nice touch!", author: "Rohan P.", product: "Combo Pack Of 3", stars: 5 },
  { text: "Genuine product, smells exactly like the full bottle.", author: "Anonymous", product: "Saffron Gold Decant", stars: 5 },
  { text: "Tried a few decants before buying a full bottle — very handy.", author: "Ishaan R.", product: "Decants Sampler", stars: 4 },
  { text: "Smooth vanilla dry-down, compliments all evening.", author: "Priya N.", product: "Velvet Vanilla EDP", stars: 5 },
  { text: "Good value. Longevity is average but the opening is beautiful.", author: "Kabir J.", product: "Citrus Mirage EDT", stars: 4 },
  { text: "Customer support helped me pick the right scent. Thank you!", author: "Anonymous", product: "Gifting Box", stars: 5 },
].map((r, i) => ({ ...r, id: `r-${i}`, hue: (i * 41 + 10) % 360 }));

export const footerCols = [
  { title: "SHOP", links: ["Middle Eastern Fragrance", "Designer Fragrance", "Niche Fragrance", "Decants", "Partials"] },
  { title: "INFORMATION", links: ["Privacy Policy", "Refund Policy", "Shipping Policy", "Terms Of Service", "Contact Us", "About Us", "FAQ"] },
  { title: "CUSTOMER SERVICE", links: ["Registration", "Login", "Account"] },
];

export const formatPrice = (n: number) =>
  `Rs. ${n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
