// DopaBazaar — catalog data (v1).
// All products are GENERIC descriptions written for this app. No real brand
// listings are copied, no real product photos are used, and nothing here is
// for sale. Prices are plausible Indian-market prices in INR.

export type Category =
  | 'Fashion'
  | 'Electronics'
  | 'Home'
  | 'Beauty'
  | 'Kitchen'
  | 'Footwear'
  | 'Toys';

export const CATEGORIES: Category[] = [
  'Fashion',
  'Electronics',
  'Home',
  'Beauty',
  'Kitchen',
  'Footwear',
  'Toys',
];

export interface Product {
  id: string;
  name: string;
  category: Category;
  /** Current (sale) price in INR. */
  price: number;
  /** MRP in INR — shown struck through. */
  mrp: number;
  rating: number; // 0–5
  reviews: number;
  description: string;
  tag?: 'Bestseller' | 'New' | 'Trending' | 'Deal of the Day';
  /** Tile colour for the product placeholder visual. */
  hue: string;
}

const p = (
  id: string,
  name: string,
  category: Category,
  price: number,
  mrp: number,
  rating: number,
  reviews: number,
  description: string,
  hue: string,
  tag?: Product['tag'],
): Product => ({ id, name, category, price, mrp, rating, reviews, description, hue, tag });

