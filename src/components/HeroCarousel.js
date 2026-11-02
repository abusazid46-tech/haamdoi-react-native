import React, { useState, useEffect, useRef } from 'react';
import { 
  View, Text, Image, FlatList, TouchableOpacity, 
  Dimensions, StyleSheet 
} from 'react-native';
import { Colors } from '../theme/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const BANNER_WIDTH = Math.min(SCREEN_WIDTH - 24, 420);

const BANNERS = [
  {
    id: 'banner-1',
    tag: '🌾 100% PURE & UNREFINED',
    tagBg: 'rgba(255, 230, 153, 0.25)',
    tagText: '#FFE699',
    assameseTitle: 'ঘানীৰ মিঠাতেল (সৰিয়হৰ তেল)',
    englishTitle: 'Pure Ghani Mustard Oil',
    assameseSub: '১০০% প্ৰাকৃতিক আৰু কাঠৰ ঘানীত চেপা নিৰ্ভেজাল তেল',
    englishSub: 'Wood-pressed below 40°C. High natural pungency.',
    image: require('../../assets/brand/mustard_oil.jpg'),
    highlight: 'Kachchi Ghani • Jorhat Cluster',
    btnText: 'Shop Mustard Oil →',
    category: 'oils',
    bgColors: ['#14351F', '#245934'],
    accentBorder: '#38734A'
  },
  {
    id: 'banner-2',
    tag: '🍚 GI-TAGGED ASSAM SPECIALTY',
    tagBg: 'rgba(254, 243, 199, 0.25)',
    tagText: '#FEF3C7',
    assameseTitle: 'চকোৱা কোমল চাউল (GI Tagged)',
    englishTitle: 'Chokuwa Magic Brown Rice',
    assameseSub: 'জুই নোহোৱাকৈ সাধাৰণ পানীত তিয়াই খাব পৰা অসমৰ ঐতিহ্য',
    englishSub: 'Zero fuel needed—soft & ready in 35 mins ambient soak.',
    image: require('../../assets/brand/magic_rice.jpg'),
    highlight: 'GI Heritage • Low Glycemic Index',
    btnText: 'Explore Magic Rice →',
    category: 'rice',
    bgColors: ['#854D0E', '#A16207'],
    accentBorder: '#CA8A04'
  },
  {
    id: 'banner-3',
    tag: '🚜 TRIBAL GROWERS COLLECTIVE',
    tagBg: 'rgba(224, 231, 255, 0.25)',
    tagText: '#E0E7FF',
    assameseTitle: 'থলুৱা বজৰা আৰু খাঁটি হালধি',
    englishTitle: 'Native Millets & Spices',
    assameseSub: '২০% ৰেহাইৰ বাবে কুপন ব্যৱহাৰ কৰক: HAAMDOI20',
    englishSub: 'Direct from smallholder farms in Assam. Lab certified.',
    image: require('../../assets/brand/turmeric.jpg'),
    highlight: 'Zero Pesticides • 20% Off Coupon',
    btnText: 'Explore All Harvest →',
    category: 'all',
    bgColors: ['#064E3B', '#047857'],
    accentBorder: '#10B981'
  }
];

