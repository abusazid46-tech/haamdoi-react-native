export const PRODUCTS = [
  {
    id: 'ghani-mustard-oil',
    name: 'Haamdoi Organic Ghani Mithatal Mustard Oil',
    shortName: 'Ghani Mithatal Mustard Oil',
    assameseName: 'ঘানীৰ মিঠাতেল (সৰিয়হৰ তেল)',
    category: 'oils',
    categoryName: 'Mustard Oils',
    price: 348.75,
    originalPrice: 375.00,
    discount: '7% OFF',
    rating: 4.9,
    reviewsCount: 142,
    image: require('../../assets/brand/mustard_oil.jpg'),
    packSizes: ['500 ml', '1 Litre', '5 Litres'],
    badge: '100% Cold Pressed',
    badgeColor: '#D97706',
    origin: 'Jorhat Farm Cluster, Assam',
    farmer: 'Farmer Ravi Gogoi & Local Kolhu Artisans',
    description: 'Extracted using traditional wooden Ghani (Kolhu) at temperatures strictly below 40°C. Preserves vital natural antioxidants, pungent aroma (allyl isothiocyanate), and omega-3 fatty acids without any chemical refining.',
    highlights: [
      'Authentic Cold Pressed (Kachchi Ghani)',
      'Zero chemical adulteration or argemone oil',
      'Rich in Omega-3 and natural Vitamin E',
      'High smoke point ideal for heritage Indian cooking'
    ]
  },
  {
    id: 'chokuwa-magic-rice',
    name: 'Haamdoi Organic Chokuwa Magic Rice (Brown Rice)',
    shortName: 'Chokuwa Magic Rice (Komal Chaul)',
    assameseName: 'চকোৱা কোমল চাউল',
    category: 'rice',
    categoryName: 'Indigenous Rice',
    price: 315.00,
    originalPrice: 350.00,
    discount: '10% OFF',
    rating: 4.8,
    reviewsCount: 98,
    image: require('../../assets/brand/magic_rice.jpg'),
    packSizes: ['1 kg', '2 kg', '5 kg'],
    badge: 'GI Tagged Heritage Rice',
    badgeColor: '#2D6A4F',
    origin: 'Brahmaputra Floodplain, Jorhat',
    farmer: 'Boruah Cariali Farming Cooperative',
    description: 'Assam’s famous "Magic Rice" with Geographical Indication (GI) tag. Requires no cooking with heat—simply soak in normal ambient water for 30–45 minutes and it turns soft, tender, and ready to eat with curd, milk, or jaggery.',
    highlights: [
      'Zero fuel / instant cold-water preparation',
      'Low Glycemic Index (GI) brown rice',
      'High natural dietary fiber & minerals',
      'Naturally aromatic indigenous heritage grain'
    ]
  },
  {
    id: 'organic-millet',
    name: 'Haamdoi Organic Millet Cultivated',
    shortName: 'Organic Native Millet (Gluten Free)',
    assameseName: 'জৈৱিক বজৰা / কণধান',
    category: 'millets',
    categoryName: 'Millets',
    price: 210.00,
    originalPrice: 240.00,
    discount: '12% OFF',
    rating: 4.7,
    reviewsCount: 76,
    image: require('../../assets/brand/millet.jpg'),
    packSizes: ['500 g', '1 kg'],
    badge: 'Gluten Free Superfood',
    badgeColor: '#7B2CBF',
    origin: 'Upper Assam Native Seed Reserves',
    farmer: 'Assam Millets Mission Partner Growers',
    description: '100% natural, unpolished whole grain millet harvested from pesticide-free rainfed farms in Assam. Rich in magnesium, plant iron, and gut-healthy prebiotic fiber.',
    highlights: [
      'Unpolished whole grain nutrition',
      'Suitable for celiac & gluten-sensitive diets',
      'Sustained slow-release energy',
      'Rich in calcium and essential trace minerals'
    ]
  },
  {
    id: 'turmeric-powder',
    name: 'Haamdoi Organic Pure Turmeric Powder',
    shortName: 'High-Curcumin Turmeric Powder',
    assameseName: 'খাঁটি হালধি গুড়ি',
    category: 'spices',
    categoryName: 'Organic Spices',
    price: 120.00,
    originalPrice: 140.00,
    discount: '14% OFF',
    rating: 4.9,
    reviewsCount: 164,
    image: require('../../assets/brand/turmeric.jpg'),
    packSizes: ['100 g', '250 g', '500 g'],
    badge: '5.2% High Curcumin',
    badgeColor: '#E65100',
    origin: 'Karbi Hills & Jorhat Valley',
    farmer: 'Indigenous Hill Tribe Cultivators',
    description: 'Vibrant golden turmeric sun-dried slowly and stone-ground to preserve volatile curcuminoids and essential aromatic oils. Lab certified free from lead chromate or synthetic dyes.',
    highlights: [
      'Natural high curcumin (>5%) content',
      'Zero added starch, colorants, or fillers',
      'Powerful anti-inflammatory antioxidant',
      'Intense natural aroma and rich earthy flavor'
    ]
  },
  {
    id: 'handmade-green-tea',
    name: 'Haamdoi Organic Handmade Orthodox Green Tea',
    shortName: 'Handcrafted Green Tea (Whole Leaf)',
    assameseName: 'হাতেৰে তৈয়াৰী সেউজীয়া চাহ',
    category: 'teas',
    categoryName: 'Herbal Teas',
    price: 149.00,
    originalPrice: 180.00,
    discount: '17% OFF',
    rating: 4.9,
    reviewsCount: 89,
    image: require('../../assets/brand/green_tea.jpg'),
    packSizes: ['50 g', '100 g'],
    badge: 'Artisanal Hand-Rolled',
    badgeColor: '#1B4332',
    origin: 'Organic Smallholder Tea Gardens, Jorhat',
    farmer: 'Assam Organic Small Tea Growers Collective',
    description: 'Carefully hand-plucked two leaves and a bud, artisanal pan-fired and sun-dried in small batches. Gentle grassy sweetness with zero bitterness and packed with EGCG catechins.',
    highlights: [
      'Single-estate smallholder garden origin',
      'Whole leaf orthodox processing',
      'Rich in metabolism-boosting EGCG antioxidants',
      'No microplastics or bleached tea bags'
    ]
  }
];

