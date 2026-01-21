import { ServiceCategory, ServiceProvider, Booking, TranslationDictionary, Language } from './types';

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    home: 'Home',
    notifications: 'Alerts',
    history: 'Bookings',
    profile: 'Profile',
    searchPlaceholder: "Search for 'Cleaning', 'Wiring'...",
    locating: 'Locating...',
    whatLookingFor: 'What are you looking for?',
    recommended: 'Recommended for you',
    seeAll: 'See all',
    bookNow: 'Book Now',
    manageAddress: 'Manage Addresses',
    paymentMethods: 'Payment Methods',
    helpSupport: 'Help & Support',
    about: 'About Servizo',
    logout: 'Logout',
    language: 'Language',
    editProfile: 'Edit Profile',
    saveChanges: 'Save Changes',
    notificationsTitle: 'Notifications',
    privacy: 'Privacy & Security',
    appVersion: 'App Version'
  },
  hi: {
    home: 'होम',
    notifications: 'अलर्ट',
    history: 'बुकिंग',
    profile: 'प्रोफाइल',
    searchPlaceholder: "'सफाई', 'वायरिंग' खोजें...",
    locating: 'खोजा जा रहा है...',
    whatLookingFor: 'आप क्या ढूंढ रहे हैं?',
    recommended: 'आपके लिए अनुशंसित',
    seeAll: 'सभी देखें',
    bookNow: 'बुक करें',
    manageAddress: 'पते प्रबंधित करें',
    paymentMethods: 'भुगतान विधियाँ',
    helpSupport: 'सहायता और समर्थन',
    about: 'सर्विज़ो के बारे में',
    logout: 'लॉग आउट',
    language: 'भाषा',
    editProfile: 'प्रोफ़ाइल संपादित करें',
    saveChanges: 'परिवर्तन सहेजें',
    notificationsTitle: 'सूचनाएं',
    privacy: 'गोपनीयता और सुरक्षा',
    appVersion: 'ऐप संस्करण'
  },
  gu: {
    home: 'હોમ',
    notifications: 'ચેતવણીઓ',
    history: 'બુકિંગ',
    profile: 'પ્રોફાઇલ',
    searchPlaceholder: "'સફાઈ', 'વાયરિંગ' શોધો...",
    locating: 'શોધી રહ્યું છે...',
    whatLookingFor: 'તમે શું શોધી રહ્યા રહ્યા છો?',
    recommended: 'તમારા માટે ભલામણ કરેલ',
    seeAll: 'બધું જુઓ',
    bookNow: 'બુક કરો',
    manageAddress: 'સરનામાં મેનેજ કરો',
    paymentMethods: 'ચુકવણી પદ્ધતિઓ',
    helpSupport: 'મદદ અને આધાર',
    about: 'સર્વિઝો વિશે',
    logout: 'લૉગ આઉટ',
    language: 'ભાષા',
    editProfile: 'પ્રોફાઇલ સંપાદિત કરો',
    saveChanges: 'ફેરફારો સાચવો',
    notificationsTitle: 'સૂચનાઓ',
    privacy: 'ગોપનીયતા અને સુરક્ષા',
    appVersion: 'એપ્લિકેશન સંસ્કરણ'
  }
};

