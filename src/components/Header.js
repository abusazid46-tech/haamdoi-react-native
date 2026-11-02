import React from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet, Platform, StatusBar } from 'react-native';
import { Colors } from '../theme/colors';

export default function Header({ selectedLocation, onOpenLocation, searchQuery, onSearchChange, onClearSearch }) {
  return (
    <View style={styles.headerContainer}>
      {/* Top Brand & Location Row */}
      <View style={styles.topRow}>
        <View style={styles.brandGroup}>
          <Image 
            source={require('../../assets/brand/logo.png')} 
            style={styles.logo} 
            resizeMode="contain" 
          />
          <View style={styles.brandTextWrap}>
            <Text style={styles.assameseScript}>হামদৈ</Text>
            <Text style={styles.brandTitle}>Haamdoi Organic</Text>
          </View>
        </View>

        <TouchableOpacity 
          style={styles.locationPill} 
          onPress={onOpenLocation} 
          activeOpacity={0.7}
        >
          <Text style={styles.locPin}>📍</Text>
          <Text style={styles.locText} numberOfLines={1}>
            {selectedLocation.name.split(',')[0]}
          </Text>
          <Text style={styles.locArrow}>▼</Text>
        </TouchableOpacity>
      </View>

      {/* Search Input Bar */}
      <View style={styles.searchBar}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.input}
          placeholder="Search mustard oil, magic rice, millets..."
          placeholderTextColor={Colors.textMuted}
          value={searchQuery}
          onChangeText={onSearchChange}
          returnKeyType="search"
          clearButtonMode="while-editing"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={onClearSearch} style={styles.clearBtn}>
            <Text style={styles.clearBtnText}>✕</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: Colors.surfaceBg,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 20) + 8 : 12,
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.04)',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  brandGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logo: {
    width: 64,
    height: 42,
    resizeMode: 'contain',
  },
  brandTextWrap: {
    justifyContent: 'center',
  },
  assameseScript: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.forest800,
    lineHeight: 18,
  },
  brandTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.amberGold,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  locationPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  locPin: {
    fontSize: 12,
    marginRight: 4,
  },
  locText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.forest900,
    maxWidth: 90,
  },
  locArrow: {
    fontSize: 8,
    color: Colors.textMuted,
    marginLeft: 4,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: Colors.border,
    paddingHorizontal: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  searchIcon: {
    fontSize: 14,
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 13.5,
    color: Colors.textTitle,
    paddingVertical: 0,
  },
  clearBtn: {
    padding: 4,
  },
  clearBtnText: {
    fontSize: 12,
    color: Colors.textMuted,
  },
});
