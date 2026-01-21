import React, { useState } from 'react';
import { ServiceProvider } from '../types';
import ServiceCard from '../components/ServiceCard';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';

interface ListingProps {
  category: string;
  providers: ServiceProvider[];
  onProviderClick: (provider: ServiceProvider) => void;
}

const Listing: React.FC<ListingProps> = ({ category, providers, onProviderClick }) => {
  const [filter, setFilter] = useState('Recommended');

  // Simple filter logic for demo
  const filteredProviders = providers.filter(p => 
    category ? p.category === category : true
  );

  return (
    <div className="animate-fade-in pb-20">
      <div className="sticky top-0 bg-white z-10 px-4 py-3 shadow-sm border-b border-gray-100 flex items-center space-x-3 overflow-x-auto no-scrollbar">
        <button className="flex items-center space-x-1 px-3 py-1.5 border border-gray-300 rounded-lg text-xs font-medium whitespace-nowrap bg-white text-gray-700">
          <SlidersHorizontal size={12} />
          <span>Filters</span>
        </button>
        {['Rating 4.0+', 'Nearest', 'Great Offers', 'Previously Booked'].map((f) => (
           <button 
             key={f}
             className="px-3 py-1.5 border border-gray-200 rounded-lg text-xs font-medium whitespace-nowrap bg-white text-gray-500 hover:border-brand-red hover:text-brand-red transition-colors"
           >
             {f}
           </button>
        ))}
      </div>

      <div className="px-4 py-4">
        <h2 className="font-bold text-lg mb-1">{category || 'All Services'}</h2>
        <p className="text-xs text-gray-500 mb-4">{filteredProviders.length} professionals around you</p>
        
        {filteredProviders.length > 0 ? (
          <div className="space-y-1">
            {filteredProviders.map(provider => (
              <ServiceCard 
                key={provider.id} 
                provider={provider} 
                onClick={() => onProviderClick(provider)} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-400">
            <p>No providers found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Listing;