export default function HeroCarousel({ onSelectCategory }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);
  const isInteractingRef = useRef(false);

  // Auto-scrolling timer (cycles every 3.8 seconds)
  useEffect(() => {
    const timer = setInterval(() => {
      if (isInteractingRef.current) return;

      const nextIndex = (currentIndex + 1) % BANNERS.length;
      setCurrentIndex(nextIndex);
      
      try {
        flatListRef.current?.scrollToIndex({
          index: nextIndex,
          animated: true,
        });
      } catch (err) {
        flatListRef.current?.scrollToOffset({
          offset: nextIndex * (BANNER_WIDTH + 10),
          animated: true,
        });
      }
    }, 3800);

    return () => clearInterval(timer);
  }, [currentIndex]);

  const onScrollMomentumEnd = (e) => {
    const offsetX = e.nativeEvent.contentOffset.x;
    const newIndex = Math.round(offsetX / (BANNER_WIDTH + 10));
    if (newIndex >= 0 && newIndex < BANNERS.length) {
      setCurrentIndex(newIndex);
    }
    isInteractingRef.current = false;
  };

  return (
    <View style={styles.carouselContainer}>
      <FlatList
        ref={flatListRef}
        data={BANNERS}
        keyExtractor={item => item.id}
        horizontal
        pagingEnabled={false}
        snapToInterval={BANNER_WIDTH + 10}
        snapToAlignment="center"
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        onScrollBeginDrag={() => { isInteractingRef.current = true; }}
        onMomentumScrollEnd={onScrollMomentumEnd}
        getItemLayout={(_, index) => ({
          length: BANNER_WIDTH + 10,
          offset: (BANNER_WIDTH + 10) * index,
          index,
        })}
        renderItem={({ item }) => (
          <View 
            style={[
              styles.bannerCard, 
              { backgroundColor: item.bgColors[0], borderColor: item.accentBorder }
            ]}
          >
            {/* Tag Pill */}
            <View style={[styles.tagPill, { backgroundColor: item.tagBg }]}>
              <Text style={[styles.tagText, { color: item.tagText }]}>{item.tag}</Text>
            </View>

            {/* Split Content Row: Text on Left, Product Picture on Right */}
            <View style={styles.splitRow}>
              {/* Left Column: Bilingual Titles & Subtext */}
              <View style={styles.textCol}>
                {/* Assamese Script Heading */}
                <Text style={styles.assameseTitle}>{item.assameseTitle}</Text>
                {/* English Heading */}
                <Text style={styles.englishTitle}>{item.englishTitle}</Text>

                {/* Bilingual Subtext */}
                <Text style={styles.assameseSub}>{item.assameseSub}</Text>
                <Text style={styles.englishSub}>{item.englishSub}</Text>

                {/* Feature Highlight Pill */}
                <View style={styles.highlightPill}>
                  <Text style={styles.highlightText}>✓ {item.highlight}</Text>
                </View>

                {/* CTA Button */}
                <TouchableOpacity 
                  style={styles.bannerBtn}
                  onPress={() => onSelectCategory(item.category)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.bannerBtnText}>{item.btnText}</Text>
                </TouchableOpacity>
              </View>

              {/* Right Column: Hero Product Picture */}
              <View style={styles.imageCol}>
                <View style={styles.imageWrap}>
                  <Image 
                    source={item.image} 
                    style={styles.productPhoto} 
                    resizeMode="cover" 
                  />
                  <View style={styles.pureBadge}>
                    <Text style={styles.pureBadgeText}>100% PURE</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        )}
      />

      {/* Pagination Dot Indicators */}
      <View style={styles.dotsRow}>
        {BANNERS.map((_, idx) => (
          <TouchableOpacity
            key={idx}
            onPress={() => {
              setCurrentIndex(idx);
              flatListRef.current?.scrollToIndex({ index: idx, animated: true });
            }}
            style={[
              styles.dot,
              currentIndex === idx ? styles.dotActive : styles.dotInactive
            ]}
            activeOpacity={0.7}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  carouselContainer: {
    marginVertical: 6,
  },
  listContent: {
    paddingHorizontal: 12,
    gap: 10,
  },
  bannerCard: {
    width: BANNER_WIDTH,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1.5,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 8,
    overflow: 'hidden',
  },
  tagPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  tagText: {
    fontSize: 9.5,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  splitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  textCol: {
    flex: 1,
    paddingRight: 4,
  },
  assameseTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFE699',
    lineHeight: 22,
    marginBottom: 2,
  },
  englishTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: 22,
    marginBottom: 6,
  },
  assameseSub: {
    fontSize: 11,
    color: '#F4E7C5',
    lineHeight: 15,
    marginBottom: 2,
    fontWeight: '600',
  },
  englishSub: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.88)',
    lineHeight: 15,
    marginBottom: 8,
  },
  highlightPill: {
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  highlightText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  bannerBtn: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
    alignSelf: 'flex-start',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  bannerBtnText: {
    color: Colors.forest900,
    fontSize: 12,
    fontWeight: '800',
  },
  imageCol: {
    width: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageWrap: {
    width: 96,
    height: 116,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    padding: 6,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  productPhoto: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  pureBadge: {
    position: 'absolute',
    bottom: 4,
    backgroundColor: 'rgba(26, 71, 42, 0.92)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  pureBadgeText: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
    marginBottom: 4,
  },
  dot: {
    height: 5,
    borderRadius: 3,
  },
  dotActive: {
    width: 22,
    backgroundColor: Colors.forest800,
  },
  dotInactive: {
    width: 6,
    backgroundColor: '#D1CDC2',
  },
});
