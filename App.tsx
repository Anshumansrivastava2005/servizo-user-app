import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import NotificationsPage from './pages/NotificationsPage';
import SubServices from './pages/SubServices';
import BookingPage from './pages/BookingPage';
import TrackingPage from './pages/TrackingPage';
import AuthPage from './pages/AuthPage';
import ProfilePage from './pages/ProfilePage';
import Logo from './components/Logo';
import { AppRoute, ServiceProvider, Booking, Language, ServiceCategory } from './types';
import { CATEGORIES, PROVIDERS, MOCK_BOOKINGS, TRANSLATIONS, OTHER_SERVICE_PROVIDER } from './constants';
import { supabase } from './supabaseClient';

const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(AppRoute.HOME);
  
  // App State
  const [searchQuery, setSearchQuery] = useState('');
  const [userAddress, setUserAddress] = useState('Detecting location...');
  const [userCoords, setUserCoords] = useState<{lat: number, lng: number} | null>(null);
  const [isLocationLoading, setIsLocationLoading] = useState(false);
  
  // Data - exclusively local
  const [dynamicCategories] = useState<ServiceCategory[]>(CATEGORIES);
  const [dynamicProviders, setDynamicProviders] = useState<ServiceProvider[]>(PROVIDERS);

  // Language State
  const [language, setLanguage] = useState<Language>(() => {
    return (localStorage.getItem('servizo_lang') as Language) || 'en';
  });

  const translations = TRANSLATIONS[language];

  // Selection State
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedProvider, setSelectedProvider] = useState<ServiceProvider | null>(null);
  const [selectedService, setSelectedService] = useState<string>('');
  const [isCustomBooking, setIsCustomBooking] = useState(false);
  
  // Persistence: Bookings
  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const saved = localStorage.getItem('servizo_bookings');
      return saved ? JSON.parse(saved) : MOCK_BOOKINGS;
    } catch {
      return MOCK_BOOKINGS;
    }
  });

  const [showSplash, setShowSplash] = useState(true);
  
  // Auth & User State
  const [session, setSession] = useState<any>(null);
  // Added 'photo' to userProfile state
  const [userProfile, setUserProfile] = useState<{name: string, email: string, mobile: string, photo?: string} | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // --- LOCAL SEARCH & FILTERING ---
  useEffect(() => {
    const handleSearch = () => {
      if (!searchQuery.trim()) {
        setDynamicProviders(PROVIDERS);
        return;
      }
      
      const query = searchQuery.toLowerCase().trim();
      const filtered = PROVIDERS.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.category.toLowerCase().includes(query) ||
        // Added search in description
        p.description.toLowerCase().includes(query) ||
        // Sub-services search
        p.specialties.some(s => s.toLowerCase().includes(query))
      );
      setDynamicProviders(filtered);
    };

    const timer = setTimeout(handleSearch, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // --- AUTO-LOGIN / SESSION MANAGEMENT ---
  useEffect(() => {
    let authListener: any = null;

    const initializeAuth = async () => {
      try {
        if (!supabase || !supabase.auth) {
          console.warn("Supabase Auth client is not initialized.");
          setAuthLoading(false);
          setTimeout(() => setShowSplash(false), 2000);
          return;
        }

        const auth: any = supabase.auth;
        
        // v2 vs v1 session detection
        let currentSession = null;
        try {
          if (typeof auth.getSession === 'function') {
            const { data } = await auth.getSession();
            currentSession = data?.session;
          } else if (typeof auth.session === 'function') {
            currentSession = auth.session();
          }
        } catch (sessErr) {
          console.error("Error retrieving session:", sessErr);
        }
        
        if (currentSession) {
           setSession(currentSession);
           await fetchUserProfile(currentSession.user.id);
        }

        // Setup Auth Change Listener
        const { data } = auth.onAuthStateChange(async (event: any, newSession: any) => {
          setSession(newSession);
          if (newSession) {
            // Only fetch if we don't have a profile (avoids overwriting registration data passed via handleAuthSuccess)
            // But we can double check to ensure data consistency
            if (!userProfile) {
              await fetchUserProfile(newSession.user.id);
            }
          } else {
            setUserProfile(null);
            setCurrentRoute(AppRoute.HOME);
          }
        });
        authListener = data;

      } catch (err) {
        console.error("Supabase Auth initialization failed:", err);
      } finally {
        setAuthLoading(false);
        setTimeout(() => setShowSplash(false), 2000);
      }
    };

    initializeAuth();

    return () => {
      const subscription = authListener?.subscription || authListener;
      if (subscription?.unsubscribe) subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    localStorage.setItem('servizo_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const fetchUserProfile = async (userId: string) => {
    if (userId === 'demo-user-123') return;
    try {
      // 1. Try fetching from 'profiles' table (if it exists)
      const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single();
      
      if (data) {
        setUserProfile({ 
          name: data.full_name || 'User', 
          email: data.email || '', 
          mobile: data.phone || '' 
        });
      } else {
        // 2. Fallback: Fetch from Auth User Metadata (This is where registration data usually lives initially)
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          setUserProfile({ 
            name: user.user_metadata?.full_name || 'Valued User', 
            email: user.email || '', 
            mobile: user.user_metadata?.mobile || user.phone || '' 
          });
        }
      }
    } catch (err) {
      console.error("Profile fetch error:", err);
    }
  };

  const handleDemoLogin = () => {
    const mockSession = {
      user: { id: 'demo-user-123', email: 'demo@servizo.app', user_metadata: { full_name: 'Demo User' } }
    };
    setSession(mockSession);
    setUserProfile({ name: 'Demo User', email: 'demo@servizo.app', mobile: '+919876543210' });
  };

  const handleAuthSuccess = (user: { name: string; email: string; mobile: string }) => {
    // Explicitly update local state so the UI reflects the new user immediately
    setUserProfile(user);
    // Session state will be handled by the onAuthStateChange listener in useEffect
  };

  const detectLocation = () => {
    setIsLocationLoading(true);
    if (!('geolocation' in navigator)) {
       setUserAddress("123, Green Park, New Delhi");
       setIsLocationLoading(false);
       return;
    }
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setUserCoords({ lat: latitude, lng: longitude });
        setUserAddress(`${latitude.toFixed(2)}, ${longitude.toFixed(2)} • Current Location`);
        setIsLocationLoading(false);
      },
      () => {
        setUserAddress("123, Green Park, New Delhi");
        setIsLocationLoading(false);
      }
    );
  };

  useEffect(() => {
    if (!authLoading && session) detectLocation();
  }, [authLoading, session]);

  const handleUpdateUser = async (updatedUser: {name: string, email: string, mobile: string, photo?: string}) => {
    // Update local state immediately
    setUserProfile(prev => ({
      ...prev,
      ...updatedUser
    }));
    
    // In a real app, update Supabase user metadata or profile table
    if (session) {
      await supabase.auth.updateUser({
        data: { 
          full_name: updatedUser.name,
          mobile: updatedUser.mobile
        }
      });
    }
  };

  const handleLogout = async () => {
    try {
      const auth: any = supabase?.auth;
      if (auth && typeof auth.signOut === 'function') {
        await auth.signOut();
      }
    } catch (err) {
      console.error("Logout error:", err);
    }
    setSession(null);
    setUserProfile(null);
    setCurrentRoute(AppRoute.HOME);
  };

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('servizo_lang', lang);
  };

  const navigateTo = (route: AppRoute) => {
    // Reset custom booking state when navigating away from relevant pages
    if (route !== AppRoute.BOOKING && route !== AppRoute.SUBSERVICES) {
      setIsCustomBooking(false);
    }
    setCurrentRoute(route);
    window.scrollTo(0, 0);
  };

  const handleCategoryClick = (categoryName: string) => {
    if (categoryName === 'Other Service') {
      setSelectedCategory('Other Service');
      setSelectedProvider(OTHER_SERVICE_PROVIDER);
      setIsCustomBooking(true);
      navigateTo(AppRoute.BOOKING);
    } else {
      setIsCustomBooking(false);
      setSelectedCategory(categoryName);
      navigateTo(AppRoute.SUBSERVICES);
    }
  };

  const handleSubServiceSelect = (serviceName: string, provider: ServiceProvider) => {
    setIsCustomBooking(false);
    setSelectedService(serviceName);
    setSelectedProvider(provider);
    navigateTo(AppRoute.BOOKING);
  };

  const handleConfirmBooking = async (formData: any) => {
    if (selectedProvider) {
      const newBooking: Booking = {
        id: `b${Date.now()}`,
        providerId: selectedProvider.id,
        serviceName: formData.serviceName, 
        date: formData.date,
        time: formData.time,
        status: 'pending',
        totalAmount: formData.totalAmount,
        address: formData.address,
        description: formData.description,
        photos: formData.photos,
        paymentMethod: formData.paymentMethod
      };

      // Local State Update
      setBookings(prev => [newBooking, ...prev]);
      navigateTo(AppRoute.TRACKING);
    }
  };

  if (showSplash || authLoading) {
    return (
      <div className="min-h-screen bg-brand-red flex flex-col items-center justify-center text-white">
        <Logo theme="white" variant="full" className="text-5xl mb-4" />
        <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin mt-4"></div>
      </div>
    );
  }

  if (!session) {
    return <AuthPage onLogin={handleAuthSuccess} onDemoLogin={handleDemoLogin} />; 
  }

  return (
    <Layout 
      activeRoute={currentRoute} 
      onNavigate={navigateTo}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      userAddress={userAddress}
      isLocationLoading={isLocationLoading}
      onRefreshLocation={detectLocation}
      translations={translations}
    >
      {currentRoute === AppRoute.HOME && (
        <Home 
          categories={dynamicCategories} 
          providers={dynamicProviders} 
          onCategoryClick={handleCategoryClick} 
          onProviderClick={(p) => {
            setSelectedProvider(p);
            setSelectedCategory(p.category); // Ensure category is set for SubServices context
            navigateTo(AppRoute.SUBSERVICES); 
          }} 
          translations={translations}
          userCoords={userCoords}
          isSearching={searchQuery.trim().length > 0}
        />
      )}
      
      {currentRoute === AppRoute.NOTIFICATIONS && <NotificationsPage translations={translations} />}
      
      {currentRoute === AppRoute.SUBSERVICES && (
        <SubServices 
          category={selectedCategory} 
          providers={dynamicProviders} 
          onBack={() => navigateTo(AppRoute.HOME)} 
          onSelectService={handleSubServiceSelect}
        />
      )}

      {currentRoute === AppRoute.BOOKING && selectedProvider && (
        <BookingPage 
          provider={selectedProvider}
          initialService={isCustomBooking ? '' : selectedService} 
          isCustom={isCustomBooking}
          onBack={() => {
             if (isCustomBooking) navigateTo(AppRoute.HOME);
             else navigateTo(AppRoute.SUBSERVICES);
          }} 
          onConfirm={handleConfirmBooking}
        />
      )}

      {currentRoute === AppRoute.TRACKING && <TrackingPage bookings={bookings} />}
      
      {currentRoute === AppRoute.PROFILE && (
        <ProfilePage 
          user={userProfile} 
          onLogout={handleLogout} 
          onUpdateUser={handleUpdateUser} 
          onNavigate={navigateTo}
          currentLanguage={language}
          onLanguageChange={handleLanguageChange}
          translations={translations}
        />
      )}
    </Layout>
  );
};

export default App;