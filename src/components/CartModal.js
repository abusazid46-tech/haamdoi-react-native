import React, { useState } from 'react';
import { View, Text, Image, Modal, ScrollView, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import { Colors } from '../theme/colors';

export default function CartModal({ 
  visible, 
  onClose, 
  cartItems, 
  totals, 
  appliedCoupon, 
  onApplyCoupon, 
  onRemoveCoupon, 
  selectedLocation, 
  onChangeLocation, 
  onUpdateQuantity, 
  onProceedToPay 
}) {
  const [couponInput, setCouponInput] = useState('HAAMDOI20');
  const [paymentMode, setPaymentMode] = useState('upi');

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.sheetContainer}>
          <View style={styles.dragHandle} />

          {/* Sheet Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.sheetTitle}>My Organic Basket 🧺</Text>
              <Text style={styles.sheetSub}>
                {totals.totalCount} items delivering to {selectedLocation.name.split(',')[0]}
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn} activeOpacity={0.7}>
              <Text style={styles.closeBtnText}>✕</Text>
            </TouchableOpacity>
          </View>

          {cartItems.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}>🧺</Text>
              <Text style={styles.emptyTitle}>Your Basket is Empty</Text>
              <Text style={styles.emptySub}>
                Add cold-pressed Ghani Mustard Oil & GI-tagged Chokuwa Rice directly from Assam farms.
              </Text>
              <TouchableOpacity style={styles.emptyBtn} onPress={onClose}>
                <Text style={styles.emptyBtnText}>Explore Farm Harvest</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
              {/* Delivery Address Pill */}
              <View style={styles.addressBox}>
                <View style={styles.addressLeft}>
                  <Text style={styles.addressTag}>DELIVERING TO</Text>
                  <Text style={styles.addressText} numberOfLines={1}>
                    {selectedLocation.address}, {selectedLocation.name}
                  </Text>
                </View>
                <TouchableOpacity onPress={onChangeLocation}>
                  <Text style={styles.changeBtnText}>Change</Text>
                </TouchableOpacity>
              </View>

              {/* Items List */}
              <View style={styles.itemsList}>
                {cartItems.map(item => (
                  <View key={item.product.id} style={styles.itemRow}>
                    <Image source={item.product.image} style={styles.itemThumb} resizeMode="cover" />
                    <View style={styles.itemInfo}>
                      <Text style={styles.itemTitle}>{item.product.shortName}</Text>
                      <Text style={styles.itemWeight}>Pack: {item.packSize}</Text>
                      <Text style={styles.itemPrice}>₹{item.product.price} each</Text>
                    </View>

                    {/* Quantity Stepper */}
                    <View style={styles.stepper}>
                      <TouchableOpacity 
                        style={styles.stepBtn} 
                        onPress={() => onUpdateQuantity(item.product.id, -1)}
                      >
                        <Text style={styles.stepBtnText}>-</Text>
                      </TouchableOpacity>
                      <Text style={styles.stepVal}>{item.quantity}</Text>
                      <TouchableOpacity 
                        style={styles.stepBtn} 
                        onPress={() => onUpdateQuantity(item.product.id, 1)}
                      >
                        <Text style={styles.stepBtnText}>+</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
              </View>

              {/* Coupon Section */}
              {appliedCoupon ? (
                <View style={styles.appliedCouponBox}>
                  <View>
                    <Text style={styles.appliedCouponTitle}>🎟️ {appliedCoupon} Applied</Text>
                    <Text style={styles.appliedCouponSub}>20% Off - Saved ₹{totals.discountAmount}</Text>
                  </View>
                  <TouchableOpacity onPress={onRemoveCoupon}>
                    <Text style={styles.removeCouponText}>Remove</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View style={styles.couponInputRow}>
                  <TextInput
                    style={styles.couponInput}
                    placeholder="Enter coupon (HAAMDOI20)"
                    value={couponInput}
                    onChangeText={setCouponInput}
                    autoCapitalize="characters"
                  />
                  <TouchableOpacity 
                    style={styles.couponBtn} 
                    onPress={() => onApplyCoupon(couponInput)}
                  >
                    <Text style={styles.couponBtnText}>Apply</Text>
                  </TouchableOpacity>
                </View>
              )}

              {/* Bill Summary */}
              <View style={styles.billBox}>
                <View style={styles.billRow}>
                  <Text style={styles.billLabel}>Item Total ({totals.totalCount} items)</Text>
                  <Text style={styles.billVal}>₹{totals.subtotal}</Text>
                </View>

                {appliedCoupon && (
                  <View style={styles.billRow}>
                    <Text style={[styles.billLabel, { color: Colors.success, fontWeight: '700' }]}>
                      Organic Harvest Discount (20%)
                    </Text>
                    <Text style={[styles.billVal, { color: Colors.success, fontWeight: '700' }]}>
                      - ₹{totals.discountAmount}
                    </Text>
                  </View>
                )}

                <View style={styles.billRow}>
                  <Text style={styles.billLabel}>Farm Delivery Charge</Text>
                  <Text style={[styles.billVal, totals.deliveryFee === 'FREE' && { color: Colors.success, fontWeight: '800' }]}>
                    {totals.deliveryFee}
                  </Text>
                </View>

                <View style={[styles.billRow, styles.totalRow]}>
                  <Text style={styles.totalLabel}>To Pay</Text>
                  <Text style={styles.totalVal}>₹{totals.grandTotal}</Text>
                </View>
              </View>

              {/* Payment Mode Selector */}
              <View style={styles.paymentSection}>
                <TouchableOpacity
                  style={[styles.paymentChip, paymentMode === 'upi' && styles.paymentChipActive]}
                  onPress={() => setPaymentMode('upi')}
                  activeOpacity={0.7}
                >
                  <View>
                    <Text style={styles.paymentTitle}>Instant 1-Tap UPI (Recommended)</Text>
                    <Text style={styles.paymentSub}>Google Pay, PhonePe, Paytm, BHIM</Text>
                  </View>
                  <Text style={styles.paymentIcon}>⚡ 🇮🇳</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.paymentChip, paymentMode === 'cod' && styles.paymentChipActive]}
                  onPress={() => setPaymentMode('cod')}
                  activeOpacity={0.7}
                >
                  <View>
                    <Text style={styles.paymentTitle}>Cash on Delivery</Text>
                    <Text style={styles.paymentSub}>Pay cash when local farm driver arrives</Text>
                  </View>
                  <Text style={styles.paymentIcon}>💵</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          )}

          {/* Sticky Pay CTA */}
          {cartItems.length > 0 && (
            <TouchableOpacity 
              style={styles.payBtn} 
              onPress={() => onProceedToPay(paymentMode)}
              activeOpacity={0.8}
            >
              <Text style={styles.payBtnText}>Proceed to Pay ₹{totals.grandTotal} →</Text>
            </TouchableOpacity>
          )}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sheetTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.forest900,
  },
  sheetSub: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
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
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.forest900,
    marginBottom: 6,
  },
  emptySub: {
    fontSize: 13,
    color: Colors.textMuted,
    textAlign: 'center',
    maxWidth: 260,
    marginBottom: 20,
    lineHeight: 18,
  },
  emptyBtn: {
    backgroundColor: Colors.forest800,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 22,
  },
  emptyBtnText: {
    color: Colors.white,
    fontWeight: '700',
    fontSize: 14,
  },
  addressBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FAF8F4',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 14,
    padding: 12,
    marginBottom: 14,
  },
  addressLeft: {
    flex: 1,
    marginRight: 10,
  },
  addressTag: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.forest800,
    marginBottom: 2,
  },
  addressText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.forest900,
  },
  changeBtnText: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.amberGold,
  },
  itemsList: {
    marginBottom: 16,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  itemThumb: {
    width: 54,
    height: 54,
    borderRadius: 10,
    backgroundColor: '#F5EFE6',
    marginRight: 12,
  },
  itemInfo: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textTitle,
    marginBottom: 2,
  },
  itemWeight: {
    fontSize: 11,
    color: Colors.textMuted,
  },
  itemPrice: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.forest900,
    marginTop: 2,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: 18,
    backgroundColor: Colors.white,
  },
  stepBtn: {
    width: 28,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.forest900,
  },
  stepVal: {
    width: 24,
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '800',
    color: Colors.forest900,
  },
  couponInputRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  couponInput: {
    flex: 1,
    height: 42,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textTitle,
  },
  couponBtn: {
    backgroundColor: Colors.amberGold,
    paddingHorizontal: 18,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  couponBtnText: {
    color: Colors.white,
    fontWeight: '800',
    fontSize: 13,
  },
  appliedCouponBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    borderRadius: 12,
    padding: 10,
    marginBottom: 16,
  },
  appliedCouponTitle: {
    fontSize: 12.5,
    fontWeight: '800',
    color: '#065F46',
  },
  appliedCouponSub: {
    fontSize: 11,
    color: '#047857',
  },
  removeCouponText: {
    color: Colors.error,
    fontSize: 12,
    fontWeight: '800',
  },
  billBox: {
    backgroundColor: '#FAF8F4',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
  },
  billRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  billLabel: {
    fontSize: 12.5,
    color: Colors.textBody,
  },
  billVal: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textTitle,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: Colors.borderDark,
    paddingTop: 8,
    marginTop: 4,
    marginBottom: 0,
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.forest900,
  },
  totalVal: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.forest900,
  },
  paymentSection: {
    marginBottom: 10,
  },
  paymentChip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: 14,
    padding: 12,
    marginBottom: 8,
    backgroundColor: Colors.white,
  },
  paymentChipActive: {
    borderColor: Colors.forest800,
    backgroundColor: Colors.forest50,
  },
  paymentTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.forest900,
  },
  paymentSub: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
  },
  paymentIcon: {
    fontSize: 16,
  },
  payBtn: {
    backgroundColor: Colors.forest800,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: Colors.forest800,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  payBtnText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '800',
  },
});