export const CATEGORIES = [
  { id: 'all', name: 'All Produce', icon: '🌾' },
  { id: 'oils', name: 'Mustard Oils', icon: '🌻' },
  { id: 'rice', name: 'Indigenous Rice', icon: '🍚' },
  { id: 'millets', name: 'Millets', icon: '🥣' },
  { id: 'spices', name: 'Spices', icon: '🌶️' },
  { id: 'teas', name: 'Organic Teas', icon: '🍵' }
];

export const LOCATIONS = [
  { id: 'jorhat', name: 'Jorhat, Assam', address: 'Boruah Cariali, Bye Lane 1', pin: '785001', deliveryTime: 'Today in 45 mins' },
  { id: 'guwahati', name: 'Guwahati, Assam', address: 'GS Road, Dispur', pin: '781005', deliveryTime: 'Tomorrow morning' },
  { id: 'dibrugarh', name: 'Dibrugarh, Assam', address: 'Graham Bazar', pin: '786001', deliveryTime: 'Tomorrow' },
  { id: 'tezpur', name: 'Tezpur, Assam', address: 'Mission Chariali', pin: '784001', deliveryTime: 'Tomorrow' },
  { id: 'sivasagar', name: 'Sivasagar, Assam', address: 'Station Road', pin: '785640', deliveryTime: 'Today in 2 hrs' },
  { id: 'delhi', name: 'Delhi NCR (Air Express)', address: 'Connaught Place', pin: '110001', deliveryTime: '2 Days via Air Cargo' }
];
