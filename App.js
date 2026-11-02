import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, FlatList, ScrollView, 
  TouchableOpacity, SafeAreaView, StatusBar, Linking, Alert 
} from 'react-native';
import { Colors } from './src/theme/colors';
import { PRODUCTS, CATEGORIES, LOCATIONS } from './src/data/products';
import Header from './src/components/Header';
import HeroCarousel from './src/components/HeroCarousel';
import ProductCard from './src/components/ProductCard';
import ProductDetailModal from './src/components/ProductDetailModal';
import CartModal from './src/components/CartModal';
import LocationModal from './src/components/LocationModal';
import PaymentModal from './src/components/PaymentModal';
import SuccessModal from './src/components/SuccessModal';

export default function App() {
  // Navigation & Filter State
  const [currentTab, setCurrentTab] = useState('harvest'); // 'harvest' | 'categories' | 'story' | 'orders' | 'profile'
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState(LOCATIONS[0]);

  // Cart State (Initialized with sample products)
  const [cart, setCart] = useState({
    'ghani-mustard-oil': { quantity: 1, packSize: '500 ml' },
    'chokuwa-magic-rice': { quantity: 1, packSize: '1 kg' }
  });
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  // Modals Visibility
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartModalVisible, setCartModalVisible] = useState(false);
  const [locationModalVisible, setLocationModalVisible] = useState(false);
  const [paymentModalVisible, setPaymentModalVisible] = useState(false);
  const [successModalVisible, setSuccessModalVisible] = useState(false);
  const [confirmedOrderId, setConfirmedOrderId] = useState('Order #HMD-2026-9842');

  // Cart Helpers
  const getCartItems = () => {
    return Object.keys(cart).map(id => {
      const product = PRODUCTS.find(p => p.id === id);
      return {
        product,
        quantity: cart[id].quantity,
        packSize: cart[id].packSize
      };
    }).filter(i => i.product && i.quantity > 0);
  };

  const getCartTotals = () => {
    const items = getCartItems();
    const subtotal = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
    
    let discountAmount = 0;
    if (appliedCoupon === 'HAAMDOI20') {
      discountAmount = subtotal * 0.20;
    }
    
    const deliveryFee = subtotal > 499 ? 0 : 49;
    const grandTotal = Math.max(0, subtotal - discountAmount + deliveryFee);
    
    return {
      subtotal: subtotal.toFixed(2),
      totalCount,
      discountAmount: discountAmount.toFixed(2),
      deliveryFee: deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`,
      grandTotal: grandTotal.toFixed(2)
    };
  };

  // Cart Actions
  const handleQuickAdd = (product) => {
    setCart(prev => ({
      ...prev,
      [product.id]: {
        quantity: (prev[product.id]?.quantity || 0) + 1,
        packSize: prev[product.id]?.packSize || product.packSizes[0]
      }
    }));
  };

  const handleDetailAdd = (product, qty, size) => {
    setCart(prev => ({
      ...prev,
      [product.id]: {
        quantity: (prev[product.id]?.quantity || 0) + qty,
        packSize: size
      }
    }));
  };

  const handleUpdateQuantity = (prodId, delta) => {
    setCart(prev => {
      const cur = prev[prodId];
      if (!cur) return prev;
      const nextQty = cur.quantity + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[prodId];
        return copy;
      }
      return {
        ...prev,
        [prodId]: { ...cur, quantity: nextQty }
      };
    });
  };

  const handleApplyCoupon = (code) => {
    if (code.trim().toUpperCase() === 'HAAMDOI20') {
      setAppliedCoupon('HAAMDOI20');
      Alert.alert('Coupon Applied! 🎉', 'You saved 20% on your organic order.');
    } else {
      Alert.alert('Invalid Coupon', 'Please try coupon code HAAMDOI20');
    }
  };

  const handlePaymentSuccess = () => {
    setPaymentModalVisible(false);
    setCart({});
    setConfirmedOrderId(`Order #HMD-2026-${Math.floor(1000 + Math.random() * 9000)}`);
    setSuccessModalVisible(true);
  };

  // Filtered Products
  const filteredProducts = PRODUCTS.filter(prod => {
    const matchCat = selectedCategory === 'all' || prod.category === selectedCategory;
    const matchSearch = !searchQuery || 
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.assameseName.includes(searchQuery);
    return matchCat && matchSearch;
  });

  const totals = getCartTotals();

  // Tab View Renderers
  const renderHarvestTab = () => (
    <FlatList
      data={filteredProducts}
      numColumns={2}
      keyExtractor={item => item.id}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.catalogList}
      ListHeaderComponent={() => (
        <View>
          {/* Autoscrolling Hero Carousel with 3 Regional Banners */}
          <HeroCarousel onSelectCategory={setSelectedCategory} />

          {/* Trust Strip */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.trustStrip}>
            <View style={styles.trustPill}><Text style={styles.trustText}>🪵 Wooden Kolhu Pressed</Text></View>
            <View style={styles.trustPill}><Text style={styles.trustText}>🌱 Zero Chemicals</Text></View>
            <View style={styles.trustPill}><Text style={styles.trustText}>⚡ Free Delivery ₹499+</Text></View>
            <View style={styles.trustPill}><Text style={styles.trustText}>🧪 Lab Certified Purity</Text></View>
          </ScrollView>

          {/* Category Chips */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catStrip}>
            {CATEGORIES.map(cat => (
              <TouchableOpacity
                key={cat.id}
                style={[styles.catChip, selectedCategory === cat.id && styles.catChipActive]}
                onPress={() => setSelectedCategory(cat.id)}
                activeOpacity={0.7}
              >
                <Text style={styles.catIcon}>{cat.icon}</Text>
                <Text style={[styles.catName, selectedCategory === cat.id && styles.catNameActive]}>
                  {cat.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Section Heading */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {selectedCategory === 'all' ? 'All Farm Products' : CATEGORIES.find(c => c.id === selectedCategory)?.name}
            </Text>
            <Text style={styles.sectionCount}>{filteredProducts.length} Available</Text>
          </View>
        </View>
      )}
      renderItem={({ item }) => (
        <ProductCard
          product={item}
          onPress={(prod) => {
            setSelectedProduct(prod);
            setDetailModalVisible(true);
          }}
          onQuickAdd={handleQuickAdd}
        />
      )}
    />
  );

  const renderCategoriesTab = () => (
    <ScrollView style={styles.tabContent} showsVerticalScrollIndicator={false}>
      <Text style={styles.pageTitle}>Farm Categories</Text>
      <Text style={styles.pageSub}>Explore our chemical-free indigenous harvest</Text>

      {CATEGORIES.filter(c => c.id !== 'all').map(cat => {
        const count = PRODUCTS.filter(p => p.category === cat.id).length;
        return (
          <TouchableOpacity
            key={cat.id}
            style={styles.catCard}
            onPress={() => {
              setSelectedCategory(cat.id);
              setCurrentTab('harvest');
            }}
            activeOpacity={0.7}
          >
            <Text style={styles.catCardIcon}>{cat.icon}</Text>
            <View style={styles.catCardInfo}>
              <Text style={styles.catCardTitle}>{cat.name}</Text>
              <Text style={styles.catCardSub}>{count} Organic Offerings Available</Text>
            </View>
            <Text style={styles.catCardArrow}>View →</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );

  const renderStoryTab = () => (
    <ScrollView style={styles.tabContent} showsVerticalScrollIndicator={false}>
      <View style={styles.storyHero}>
        <Text style={styles.storyTag}>Our Indigenous Heritage</Text>
        <Text style={styles.storyTitle}>From Jorhat Fields Directly to Your Kitchen</Text>
        <Text style={styles.storyText}>
          Haamdoi Organic (হামদৈ) was founded in Jorhat, Assam with a singular mission: to protect indigenous Assamese farming wisdom, support local smallholders, and bring unadulterated cold-pressed oils, magic brown rice, and native millets directly to families across India.
        </Text>
      </View>

      <Text style={styles.storyHeading}>Why Traditional Ghani & Dhiki Matters</Text>

      <View style={styles.infoBox}>
        <Text style={styles.infoTag}>🪵 Traditional Wooden Kolhu (Ghani)</Text>
        <Text style={styles.infoDesc}>
          Modern industrial refined oils are stripped of nutrients at 200°C with chemical hexane solvents. Haamdoi Ghani Mustard Oil is pressed below 40°C in seasoned wooden churners, retaining 100% natural pungency and Vitamin E.
        </Text>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoTag}>🌾 GI-Tagged Chokuwa Magic Rice</Text>
        <Text style={styles.infoDesc}>
          Cultivated across the fertile alluvial banks of the Brahmaputra in Jorhat. This miraculous heritage rice turns tender when soaked in normal ambient water—no cooking fuel required.
        </Text>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoTag}>📍 Jorhat Operational Hub</Text>
        <Text style={styles.infoDesc}>
          Boruah Cariali, Bye Lane 1, Jorhat, Assam - 785001{'\n'}
          Direct Farm Line: +91 6913100301{'\n'}
          E-mail: info@haamdoiorganic.com
        </Text>
      </View>
    </ScrollView>
  );

  const renderOrdersTab = () => (
    <ScrollView style={styles.tabContent} showsVerticalScrollIndicator={false}>
      <Text style={styles.pageTitle}>My Farm Orders</Text>
      <Text style={styles.pageSub}>Track your chemical-free indigenous deliveries</Text>

      <View style={styles.orderCard}>
        <View style={styles.orderTop}>
          <View>
            <Text style={styles.orderTag}>ACTIVE DISPATCH</Text>
            <Text style={styles.orderNumber}>Order #HMD-2026-9842</Text>
          </View>
          <View style={styles.transitPill}>
            <Text style={styles.transitText}>In Transit</Text>
          </View>
        </View>

        <Text style={styles.orderItemsText}>
          1x Ghani Mithatal Mustard Oil (500ml), 1x Chokuwa Magic Rice (1kg)
        </Text>

        <View style={styles.timeline}>
          <View style={styles.timelineItem}>
            <Text style={styles.timelineTitle}>✓ Freshly Cold-Pressed & Packed</Text>
            <Text style={styles.timelineSub}>Jorhat Farm Unit (Today, 8:30 AM)</Text>
          </View>
          <View style={styles.timelineItem}>
            <Text style={[styles.timelineTitle, { color: Colors.forest800 }]}>
              ● Out for Delivery with Local Courier
            </Text>
            <Text style={styles.timelineSub}>Assigned to Jorhat City Dispatch (ETA: 45 mins)</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );

  const renderProfileTab = () => (
    <ScrollView style={styles.tabContent} showsVerticalScrollIndicator={false}>
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>হ</Text>
        </View>
        <View>
          <Text style={styles.profileName}>Haamdoi Patron</Text>
          <Text style={styles.profileContact}>patron@haamdoiorganic.com • +91 6913100301</Text>
        </View>
      </View>

      <View style={styles.menuCard}>
        <TouchableOpacity 
          style={styles.menuItem} 
          onPress={() => Alert.alert('Language / ভাষা', 'English • অসমীয়া • हिंदी supported')}
        >
          <View>
            <Text style={styles.menuTitle}>🌐 App Language / ভাষা</Text>
            <Text style={styles.menuSub}>English • অসমীয়া • हिंदी</Text>
          </View>
          <Text style={styles.menuArrow}>Change →</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => Alert.alert('Farmer Collective', 'Vendor registration for local Assam growers is open.')}
        >
          <View>
            <Text style={styles.menuTitle}>🤝 Partner Farmer Registration</Text>
            <Text style={styles.menuSub}>Join Haamdoi Organic Agricultural Collective</Text>
          </View>
          <Text style={styles.menuArrow}>Apply →</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.menuItem, { borderBottomWidth: 0 }]}
          onPress={() => Linking.openURL('https://wa.me/916913100301?text=Hello%20Haamdoi%20Organic')}
        >
          <View>
            <Text style={styles.menuTitle}>💬 WhatsApp Farm Support</Text>
            <Text style={styles.menuSub}>+91 6913100301 (Mon-Sat, 9AM-6PM)</Text>
          </View>
          <Text style={[styles.menuArrow, { color: Colors.success }]}>Open →</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.versionText}>
        Haamdoi Organic (হামদৈ) App v2.4.0{'\n'}
        Jorhat, Boruah Cariali, Assam, India{'\n'}
        Local • Natural • Organic
      </Text>
    </ScrollView>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.surfaceBg} />

      {/* Main App Top Header */}
      <Header
        selectedLocation={selectedLocation}
        onOpenLocation={() => setLocationModalVisible(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onClearSearch={() => setSearchQuery('')}
      />

      {/* Body Views */}
      <View style={styles.bodyContainer}>
        {currentTab === 'harvest' && renderHarvestTab()}
        {currentTab === 'categories' && renderCategoriesTab()}
        {currentTab === 'story' && renderStoryTab()}
        {currentTab === 'orders' && renderOrdersTab()}
        {currentTab === 'profile' && renderProfileTab()}
      </View>

      {/* Floating Basket Mini Bar */}
      {totals.totalCount > 0 && (currentTab === 'harvest' || currentTab === 'categories') && (
        <TouchableOpacity 
          style={styles.floatingCart} 
          onPress={() => setCartModalVisible(true)}
          activeOpacity={0.9}
        >
          <View style={styles.floatingCartLeft}>
            <Text style={styles.floatingIcon}>🧺</Text>
            <View>
              <Text style={styles.floatingCount}>{totals.totalCount} items in basket</Text>
              <Text style={styles.floatingPrice}>₹{totals.grandTotal}</Text>
            </View>
          </View>
          <Text style={styles.floatingRight}>View Basket →</Text>
        </TouchableOpacity>
      )}

      {/* Bottom Tab Bar */}
      <View style={styles.bottomNav}>
        <TouchableOpacity 
          style={styles.navItem} 
          onPress={() => setCurrentTab('harvest')}
          activeOpacity={0.7}
        >
          <Text style={[styles.navIcon, currentTab === 'harvest' && styles.navIconActive]}>🌾</Text>
          <Text style={[styles.navLabel, currentTab === 'harvest' && styles.navLabelActive]}>Harvest</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.navItem} 
          onPress={() => setCurrentTab('categories')}
          activeOpacity={0.7}
        >
          <Text style={[styles.navIcon, currentTab === 'categories' && styles.navIconActive]}>🗂️</Text>
          <Text style={[styles.navLabel, currentTab === 'categories' && styles.navLabelActive]}>Categories</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.navItem} 
          onPress={() => setCurrentTab('story')}
          activeOpacity={0.7}
        >
          <Text style={[styles.navIcon, currentTab === 'story' && styles.navIconActive]}>🌱</Text>
          <Text style={[styles.navLabel, currentTab === 'story' && styles.navLabelActive]}>Farm Story</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.navItem} 
          onPress={() => setCurrentTab('orders')}
          activeOpacity={0.7}
        >
          <Text style={[styles.navIcon, currentTab === 'orders' && styles.navIconActive]}>📦</Text>
          <Text style={[styles.navLabel, currentTab === 'orders' && styles.navLabelActive]}>Orders</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.navItem} 
          onPress={() => setCurrentTab('profile')}
          activeOpacity={0.7}
        >
          <Text style={[styles.navIcon, currentTab === 'profile' && styles.navIconActive]}>👤</Text>
          <Text style={[styles.navLabel, currentTab === 'profile' && styles.navLabelActive]}>Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.navItem} 
          onPress={() => setCartModalVisible(true)}
          activeOpacity={0.7}
        >
          <View style={styles.cartIconWrap}>
            <Text style={styles.navIcon}>🧺</Text>
            {totals.totalCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{totals.totalCount}</Text>
              </View>
            )}
          </View>
          <Text style={styles.navLabel}>Basket</Text>
        </TouchableOpacity>
      </View>

      {/* Modals */}
      <ProductDetailModal
        visible={detailModalVisible}
        product={selectedProduct}
        onClose={() => setDetailModalVisible(false)}
        onAddToCart={handleDetailAdd}
      />

      <CartModal
        visible={cartModalVisible}
        onClose={() => setCartModalVisible(false)}
        cartItems={getCartItems()}
        totals={totals}
        appliedCoupon={appliedCoupon}
        onApplyCoupon={handleApplyCoupon}
        onRemoveCoupon={() => setAppliedCoupon(null)}
        selectedLocation={selectedLocation}
        onChangeLocation={() => {
          setCartModalVisible(false);
          setLocationModalVisible(true);
        }}
        onUpdateQuantity={handleUpdateQuantity}
        onProceedToPay={(mode) => {
          setCartModalVisible(false);
          if (mode === 'cod') {
            handlePaymentSuccess();
          } else {
            setPaymentModalVisible(true);
          }
        }}
      />

      <LocationModal
        visible={locationModalVisible}
        selectedLocation={selectedLocation}
        onSelectLocation={(loc) => {
          setSelectedLocation(loc);
          setLocationModalVisible(false);
        }}
        onClose={() => setLocationModalVisible(false)}
      />

      <PaymentModal
        visible={paymentModalVisible}
        totals={totals}
        onClose={() => setPaymentModalVisible(false)}
        onSuccess={handlePaymentSuccess}
      />

      <SuccessModal
        visible={successModalVisible}
        orderNumber={confirmedOrderId}
        selectedLocation={selectedLocation}
        onClose={() => {
          setSuccessModalVisible(false);
          setCurrentTab('harvest');
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.surfaceBg,
  },
  bodyContainer: {
    flex: 1,
    paddingBottom: 68,
  },
  catalogList: {
    paddingHorizontal: 10,
    paddingBottom: 90,
  },
  heroBanner: {
    backgroundColor: Colors.forest800,
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 6,
    marginTop: 8,
    marginBottom: 12,
  },
  heroTag: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  heroTagText: {
    color: '#FFE699',
    fontSize: 10.5,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.white,
    lineHeight: 28,
    marginBottom: 6,
  },
  heroSub: {
    fontSize: 12.5,
    color: 'rgba(255,255,255,0.88)',
    lineHeight: 18,
    marginBottom: 14,
  },
  heroBtn: {
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  heroBtnText: {
    color: Colors.forest900,
    fontSize: 12.5,
    fontWeight: '800',
  },
  trustStrip: {
    paddingHorizontal: 6,
    gap: 8,
    marginBottom: 12,
  },
  trustPill: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },
  trustText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.textBody,
  },
  catStrip: {
    paddingHorizontal: 6,
    gap: 8,
    marginBottom: 16,
  },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.border,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  catChipActive: {
    backgroundColor: Colors.forest800,
    borderColor: Colors.forest800,
  },
  catIcon: {
    fontSize: 14,
  },
  catName: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.textBody,
  },
  catNameActive: {
    color: Colors.white,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    paddingHorizontal: 8,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.forest900,
  },
  sectionCount: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.amberGold,
  },
  tabContent: {
    flex: 1,
    padding: 16,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.forest900,
    marginBottom: 4,
  },
  pageSub: {
    fontSize: 13,
    color: Colors.textMuted,
    marginBottom: 16,
  },
  catCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
  },
  catCardIcon: {
    fontSize: 28,
    marginRight: 14,
  },
  catCardInfo: {
    flex: 1,
  },
  catCardTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.forest900,
  },
  catCardSub: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  catCardArrow: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.forest800,
  },
  storyHero: {
    backgroundColor: '#14351F',
    borderRadius: 18,
    padding: 20,
    marginBottom: 20,
  },
  storyTag: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.mustard,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  storyTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.white,
    lineHeight: 28,
    marginBottom: 10,
  },
  storyText: {
    fontSize: 13,
    lineHeight: 19,
    color: 'rgba(255,255,255,0.88)',
  },
  storyHeading: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.forest900,
    marginBottom: 12,
  },
  infoBox: {
    backgroundColor: '#F6F8F3',
    borderWidth: 1,
    borderColor: '#DCE6D9',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
  },
  infoTag: {
    fontSize: 11.5,
    fontWeight: '800',
    color: Colors.forest800,
    marginBottom: 4,
  },
  infoDesc: {
    fontSize: 12.5,
    lineHeight: 18,
    color: Colors.textBody,
  },
  orderCard: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 16,
    padding: 16,
  },
  orderTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  orderTag: {
    fontSize: 10.5,
    fontWeight: '800',
    color: Colors.amberGold,
  },
  orderNumber: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.forest900,
    marginTop: 2,
  },
  transitPill: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  transitText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#065F46',
  },
  orderItemsText: {
    fontSize: 12.5,
    color: Colors.textBody,
    marginBottom: 16,
  },
  timeline: {
    borderLeftWidth: 2,
    borderLeftColor: Colors.forest800,
    paddingLeft: 12,
    marginLeft: 6,
    gap: 12,
  },
  timelineItem: {},
  timelineTitle: {
    fontSize: 12.5,
    fontWeight: '800',
    color: Colors.forest900,
  },
  timelineSub: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 20,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.forest800,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.white,
  },
  profileName: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.forest900,
  },
  profileContact: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  menuCard: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 20,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  menuTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.forest900,
  },
  menuSub: {
    fontSize: 11.5,
    color: Colors.textMuted,
    marginTop: 2,
  },
  menuArrow: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.forest800,
  },
  versionText: {
    textAlign: 'center',
    fontSize: 11.5,
    color: Colors.textMuted,
    lineHeight: 18,
    marginTop: 10,
    marginBottom: 40,
  },
  floatingCart: {
    position: 'absolute',
    bottom: 78,
    left: 16,
    right: 16,
    backgroundColor: Colors.forest900,
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 6,
    shadowColor: Colors.forest900,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
  },
  floatingCartLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  floatingIcon: {
    fontSize: 20,
  },
  floatingCount: {
    fontSize: 11.5,
    color: 'rgba(255,255,255,0.75)',
  },
  floatingPrice: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.white,
  },
  floatingRight: {
    fontSize: 13,
    fontWeight: '800',
    color: '#FFE699',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 68,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 6,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  navIcon: {
    fontSize: 18,
    color: Colors.textMuted,
  },
  navIconActive: {
    transform: [{ translateY: -2 }],
  },
  navLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    color: Colors.textMuted,
    marginTop: 2,
  },
  navLabelActive: {
    color: Colors.forest800,
    fontWeight: '800',
  },
  cartIconWrap: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -8,
    backgroundColor: Colors.error,
    borderRadius: 8,
    height: 16,
    minWidth: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: Colors.white,
    fontSize: 9.5,
    fontWeight: '800',
  },
});