export const PRODUCTS: Product[] = [
  // ---- Fashion ----
  p('f01', 'Handloom Cotton Kurti', 'Fashion', 799, 1499, 4.6, 2314, 'Breathable handloom cotton kurti with block print. Regular fit, three-quarter sleeves.', '#B45309', 'Bestseller'),
  p('f02', 'Men’s Checked Casual Shirt', 'Fashion', 649, 1299, 4.4, 1876, 'Soft cotton checked shirt for everyday wear. Button-down collar, full sleeves.', '#0369A1'),
  p('f03', 'Printed Anarkali Dress', 'Fashion', 1199, 2499, 4.7, 3120, 'Flowy printed anarkali with flared hem. Festive-ready, machine washable.', '#BE185D', 'Trending'),
  p('f04', 'Women’s Straight Jeans', 'Fashion', 899, 1799, 4.3, 954, 'Stretch-denim straight jeans, mid-rise. Pairs with kurtis and tees alike.', '#1E40AF'),
  p('f05', 'Embroidered Silk Saree', 'Fashion', 2499, 4999, 4.8, 1204, 'Art-silk saree with zari border and matching blouse piece. Dry clean only.', '#7C3AED', 'Deal of the Day'),
  p('f06', 'Oversized Graphic Tee', 'Fashion', 499, 999, 4.5, 4210, 'Heavyweight cotton oversized tee with a fun graphic print. Unisex fit.', '#0F766E'),
  p('f07', 'Men’s Linen Shorts', 'Fashion', 599, 1199, 4.2, 688, 'Airy linen-blend shorts with drawstring waist. Great for Indian summers.', '#A16207'),
  p('f08', 'Chikankari Dupatta', 'Fashion', 449, 899, 4.6, 1533, 'Hand-embroidered chikankari dupatta in soft georgette. 2.5 metres.', '#9D174D'),
  p('f09', 'Kids’ Festive Kurta Set', 'Fashion', 699, 1399, 4.7, 876, 'Comfortable cotton kurta-pyjama set for kids, ages 3–8. Gentle on skin.', '#15803D', 'New'),
  p('f10', 'Wool Blend Winter Shawl', 'Fashion', 999, 1999, 4.5, 642, 'Warm wool-blend shawl with woven border. Light enough to carry all day.', '#6D28D9'),
  // ---- Electronics ----
  p('e01', 'True Wireless Earbuds', 'Electronics', 1299, 2999, 4.4, 18932, 'Bluetooth 5.3 earbuds with 30-hour total playtime and ENC mic for calls.', '#0E7490', 'Bestseller'),
  p('e02', 'Smartwatch with AMOLED Display', 'Electronics', 1999, 4999, 4.3, 12450, '1.43-inch AMOLED display, Bluetooth calling, SpO2 and 100+ sport modes.', '#1D4ED8', 'Trending'),
  p('e03', '20W Fast Charger + Cable', 'Electronics', 799, 1499, 4.5, 8765, 'Type-C fast charger with braided 1.5m cable. Charges most phones 0–50% in ~30 min.', '#334155'),
  p('e04', 'Portable Bluetooth Speaker', 'Electronics', 1499, 2999, 4.6, 5432, '16W speaker with deep bass, IPX5 splash-proof, 18-hour battery.', '#B91C1C', 'Deal of the Day'),
  p('e05', 'Wireless Neckband Earphones', 'Electronics', 899, 1999, 4.2, 9870, 'Lightweight neckband with 25-hour battery and magnetic earbuds.', '#065F46'),
  p('e06', 'Smart LED Bulb (Wi-Fi)', 'Electronics', 549, 999, 4.4, 3210, '16-million-colour Wi-Fi bulb. Works with voice assistants, no hub needed.', '#92400E'),
  p('e07', 'Laptop Stand, Adjustable', 'Electronics', 999, 1999, 4.5, 2108, 'Aluminium laptop stand, 6-angle adjustable, fits 11–17 inch laptops.', '#475569'),
  p('e08', 'Power Bank 20000mAh', 'Electronics', 1599, 2999, 4.3, 15430, '20000mAh power bank with 22.5W fast charging and dual output.', '#1E3A8A', 'Bestseller'),
  p('e09', 'Webcam 1080p with Mic', 'Electronics', 1199, 2499, 4.1, 1432, 'Full-HD webcam with built-in mic and privacy shutter. Plug and play.', '#0F766E'),
  p('e10', 'Mechanical Keyboard (RGB)', 'Electronics', 2499, 4999, 4.6, 2876, 'Hot-swappable mechanical keyboard with RGB backlight and blue switches.', '#7C2D12', 'New'),
  // ---- Home ----
  p('h01', 'Cotton Double Bedsheet Set', 'Home', 899, 1799, 4.5, 6543, '300-TC cotton double bedsheet with two pillow covers. Fade-resistant print.', '#0E7490', 'Bestseller'),
  p('h02', 'Handcrafted Brass Diya Set', 'Home', 499, 999, 4.8, 2210, 'Set of 4 handcrafted brass diyas for pooja and festive decor.', '#B45309', 'Trending'),
  p('h03', 'Wall Clock, Minimal Wood', 'Home', 699, 1399, 4.4, 1876, 'Silent-sweep wooden wall clock, 30 cm. No ticking sound.', '#78350F'),
  p('h04', 'Cushion Covers, Set of 5', 'Home', 599, 1199, 4.3, 3120, 'Cotton cushion covers with zipper, 16x16 inch. Five assorted prints.', '#BE185D'),
  p('h05', 'Indoor Plant in Ceramic Pot', 'Home', 449, 899, 4.6, 954, 'Air-purifying indoor plant in a hand-glazed ceramic pot. Easy care.', '#15803D', 'New'),
  p('h06', 'LED String Lights, 10m', 'Home', 399, 799, 4.5, 4210, 'Warm-white LED fairy lights, 10 metres, 8 modes. Festive favourite.', '#A16207', 'Deal of the Day'),
  p('h07', 'Storage Basket, Seagrass', 'Home', 799, 1599, 4.4, 1204, 'Handwoven seagrass basket with handles. Great for toys, laundry, throws.', '#92400E'),
  p('h08', 'Table Lamp, Fabric Shade', 'Home', 1099, 2199, 4.5, 876, 'Ceramic-base table lamp with linen shade. Warm glow for bedside or desk.', '#6D28D9'),
  p('h09', 'Doormat, Anti-Skid', 'Home', 349, 699, 4.2, 5432, 'Anti-skid coir doormat, 60x90 cm. Traps dust, dries fast.', '#334155'),
  p('h10', 'Photo Frame Set of 6', 'Home', 599, 1299, 4.4, 1432, 'MDF photo frames with glass, assorted sizes. Wall or tabletop.', '#1E40AF'),
  // ---- Beauty ----
  p('b01', 'Vitamin C Face Serum', 'Beauty', 599, 1199, 4.6, 9870, '15% vitamin C serum for glow and even tone. 30 ml, dermat-tested.', '#EA580C', 'Bestseller'),
  p('b02', 'Matte Lipstick Set of 4', 'Beauty', 499, 999, 4.5, 6543, 'Long-wear matte lipsticks in everyday shades. Enriched with vitamin E.', '#BE185D', 'Trending'),
  p('b03', 'Sandalwood Face Pack', 'Beauty', 349, 699, 4.4, 3210, 'Traditional sandalwood and multani mitti face pack for clear skin.', '#A16207'),
  p('b04', 'Hair Oil, Cold-Pressed Coconut', 'Beauty', 299, 599, 4.7, 12450, 'Cold-pressed coconut hair oil, 200 ml. No mineral oil, no parabens.', '#15803D'),
  p('b05', 'Kajal + Eyeliner Duo', 'Beauty', 399, 799, 4.3, 2876, 'Smudge-proof kajal and felt-tip eyeliner. 12-hour wear.', '#1E3A8A'),
  p('b06', 'Rose Water Toner, 200ml', 'Beauty', 249, 499, 4.6, 8765, 'Pure steam-distilled rose water toner. Use as mist or with cotton pad.', '#9D174D', 'Deal of the Day'),
  p('b07', 'Sunscreen SPF 50, 100g', 'Beauty', 449, 899, 4.5, 5432, 'Lightweight, non-greasy SPF 50 sunscreen. No white cast.', '#0369A1'),
  p('b08', 'Hand Cream Trio', 'Beauty', 399, 799, 4.4, 1876, 'Three mini hand creams — rose, almond, lavender. Travel friendly.', '#7C3AED', 'New'),
  p('b09', 'Charcoal Face Wash', 'Beauty', 299, 599, 4.2, 4210, 'Activated charcoal face wash for deep cleansing. For oily skin.', '#334155'),
  p('b10', 'Nail Polish Set, Pastel', 'Beauty', 349, 699, 4.3, 2108, 'Set of 6 pastel nail polishes, chip-resistant, quick dry.', '#DB2777'),
  // ---- Kitchen ----
  p('k01', 'Stainless Steel Kadai, 24cm', 'Kitchen', 899, 1799, 4.6, 7654, 'Tri-ply stainless steel kadai with glass lid. Induction friendly.', '#475569', 'Bestseller'),
  p('k02', 'Cast Iron Tawa, Pre-Seasoned', 'Kitchen', 799, 1499, 4.7, 4321, 'Pre-seasoned cast iron tawa for dosa and roti. Gets better with use.', '#1C1917'),
  p('k03', 'Spice Box (Masala Dabba)', 'Kitchen', 499, 999, 4.5, 3210, 'Stainless steel 7-compartment spice box with see-through lid.', '#B45309', 'Trending'),
  p('k04', 'Ceramic Dinner Set, 16 pc', 'Kitchen', 1999, 3999, 4.6, 1876, 'Chip-resistant ceramic dinner set for 4. Microwave safe.', '#0E7490', 'Deal of the Day'),
  p('k05', 'Handi with Lid, Copper Bottom', 'Kitchen', 1099, 2199, 4.4, 1204, 'Copper-bottom handi for slow cooking. Even heat, great for curries.', '#92400E'),
  p('k06', 'Insulated Steel Bottle, 1L', 'Kitchen', 499, 999, 4.5, 9870, 'Double-wall insulated bottle. Hot 12 hrs, cold 24 hrs. Leak-proof.', '#0369A1'),
  p('k07', 'Chopping Board, Bamboo', 'Kitchen', 399, 799, 4.3, 2876, 'Thick bamboo chopping board with juice groove. Knife friendly.', '#78350F'),
  p('k08', 'Tea Kettle, Whistling', 'Kitchen', 699, 1399, 4.4, 1543, 'Stainless steel whistling kettle, 2L. Works on gas and induction.', '#1E40AF', 'New'),
  p('k09', 'Storage Jars, Set of 4', 'Kitchen', 599, 1199, 4.5, 4210, 'Airtight glass storage jars with bamboo lids. 750 ml each.', '#065F46'),
  p('k10', 'Silicone Cooking Utensil Set', 'Kitchen', 799, 1599, 4.2, 2108, 'Heat-resistant silicone utensils, set of 6. Safe for non-stick.', '#BE185D'),
  // ---- Footwear ----
  p('w01', 'Men’s Running Shoes', 'Footwear', 1499, 2999, 4.5, 12340, 'Lightweight mesh running shoes with cushioned sole. Breathable all day.', '#1D4ED8', 'Bestseller'),
  p('w02', 'Women’s Kolhapuri Chappals', 'Footwear', 699, 1399, 4.7, 4321, 'Handcrafted leather Kolhapuri chappals. Traditional, broken-in comfort.', '#92400E', 'Trending'),
  p('w03', 'Kids’ Light-Up Sneakers', 'Footwear', 899, 1799, 4.6, 3210, 'Sneakers with LED lights in the sole. Velcro strap, ages 4–9.', '#DB2777', 'New'),
  p('w04', 'Men’s Leather Sandals', 'Footwear', 999, 1999, 4.4, 2876, 'Full-grain leather sandals with cushioned footbed. Everyday wear.', '#78350F'),
  p('w05', 'Women’s Block Heel Sandals', 'Footwear', 1199, 2399, 4.3, 1876, 'Comfortable 2-inch block heels with ankle strap. Wedding-season ready.', '#9D174D', 'Deal of the Day'),
  p('w06', 'Canvas Slip-Ons, Unisex', 'Footwear', 599, 1199, 4.2, 5432, 'Breathable canvas slip-ons with rubber sole. Easy on, easy off.', '#0F766E'),
  p('w07', 'Sports Floaters for Men', 'Footwear', 799, 1599, 4.4, 4210, 'Water-friendly floaters with adjustable strap. Monsoon proof.', '#0369A1'),
  p('w08', 'Juttis, Embroidered', 'Footwear', 899, 1799, 4.8, 2108, 'Hand-embroidered Punjabi juttis. Soft leather lining, festive shine.', '#B45309'),
  p('w09', 'School Shoes, Velcro', 'Footwear', 699, 1299, 4.5, 6543, 'Durable school shoes with velcro straps and anti-skid sole.', '#1E3A8A'),
  p('w10', 'Slip-On Loafers, Men', 'Footwear', 1299, 2599, 4.3, 1543, 'Suede-finish loafers for smart-casual days. Cushioned insole.', '#334155'),
  // ---- Toys ----
  p('t01', 'Wooden Building Blocks, 100 pc', 'Toys', 799, 1599, 4.8, 5432, 'Smooth beechwood blocks in a storage bucket. Ages 3+, BIS certified.', '#B45309', 'Bestseller'),
  p('t02', 'Remote Control Car', 'Toys', 999, 1999, 4.5, 8765, '1:16 scale RC car with rechargeable battery. 30-minute run time.', '#DC2626', 'Trending'),
  p('t03', 'Soft Plush Teddy, 3 ft', 'Toys', 699, 1399, 4.7, 6543, 'Huggable 3-foot plush teddy. Washable, child-safe stitching.', '#BE185D'),
  p('t04', 'Board Game: Family Ludo', 'Toys', 399, 799, 4.6, 9870, 'Classic family Ludo with foldable board and big tokens. 2–4 players.', '#15803D', 'Deal of the Day'),
  p('t05', 'Kids’ Doctor Play Set', 'Toys', 549, 1099, 4.4, 3210, 'Doctor kit with stethoscope, syringe and carry case. Ages 3–7.', '#0369A1', 'New'),
  p('t06', 'Magnetic Tiles, 64 pc', 'Toys', 1499, 2999, 4.8, 2876, 'Magnetic building tiles for STEM play. Strong magnets, safe edges.', '#7C3AED'),
  p('t07', 'Cricket Bat + Ball Set, Kids', 'Toys', 599, 1199, 4.5, 4210, 'Lightweight plastic cricket set for kids. Ages 5–10.', '#065F46'),
  p('t08', 'Dollhouse with Furniture', 'Toys', 1999, 3999, 4.6, 1876, 'Wooden dollhouse with 12 furniture pieces. Assembly-free.', '#9D174D'),
  p('t09', 'Puzzle 500 Pieces, India Map', 'Toys', 449, 899, 4.5, 2108, '500-piece puzzle of India — states, capitals and landmarks.', '#A16207'),
  p('t10', 'Bubble Machine with Solution', 'Toys', 499, 999, 4.3, 5432, 'Automatic bubble blower with 2 solution bottles. Party favourite.', '#0E7490'),
];

