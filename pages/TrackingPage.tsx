import React, { useState } from 'react';
import { Booking } from '../types';
import { CheckCircle, Phone, MessageCircle, Clock, MapPin, ChevronRight, FileText, Image as ImageIcon, CreditCard, ChevronDown, ChevronUp, Navigation, ArrowLeft, Wrench, X } from 'lucide-react';

interface TrackingPageProps {
  bookings: Booking[];
}

const TrackingPage: React.FC<TrackingPageProps> = ({ bookings }) => {
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  // Sort bookings: Active first, then by date desc (mock logic)
  const sortedBookings = [...bookings].sort((a, b) => {
    const isActiveA = ['pending', 'accepted', 'ontheway'].includes(a.status);
    const isActiveB = ['pending', 'accepted', 'ontheway'].includes(b.status);
    if (isActiveA && !isActiveB) return -1;
    if (!isActiveA && isActiveB) return 1;
    return 0; 
  });

  // --- DETAIL VIEW COMPONENT ---
  if (selectedBooking) {
    const currentIndex = getStatusIndex(selectedBooking.status);
    
    return (
      <div className="bg-gray-50 min-h-screen animate-slide-up pb-20 relative z-20">
        {/* Detail Header */}
        <div className="bg-brand-red p-4 sticky top-0 z-30 text-white flex items-center shadow-md">
          <button 
            onClick={() => setSelectedBooking(null)} 
            className="mr-3 p-1 rounded-full hover:bg-white/20 transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <div className="flex-1">
            <h1 className="font-bold text-lg leading-none">Booking Details</h1>
            <p className="text-xs opacity-80 mt-1">ID: #{selectedBooking.id.toUpperCase()}</p>
          </div>
          <div className="bg-white/20 px-2 py-1 rounded text-xs font-bold uppercase">
             {selectedBooking.status}
          </div>
        </div>

        <div className="p-4 space-y-4">
          
          {/* Status Timeline Card */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
             <h3 className="font-bold text-gray-800 mb-4 text-sm uppercase tracking-wide">Status Timeline</h3>
             <div className="relative pl-2 space-y-6">
                <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-gray-100"></div>
                {TIMELINE_STEPS.map((step, index) => {
                    const isCompleted = index < currentIndex;
                    const isCurrent = index === currentIndex;
                    let iconStyle = 'bg-gray-100 border-gray-200';
                    let textStyle = 'text-gray-400';
                    
                    if (isCompleted) {
                        iconStyle = 'bg-green-500 border-green-500 text-white';
                        textStyle = 'text-gray-800';
                    } else if (isCurrent) {
                        iconStyle = 'bg-brand-red border-brand-red text-white ring-4 ring-red-50';
                        textStyle = 'text-brand-dark font-bold';
                    }

                    return (
                        <div key={index} className="relative pl-8">
                            <div className={`absolute left-[3px] top-0.5 w-4 h-4 rounded-full border flex items-center justify-center z-10 ${iconStyle}`}>
                                {isCompleted && <CheckCircle size={10} />}
                            </div>
                            <h4 className={`text-sm leading-none mb-1 ${textStyle}`}>{step.title}</h4>
                            <p className="text-[10px] text-gray-400">{step.sub}</p>
                        </div>
                    );
                })}
             </div>
          </div>

          {/* Service Info Card */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 space-y-3">
             <div className="flex justify-between items-start border-b border-gray-50 pb-3">
               <div>
                 <p className="text-[10px] text-gray-400 font-bold uppercase">Service</p>
                 <p className="font-bold text-brand-dark text-base">{selectedBooking.serviceName}</p>
                 <p className="text-xs text-gray-500 mt-1 flex items-center">
                    <Clock size={12} className="mr-1" /> {selectedBooking.date} at {selectedBooking.time}
                 </p>
               </div>
               <div className="text-right">
                  <p className="text-[10px] text-gray-400 font-bold uppercase">Total</p>
                  <p className="font-bold text-brand-red text-xl">₹{selectedBooking.totalAmount}</p>
               </div>
             </div>

             <div className="pt-1">
                <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Address</p>
                <p className="text-sm text-gray-600 flex items-start">
                  <MapPin size={14} className="mr-1 mt-0.5 shrink-0 text-gray-400" />
                  {selectedBooking.address}
                </p>
             </div>
          </div>

          {/* Photos & Description */}
          {(selectedBooking.description || (selectedBooking.photos && selectedBooking.photos.length > 0)) && (
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
               {selectedBooking.description && (
                 <div className="mb-4">
                   <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Note</p>
                   <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{selectedBooking.description}</p>
                 </div>
               )}
               
               {selectedBooking.photos && selectedBooking.photos.length > 0 && (
                 <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase mb-2">Photos</p>
                    <div className="flex gap-2 overflow-x-auto no-scrollbar">
                      {selectedBooking.photos.map((photo, i) => (
                        <div key={i} className="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border border-gray-200">
                          <img src={photo} alt="Issue" className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                 </div>
               )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
             <a 
               href={`mailto:help@servizo.app?subject=Query regarding booking #${selectedBooking.id}`}
               className="flex-1 bg-white border border-gray-300 text-gray-700 py-3 rounded-xl font-bold text-sm shadow-sm flex items-center justify-center hover:bg-gray-50 transition-colors"
             >
                <MessageCircle size={18} className="mr-2" /> Chat
             </a>
             <a 
               href="tel:+919876543210" 
               className="flex-1 bg-brand-red text-white py-3 rounded-xl font-bold text-sm shadow-lg shadow-red-200 flex items-center justify-center hover:bg-red-600 transition-colors"
             >
                <Phone size={18} className="mr-2" /> Call
             </a>
          </div>
        </div>
      </div>
    );
  }

  // --- LIST VIEW (WhatsApp Style) ---

  if (bookings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh] text-center px-6 animate-fade-in">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <Clock size={32} className="text-gray-400" />
        </div>
        <h2 className="text-base font-bold text-gray-800 mb-1">No bookings yet</h2>
        <p className="text-xs text-gray-500">Your service history will appear here.</p>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen animate-fade-in">
      <div className="sticky top-0 bg-white z-10 px-4 py-3 border-b border-gray-100">
        <h1 className="text-xl font-bold text-brand-dark">Bookings</h1>
      </div>
      
      <div className="divide-y divide-gray-100">
        {sortedBookings.map((booking) => {
          const isActive = ['pending', 'accepted', 'ontheway'].includes(booking.status);
          const iconConfig = getStatusIcon(booking.status);
          
          return (
            <div 
              key={booking.id} 
              onClick={() => setSelectedBooking(booking)}
              className="flex items-center p-4 hover:bg-gray-50 transition-colors cursor-pointer active:bg-gray-100"
            >
              {/* Avatar / Icon */}
              <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 mr-4 ${iconConfig.bg}`}>
                 <iconConfig.icon size={20} className={iconConfig.color} />
              </div>

              {/* Middle Content */}
              <div className="flex-1 min-w-0 mr-2">
                 <div className="flex justify-between items-baseline mb-0.5">
                    <h3 className="font-bold text-gray-900 text-sm truncate">{booking.serviceName}</h3>
                    <span className={`text-[10px] font-medium whitespace-nowrap ${isActive ? 'text-green-600' : 'text-gray-400'}`}>
                      {booking.date}
                    </span>
                 </div>
                 <div className="flex justify-between items-center">
                    <p className="text-xs text-gray-500 truncate pr-2 flex items-center">
                       {isActive && <span className="w-1.5 h-1.5 bg-brand-red rounded-full mr-1.5 animate-pulse"></span>}
                       {booking.status === 'ontheway' ? 'Provider is on the way' : 
                        booking.status === 'pending' ? 'Waiting for confirmation' : 
                        booking.status === 'completed' ? 'Service completed' :
                        booking.address}
                    </p>
                    {isActive && (
                      <div className="w-5 h-5 bg-brand-red rounded-full flex items-center justify-center text-[10px] text-white font-bold">
                        1
                      </div>
                    )}
                 </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="h-20"></div> {/* Spacer for bottom nav */}
    </div>
  );
};

// --- HELPERS ---

const TIMELINE_STEPS = [
    { title: 'Booking Confirmed', sub: 'We have received your request' },
    { title: 'Provider Assigned', sub: 'Expert has accepted your booking' },
    { title: 'On the Way', sub: 'Provider is traveling to your location' },
    { title: 'Service Completed', sub: 'Job finished successfully' }
];

const getStatusIndex = (status: string) => {
  switch(status) {
      case 'pending': return 0;
      case 'accepted': return 1;
      case 'ontheway': return 2;
      case 'completed': return 3;
      default: return 0;
  }
};

const getStatusIcon = (status: string) => {
   switch(status) {
     case 'ontheway': 
       return { icon: Navigation, bg: 'bg-blue-50', color: 'text-blue-600' };
     case 'pending': 
       return { icon: Clock, bg: 'bg-yellow-50', color: 'text-yellow-600' };
     case 'accepted': 
       return { icon: Wrench, bg: 'bg-purple-50', color: 'text-purple-600' };
     case 'completed': 
       return { icon: CheckCircle, bg: 'bg-green-50', color: 'text-green-600' };
     case 'cancelled': 
       return { icon: X, bg: 'bg-red-50', color: 'text-red-600' };
     default: 
       return { icon: Clock, bg: 'bg-gray-100', color: 'text-gray-500' };
   }
};

export default TrackingPage;