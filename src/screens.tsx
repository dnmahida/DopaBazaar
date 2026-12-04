// DopaBazaar — screens. No login, no forms that collect real data.
// Checkout fields are PRE-FILLED from an auto-generated fake persona and are
// NOT editable. There are no card fields anywhere in this app.

import React, { useMemo, useState } from 'react';
import {
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  CATEGORIES,
  ORDER_STAGES,
  SALE,
  amazonSearchUrl,
  dailyDealPrice,
  dailyDeals,
  discountPct,
  flipkartSearchUrl,
  formatINR,
  PRODUCT_MAP,
  PRODUCTS,
  STAGE_SECONDS,
  type Category,
  type Product,
} from './data';
import { orderStage, useShop, type Order } from './store';
import { COLORS, ProductCard, ProductTile, Stars } from './components';

export type Route =
  | { name: 'home' }
  | { name: 'wishlist' }
  | { name: 'cart' }
  | { name: 'orders' }
  | { name: 'product'; productId: string }
  | { name: 'checkout' }
  | { name: 'track'; orderId: string };

interface ScreenProps {
  go: (r: Route) => void;
  back: () => void;
}

type SortKey = 'popular' | 'priceAsc' | 'priceDesc' | 'discount';

function openUrl(url: string) {
  Linking.openURL(url).catch(() => {
    // Link taps are best-effort; nothing in the app depends on them.
  });
}

function BuyForReal({ product }: { product: Product }) {
  return (
    <View style={styles.buyRealBox}>
      <Text style={styles.buyRealTitle}>Love it for real? Buy it for real.</Text>
      <Text style={styles.buyRealSub}>
        These links open the real store. DopaBazaar earns nothing from them yet.
      </Text>
      <View style={styles.buyRealRow}>
        <TouchableOpacity
          style={[styles.buyRealBtn, { backgroundColor: '#FF9900' }]}
          onPress={() => openUrl(amazonSearchUrl(product))}>
          <Text style={styles.buyRealBtnText}>View on Amazon.in</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.buyRealBtn, { backgroundColor: '#2874F0' }]}
          onPress={() => openUrl(flipkartSearchUrl(product))}>
          <Text style={styles.buyRealBtnText}>View on Flipkart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <Text style={styles.sectionTitle}>{children}</Text>;
}

// ---------------- Home ----------------

