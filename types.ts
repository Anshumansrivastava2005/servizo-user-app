export interface ServiceCategory {
  id: string;
  name: string;
  iconName: string; // Mapping to Lucide icon name
  image: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ServiceProvider {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviewCount: number;
  distance: string; // e.g., "2.5 km"
  priceStart: number;
  image: string;
  description: string;
  specialties: string[];
  reviews: Review[];
  isOnline: boolean;
}

export interface Booking {
  id: string;
  providerId: string;
  serviceName: string;
  date: string;
  time: string;
  status: 'pending' | 'accepted' | 'ontheway' | 'completed' | 'cancelled';
  totalAmount: number;
  address: string;
  description?: string;
  photos?: string[];
  paymentMethod?: string;
}

export enum AppRoute {
  HOME = 'home',
  NOTIFICATIONS = 'notifications',
  SUBSERVICES = 'subservices',
  BOOKING = 'booking',
  TRACKING = 'tracking',
  PROFILE = 'profile'
}

export type Language = 'en' | 'hi' | 'gu';

export interface TranslationDictionary {
  home: string;
  notifications: string;
  history: string;
  profile: string;
  searchPlaceholder: string;
  locating: string;
  whatLookingFor: string;
  recommended: string;
  seeAll: string;
  bookNow: string;
  manageAddress: string;
  paymentMethods: string;
  helpSupport: string;
  about: string;
  logout: string;
  language: string;
  editProfile: string;
  saveChanges: string;
  notificationsTitle: string;
  privacy: string;
  appVersion: string;
}