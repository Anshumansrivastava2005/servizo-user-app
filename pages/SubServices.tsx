import React from 'react';
import { ChevronLeft, Clock, CheckCircle2, ChevronRight } from 'lucide-react';
import { ServiceProvider } from '../types';

interface SubServicesProps {
  category: string;
  providers: ServiceProvider[];
  onBack: () => void;
  onSelectService: (serviceName: string, provider: ServiceProvider) => void;
}

const SubServices: React.FC<SubServicesProps> = ({ category, providers, onBack, onSelectService }) => {
  // Find the provider for this category (assuming one main provider per category for this architecture)
  const provider = providers.find(p => p.category === category);

  if (!provider) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
        <p className="text-gray-500">No services found for {category}</p>
        <button onClick={onBack} className="mt-4 text-brand-red font-bold">Go Back</button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen animate-slide-up pb-20">
       <div className="bg-white p-4 flex items-center shadow-sm sticky top-0 z-10 border-b border-gray-100">
        <button onClick={onBack} className="mr-3 p-1 rounded-full hover:bg-gray-100">
          <ChevronLeft size={24} />
        </button>
        <div>
          <h1 className="font-bold text-lg leading-none">{category} Services</h1>
          <p className="text-xs text-gray-500 mt-0.5">Select a service to book</p>
        </div>
      </div>
      
      {/* Banner */}
      <div className="relative h-40 w-full bg-gray-200">
        <img src={provider.image} className="w-full h-full object-cover" alt={category} />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <h2 className="text-white font-bold text-2xl shadow-sm">{category} Experts</h2>
        </div>
      </div>

      <div className="p-4 space-y-3 -mt-6 relative z-10">
        {provider.specialties.map((service, index) => (
          <div 
            key={index} 
            className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center group active:scale-[0.99] transition-all"
          >
            <div className="flex-1 mr-4">
              <h3 className="font-bold text-gray-800 text-sm mb-1.5">{service}</h3>
              {/* Time display removed */}
              <ul className="mt-2 space-y-1">
                 <li className="flex items-center text-[10px] text-gray-400">
                   <CheckCircle2 size={10} className="mr-1 text-green-500" /> Professional Service
                 </li>
              </ul>
            </div>
            
            <button 
              onClick={() => onSelectService(service, provider)}
              className="bg-brand-red text-white px-5 py-2.5 rounded-lg text-sm font-bold shadow-lg shadow-red-100 active:bg-red-700 transition-colors whitespace-nowrap"
            >
              Book
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubServices;