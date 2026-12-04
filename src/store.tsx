// DopaBazaar — local-only store.
// No account, no login, no server. Everything lives in AsyncStorage on the
// device. No analytics, no ads, no network calls except the optional
// "buy for real" links the user taps.

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  ORDER_STAGES,
  PRODUCT_MAP,
  randomPersona,
  stageIndexFor,
  type Persona,
  type Product,
} from './data';

export interface CartItem {
  productId: string;
  qty: number;
}

export interface OrderItem {
  productId: string;
  qty: number;
  price: number; // price paid (fake) per unit
}

export interface Order {
  id: string;
  placedAt: number;
  items: OrderItem[];
  total: number;
  mrpTotal: number;
  persona: Persona;
}

interface ShopState {
  ready: boolean;
  persona: Persona;
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  streak: number;
  lastVisit: string | null;
  addToCart: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  placeOrder: () => Order | null;
  cartCount: number;
  cartTotal: number;
  cartMrpTotal: number;
}

const ShopContext = createContext<ShopState | null>(null);

const KEYS = {
  cart: 'dopabazaar:cart',
  wishlist: 'dopabazaar:wishlist',
  orders: 'dopabazaar:orders',
  persona: 'dopabazaar:persona',
  streak: 'dopabazaar:streak',
  lastVisit: 'dopabazaar:lastVisit',
};

function todayKey(d: Date = new Date()): string {
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

async function load<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

async function save(key: string, value: unknown): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Local storage is best-effort; the app still works in-memory.
  }
}

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [persona, setPersona] = useState<Persona>(() => randomPersona());
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [streak, setStreak] = useState(1);
  const [lastVisit, setLastVisit] = useState<string | null>(null);
  // Ticks once a minute so order stages advance while the app is open.
  const [, setTick] = useState(0);

  useEffect(() => {
    (async () => {
      const [savedCart, savedWishlist, savedOrders, savedPersona, savedStreak, savedLastVisit] =
        await Promise.all([
          load<CartItem[]>(KEYS.cart, []),
          load<string[]>(KEYS.wishlist, []),
          load<Order[]>(KEYS.orders, []),
          load<Persona | null>(KEYS.persona, null),
          load<number>(KEYS.streak, 1),
          load<string | null>(KEYS.lastVisit, null),
        ]);
      setCart(savedCart.filter((c) => PRODUCT_MAP[c.productId]));
      setWishlist(savedWishlist.filter((id) => PRODUCT_MAP[id]));
      setOrders(savedOrders.filter((o) => o.items.every((i) => PRODUCT_MAP[i.productId])));
      if (savedPersona) setPersona(savedPersona);

      // Daily streak: +1 if yesterday, reset if a day was missed.
      const today = todayKey();
      let nextStreak = savedStreak;
      if (savedLastVisit === today) {
        nextStreak = savedStreak;
      } else if (savedLastVisit) {
        const last = new Date(savedLastVisit);
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        nextStreak =
          last.getFullYear() === yesterday.getFullYear() &&
          last.getMonth() === yesterday.getMonth() &&
          last.getDate() === yesterday.getDate()
            ? savedStreak + 1
            : 1;
      }
      setStreak(nextStreak);
      setLastVisit(today);
      await Promise.all([
        save(KEYS.streak, nextStreak),
        save(KEYS.lastVisit, today),
      ]);
      setReady(true);
    })();
  }, []);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => { save(KEYS.cart, cart); }, [cart]);
  useEffect(() => { save(KEYS.wishlist, wishlist); }, [wishlist]);
  useEffect(() => { save(KEYS.orders, orders); }, [orders]);
  useEffect(() => { save(KEYS.persona, persona); }, [persona]);

  const addToCart = useCallback((productId: string) => {
    setCart((prev) => {
      const found = prev.find((c) => c.productId === productId);
      if (found) {
        return prev.map((c) => (c.productId === productId ? { ...c, qty: c.qty + 1 } : c));
      }
      return [...prev, { productId, qty: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((c) => c.productId !== productId));
  }, []);

  const setQty = useCallback((productId: string, qty: number) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((c) => c.productId !== productId)
        : prev.map((c) => (c.productId === productId ? { ...c, qty } : c)),
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId],
    );
  }, []);

  // Creates the fake order from the current cart and empties the cart.
  // No money moves anywhere — the total is pretend and shown as ₹0 paid.
  const placeOrderImpl = useCallback((): Order | null => {
    let created: Order | null = null;
    setCart((prevCart) => {
      if (prevCart.length === 0) return prevCart;
      const orderItems: OrderItem[] = prevCart.map((c) => ({
        productId: c.productId,
        qty: c.qty,
        price: PRODUCT_MAP[c.productId].price,
      }));
      const total = orderItems.reduce((s, i) => s + i.price * i.qty, 0);
      const mrpTotal = orderItems.reduce(
        (s, i) => s + PRODUCT_MAP[i.productId].mrp * i.qty,
        0,
      );
      created = {
        id: `DB${Date.now().toString().slice(-8)}`,
        placedAt: Date.now(),
        items: orderItems,
        total,
        mrpTotal,
        persona,
      };
      setOrders((prev) => [created as Order, ...prev]);
      return [];
    });
    return created;
  }, [persona]);

  const { cartCount, cartTotal, cartMrpTotal } = useMemo(() => {
    let count = 0;
    let total = 0;
    let mrpTotal = 0;
    for (const c of cart) {
      const prod: Product | undefined = PRODUCT_MAP[c.productId];
      if (!prod) continue;
      count += c.qty;
      total += prod.price * c.qty;
      mrpTotal += prod.mrp * c.qty;
    }
    return { cartCount: count, cartTotal: total, cartMrpTotal: mrpTotal };
  }, [cart]);

  const value: ShopState = {
    ready,
    persona,
    cart,
    wishlist,
    orders,
    streak,
    lastVisit,
    addToCart,
    removeFromCart,
    setQty,
    clearCart,
    toggleWishlist,
    placeOrder: placeOrderImpl,
    cartCount,
    cartTotal,
    cartMrpTotal,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop(): ShopState {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used inside ShopProvider');
  return ctx;
}

export function orderStage(order: Order, nowMs: number = Date.now()): number {
  return stageIndexFor(order.placedAt, nowMs);
}

export function orderStageLabel(order: Order, nowMs: number = Date.now()): string {
  return ORDER_STAGES[orderStage(order, nowMs)];
}
