import React from 'react';
import { Home, Calendar, User, MapPin, RotateCw, Bell } from 'lucide-react';
import Logo from './Logo';
import { AppRoute, TranslationDictionary } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  // Search & Location Props
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  userAddress?: string;
  isLocationLoading?: boolean;
  onRefreshLocation?: () => void;
  translations: TranslationDictionary;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  activeRoute, 
  onNavigate, 
  searchQuery = '', 
  onSearchChange,
  userAddress = 'Detecting location...',
  isLocationLoading = false,
  onRefreshLocation,
  translations
}) => {
  // Only show bottom navigation on main tab pages
  const showBottomNav = [
    AppRoute.HOME, 
    AppRoute.NOTIFICATIONS, 
    AppRoute.TRACKING, 
    AppRoute.PROFILE
  ].includes(activeRoute);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col max-w-md mx-auto shadow-2xl overflow-hidden relative border-x border-gray-100">
      
      {/* Top Header - Only show on Home */}
      {(activeRoute === AppRoute.HOME) && (
        <header className="bg-white p-4 sticky top-0 z-20 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2 flex-1 mr-2">
              <Logo variant="icon" theme="brand" className="h-8 text-2xl shrink-0" />
              <div 
                className="flex flex-col cursor-pointer hover:opacity-80 transition-opacity"
                onClick={onRefreshLocation}
              >
                <div className="flex items-center space-x-1">
                  <span className="text-xs font-bold text-brand-red uppercase tracking-wider">
                    {isLocationLoading ? translations.locating : translations.home}
                  </span>
                  {isLocationLoading ? (
                    <RotateCw size={10} className="text-brand-red animate-spin" />
                  ) : (
                    <MapPin size={10} className="text-brand-red" />
                  )}
                </div>
                <p className={`text-sm font-medium text-brand-dark truncate max-w-[200px] leading-tight ${isLocationLoading ? 'animate-pulse bg-gray-200 rounded h-4 w-32 mt-0.5' : ''}`}>
                  {!isLocationLoading && userAddress}
                </p>
              </div>
            </div>
            <button 
              onClick={() => onNavigate(AppRoute.PROFILE)}
              className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden border border-gray-300 shrink-0"
            >
              <img src="https://ui-avatars.com/api/?name=User&background=random" alt="User" className="w-full h-full object-cover" />
            </button>
          </div>
          
          {/* Workable Search Bar */}
          <div className="relative">
            <Bell className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
              placeholder={translations.searchPlaceholder}
              className="w-full bg-white border border-gray-200 shadow-sm rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-all"
            />
          </div>
        </header>
      )}

      {/* Main Content Area */}
      <main className={`flex-1 overflow-y-auto no-scrollbar ${showBottomNav ? 'pb-24' : ''}`}>
        {children}
      </main>

      {/* Bottom Navigation Bar */}
      {showBottomNav && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 py-2 px-4 flex justify-around items-center z-30 max-w-md mx-auto shadow-[0_-5px_10px_rgba(0,0,0,0.02)]">
          <NavButton 
            icon={<Home size={22} />} 
            label={translations.home} 
            isActive={activeRoute === AppRoute.HOME} 
            onClick={() => onNavigate(AppRoute.HOME)} 
          />
          <NavButton 
            icon={<Calendar size={22} />} 
            label={translations.history}
            isActive={activeRoute === AppRoute.TRACKING} 
            onClick={() => onNavigate(AppRoute.TRACKING)} 
          />
          <NavButton 
            icon={<Bell size={22} />} 
            label={translations.notifications} 
            isActive={activeRoute === AppRoute.NOTIFICATIONS} 
            onClick={() => onNavigate(AppRoute.NOTIFICATIONS)} 
          />
          <NavButton 
            icon={<User size={22} />} 
            label={translations.profile}
            isActive={activeRoute === AppRoute.PROFILE} 
            onClick={() => onNavigate(AppRoute.PROFILE)} 
          />
        </nav>
      )}
    </div>
  );
};

interface NavButtonProps {
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

const NavButton: React.FC<NavButtonProps> = ({ icon, label, isActive, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center space-y-1 w-16 transition-colors duration-200 ${isActive ? 'text-brand-red' : 'text-gray-400 hover:text-gray-600'}`}
  >
    {icon}
    <span className="text-[10px] font-medium">{label}</span>
  </button>
);

export default Layout;