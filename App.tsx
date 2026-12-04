// DopaBazaar — fake shopping for India. Shop everything, spend ₹0.
// No login, no account, no server, no card fields anywhere.

import React, { useCallback, useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import { ShopProvider, useShop, type Order } from './src/store';
import { COLORS, Confetti } from './src/components';
import {
  CartScreen,
  CheckoutScreen,
  HomeScreen,
  OrdersScreen,
  ProductScreen,
  TrackScreen,
  WishlistScreen,
  type Route,
} from './src/screens';

type Tab = 'home' | 'wishlist' | 'cart' | 'orders';

function tabFor(route: Route): Tab | null {
  if (route.name === 'home' || route.name === 'product') return 'home';
  if (route.name === 'wishlist') return 'wishlist';
  if (route.name === 'cart' || route.name === 'checkout') return 'cart';
  if (route.name === 'orders' || route.name === 'track') return 'orders';
  return null;
}

function Shell() {
  const { cartCount } = useShop();
  const [history, setHistory] = useState<Route[]>([{ name: 'home' }]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [celebration, setCelebration] = useState<string | null>(null);

  const route = history[history.length - 1];
  const activeTab = tabFor(route);

  const go = useCallback((next: Route) => {
    setCelebration(null);
    setHistory((prev) => [...prev, next]);
  }, []);

  const back = useCallback(() => {
    setHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  }, []);

  const goTab = useCallback((tab: Tab) => {
    setCelebration(null);
    setHistory([{ name: tab }]);
  }, []);

  const handlePlaced = useCallback((order: Order) => {
    setCelebration(
      `Order ${order.id} placed! Your imaginary parcel is on its way. You paid ₹0.`,
    );
    setShowConfetti(true);
    setHistory([{ name: 'orders' }, { name: 'track', orderId: order.id }]);
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <ExpoStatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.logo}>
          Dopa<Text style={styles.logoAccent}>Bazaar</Text>
        </Text>
        <Text style={styles.tagline}>Shop everything. Spend ₹0.</Text>
      </View>

      {celebration ? (
        <View style={styles.celebration}>
          <Text style={styles.celebrationText}>{celebration}</Text>
        </View>
      ) : null}

      <View style={styles.body}>
        {route.name === 'home' && <HomeScreen go={go} back={back} />}
        {route.name === 'wishlist' && <WishlistScreen go={go} back={back} />}
        {route.name === 'cart' && <CartScreen go={go} back={back} />}
        {route.name === 'orders' && <OrdersScreen go={go} back={back} />}
        {route.name === 'product' && <ProductScreen go={go} back={back} route={route} />}
        {route.name === 'checkout' && (
          <CheckoutScreen go={go} back={back} onPlaced={handlePlaced} />
        )}
        {route.name === 'track' && <TrackScreen go={go} back={back} route={route} />}
      </View>

      <View style={styles.tabBar}>
        {(
          [
            ['home', 'Shop'],
            ['wishlist', 'Wishlist'],
            ['cart', 'Cart'],
            ['orders', 'Orders'],
          ] as [Tab, string][]
        ).map(([tab, label]) => (
          <TouchableOpacity key={tab} style={styles.tab} onPress={() => goTab(tab)}>
            <Text style={[styles.tabLabel, activeTab === tab && styles.tabLabelOn]}>{label}</Text>
            {tab === 'cart' && cartCount > 0 ? (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{cartCount}</Text>
              </View>
            ) : null}
          </TouchableOpacity>
        ))}
      </View>

      {showConfetti ? <Confetti onDone={() => setShowConfetti(false)} /> : null}
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <Shell />
    </ShopProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg, paddingTop: StatusBar.currentHeight ?? 0 },
  header: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 6,
  },
  logo: { fontSize: 26, fontWeight: '900', color: COLORS.primaryDark },
  logoAccent: { color: COLORS.primary },
  tagline: { fontSize: 12, color: COLORS.muted, fontWeight: '600' },
  celebration: {
    backgroundColor: COLORS.greenBg,
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 10,
    padding: 12,
  },
  celebrationText: { color: COLORS.green, fontWeight: '700', fontSize: 14, lineHeight: 19 },
  body: { flex: 1 },
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
    backgroundColor: COLORS.card,
    paddingBottom: 8,
  },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 12, position: 'relative' },
  tabLabel: { fontSize: 14, fontWeight: '700', color: COLORS.muted },
  tabLabelOn: { color: COLORS.primary },
  badge: {
    position: 'absolute',
    top: 4,
    right: 22,
    backgroundColor: COLORS.primary,
    borderRadius: 9,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '800' },
});
