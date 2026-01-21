import React from 'react';
import { Star, Clock, MapPin } from 'lucide-react';
import { ServiceProvider } from '../types';

interface ServiceCardProps {
  provider: ServiceProvider;
  onClick: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ provider, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 mb-4 active:scale-[0.98] transition-transform duration-200 cursor-pointer overflow-hidden"
    >
      <div className="relative h-40 rounded-xl overflow-hidden mb-3">
        <img src={provider.image} alt={provider.name} className="w-full h-full object-cover" />
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold shadow-sm">
          {provider.distance}
        </div>
        {provider.isOnline && (
           <div className="absolute bottom-2 left-2 bg-green-500 text-white px-2 py-0.5 rounded text-[10px] font-bold tracking-wide uppercase">
             Available Now
           </div>
        )}
      </div>

      <div className="flex justify-between items-start mb-1">
        <h3 className="font-bold text-lg text-brand-dark leading-tight">{provider.name}</h3>
        {/* Rating removed from here */}
      </div>

      <p className="text-sm text-gray-500 mb-3">{provider.category} • {provider.specialties.slice(0, 2).join(', ')}</p>

      <div className="border-t border-dashed border-gray-200 pt-3 flex items-center justify-between">
         <div className="flex items-center text-xs text-gray-400">
           <Clock size={14} className="mr-1" />
           <span>Arrives in 30 mins</span>
         </div>
         {/* Price removed from here */}
      </div>
    </div>
  );
};

export default ServiceCard;