export function HomeScreen({ go }: ScreenProps) {
  const { wishlist, toggleWishlist, addToCart, streak } = useShop();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category | 'All'>('All');
  const [sort, setSort] = useState<SortKey>('popular');
  const deals = useMemo(() => dailyDeals(), []);

  const visible = useMemo(() => {
    let list = PRODUCTS.filter(
      (prod) =>
        (category === 'All' || prod.category === category) &&
        (query.trim() === '' ||
          prod.name.toLowerCase().includes(query.trim().toLowerCase()) ||
          prod.description.toLowerCase().includes(query.trim().toLowerCase())),
    );
    if (sort === 'priceAsc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'priceDesc') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'discount') list = [...list].sort((a, b) => discountPct(b) - discountPct(a));
    if (sort === 'popular') list = [...list].sort((a, b) => b.reviews - a.reviews);
    return list;
  }, [query, category, sort]);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.screenPad}>
      <View style={styles.saleBanner}>
        <Text style={styles.saleTitle}>{SALE.name}</Text>
        <Text style={styles.saleSub}>{SALE.headline}</Text>
        <Text style={styles.saleNote}>{SALE.sub}</Text>
      </View>

      <View style={styles.streakRow}>
        <Text style={styles.streakText}>Day {streak} streak — come back tomorrow to keep it going</Text>
      </View>

      <TextInput
        style={styles.search}
        placeholder="Search kurtis, earbuds, diyas…"
        placeholderTextColor={COLORS.muted}
        value={query}
        onChangeText={setQuery}
      />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
        {(['All', ...CATEGORIES] as const).map((c) => (
          <TouchableOpacity
            key={c}
            style={[styles.chip, category === c && styles.chipOn]}
            onPress={() => setCategory(c)}>
            <Text style={[styles.chipText, category === c && styles.chipTextOn]}>{c}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.sortRow}>
        <Text style={styles.sortLabel}>Sort by</Text>
        {(
          [
            ['popular', 'Popular'],
            ['priceAsc', 'Price: low to high'],
            ['priceDesc', 'Price: high to low'],
            ['discount', 'Biggest discount'],
          ] as [SortKey, string][]
        ).map(([key, label]) => (
          <TouchableOpacity key={key} onPress={() => setSort(key)}>
            <Text style={[styles.sortOpt, sort === key && styles.sortOptOn]}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <SectionTitle>Today’s deals — extra 10% off, still ₹0</SectionTitle>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {deals.map((prod) => (
          <ProductCard
            key={prod.id}
            product={prod}
            priceOverride={dailyDealPrice(prod)}
            onPress={() => go({ name: 'product', productId: prod.id })}
            onAdd={() => addToCart(prod.id)}
            wished={wishlist.includes(prod.id)}
            onToggleWish={() => toggleWishlist(prod.id)}
          />
        ))}
      </ScrollView>

      <SectionTitle>
        {category === 'All' ? 'Everything' : category}
        {query.trim() ? ` — “${query.trim()}”` : ''} ({visible.length})
      </SectionTitle>
      {visible.length === 0 ? (
        <Text style={styles.empty}>Nothing matches that search. Try another word.</Text>
      ) : (
        <View style={styles.grid}>
          {visible.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              onPress={() => go({ name: 'product', productId: prod.id })}
              onAdd={() => addToCart(prod.id)}
              wished={wishlist.includes(prod.id)}
              onToggleWish={() => toggleWishlist(prod.id)}
            />
          ))}
        </View>
      )}
    </ScrollView>
  );
}

// ---------------- Product detail ----------------

export function ProductScreen({ go, route }: ScreenProps & { route: Route & { name: 'product' } }) {
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const product = PRODUCT_MAP[route.productId];
  if (!product) {
    return (
      <View style={styles.screenPad}>
        <Text style={styles.empty}>That product is gone. Head back and keep browsing.</Text>
      </View>
    );
  }
  const wished = wishlist.includes(product.id);
  const related = PRODUCTS.filter(
    (prod) => prod.category === product.category && prod.id !== product.id,
  ).slice(0, 4);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.screenPad}>
      <TouchableOpacity onPress={() => go({ name: 'home' })}>
        <Text style={styles.backLink}>‹ Back to browsing</Text>
      </TouchableOpacity>
      <View style={styles.detailTile}>
        <ProductTile product={product} size={220} />
      </View>
      {product.tag ? (
        <Text style={styles.detailTag}>{product.tag}</Text>
      ) : null}
      <Text style={styles.detailName}>{product.name}</Text>
      <Stars rating={product.rating} />
      <Text style={styles.detailReviews}>
        {product.reviews.toLocaleString('en-IN')} ratings · {product.category}
      </Text>
      <View style={styles.priceRow}>
        <Text style={styles.detailPrice}>{formatINR(product.price)}</Text>
        <Text style={styles.mrp}>{formatINR(product.mrp)}</Text>
        <Text style={styles.off}>{discountPct(product)}% off</Text>
      </View>
      <Text style={styles.detailDesc}>{product.description}</Text>
      <View style={styles.detailActions}>
        <TouchableOpacity style={styles.primaryBtn} onPress={() => addToCart(product.id)}>
          <Text style={styles.primaryBtnText}>Add to cart</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => toggleWishlist(product.id)}>
          <Text style={styles.secondaryBtnText}>
            {wished ? '♥ In wishlist' : '♡ Add to wishlist'}
          </Text>
        </TouchableOpacity>
      </View>
      <BuyForReal product={product} />
      <SectionTitle>More in {product.category}</SectionTitle>
      <View style={styles.grid}>
        {related.map((prod) => (
          <ProductCard
            key={prod.id}
            product={prod}
            onPress={() => go({ name: 'product', productId: prod.id })}
            onAdd={() => addToCart(prod.id)}
            wished={wishlist.includes(prod.id)}
            onToggleWish={() => toggleWishlist(prod.id)}
          />
        ))}
      </View>
    </ScrollView>
  );
}

// ---------------- Wishlist ----------------

