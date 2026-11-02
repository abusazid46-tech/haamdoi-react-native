import React from 'react';
import { View, Text, Modal, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../theme/colors';

export default function SuccessModal({ visible, orderNumber, selectedLocation, onClose }) {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          {/* Animated Check Emblem */}
          <View style={styles.checkCircle}>
            <Text style={styles.checkMark}>✓</Text>
          </View>

          <Text style={styles.title}>Order Confirmed!</Text>
          <Text style={styles.orderId}>{orderNumber}</Text>

          {/* Details Card */}
          <View style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.label}>Estimated Delivery</Text>
              <Text style={styles.valueBold}>{selectedLocation.deliveryTime}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Delivery Address</Text>
              <Text style={styles.value} numberOfLines={1}>
                {selectedLocation.address}, {selectedLocation.name}
              </Text>
            </View>
            <View style={[styles.row, { marginBottom: 0 }]}>
              <Text style={styles.label}>Payment Status</Text>
              <Text style={styles.paidChip}>✓ Paid via UPI</Text>
            </View>
          </View>

          {/* Farm Note */}
          <View style={styles.farmNote}>
            <Text style={styles.farmNoteText}>
              🌾 "Thank you for supporting traditional smallholder farmers of Assam. Your purchase preserves indigenous farming heritage."
            </Text>
          </View>

          <TouchableOpacity style={styles.btn} onPress={onClose} activeOpacity={0.8}>
            <Text style={styles.btnText}>Continue Exploring Harvest</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 24,
    alignItems: 'center',
  },
  checkCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: Colors.forest800,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    elevation: 4,
    shadowColor: Colors.forest800,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  checkMark: {
    fontSize: 32,
    color: Colors.white,
    fontWeight: '800',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.forest900,
    marginBottom: 4,
  },
  orderId: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.amberGold,
    marginBottom: 20,
  },
  card: {
    width: '100%',
    backgroundColor: '#FAF8F4',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  label: {
    fontSize: 12.5,
    color: Colors.textMuted,
  },
  value: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.textTitle,
    maxWidth: '55%',
    textAlign: 'right',
  },
  valueBold: {
    fontSize: 12.5,
    fontWeight: '800',
    color: Colors.forest900,
  },
  paidChip: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.success,
  },
  farmNote: {
    backgroundColor: '#F0F6F1',
    borderLeftWidth: 3,
    borderLeftColor: Colors.forest800,
    borderRadius: 8,
    padding: 12,
    marginBottom: 24,
    width: '100%',
  },
  farmNoteText: {
    fontSize: 12,
    color: Colors.forest900,
    lineHeight: 17,
    fontStyle: 'italic',
  },
  btn: {
    width: '100%',
    height: 48,
    backgroundColor: Colors.forest800,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    color: Colors.white,
    fontSize: 14.5,
    fontWeight: '800',
  },
});
