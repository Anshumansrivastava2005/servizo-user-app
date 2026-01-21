import React from 'react';
import { ServiceProvider } from '../types';
import { ChevronLeft, Share2, Heart, Star, MapPin, BadgeCheck, ShieldCheck } from 'lucide-react';

interface ProviderDetailsProps {
  provider: ServiceProvider;
  onBack: () => void;
  onBook: () => void;
}

const ProviderDetails: React.FC<ProviderDetailsProps> = ({ provider, onBack, onBook }) => {
  return (
    <div className="bg-white min-h-screen relative animate-slide-up">
      {/* Header Image & Actions */}
      <div className="relative h-64">
        <img src={provider.image} alt={provider.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        <div className="absolute top-4 left-4 right-4 flex justify-between items-center text-white">
          <button onClick={onBack} className="p-2 bg-black/30 backdrop-blur-md rounded-full">
            <ChevronLeft size={24} />
          </button>
          <div className="flex space-x-3">
             <button className="p-2 bg-black/30 backdrop-blur-md rounded-full">
              <Heart size={20} />
            </button>
             <button className="p-2 bg-black/30 backdrop-blur-md rounded-full">
              <Share2 size={20} />
            </button>
          </div>
        </div>

        <div className="absolute bottom-4 left-4 right-4 text-white">
           <h1 className="text-2xl font-bold mb-1">{provider.name}</h1>
           <p className="text-sm opacity-90">{provider.category} • {provider.distance} away</p>
        </div>
      </div>

      {/* Info Section */}
      <div className="px-5 py-6 rounded-t-3xl bg-white -mt-4 relative">
        
        <div className="flex items-center justify-between mb-6">
          <div className="flex flex-col">
            <span className="text-3xl font-bold text-gray-800">{provider.rating}</span>
            <span className="text-xs text-gray-400 border-b border-dashed border-gray-300 pb-0.5">{provider.reviewCount} reviews</span>
          </div>
          <div className="h-10 w-[1px] bg-gray-200"></div>
           <div className="flex flex-col items-center">
             <BadgeCheck size={24} className="text-green-600 mb-1" />
             <span className="text-[10px] text-gray-500 font-medium uppercase">Verified</span>
           </div>
           <div className="h-10 w-[1px] bg-gray-200"></div>
           <div className="flex flex-col items-center">
             <ShieldCheck size={24} className="text-brand-red mb-1" />
             <span className="text-[10px] text-gray-500 font-medium uppercase">Insured</span>
           </div>
        </div>

        <div className="mb-6">
          <h3 className="font-bold text-gray-800 mb-2">About</h3>
          <p className="text-sm text-gray-500 leading-relaxed">
            {provider.description} We follow all safety protocols and ensure high quality service delivery at your doorstep.
          </p>
        </div>

        <div className="mb-8">
          <h3 className="font-bold text-gray-800 mb-3">Services Offered</h3>
          <div className="space-y-3">
            {provider.specialties.map((spec, idx) => (
              <div key={idx} className="flex justify-between items-center p-3 border border-gray-100 rounded-xl shadow-sm">
                 <span className="text-sm font-medium text-gray-700">{spec}</span>
                 <span className="text-sm font-bold text-brand-red">${provider.priceStart + (idx * 20)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews Preview */}
        <div className="mb-24">
           <div className="flex justify-between items-center mb-3">
             <h3 className="font-bold text-gray-800">Reviews</h3>
             <a href="#" className="text-xs text-brand-red font-bold">See all</a>
           </div>
           {provider.reviews.length > 0 ? (
             <div className="space-y-4">
               {provider.reviews.map(r => (
                 <div key={r.id} className="border-b border-gray-100 pb-4 last:border-0">
                    <div className="flex justify-between mb-1">
                      <span className="font-bold text-sm">{r.userName}</span>
                      <div className="flex items-center bg-green-700 text-white px-1 py-0.5 rounded text-[10px]">
                        {r.rating} <Star size={8} className="ml-0.5" fill="white" />
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2">{r.comment}</p>
                    <span className="text-[10px] text-gray-300 mt-2 block">{r.date}</span>
                 </div>
               ))}
             </div>
           ) : (
             <p className="text-sm text-gray-400 italic">No reviews yet.</p>
           )}
        </div>
      </div>

      {/* Sticky Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 shadow-lg max-w-md mx-auto">
        <button 
          onClick={onBook}
          className="w-full bg-brand-red text-white font-bold py-3.5 rounded-xl shadow-lg shadow-red-200 active:scale-[0.98] transition-all flex items-center justify-center"
        >
          Book Appointment
        </button>
      </div>
    </div>
  );
};

export default ProviderDetails;