export function WishlistScreen({ go }: ScreenProps) {
  const { wishlist, toggleWishlist, addToCart } = useShop();
  const items = wishlist.map((id) => PRODUCT_MAP[id]).filter(Boolean);
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.screenPad}>
      <Text style={styles.pageTitle}>Wishlist</Text>
      {items.length === 0 ? (
        <Text style={styles.empty}>
          Nothing saved yet. Tap the heart on anything you like and it lands here.
        </Text>
      ) : (
        <View style={styles.grid}>
          {items.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              onPress={() => go({ name: 'product', productId: prod.id })}
              onAdd={() => addToCart(prod.id)}
              wished
              onToggleWish={() => toggleWishlist(prod.id)}
            />
          ))}
        </View>
      )}
    </ScrollView>
  );
}

// ---------------- Cart ----------------

export function CartScreen({ go }: ScreenProps) {
  const { cart, setQty, removeFromCart, cartTotal, cartMrpTotal } = useShop();
  const items = cart.map((c) => ({ ...c, product: PRODUCT_MAP[c.productId] })).filter((i) => i.product);
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.screenPad}>
      <Text style={styles.pageTitle}>Your cart</Text>
      {items.length === 0 ? (
        <View>
          <Text style={styles.empty}>Your cart is empty. The sale is fake, the fun is real.</Text>
          <TouchableOpacity style={styles.primaryBtn} onPress={() => go({ name: 'home' })}>
            <Text style={styles.primaryBtnText}>Browse the sale</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View>
          {items.map(({ product, qty }) => (
            <View key={product.id} style={styles.cartRow}>
              <ProductTile product={product} size={64} />
              <View style={styles.cartInfo}>
                <Text style={styles.cartName} numberOfLines={2}>
                  {product.name}
                </Text>
                <Text style={styles.cartPrice}>
                  {formatINR(product.price)} × {qty} = {formatINR(product.price * qty)}
                </Text>
                <View style={styles.qtyRow}>
                  <TouchableOpacity style={styles.qtyBtn} onPress={() => setQty(product.id, qty - 1)}>
                    <Text style={styles.qtyBtnText}>−</Text>
                  </TouchableOpacity>
                  <Text style={styles.qtyText}>{qty}</Text>
                  <TouchableOpacity style={styles.qtyBtn} onPress={() => setQty(product.id, qty + 1)}>
                    <Text style={styles.qtyBtnText}>+</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => removeFromCart(product.id)}>
                    <Text style={styles.removeText}>Remove</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
          <View style={styles.summaryBox}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>MRP total</Text>
              <Text style={styles.summaryValue}>{formatINR(cartMrpTotal)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Sale total</Text>
              <Text style={styles.summaryValue}>{formatINR(cartTotal)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: COLORS.green, fontWeight: '700' }]}>
                You “save”
              </Text>
              <Text style={[styles.summaryValue, { color: COLORS.green }]}>
                {formatINR(cartMrpTotal - cartTotal)}
              </Text>
            </View>
            <View style={[styles.summaryRow, styles.summaryTotalRow]}>
              <Text style={styles.summaryLabel}>You pay (for real)</Text>
              <Text style={[styles.summaryValue, { fontSize: 18 }]}>₹0</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.primaryBtn} onPress={() => go({ name: 'checkout' })}>
            <Text style={styles.primaryBtnText}>Proceed to fake checkout</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

// ---------------- Fake checkout ----------------

export function CheckoutScreen({ go, onPlaced }: ScreenProps & { onPlaced: (order: Order) => void }) {
  const { persona, cart, cartTotal, cartMrpTotal, placeOrder } = useShop();
  const items = cart.map((c) => ({ ...c, product: PRODUCT_MAP[c.productId] })).filter((i) => i.product);

  const handlePlace = () => {
    const order = placeOrder();
    if (order) onPlaced(order);
  };

  if (items.length === 0) {
    return (
      <View style={styles.screenPad}>
        <Text style={styles.empty}>Nothing to check out — your cart is empty.</Text>
        <TouchableOpacity style={styles.primaryBtn} onPress={() => go({ name: 'home' })}>
          <Text style={styles.primaryBtnText}>Browse the sale</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.screenPad}>
      <Text style={styles.pageTitle}>Fake checkout</Text>
      <Text style={styles.checkoutNote}>
        Nothing here is real. No payment is taken, nothing ships, and we never ask
        you to type card details, an address, or a phone number.
      </Text>

      <SectionTitle>Deliver to (fake persona — not editable)</SectionTitle>
      <View style={styles.personaBox}>
        <Text style={styles.personaName}>{persona.name}</Text>
        <Text style={styles.personaLine}>{persona.addressLine1}</Text>
        <Text style={styles.personaLine}>{persona.addressLine2}</Text>
        <Text style={styles.personaLine}>
          {persona.city} — {persona.pincode}
        </Text>
        <Text style={styles.personaLine}>{persona.phone}</Text>
        <Text style={styles.personaHint}>
          Auto-generated for the simulation. Your real details are never asked for or stored.
        </Text>
      </View>

      <SectionTitle>Payment</SectionTitle>
      <View style={styles.personaBox}>
        <Text style={styles.personaLine}>Payment method: none needed</Text>
        <Text style={styles.personaLine}>Amount charged to any card: ₹0</Text>
        <Text style={styles.personaHint}>
          There is no card form in this app — not even a fake one. That is deliberate.
        </Text>
      </View>

      <SectionTitle>Order summary</SectionTitle>
      {items.map(({ product, qty }) => (
        <View key={product.id} style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>
            {product.name} × {qty}
          </Text>
          <Text style={styles.summaryValue}>{formatINR(product.price * qty)}</Text>
        </View>
      ))}
      <View style={[styles.summaryRow, styles.summaryTotalRow]}>
        <Text style={styles.summaryLabel}>Total (MRP {formatINR(cartMrpTotal)})</Text>
        <Text style={styles.summaryValue}>{formatINR(cartTotal)}</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text style={[styles.summaryLabel, { fontWeight: '800' }]}>You pay</Text>
        <Text style={[styles.summaryValue, { fontSize: 18 }]}>₹0</Text>
      </View>

      <TouchableOpacity style={styles.placeBtn} onPress={handlePlace}>
        <Text style={styles.placeBtnText}>Place fake order — ₹0</Text>
      </TouchableOpacity>
      <Text style={styles.finePrint}>
        By placing this fake order you agree to nothing. It is a game.
      </Text>
    </ScrollView>
  );
}

// ---------------- Orders ----------------

export function OrdersScreen({ go }: ScreenProps) {
  const { orders } = useShop();
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.screenPad}>
      <Text style={styles.pageTitle}>My fake orders</Text>
      {orders.length === 0 ? (
        <Text style={styles.empty}>
          No orders yet. Fill a cart, check out for ₹0, and watch it “arrive”.
        </Text>
      ) : (
        orders.map((order) => {
          const stage = orderStage(order);
          const first = PRODUCT_MAP[order.items[0]?.productId];
          return (
            <TouchableOpacity
              key={order.id}
              style={styles.orderCard}
              onPress={() => go({ name: 'track', orderId: order.id })}>
              <View style={styles.orderHead}>
                <Text style={styles.orderId}>Order {order.id}</Text>
                <Text style={styles.orderStage}>{ORDER_STAGES[stage]}</Text>
              </View>
              <Text style={styles.orderMeta}>
                {order.items.length} item{order.items.length > 1 ? 's' : ''} · “worth”{' '}
                {formatINR(order.total)} · paid ₹0
              </Text>
              {first ? (
                <Text style={styles.orderMeta} numberOfLines={1}>
                  {first.name}
                  {order.items.length > 1 ? ` +${order.items.length - 1} more` : ''}
                </Text>
              ) : null}
              <Text style={styles.orderDate}>
                Placed {new Date(order.placedAt).toLocaleString('en-IN')}
              </Text>
            </TouchableOpacity>
          );
        })
      )}
    </ScrollView>
  );
}

