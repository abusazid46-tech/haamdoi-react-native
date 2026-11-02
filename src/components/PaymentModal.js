import React, { useState } from 'react';
import { View, Text, Modal, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { Colors } from '../theme/colors';

export default function PaymentModal({ visible, totals, onClose, onSuccess }) {
  const [processing, setProcessing] = useState(false);
  const [activeApp, setActiveApp] = useState('Google Pay');

  const handlePay = (appName) => {
    setActiveApp(appName);
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      onSuccess();
    }, 1200);
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          {processing ? (
            <View style={styles.processingWrap}>
              <ActivityIndicator size="large" color={Colors.forest800} />
              <Text style={styles.processingTitle}>Authorizing via {activeApp}...</Text>
              <Text style={styles.processingSub}>Securing transaction with Haamdoi Organic Assam</Text>
            </View>
          ) : (
            <>
              <View style={styles.header}>
                <Text style={styles.title}>1-Tap UPI Secure Payment</Text>
                <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                  <Text style={styles.closeBtnText}>✕</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.merchantCard}>
                <Text style={styles.merchantLabel}>Paying Verified Agricultural Merchant</Text>
                <Text style={styles.merchantName}>Haamdoi Organic (Jorhat, Assam)</Text>
                <Text style={styles.merchantUpi}>haamdoi@axisbank • Verified 🌿</Text>
              </View>

              <View style={styles.amountBox}>
                <Text style={styles.amountLabel}>Total Payable Amount</Text>
                <Text style={styles.amountValue}>₹{totals.grandTotal}</Text>
              </View>

              <Text style={styles.selectText}>Select UPI App on this Device:</Text>

              <View style={styles.upiGrid}>
                <TouchableOpacity 
                  style={styles.upiBtn} 
                  onPress={() => handlePay('Google Pay')}
                  activeOpacity={0.7}
                >
                  <Text style={styles.upiIcon}>🟢</Text>
                  <Text style={styles.upiLabel}>Google Pay</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={styles.upiBtn} 
                  onPress={() => handlePay('PhonePe')}
                  activeOpacity={0.7}
                >
                  <Text style={styles.upiIcon}>🟣</Text>
                  <Text style={styles.upiLabel}>PhonePe</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={styles.upiBtn} 
                  onPress={() => handlePay('Paytm UPI')}
                  activeOpacity={0.7}
                >
                  <Text style={styles.upiIcon}>🔵</Text>
                  <Text style={styles.upiLabel}>Paytm</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity 
                style={styles.simulateBtn} 
                onPress={() => handlePay('1-Tap UPI Intent')}
                activeOpacity={0.8}
              >
                <Text style={styles.simulateBtnText}>Simulate Instant UPI Authorization</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  container: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: Colors.white,
    borderRadius: 24,
    padding: 22,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.forest900,
  },
  closeBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F1ECE2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textTitle,
  },
  merchantCard: {
    backgroundColor: '#F6F8F3',
    borderWidth: 1,
    borderColor: '#DCE6D9',
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
  },
  merchantLabel: {
    fontSize: 10.5,
    color: Colors.textMuted,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  merchantName: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.forest900,
    marginTop: 2,
  },
  merchantUpi: {
    fontSize: 11,
    color: Colors.forest700,
    fontWeight: '700',
    marginTop: 2,
  },
  amountBox: {
    backgroundColor: '#FAF8F4',
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    marginBottom: 16,
  },
  amountLabel: {
    fontSize: 11,
    color: Colors.textMuted,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  amountValue: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.forest900,
    marginTop: 2,
  },
  selectText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textBody,
    marginBottom: 10,
  },
  upiGrid: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  upiBtn: {
    flex: 1,
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  upiIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  upiLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.textTitle,
  },
  simulateBtn: {
    backgroundColor: Colors.forest800,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
  simulateBtnText: {
    color: Colors.white,
    fontSize: 13.5,
    fontWeight: '800',
  },
  processingWrap: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  processingTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.forest900,
    marginTop: 16,
  },
  processingSub: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 6,
  },
});