export const CATEGORIES: ServiceCategory[] = [
  { id: '1', name: 'Electrical', iconName: 'Zap', image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&q=80' },
  { id: '2', name: 'Plumbing', iconName: 'Wrench', image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=400&q=80' },
  { id: '3', name: 'Carpenter', iconName: 'Hammer', image: 'https://images.unsplash.com/photo-1581147036324-c17ac41dfa6c?w=400&q=80' },
  { id: '4', name: 'AC / Cooler', iconName: 'Wind', image: 'https://tse3.mm.bing.net/th/id/OIP.jBWsFpG9fw6ShIucwgVCvgHaE7?pid=Api&P=0&h=180' },
  { id: '10', name: 'Appliance Repair', iconName: 'MonitorSmartphone', image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=400&q=80' },
  { id: '6', name: 'Home Cleaning', iconName: 'Sparkles', image: 'https://img.freepik.com/premium-photo/woman-cleaning-floor-with-mop-living-room-home-with-smile-happy-asian-cleaner-doing-housework-job-clean-lounge-hotel-room-house-while-smiling-alone-spring-cleaning_590464-85963.jpg?w=996' },
  { id: '11', name: 'IT / Networking', iconName: 'Wifi', image: 'https://wallpaperaccess.com/full/5374040.jpg' },
  { id: '7', name: 'Painter', iconName: 'Paintbrush', image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400&q=80' },
  { id: '12', name: 'Mason / Civil', iconName: 'BrickWall', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&q=80' },
  { id: '13', name: 'Aluminium / Glass', iconName: 'Maximize', image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=400&q=80' },
  { id: '14', name: 'RO / Purifier', iconName: 'Droplets', image: 'https://images.unsplash.com/photo-1546554137-f86b9593a222?w=400&q=80' },
  { id: '8', name: 'Pest Control', iconName: 'Bug', image: 'https://img.freepik.com/premium-photo/pest-control-hd-image-stock-images-pest-control-hd-image-stock-photo_1012565-47691.jpg' },
  { id: '15', name: 'Shifting / Moving', iconName: 'Truck', image: 'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?w=400&q=80' },
  { id: '16', name: 'Welder / Fabrication', iconName: 'Flame', image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&q=80' },
  { id: '5', name: 'Car Mechanic', iconName: 'Car', image: 'https://tse1.mm.bing.net/th/id/OIP.QVlOHiBbbl8btUaH4GMoawHaEx?pid=Api&P=0&h=180' },
  { id: '9', name: 'Salon', iconName: 'Scissors', image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&q=80' },
  { id: '99', name: 'Other Service', iconName: 'MoreHorizontal', image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&q=80' }
];

export const OTHER_SERVICE_PROVIDER: ServiceProvider = {
  id: 'generic_provider',
  name: 'Servizo Expert',
  category: 'General',
  rating: 4.9,
  reviewCount: 1500,
  distance: 'Near you',
  priceStart: 79,
  image: 'https://images.unsplash.com/photo-1581578731117-104f2a863a17?w=400&q=80',
  description: 'Our verified expert will visit your location, inspect the problem, and provide a solution.',
  specialties: ['Custom Service'],
  reviews: [],
  isOnline: true
};

export const PROVIDERS: ServiceProvider[] = [
  {
    id: 'p1',
    name: 'Rajesh Electricals',
    category: 'Electrical',
    rating: 4.8,
    reviewCount: 124,
    distance: '2.5 km',
    priceStart: 199,
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&q=80',
    description: 'Expert electrician for all household electrical needs.',
    specialties: [
      'Wiring / Rewiring', 'Switchboard repair', 'MCB / Fuse repair', 
      'Ceiling fan installation', 'Tube light / LED fitting', 'Inverter installation', 
      'Geyser installation', 'Door bell installation', 'Power socket repair', 'Home electrical inspection'
    ],
    reviews: [{ id: 'r1', userName: 'Amit', rating: 5, comment: 'Great service!', date: '2 days ago' }],
    isOnline: true
  },
  {
    id: 'p2',
    name: 'Quick Plumbers',
    category: 'Plumbing',
    rating: 4.5,
    reviewCount: 89,
    distance: '1.2 km',
    priceStart: 149,
    image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=400&q=80',
    description: 'Fast and reliable plumbing services.',
    specialties: [
      'Pipe leakage repair', 'Tap / Mixer repair', 'Water tank cleaning', 
      'Bathroom fittings installation', 'Flush tank repair', 'Blocked drain cleaning', 
      'Water motor installation', 'Sink installation', 'Shower installation', 'RO filter fitting'
    ],
    reviews: [],
    isOnline: true
  },
  {
    id: 'p3',
    name: 'Wood Works Studio',
    category: 'Carpenter',
    rating: 4.7,
    reviewCount: 56,
    distance: '3.8 km',
    priceStart: 299,
    image: 'https://images.unsplash.com/photo-1581147036324-c17ac41dfa6c?w=400&q=80',
    description: 'Premium carpentry work for furniture and home interiors.',
    specialties: [
      'Furniture repair', 'Door lock installation', 'Wood polish', 
      'Bed / Wardrobe making', 'Kitchen cabinet repair', 'Curtain rod fitting', 
      'Door hinge repair', 'Window frame repair', 'Wooden partition work'
    ],
    reviews: [],
    isOnline: false
  },
  {
    id: 'p4',
    name: 'Cool Breeze AC',
    category: 'AC / Cooler',
    rating: 4.9,
    reviewCount: 210,
    distance: '5.0 km',
    priceStart: 399,
    image: 'https://images.unsplash.com/photo-1614631346077-22d733571d18?w=400&q=80',
    description: 'Professional AC servicing and repair experts.',
    specialties: [
      'AC installation / uninstallation', 'AC servicing', 'Gas filling', 
      'Cooler repair', 'AC remote setup'
    ],
    reviews: [],
    isOnline: true
  },
  {
    id: 'p10',
    name: 'Home Appliance Pros',
    category: 'Appliance Repair',
    rating: 4.6,
    reviewCount: 85,
    distance: '3.2 km',
    priceStart: 249,
    image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=400&q=80',
    description: 'Repair services for all major home appliances.',
    specialties: [
      'Washing machine repair', 'Refrigerator repair', 'Microwave repair', 
      'TV installation / wall mount', 'Chimney cleaning', 'Geyser repair', 'Induction repair'
    ],
    reviews: [],
    isOnline: true
  },
  {
    id: 'p6',
    name: 'Sparkle Cleaners',
    category: 'Home Cleaning',
    rating: 4.8,
    reviewCount: 320,
    distance: '3.0 km',
    priceStart: 599,
    image: 'https://images.unsplash.com/photo-1581578731117-104f2a863a17?w=400&q=80',
    description: 'Professional home deep cleaning and sanitization.',
    specialties: [
      'Full home deep cleaning', 'Bathroom cleaning', 'Kitchen cleaning', 
      'Sofa cleaning', 'Carpet cleaning', 'Mattress cleaning', 'Water tank cleaning'
    ],
    reviews: [],
    isOnline: true
  },
  {
    id: 'p11',
    name: 'Tech Solutions IT',
    category: 'IT / Networking',
    rating: 4.9,
    reviewCount: 45,
    distance: '4.5 km',
    priceStart: 299,
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bbcbf?w=400&q=80',
    description: 'Expert IT support and networking solutions.',
    specialties: [
      'WiFi router installation', 'CCTV installation', 'Computer repair', 
      'Laptop servicing', 'Home internet setup', 'Printer repair'
    ],
    reviews: [],
    isOnline: true
  },
  {
    id: 'p7',
    name: 'Color Home Painters',
    category: 'Painter',
    rating: 4.4,
    reviewCount: 78,
    distance: '6.0 km',
    priceStart: 999,
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400&q=80',
    description: 'Interior and exterior painting services.',
    specialties: [
      'Wall painting', 'Interior painting', 'Exterior painting', 
      'POP / Putty', 'Wallpaper installation'
    ],
    reviews: [],
    isOnline: true
  },
  {
    id: 'p12',
    name: 'Solid Build Masons',
    category: 'Mason / Civil',
    rating: 4.5,
    reviewCount: 30,
    distance: '5.5 km',
    priceStart: 499,
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&q=80',
    description: 'Skilled masons for renovation and repairs.',
    specialties: [
      'Tiles fitting', 'Wall crack repair', 'Plaster work', 
      'Bathroom renovation', 'Flooring work', 'Boundary wall repair'
    ],
    reviews: [],
    isOnline: true
  },
  {
    id: 'p13',
    name: 'City Glass Works',
    category: 'Aluminium / Glass',
    rating: 4.6,
    reviewCount: 40,
    distance: '3.0 km',
    priceStart: 350,
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=400&q=80',
    description: 'Aluminium and glass fitting experts.',
    specialties: [
      'Aluminium door/windows', 'Glass replacement', 
      'Sliding window repair', 'Shower glass installation'
    ],
    reviews: [],
    isOnline: false
  },
  {
    id: 'p14',
    name: 'Pure Water RO',
    category: 'RO / Purifier',
    rating: 4.7,
    reviewCount: 110,
    distance: '2.0 km',
    priceStart: 299,
    image: 'https://images.unsplash.com/photo-1546554137-f86b9593a222?w=400&q=80',
    description: 'RO water purifier sales and service.',
    specialties: [
      'RO installation', 'Filter change', 'RO servicing', 'Water quality check'
    ],
    reviews: [],
    isOnline: true
  },
  {
    id: 'p8',
    name: 'Pest Busters',
    category: 'Pest Control',
    rating: 4.8,
    reviewCount: 95,
    distance: '4.0 km',
    priceStart: 899,
    image: 'https://images.unsplash.com/photo-1630650231816-a36746830500?w=400&q=80',
    description: 'Effective pest control treatments for home.',
    specialties: [
      'Cockroach control', 'Termite treatment', 'Mosquito control', 
      'Bed bug treatment', 'Rat control'
    ],
    reviews: [],
    isOnline: true
  },
  {
    id: 'p15',
    name: 'SafeMove Packers',
    category: 'Shifting / Moving',
    rating: 4.3,
    reviewCount: 200,
    distance: '8.0 km',
    priceStart: 2000,
    image: 'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?w=400&q=80',
    description: 'Hassle-free shifting and moving services.',
    specialties: [
      'Home shifting', 'Packing & moving', 'Furniture shifting'
    ],
    reviews: [],
    isOnline: true
  },
  {
    id: 'p16',
    name: 'General Works & Welding',
    category: 'Welder / Fabrication',
    rating: 4.5,
    reviewCount: 25,
    distance: '3.5 km',
    priceStart: 250,
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&q=80',
    description: 'Welding, fabrication and general repairs.',
    specialties: [
      'Solar panel installation', 'Welder services', 'CCTV repair', 
      'Water motor repair', 'Fabrication work', 'Gate grill repair'
    ],
    reviews: [],
    isOnline: true
  },
  {
    id: 'p5',
    name: 'AutoFix Mechanics',
    category: 'Car Mechanic',
    rating: 4.6,
    reviewCount: 145,
    distance: '4.2 km',
    priceStart: 499,
    image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=400&q=80',
    description: 'Complete car breakdown assistance and servicing.',
    specialties: ['Breakdown Assist', 'Car Service', 'Tyre Change', 'Oil Change'],
    reviews: [{ id: 'r2', userName: 'Rahul', rating: 5, comment: 'Lifesaver! Fixed my car in 30 mins.', date: '1 week ago' }],
    isOnline: true
  },
  {
    id: 'p9',
    name: 'Glamour Salon',
    category: 'Salon',
    rating: 4.8,
    reviewCount: 150,
    distance: '1.5 km',
    priceStart: 299,
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&q=80',
    description: 'Professional salon services at home.',
    specialties: ['Haircut', 'Facial', 'Manicure', 'Pedicure'],
    reviews: [],
    isOnline: true
  }
];

export const MOCK_BOOKINGS: Booking[] = [];