export const PRODUCT_MAP: Record<string, Product> = Object.fromEntries(
  PRODUCTS.map((prod) => [prod.id, prod]),
);

export function discountPct(prod: Product): number {
  return Math.round(((prod.mrp - prod.price) / prod.mrp) * 100);
}

export function formatINR(amount: number): string {
  return '₹' + amount.toLocaleString('en-IN');
}

// ---- Festival sale ----

export const SALE = {
  name: 'Diwali Big Sale',
  headline: 'Diwali Big Sale — up to 60% off, zero rupees spent',
  sub: 'Every order is pretend. Every deal is real fun.',
  // Extra discount applied on top of catalog prices in "Daily Deals".
  dailyDealExtraPct: 10,
};

/** Deterministic daily deals: 3 products, seeded by the calendar date. */
export function dailyDeals(date: Date = new Date()): Product[] {
  const day = Math.floor(date.getTime() / 86400000);
  const picks: Product[] = [];
  for (let i = 0; i < 3; i++) {
    picks.push(PRODUCTS[(day * 3 + i * 17 + 5) % PRODUCTS.length]);
  }
  return picks;
}

export function dailyDealPrice(prod: Product): number {
  return Math.max(1, Math.round(prod.price * (1 - SALE.dailyDealExtraPct / 100)));
}

