import React, { useEffect, useRef } from 'react';
import { ServiceCategory, ServiceProvider, TranslationDictionary } from '../types';
import { Sparkles, Tag, ShieldCheck, Zap, Monitor, Snowflake, Waves, CheckCircle2, Tv, Star, MapPin, Search, ChevronRight } from 'lucide-react';

interface HomeProps {
  categories: ServiceCategory[];
  providers: ServiceProvider[];
  onCategoryClick: (categoryName: string) => void;
  onProviderClick: (provider: ServiceProvider) => void;
  translations: TranslationDictionary;
  userCoords: {lat: number, lng: number} | null;
  isSearching: boolean;
}

const Home: React.FC<HomeProps> = ({ categories, providers, onCategoryClick, onProviderClick, translations, userCoords, isSearching }) => {
  const adsScrollRef = useRef<HTMLDivElement>(null);
  
  // Sort providers by rating (Higher to Lower)
  const topRatedProviders = [...providers].sort((a, b) => b.rating - a.rating);

  // Filter out 'Other Service' to display it separately
  const otherCategory = categories.find(c => c.name === 'Other Service');
  const displayCategories = categories.filter(c => c.name !== 'Other Service');

  // Diverse Brand Promotional Ads
  const PROMO_ADS = [
    {
      id: 'brand-lg',
      brand: 'LG',
      title: 'LG Life\'s Good',
      subtitle: 'Expert gas charging & coil repair for LG Dual Inverter ACs.',
      cta: 'Book LG Expert',
      bg: 'from-[#a50034] to-[#cf0651]', // LG Signature Red
      icon: <Snowflake className="text-white" size={24} />,
      image: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=400&q=80',
      logoChar: 'LG'
    },
    {
      id: 'brand-samsung',
      brand: 'Samsung',
      title: 'Samsung Care',
      subtitle: 'EcoBubble technology experts for your Samsung Washing Machine.',
      cta: 'Service Now',
      bg: 'from-[#1428a0] to-[#0c1a6b]', // Samsung Blue
      icon: <Waves className="text-white" size={24} />,
      image: 'https://images.unsplash.com/photo-1582733775062-eb92170f5de0?w=400&q=80',
      logoChar: 'SM'
    },
    {
      id: 'brand-sony',
      brand: 'Sony',
      title: 'Sony BRAVIA',
      subtitle: 'Professional wall mounting & setup for Sony OLED TVs.',
      cta: 'Installation',
      bg: 'from-[#000000] to-[#2a2a2a]', // Sony Black
      icon: <Tv className="text-white" size={24} />,
      image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=400&q=80',
      logoChar: 'SY'
    },
    {
      id: 'brand-bosch',
      brand: 'Bosch',
      title: 'Bosch Service',
      subtitle: 'Original spares & annual maintenance for Bosch Dishwashers.',
      cta: 'Get Quote',
      bg: 'from-[#005691] to-[#003d66]', // Bosch Blue
      icon: <Zap className="text-white" size={24} />,
      image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&q=80',
      logoChar: 'BH'
    }
  ];

  // Auto-scroll logic for Ads
  useEffect(() => {
    const scrollContainer = adsScrollRef.current;
    if (!scrollContainer) return;

    let scrollAmount = 0;
    const scrollStep = 326; // Width of card (310px) + gap (16px)
    const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;

    const autoScroll = setInterval(() => {
      if (scrollAmount >= maxScroll) {
        scrollAmount = 0;
      } else {
        scrollAmount += scrollStep;
      }
      
      scrollContainer.scrollTo({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }, 4500); // Slightly slower for better readability

    return () => clearInterval(autoScroll);
  }, []);

  return (
    <div className="animate-fade-in px-4 pt-4 pb-12">
      
      {/* Brand Partner Ads Slider - Hidden when searching */}
      {!isSearching && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3 px-1">
            <div className="flex items-center gap-2">
              <h2 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">Authorized Brand Care</h2>
              <div className="flex gap-0.5">
                <span className="w-1 h-1 rounded-full bg-brand-red animate-pulse"></span>
                <span className="w-1 h-1 rounded-full bg-brand-red animate-pulse delay-75"></span>
              </div>
            </div>
          </div>
          <div 
            ref={adsScrollRef}
            className="flex gap-4 overflow-x-auto no-scrollbar pb-2 snap-x scroll-smooth"
          >
            {PROMO_ADS.map((ad) => (
              <div 
                key={ad.id}
                className={`min-w-[310px] h-44 rounded-2xl p-5 text-white shadow-lg relative overflow-hidden bg-gradient-to-br ${ad.bg} snap-center transition-transform active:scale-[0.98] cursor-pointer group`}
              >
                {/* Background Image Overlay */}
                <div className="absolute inset-0 opacity-20 mix-blend-overlay group-hover:scale-105 transition-transform duration-700">
                  <img src={ad.image} alt="" className="w-full h-full object-cover" />
                </div>

                {/* Brand Logo Watermark */}
                <div className="absolute top-4 right-4 opacity-50">
                  <div className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center font-black text-[10px] backdrop-blur-sm bg-white/10 uppercase tracking-tighter">
                    {ad.logoChar}
                  </div>
                </div>

                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="p-2 bg-white/20 rounded-xl backdrop-blur-md shadow-inner">
                        {ad.icon}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-white/70">{ad.brand} Official</span>
                        <h3 className="text-xl font-black tracking-tight leading-none">{ad.title}</h3>
                      </div>
                    </div>
                    <p className="text-xs font-medium opacity-90 max-w-[220px] leading-snug">
                      {ad.subtitle}
                    </p>
                  </div>
                  
                  <div className="mt-auto flex items-center justify-between">
                    <button className="bg-white text-gray-900 px-5 py-2 rounded-xl text-[11px] font-black hover:bg-gray-100 transition-all uppercase tracking-wider shadow-xl group-hover:px-6">
                      {ad.cta}
                    </button>
                    <div className="flex items-center gap-1 text-[10px] font-bold bg-white/10 px-2 py-1 rounded-full backdrop-blur-sm border border-white/10">
                      <ShieldCheck size={12} className="text-white" />
                      <span>Genuine Spares</span>
                    </div>
                  </div>
                </div>

                {/* Decorative Element */}
                <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Categories Grid - Hidden when searching */}
      {!isSearching && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4 px-1">
            <h2 className="font-bold text-lg text-brand-dark">{translations.whatLookingFor}</h2>
            <span className="text-xs text-brand-red font-extrabold uppercase tracking-wider flex items-center gap-1 cursor-pointer">
              View All <CheckCircle2 size={12} />
            </span>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {displayCategories.map((cat) => (
              <div 
                key={cat.id} 
                onClick={() => onCategoryClick(cat.name)}
                className="flex flex-col items-center gap-2 cursor-pointer group"
              >
                <div className="w-16 h-16 rounded-2xl bg-white shadow-sm border border-gray-100 flex items-center justify-center group-active:scale-90 transition-all overflow-hidden p-3 relative">
                   <img src={cat.image} alt={cat.name} className="w-full h-full object-cover rounded-lg opacity-90 group-hover:scale-110 transition-transform" />
                   <div className="absolute inset-0 bg-brand-red opacity-0 group-hover:opacity-10 transition-opacity"></div>
                </div>
                <span className="text-[10px] font-bold text-gray-500 text-center leading-tight line-clamp-2 h-8 flex items-center uppercase tracking-tight">{cat.name}</span>
              </div>
            ))}
          </div>

          {/* Large Other Service Button */}
          {otherCategory && (
            <div 
              onClick={() => onCategoryClick(otherCategory.name)}
              className="mt-6 w-full bg-gradient-to-r from-gray-50 to-white border border-gray-100 rounded-3xl p-5 flex items-center shadow-md active:scale-[0.98] transition-all cursor-pointer group hover:border-brand-red hover:shadow-lg"
            >
               <div className="w-20 h-20 rounded-2xl bg-white shrink-0 mr-5 overflow-hidden relative shadow-sm">
                  <div className="absolute inset-0 bg-brand-red/5 z-0"></div>
                  <img src={otherCategory.image} alt={otherCategory.name} className="w-full h-full object-cover opacity-90 z-10 relative" />
               </div>
               <div className="flex-1">
                  <h3 className="font-bold text-gray-800 text-xl mb-1">{otherCategory.name}</h3>
                  <p className="text-sm text-gray-500 font-medium leading-tight">Can't find what you need? Book a custom service.</p>
               </div>
               <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-400 group-hover:bg-brand-red group-hover:text-white transition-colors shadow-sm">
                  <ChevronRight size={24} />
               </div>
            </div>
          )}
        </div>
      )}

      {/* Professionals Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4 px-1">
          <div className="flex items-center gap-2">
            {isSearching ? <Search className="text-brand-dark" size={18} /> : <Star className="text-yellow-500 fill-yellow-500" size={18} />}
            <h2 className="font-bold text-lg text-brand-dark">
              {isSearching ? `Search Results` : 'Top Rated Pros'}
            </h2>
          </div>
          {!isSearching && <span className="text-xs text-gray-400 font-medium italic">Verified experts</span>}
        </div>
        
        {/* Conditional Layout: Horizontal for Home, Vertical List for Search */}
        <div className={isSearching ? "flex flex-col gap-3" : "flex gap-4 overflow-x-auto no-scrollbar pb-4"}>
           {(isSearching ? providers : topRatedProviders).map((provider) => (
             <div 
               key={provider.id}
               onClick={() => onProviderClick(provider)}
               className={isSearching 
                 ? "flex bg-white border border-gray-100 rounded-2xl p-3 shadow-sm active:scale-[0.98] transition-all cursor-pointer" 
                 : "min-w-[200px] bg-white border border-gray-100 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer active:scale-[0.98]"
               }
             >
                {isSearching ? (
                   /* Search List Item View */
                   <>
                      <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 mr-3">
                         <img src={provider.image} alt={provider.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col justify-center">
                         <h3 className="font-bold text-brand-dark text-sm truncate">{provider.name}</h3>
                         <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tight mb-1">{provider.category}</p>
                         <p className="text-xs text-gray-400 truncate mb-1">{provider.specialties.join(', ')}</p>
                         <div className="flex items-center gap-2 text-xs mt-auto">
                            <div className="flex items-center bg-green-50 px-1.5 py-0.5 rounded text-green-700 font-bold text-[10px]">
                              {provider.rating} <Star size={8} className="ml-0.5 fill-current" />
                            </div>
                            <span className="text-gray-300">•</span>
                            <span className="text-gray-500">{provider.distance}</span>
                         </div>
                      </div>
                   </>
                ) : (
                   /* Default Home Card View */
                   <>
                      <div className="relative h-28 w-full rounded-xl overflow-hidden mb-3">
                        <img src={provider.image} alt={provider.name} className="w-full h-full object-cover" />
                      </div>
                      
                      <h3 className="font-black text-brand-dark text-sm truncate mb-0.5">{provider.name}</h3>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tight mb-2">{provider.category}</p>
                      
                      <div className="flex items-center justify-between border-t border-gray-50 pt-2">
                         <div className="flex items-center gap-1 text-[10px] text-gray-400">
                           <MapPin size={10} />
                           <span className="font-medium">{provider.distance}</span>
                         </div>
                      </div>
                   </>
                )}
             </div>
           ))}
        </div>

        {/* Empty State for Search */}
        {isSearching && providers.length === 0 && (
           <div className="text-center py-12">
             <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Search size={24} className="text-gray-400" />
             </div>
             <p className="text-gray-500 font-medium">No experts found</p>
             <p className="text-xs text-gray-400 mt-1">Try a different service or category</p>
           </div>
        )}
      </div>

    </div>
  );
};

export default Home;