import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../theme/colors';

export default function ProductCard({ product, onPress, onQuickAdd }) {
  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => onPress(product)} 
      activeOpacity={0.88}
    >
      {/* Purity Tag */}
      <View style={[styles.badge, { backgroundColor: product.badgeColor || Colors.forest800 }]}>
        <Text style={styles.badgeText}>{product.badge}</Text>
      </View>

      {/* Image Thumbnail */}
      <View style={styles.imageBox}>
        <Image 
          source={product.image} 
          style={styles.productImage} 
          resizeMode="cover" 
        />
      </View>

      {/* Product Details */}
      <Text style={styles.assamese}>{product.assameseName}</Text>
      <Text style={styles.title} numberOfLines={2}>{product.shortName}</Text>

      {/* Star Rating */}
      <View style={styles.ratingRow}>
        <Text style={styles.star}>★</Text>
        <Text style={styles.ratingText}>{product.rating}</Text>
        <Text style={styles.reviewsText}>({product.reviewsCount})</Text>
      </View>

      {/* Price & Add Action Row */}
      <View style={styles.actionRow}>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Text style={styles.strikePrice}>₹{product.originalPrice}</Text>
        </View>

        <TouchableOpacity 
          style={styles.addBtn} 
          onPress={() => onQuickAdd(product)}
          activeOpacity={0.7}
        >
          <Text style={styles.addBtnText}>+</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 12,
    margin: 6,
    borderWidth: 1,
    borderColor: Colors.border,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    position: 'relative',
    justifyContent: 'space-between',
  },
  badge: {
    position: 'absolute',
    top: 8,
    left: 8,
    zIndex: 10,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeText: {
    color: Colors.white,
    fontSize: 9,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  imageBox: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 10,
    backgroundColor: '#F5EFE6',
    overflow: 'hidden',
    marginBottom: 8,
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  assamese: {
    fontSize: 10.5,
    color: Colors.amberGold,
    fontWeight: '700',
    marginBottom: 2,
  },
  title: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textTitle,
    lineHeight: 18,
    height: 36,
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginBottom: 8,
  },
  star: {
    color: Colors.mustard,
    fontSize: 11,
  },
  ratingText: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.forest900,
  },
  reviewsText: {
    fontSize: 10.5,
    color: Colors.textMuted,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 'auto',
  },
  priceContainer: {
    flexDirection: 'column',
  },
  price: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.forest900,
  },
  strikePrice: {
    fontSize: 10.5,
    color: Colors.textMuted,
    textDecorationLine: 'line-through',
  },
  addBtn: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: Colors.forest800,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: Colors.forest800,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  addBtnText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: '700',
    marginTop: -2,
  },
});