// ---------------- Tracking ----------------

export function TrackScreen({ route }: ScreenProps & { route: Route & { name: 'track' } }) {
  const { orders } = useShop();
  const order = orders.find((o) => o.id === route.orderId);
  if (!order) {
    return (
      <View style={styles.screenPad}>
        <Text style={styles.empty}>That order is not here anymore.</Text>
      </View>
    );
  }
  const current = orderStage(order);
  const first = PRODUCT_MAP[order.items[0]?.productId];

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.screenPad}>
      <Text style={styles.pageTitle}>Track order {order.id}</Text>
      <Text style={styles.trackStatus}>{ORDER_STAGES[current]}</Text>
      <Text style={styles.trackSub}>
        {current === ORDER_STAGES.length - 1
          ? 'Delivered! (Pretend, obviously. Nothing is coming to your door.)'
          : 'Your imaginary parcel is on its way. Demo clock: one stage per minute.'}
      </Text>

      <View style={styles.timeline}>
        {ORDER_STAGES.map((stage, i) => {
          const done = i <= current;
          const at = new Date(order.placedAt + i * STAGE_SECONDS * 1000);
          return (
            <View key={stage} style={styles.timelineRow}>
              <View style={[styles.timelineDot, done && styles.timelineDotDone]} />
              <View style={styles.timelineBody}>
                <Text style={[styles.timelineStage, done && styles.timelineStageDone]}>{stage}</Text>
                <Text style={styles.timelineTime}>
                  {done
                    ? at.toLocaleString('en-IN')
                    : `Expected around ${at.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })}`}
                </Text>
              </View>
            </View>
          );
        })}
      </View>

      <SectionTitle>Items in this order</SectionTitle>
      {order.items.map((item) => {
        const prod = PRODUCT_MAP[item.productId];
        if (!prod) return null;
        return (
          <View key={item.productId} style={styles.cartRow}>
            <ProductTile product={prod} size={56} />
            <View style={styles.cartInfo}>
              <Text style={styles.cartName}>{prod.name}</Text>
              <Text style={styles.cartPrice}>
                {formatINR(item.price)} × {item.qty}
              </Text>
            </View>
          </View>
        );
      })}
      <Text style={styles.orderMeta}>
        Delivering to {order.persona.name}, {order.persona.city} — {order.persona.pincode} (fake)
      </Text>
      {first ? <BuyForReal product={first} /> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.bg },
  screenPad: { padding: 16, paddingBottom: 96 },
  pageTitle: { fontSize: 22, fontWeight: '800', color: COLORS.ink, marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: COLORS.ink, marginTop: 20, marginBottom: 10 },
  empty: { color: COLORS.muted, fontSize: 14, lineHeight: 20, marginVertical: 12 },
  backLink: { color: COLORS.primary, fontWeight: '700', fontSize: 14, marginBottom: 10 },
  saleBanner: {
    backgroundColor: COLORS.primaryDark,
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
  },
  saleTitle: { color: '#FDE68A', fontSize: 13, fontWeight: '800', letterSpacing: 1.5, textTransform: 'uppercase' },
  saleSub: { color: '#fff', fontSize: 20, fontWeight: '800', marginTop: 4, lineHeight: 26 },
  saleNote: { color: '#FED7AA', fontSize: 13, marginTop: 6 },
  streakRow: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
  },
  streakText: { color: COLORS.ink, fontSize: 13, fontWeight: '600' },
  search: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: COLORS.ink,
    marginBottom: 10,
  },
  chipRow: { marginBottom: 6 },
  chip: {
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.card,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 8,
  },
  chipOn: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { color: COLORS.ink, fontWeight: '600', fontSize: 13 },
  chipTextOn: { color: '#fff' },
  sortRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 12, marginVertical: 8 },
  sortLabel: { color: COLORS.muted, fontSize: 13 },
  sortOpt: { color: COLORS.muted, fontSize: 13, fontWeight: '600' },
  sortOptOn: { color: COLORS.primary },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-start' },
  detailTile: { alignItems: 'center', marginVertical: 8 },
  detailTag: { color: COLORS.primary, fontWeight: '800', fontSize: 12, letterSpacing: 1, textTransform: 'uppercase' },
  detailName: { fontSize: 22, fontWeight: '800', color: COLORS.ink, marginTop: 4 },
  detailReviews: { color: COLORS.muted, fontSize: 13, marginTop: 2 },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8, marginTop: 8 },
  detailPrice: { fontSize: 24, fontWeight: '800', color: COLORS.ink },
  mrp: { fontSize: 14, color: COLORS.muted, textDecorationLine: 'line-through' },
  off: { fontSize: 14, color: COLORS.green, fontWeight: '700' },
  detailDesc: { fontSize: 15, lineHeight: 22, color: COLORS.ink, marginTop: 12 },
  detailActions: { flexDirection: 'row', gap: 10, marginTop: 16 },
  primaryBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 13,
    paddingHorizontal: 18,
    alignItems: 'center',
    marginTop: 12,
    flex: 1,
  },
  primaryBtnText: { color: '#fff', fontWeight: '800', fontSize: 15 },
  secondaryBtn: {
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 18,
    alignItems: 'center',
    marginTop: 12,
    flex: 1,
  },
  secondaryBtnText: { color: COLORS.primary, fontWeight: '800', fontSize: 15 },
  buyRealBox: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    borderRadius: 12,
    padding: 14,
    marginTop: 20,
  },
  buyRealTitle: { fontSize: 15, fontWeight: '800', color: COLORS.ink },
  buyRealSub: { fontSize: 13, color: COLORS.muted, marginTop: 4, lineHeight: 18 },
  buyRealRow: { flexDirection: 'row', gap: 10, marginTop: 10 },
  buyRealBtn: { flex: 1, borderRadius: 8, paddingVertical: 10, alignItems: 'center' },
  buyRealBtnText: { color: '#fff', fontWeight: '800', fontSize: 13 },
  cartRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
    gap: 12,
    alignItems: 'center',
  },
  cartInfo: { flex: 1 },
  cartName: { fontSize: 14, fontWeight: '700', color: COLORS.ink },
  cartPrice: { fontSize: 13, color: COLORS.muted, marginTop: 4 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 8 },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.bg,
    borderWidth: 1,
    borderColor: COLORS.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: { fontSize: 16, fontWeight: '700', color: COLORS.ink },
  qtyText: { fontSize: 15, fontWeight: '700', color: COLORS.ink },
  removeText: { color: COLORS.pink, fontSize: 13, fontWeight: '700', marginLeft: 6 },
  summaryBox: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 12,
    padding: 14,
    marginTop: 6,
  },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 5 },
  summaryLabel: { fontSize: 14, color: COLORS.ink },
  summaryValue: { fontSize: 14, fontWeight: '700', color: COLORS.ink },
  summaryTotalRow: { borderTopWidth: 1, borderTopColor: COLORS.line, marginTop: 6, paddingTop: 10 },
  checkoutNote: { fontSize: 14, lineHeight: 20, color: COLORS.muted, marginBottom: 6 },
  personaBox: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 12,
    padding: 14,
  },
  personaName: { fontSize: 16, fontWeight: '800', color: COLORS.ink },
  personaLine: { fontSize: 14, color: COLORS.ink, marginTop: 3 },
  personaHint: { fontSize: 12, color: COLORS.muted, marginTop: 8, lineHeight: 17 },
  placeBtn: {
    backgroundColor: COLORS.green,
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 18,
  },
  placeBtnText: { color: '#fff', fontWeight: '800', fontSize: 16 },
  finePrint: { textAlign: 'center', color: COLORS.muted, fontSize: 12, marginTop: 10 },
  orderCard: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  orderHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  orderId: { fontSize: 15, fontWeight: '800', color: COLORS.ink },
  orderStage: { fontSize: 12, fontWeight: '800', color: COLORS.primary },
  orderMeta: { fontSize: 13, color: COLORS.muted, marginTop: 5 },
  orderDate: { fontSize: 12, color: COLORS.muted, marginTop: 5 },
  trackStatus: { fontSize: 20, fontWeight: '800', color: COLORS.primary },
  trackSub: { fontSize: 14, color: COLORS.muted, lineHeight: 20, marginTop: 6, marginBottom: 8 },
  timeline: { marginTop: 10 },
  timelineRow: { flexDirection: 'row', gap: 12, paddingBottom: 18 },
  timelineDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: COLORS.line,
    backgroundColor: COLORS.card,
    marginTop: 2,
  },
  timelineDotDone: { backgroundColor: COLORS.green, borderColor: COLORS.green },
  timelineBody: { flex: 1 },
  timelineStage: { fontSize: 15, fontWeight: '700', color: COLORS.muted },
  timelineStageDone: { color: COLORS.ink },
  timelineTime: { fontSize: 12, color: COLORS.muted, marginTop: 2 },
});
