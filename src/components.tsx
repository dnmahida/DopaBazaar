// DopaBazaar — shared UI pieces.

import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { discountPct, formatINR, type Product } from './data';

export const COLORS = {
  bg: '#FFF7ED',
  card: '#FFFFFF',
  ink: '#1C1917',
  muted: '#78716C',
  line: '#E7E5E4',
  primary: '#C2410C',
  primaryDark: '#7C2D12',
  saffron: '#F59E0B',
  green: '#15803D',
  greenBg: '#DCFCE7',
  pink: '#BE185D',
};

export function Stars({ rating }: { rating: number }) {
  const full = Math.round(rating);
  return (
    <Text style={styles.stars}>
      {'★'.repeat(full)}
      {'☆'.repeat(5 - full)}{' '}
      <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
    </Text>
  );
}

/** Placeholder product visual — coloured tile with the product initial.
 *  v1 has no product photos on purpose (no copied brand imagery). */
export function ProductTile({ product, size = 120 }: { product: Product; size?: number }) {
  const initial = product.name.replace(/^(Men’s|Women’s|Kids’)\s+/i, '').charAt(0).toUpperCase();
  return (
    <View style={[styles.tile, { backgroundColor: product.hue, width: size, height: size }]}>
      <Text style={[styles.tileLetter, { fontSize: size * 0.42 }]}>{initial}</Text>
      <Text style={styles.tileCat}>{product.category}</Text>
    </View>
  );
}

export function ProductCard({
  product,
  priceOverride,
  onPress,
  onAdd,
  wished,
  onToggleWish,
}: {
  product: Product;
  priceOverride?: number;
  onPress: () => void;
  onAdd: () => void;
  wished: boolean;
  onToggleWish: () => void;
}) {
  const price = priceOverride ?? product.price;
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.cardTileWrap}>
        <ProductTile product={product} size={150} />
        {product.tag ? (
          <View style={styles.tagChip}>
            <Text style={styles.tagText}>{product.tag}</Text>
          </View>
        ) : null}
        <TouchableOpacity style={styles.wishBtn} onPress={onToggleWish} hitSlop={8}>
          <Text style={[styles.wishIcon, wished && styles.wishIconOn]}>
            {wished ? '♥' : '♡'}
          </Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.cardName} numberOfLines={2}>
        {product.name}
      </Text>
      <Stars rating={product.rating} />
      <View style={styles.priceRow}>
        <Text style={styles.price}>{formatINR(price)}</Text>
        <Text style={styles.mrp}>{formatINR(product.mrp)}</Text>
        <Text style={styles.off}>{discountPct(product)}% off</Text>
      </View>
      <TouchableOpacity style={styles.addBtn} onPress={onAdd} activeOpacity={0.8}>
        <Text style={styles.addBtnText}>Add to cart</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

/** Lightweight confetti burst — coloured dots that fall and fade.
 *  Sound-free, shown briefly after a fake order is placed. */
const CONFETTI_COLORS = ['#C2410C', '#F59E0B', '#BE185D', '#15803D', '#0369A1', '#7C3AED'];

export function Confetti({ onDone }: { onDone: () => void }) {
  const anims = useRef(
    Array.from({ length: 28 }, (_, i) => ({
      x: (i * 37) % 100,
      delay: (i % 7) * 90,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      fall: new Animated.Value(0),
      fade: new Animated.Value(1),
      size: 7 + ((i * 13) % 8),
    })),
  ).current;

  useEffect(() => {
    const timers = anims.map((a) =>
      setTimeout(() => {
        Animated.parallel([
          Animated.timing(a.fall, { toValue: 1, duration: 1600, useNativeDriver: true }),
          Animated.timing(a.fade, { toValue: 0, duration: 1600, useNativeDriver: true }),
        ]).start();
      }, a.delay),
    );
    const done = setTimeout(onDone, 2100);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(done);
    };
  }, [anims, onDone]);

  return (
    <View style={styles.confettiWrap} pointerEvents="none">
      {anims.map((a, i) => (
        <Animated.View
          key={i}
          style={[
            styles.confettiDot,
            {
              left: `${a.x}%`,
              width: a.size,
              height: a.size,
              backgroundColor: a.color,
              opacity: a.fade,
              transform: [
                {
                  translateY: a.fall.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-40, 520],
                  }),
                },
                {
                  rotate: a.fall.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0deg', '540deg'],
                  }),
                },
              ],
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  stars: { color: '#F59E0B', fontSize: 13, marginTop: 2 },
  ratingText: { color: COLORS.muted, fontSize: 12 },
  tile: {
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileLetter: { color: '#FFFFFF', fontWeight: '800' },
  tileCat: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginTop: 2,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 10,
    width: 170,
    marginRight: 12,
    marginBottom: 12,
  },
  cardTileWrap: { position: 'relative', alignItems: 'center' },
  tagChip: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: COLORS.primary,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  tagText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  wishBtn: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 16,
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wishIcon: { color: COLORS.muted, fontSize: 17 },
  wishIconOn: { color: COLORS.pink },
  cardName: { fontSize: 14, fontWeight: '600', color: COLORS.ink, marginTop: 8, minHeight: 36 },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 6, marginTop: 4, flexWrap: 'wrap' },
  price: { fontSize: 15, fontWeight: '800', color: COLORS.ink },
  mrp: { fontSize: 12, color: COLORS.muted, textDecorationLine: 'line-through' },
  off: { fontSize: 12, color: COLORS.green, fontWeight: '700' },
  addBtn: {
    marginTop: 8,
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
  },
  addBtnText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  confettiWrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
    zIndex: 50,
  },
  confettiDot: { position: 'absolute', top: 0, borderRadius: 3 },
});