// ---- Fake persona ----
// Auto-generated, clearly fake delivery identity. The user NEVER types any of
// this — it is generated once, stored locally, and shown as non-editable.

export interface Persona {
  name: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  pincode: string;
}

const PERSONAS: Persona[] = [
  { name: 'Aarav Patel', phone: '+91 98765 00011', addressLine1: 'Flat 204, Sunrise Apartments', addressLine2: 'CG Road, Navrangpura', city: 'Ahmedabad', pincode: '380009' },
  { name: 'Meera Nair', phone: '+91 98765 00022', addressLine1: '12B, Jasmine Enclave', addressLine2: 'HSR Layout, Sector 2', city: 'Bengaluru', pincode: '560102' },
  { name: 'Rohan Deshmukh', phone: '+91 98765 00033', addressLine1: 'House 7, Green Valley Society', addressLine2: 'Baner Road', city: 'Pune', pincode: '411045' },
  { name: 'Priya Sharma', phone: '+91 98765 00044', addressLine1: 'A-301, Lakeview Residency', addressLine2: 'Powai', city: 'Mumbai', pincode: '400076' },
  { name: 'Karthik Iyer', phone: '+91 98765 00055', addressLine1: 'No. 18, Mango Grove Street', addressLine2: 'Adyar', city: 'Chennai', pincode: '600020' },
  { name: 'Ananya Gupta', phone: '+91 98765 00066', addressLine1: 'Villa 9, Palm Meadows', addressLine2: 'Whitefield', city: 'Bengaluru', pincode: '560066' },
  { name: 'Vikram Singh', phone: '+91 98765 00077', addressLine1: 'B-12, Rosewood Colony', addressLine2: 'Civil Lines', city: 'Jaipur', pincode: '302006' },
  { name: 'Sana Khan', phone: '+91 98765 00088', addressLine1: 'Flat 5C, Crescent Towers', addressLine2: 'Park Street', city: 'Kolkata', pincode: '700016' },
];

export function randomPersona(): Persona {
  return PERSONAS[Math.floor(Math.random() * PERSONAS.length)];
}

// ---- "Buy for real" links ----
// Plain search links to Indian stores. NO affiliate IDs in v1 — those are
// added later, after affiliate accounts exist.

export function amazonSearchUrl(prod: Product): string {
  return `https://www.amazon.in/s?k=${encodeURIComponent(prod.name)}`;
}

export function flipkartSearchUrl(prod: Product): string {
  return `https://www.flipkart.com/search?q=${encodeURIComponent(prod.name)}`;
}

// ---- Order stages ----

export const ORDER_STAGES = [
  'Order placed',
  'Packed',
  'Shipped',
  'Out for delivery',
  'Delivered',
] as const;

/**
 * Demo clock: one stage every 60 seconds so the user can watch the order
 * move. A production build would use real courier ETAs instead.
 */
export const STAGE_SECONDS = 60;

export function stageIndexFor(placedAtMs: number, nowMs: number): number {
  const elapsedSec = Math.max(0, (nowMs - placedAtMs) / 1000);
  return Math.min(ORDER_STAGES.length - 1, Math.floor(elapsedSec / STAGE_SECONDS));
}
