import React, { useState } from 'react';
import { View, Text, Image, Modal, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../theme/colors';

export default function ProductDetailModal({ visible, product, onClose, onAddToCart }) {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState(product.packSizes ? product.packSizes[0] : 'Standard');
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    onAddToCart(product, quantity, selectedSize);
    setQuantity(1);
    onClose();
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.sheetContainer}>
          {/* Header Drag Bar */}
          <View style={styles.dragHandle} />

          {/* Close Button & Badge */}
          <View style={styles.topBar}>
            <View style={[styles.badge, { backgroundColor: product.badgeColor || Colors.forest800 }]}>
              <Text style={styles.badgeText}>{product.badge}</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn} activeOpacity={0.7}>
              <Text style={styles.closeBtnText}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            {/* Big Hero Image */}
            <View style={styles.imageBox}>
              <Image source={product.image} style={styles.productImage} resizeMode="contain" />
            </View>

            {/* Title & Regional Names */}
            <Text style={styles.assamese}>{product.assameseName}</Text>
            <Text style={styles.productName}>{product.name}</Text>

            {/* Rating */}
            <View style={styles.ratingRow}>
              <Text style={styles.star}>★</Text>
              <Text style={styles.rating}>{product.rating}</Text>
              <Text style={styles.reviews}>({product.reviewsCount} Verified Assam Customers)</Text>
            </View>

            {/* Price Row */}
            <View style={styles.priceRow}>
              <Text style={styles.price}>₹{product.price}</Text>
              <Text style={styles.strikePrice}>₹{product.originalPrice}</Text>
              <View style={styles.discountBadge}>
                <Text style={styles.discountText}>{product.discount}</Text>
              </View>
            </View>

            {/* Farmer & Purity Trust Card */}
            <View style={styles.farmerCard}>
              <Text style={styles.farmerTag}>🌾 100% Direct Farm Traceability</Text>
              <Text style={styles.originTitle}>{product.origin}</Text>
              <Text style={styles.farmerSub}>Grown by: {product.farmer}</Text>
              <Text style={styles.description}>{product.description}</Text>
            </View>

            {/* Pack Size Selector */}
            {product.packSizes && product.packSizes.length > 0 && (
              <View style={styles.sizeSection}>
                <Text style={styles.sectionTitle}>SELECT PACK SIZE</Text>
                <View style={styles.pillRow}>
                  {product.packSizes.map((size) => (
                    <TouchableOpacity
                      key={size}
                      style={[styles.sizePill, selectedSize === size && styles.sizePillActive]}
                      onPress={() => setSelectedSize(size)}
                      activeOpacity={0.7}
                    >
                      <Text style={[styles.sizePillText, selectedSize === size && styles.sizePillTextActive]}>
                        {size}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            {/* Key Purity Highlights */}
            {product.highlights && (
              <View style={styles.highlightsBox}>
                <Text style={styles.sectionTitle}>PURITY STANDARDS</Text>
                {product.highlights.map((h, idx) => (
                  <View key={idx} style={styles.bulletRow}>
                    <Text style={styles.bulletCheck}>✓</Text>
                    <Text style={styles.bulletText}>{h}</Text>
                  </View>
                ))}
              </View>
            )}
          </ScrollView>

          {/* Sticky Bottom Actions */}
          <View style={styles.bottomBar}>
            {/* Stepper */}
            <View style={styles.stepper}>
              <TouchableOpacity
                style={styles.stepperBtn}
                onPress={() => quantity > 1 && setQuantity(q => q - 1)}
              >
                <Text style={styles.stepperBtnText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.stepperVal}>{quantity}</Text>
              <TouchableOpacity
                style={styles.stepperBtn}
                onPress={() => setQuantity(q => q + 1)}
              >
                <Text style={styles.stepperBtnText}>+</Text>
              </TouchableOpacity>
            </View>

            {/* Add Button */}
            <TouchableOpacity
              style={styles.addToCartBtn}
              onPress={handleAddToCart}
              activeOpacity={0.8}
            >
              <Text style={styles.addToCartText}>
                🧺 Add to Basket • ₹{(product.price * quantity).toFixed(2)}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)',
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    maxHeight: '90%',
    paddingTop: 10,
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  dragHandle: {
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#D9D3C7',
    alignSelf: 'center',
    marginBottom: 12,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    color: Colors.white,
    fontSize: 11,
    fontWeight: '800',
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F1ECE2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: {
    fontSize: 16,
    color: Colors.textTitle,
    fontWeight: '700',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  imageBox: {
    width: '100%',
    height: 220,
    backgroundColor: '#F5EFE6',
    borderRadius: 16,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  productImage: {
    width: '90%',
    height: '90%',
  },
  assamese: {
    fontSize: 13,
    color: Colors.amberGold,
    fontWeight: '800',
    marginBottom: 4,
  },
  productName: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.forest900,
    lineHeight: 26,
    marginBottom: 8,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 10,
  },
  star: {
    color: Colors.mustard,
    fontSize: 14,
  },
  rating: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.forest900,
  },
  reviews: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    marginBottom: 16,
  },
  price: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.forest900,
  },
  strikePrice: {
    fontSize: 14,
    color: Colors.textMuted,
    textDecorationLine: 'line-through',
  },
  discountBadge: {
    backgroundColor: '#FFF1F2',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  discountText: {
    color: Colors.error,
    fontSize: 12,
    fontWeight: '800',
  },
  farmerCard: {
    backgroundColor: '#F6F8F3',
    borderWidth: 1,
    borderColor: '#DCE6D9',
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
  },
  farmerTag: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.forest800,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  originTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.forest900,
  },
  farmerSub: {
    fontSize: 12,
    color: Colors.forest700,
    marginBottom: 6,
  },
  description: {
    fontSize: 12.5,
    lineHeight: 18,
    color: Colors.textBody,
  },
  sizeSection: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.textMuted,
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  pillRow: {
    flexDirection: 'row',
    gap: 8,
  },
  sizePill: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
  },
  sizePillActive: {
    backgroundColor: Colors.forest800,
    borderColor: Colors.forest800,
  },
  sizePillText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textBody,
  },
  sizePillTextActive: {
    color: Colors.white,
  },
  highlightsBox: {
    backgroundColor: '#FAF8F4',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 6,
  },
  bulletCheck: {
    color: Colors.forest700,
    fontSize: 14,
    fontWeight: '800',
  },
  bulletText: {
    fontSize: 12.5,
    color: Colors.textBody,
  },
  bottomBar: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: 24,
    backgroundColor: Colors.white,
    overflow: 'hidden',
  },
  stepperBtn: {
    width: 38,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepperBtnText: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.forest900,
  },
  stepperVal: {
    width: 30,
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '800',
    color: Colors.forest900,
  },
  addToCartBtn: {
    flex: 1,
    height: 48,
    backgroundColor: Colors.forest800,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: Colors.forest800,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  addToCartText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '800',
  },
});
