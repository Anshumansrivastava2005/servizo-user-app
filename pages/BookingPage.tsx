import React, { useState, useRef, useEffect } from 'react';
import { ServiceProvider } from '../types';
import { ChevronLeft, Calendar, Clock, MapPin, Camera, Wrench, Navigation, X, AlertCircle, CreditCard, ShieldCheck, ChevronDown } from 'lucide-react';

interface BookingFormData {
  date: string;
  time: string;
  address: string;
  serviceName: string;
  totalAmount: number;
  description: string;
  photos: string[];
  paymentMethod: string;
}

interface BookingPageProps {
  provider: ServiceProvider;
  initialService?: string;
  isCustom?: boolean;
  onBack: () => void;
  onConfirm: (data: BookingFormData) => void;
}

const BookingPage: React.FC<BookingPageProps> = ({ provider, initialService, isCustom = false, onBack, onConfirm }) => {
  // Date & Time State
  // Initialize with tomorrow's date for better UX
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const [selectedDate, setSelectedDate] = useState<string>(tomorrow.toISOString().split('T')[0]);
  const [selectedTime, setSelectedTime] = useState<string>('10:00 AM');
  
  const [selectedService, setSelectedService] = useState(initialService || (isCustom ? '' : provider.specialties[0]));
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const [address, setAddress] = useState('');
  const [isManualAddress, setIsManualAddress] = useState(false);
  const [isLocationLoading, setIsLocationLoading] = useState(false);

  const [photos, setPhotos] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Payment Logic: Fixed Visiting Fee
  const VISITING_FEE = 79;
  const TOTAL_AMOUNT = VISITING_FEE;

  // Time Slots for Dropdown
  const TIME_SLOTS = [
    "08:00 AM", "08:30 AM", "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", 
    "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM", 
    "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM", 
    "05:00 PM", "05:30 PM", "06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM", "08:00 PM"
  ];

  const validate = () => {
    const newErrors: {[key: string]: string} = {};
    if (!selectedDate) newErrors.date = "Please select a date";
    if (!selectedTime) newErrors.time = "Please select a time";
    if (!address || address.length < 5) newErrors.address = "Valid address is required";
    if (isCustom && (!selectedService || selectedService.length < 3)) newErrors.service = "Please enter the service name";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBookClick = () => {
    if (validate()) {
      setShowConfirmation(true);
    } else {
      // Scroll to top to show errors
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePaymentAndConfirm = () => {
    // Simulate Payment Processing
    setLoading(true);
    
    setTimeout(() => {
      setLoading(false);
      setShowConfirmation(false);
      onConfirm({
        date: new Date(selectedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        time: selectedTime,
        address,
        serviceName: selectedService,
        totalAmount: TOTAL_AMOUNT,
        description,
        photos,
        paymentMethod: `Prepaid (₹${TOTAL_AMOUNT})`
      });
    }, 2000); 
  };

  const handleUseLocation = () => {
    setIsManualAddress(false);
    setIsLocationLoading(true);
    setErrors(prev => ({...prev, address: ''}));
    
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          let foundAddress = '';

          try {
            // Using OpenStreetMap Nominatim for reverse geocoding (free, no key needed for demo)
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`, {
              headers: { 'Accept-Language': 'en' }
            });
            const data = await response.json();
            if (data && data.display_name) {
              foundAddress = data.display_name;
            }
          } catch (err) {
            console.error("OSM Reverse Geocoding failed", err);
          }

          setIsLocationLoading(false);

          if (foundAddress) {
            setAddress(foundAddress);
          } else {
            setAddress(`${latitude.toFixed(6)}, ${longitude.toFixed(6)}`);
          }
        },
        (error) => {
          setIsLocationLoading(false);
          alert('Unable to retrieve location. Please enter address manually.');
          setIsManualAddress(true);
        },
        { enableHighAccuracy: true }
      );
    } else {
      setIsLocationLoading(false);
      setIsManualAddress(true);
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const base64Promises = files.map(file => {
        return new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(file as Blob);
        });
      });
      const newPhotos = await Promise.all(base64Promises);
      setPhotos(prev => [...prev, ...newPhotos]);
    }
  };

  const removePhoto = (index: number) => setPhotos(prev => prev.filter((_, i) => i !== index));

  if (loading) {
    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-8 text-center animate-fade-in">
        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 relative">
          <CreditCard className="text-gray-300" size={32} />
          <div className="absolute inset-0 border-4 border-brand-red border-t-transparent rounded-full animate-spin"></div>
        </div>
        <h2 className="text-xl font-bold text-brand-dark mb-2">Processing Payment</h2>
        <p className="text-gray-500 text-sm mb-8">Securely transferring ₹{VISITING_FEE} via Payment Gateway...</p>
        <div className="flex items-center gap-2 text-xs text-green-600 font-bold bg-green-50 px-3 py-1 rounded-full">
           <ShieldCheck size={14} /> 256-bit Secure
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen relative animate-slide-up">
      {/* Header */}
      <div className="bg-white p-4 flex items-center shadow-sm sticky top-0 z-10">
        <button onClick={onBack} className="mr-3 p-1 rounded-full hover:bg-gray-100">
          <ChevronLeft size={24} />
        </button>
        <h1 className="font-bold text-lg">Booking Details</h1>
      </div>

      <div className="p-4 space-y-4 pb-40">
        
        {/* Provider Summary */}
        <div className="flex items-center space-x-3 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
            <img src={provider.image} className="w-12 h-12 rounded-lg object-cover" alt="Provider" />
            <div>
                <h3 className="font-bold text-sm text-gray-800">{provider.name}</h3>
                <span className="bg-red-50 text-brand-red px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide">{provider.category}</span>
            </div>
        </div>

        {/* Service Selection */}
        <section className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
           <h3 className="font-bold text-gray-800 mb-3 flex items-center text-sm">
             <Wrench size={16} className="mr-2 text-brand-red" /> {isCustom ? 'What service do you need?' : 'Select Service'}
           </h3>
           <div className="relative">
             {isCustom ? (
               <>
                 <input 
                    type="text" 
                    value={selectedService}
                    onChange={(e) => { setSelectedService(e.target.value); setErrors(prev => ({...prev, service: ''})); }}
                    placeholder="E.g. Roof Repair, Garden Cleaning..."
                    className={`w-full bg-gray-50 border rounded-xl px-4 py-3 text-sm font-medium outline-none focus:bg-white focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-all ${errors.service ? 'border-red-500 bg-red-50' : 'border-gray-200'}`}
                 />
                 {errors.service && <p className="text-red-500 text-[10px] mt-1 font-medium">{errors.service}</p>}
               </>
             ) : (
               <>
                 <select 
                   value={selectedService}
                   onChange={(e) => setSelectedService(e.target.value)}
                   className="w-full appearance-none bg-gray-50 border border-gray-200 text-brand-dark font-semibold py-3 px-4 pr-8 rounded-xl text-sm focus:outline-none focus:bg-white focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-all"
                 >
                   {provider.specialties.map((spec) => (
                     <option key={spec} value={spec}>{spec}</option>
                   ))}
                 </select>
                 <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                   <ChevronDown size={16} />
                 </div>
               </>
             )}
           </div>
        </section>

        {/* Date & Time Selection */}
        <section className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <div className="grid grid-cols-2 gap-4">
            {/* Date Picker */}
            <div>
               <h3 className="font-bold text-gray-800 mb-2 flex items-center text-sm">
                 <Calendar size={16} className="mr-2 text-brand-red" /> Date
               </h3>
               <div className="relative">
                  <input 
                   type="date"
                   value={selectedDate}
                   min={new Date().toISOString().split('T')[0]}
                   onChange={(e) => { setSelectedDate(e.target.value); setErrors(prev => ({...prev, date: ''})); }}
                   className={`w-full p-3 bg-gray-50 rounded-xl border text-sm font-medium outline-none focus:ring-1 focus:ring-brand-red ${errors.date ? 'border-red-500 bg-red-50' : 'border-gray-200'}`}
                 />
               </div>
               {errors.date && <p className="text-red-500 text-[10px] mt-1 font-medium">{errors.date}</p>}
            </div>

            {/* Time Picker Dropdown */}
            <div>
               <h3 className="font-bold text-gray-800 mb-2 flex items-center text-sm">
                 <Clock size={16} className="mr-2 text-brand-red" /> Time
               </h3>
               <div className="relative">
                 <select
                   value={selectedTime}
                   onChange={(e) => { setSelectedTime(e.target.value); setErrors(prev => ({...prev, time: ''})); }}
                   className={`w-full p-3 bg-gray-50 rounded-xl border text-sm font-medium outline-none focus:ring-1 focus:ring-brand-red appearance-none ${errors.time ? 'border-red-500 bg-red-50' : 'border-gray-200'}`}
                 >
                    {TIME_SLOTS.map(t => (
                        <option key={t} value={t}>{t}</option>
                    ))}
                 </select>
                 <ChevronDown className="absolute right-3 top-3.5 text-gray-400 pointer-events-none" size={16} />
               </div>
               {errors.time && <p className="text-red-500 text-[10px] mt-1 font-medium">{errors.time}</p>}
            </div>
          </div>
        </section>

        {/* Location */}
        <section className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center text-sm">
             <MapPin size={16} className="mr-2 text-brand-red" /> Service Address
          </h3>
          
          <div className="grid grid-cols-2 gap-3 mb-4">
             <button 
               onClick={handleUseLocation}
               className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${!isManualAddress && address ? 'bg-green-50 border-green-500 text-green-700' : 'bg-gray-50 border-gray-200 text-gray-600 active:scale-95'}`}
             >
                {isLocationLoading ? (
                   <div className="w-5 h-5 border-2 border-brand-red border-t-transparent rounded-full animate-spin mb-1"></div>
                ) : (
                   <Navigation size={20} className="mb-1" />
                )}
                <span className="text-[10px] font-bold uppercase tracking-wide">Use GPS</span>
             </button>
             <button 
               onClick={() => { setIsManualAddress(true); setAddress(''); setErrors(prev => ({...prev, address: ''})); }}
               className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${isManualAddress ? 'bg-brand-dark border-brand-dark text-white' : 'bg-gray-50 border-gray-200 text-gray-600 active:scale-95'}`}
             >
                <MapPin size={20} className="mb-1" />
                <span className="text-[10px] font-bold uppercase tracking-wide">Type Manual</span>
             </button>
          </div>

          {(isManualAddress || (!isManualAddress && address)) && (
             <div className="animate-fade-in">
                <textarea 
                  value={address}
                  onChange={(e) => { setAddress(e.target.value); setErrors(prev => ({...prev, address: ''})); }}
                  readOnly={!isManualAddress}
                  className={`w-full border rounded-xl p-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-red min-h-[80px] transition-colors ${!isManualAddress ? 'bg-gray-100 text-gray-600' : 'bg-white border-gray-200'} ${errors.address ? 'border-red-500 bg-red-50' : ''}`}
                  placeholder={isManualAddress ? "House No, Building, Street Area..." : "Detecting location..."}
                ></textarea>
             </div>
           )}
           {errors.address && <p className="text-red-500 text-xs mt-2 font-medium">{errors.address}</p>}
        </section>
        
        {/* Description (Optional) */}
        <section className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
           <div className="flex justify-between items-center mb-3">
             <h3 className="font-bold text-gray-800 text-sm">Problem Description</h3>
             <span className="text-[10px] text-gray-400 font-bold uppercase bg-gray-100 px-2 py-0.5 rounded">Optional</span>
           </div>
           <textarea 
             value={description}
             onChange={(e) => setDescription(e.target.value)}
             className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-red min-h-[100px] mb-4"
             placeholder="Describe the issue briefly..."
           ></textarea>

           <h3 className="font-bold text-gray-800 mb-3 text-xs uppercase tracking-wide text-gray-400">Add Photos</h3>
           <input type="file" ref={fileInputRef} className="hidden" accept="image/*" multiple onChange={handlePhotoUpload} />
           <div className="flex flex-wrap gap-2">
             {photos.map((photo, index) => (
               <div key={index} className="relative w-16 h-16 rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                 <img src={photo} alt="Upload" className="w-full h-full object-cover" />
                 <button onClick={() => removePhoto(index)} className="absolute top-0.5 right-0.5 bg-black/50 text-white rounded-full p-1"><X size={8} /></button>
               </div>
             ))}
             <button onClick={() => fileInputRef.current?.click()} className="w-16 h-16 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 hover:text-brand-red hover:border-brand-red transition-all bg-gray-50">
               <Camera size={20} />
               <span className="text-[9px] mt-1 font-bold uppercase">Add</span>
             </button>
           </div>
        </section>

        {/* Payment Summary */}
        <section className="bg-white p-4 rounded-xl shadow-sm border border-brand-red/20">
           <h3 className="font-bold text-gray-800 mb-4 flex items-center text-sm">
             <CreditCard size={16} className="mr-2 text-brand-red" /> Payment Details
           </h3>
           <div className="bg-red-50 p-4 rounded-xl flex items-start gap-3 mb-3">
             <AlertCircle size={20} className="text-brand-red shrink-0 mt-0.5" />
             <div>
               <p className="text-sm font-bold text-brand-dark">Booking Fee Required</p>
               <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                 A standard visiting charge of <span className="font-bold text-brand-dark">₹{VISITING_FEE}</span> is applicable to confirm your booking. This will be adjusted in the final bill.
               </p>
             </div>
           </div>
           <div className="flex justify-between items-center p-2 border-t border-dashed border-gray-200 mt-2 pt-3">
              <span className="text-sm font-medium text-gray-500">To Pay Now</span>
              <span className="text-xl font-black text-brand-red">₹{VISITING_FEE}</span>
           </div>
        </section>

      </div>

      {/* Sticky Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 shadow-[0_-5px_20px_rgba(0,0,0,0.05)] max-w-md mx-auto z-20">
        <button 
          onClick={handleBookClick}
          className="w-full bg-brand-dark text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center space-x-2 active:scale-[0.98] transition-all"
        >
          <span>Pay ₹{VISITING_FEE} & Book</span>
        </button>
      </div>

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-end sm:items-center justify-center animate-fade-in backdrop-blur-sm">
           <div className="bg-white w-full max-w-md p-6 rounded-t-3xl sm:rounded-3xl animate-slide-up shadow-2xl">
              <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto mb-6 sm:hidden"></div>
              
              <h2 className="text-xl font-bold text-gray-900 mb-4">Confirm Booking</h2>
              
              <div className="bg-gray-50 p-4 rounded-xl space-y-3 mb-6 border border-gray-100">
                 <div className="flex justify-between">
                    <span className="text-xs text-gray-500 font-medium uppercase">Service</span>
                    <span className="text-sm font-bold text-gray-800 text-right">{selectedService}</span>
                 </div>
                 <div className="flex justify-between">
                    <span className="text-xs text-gray-500 font-medium uppercase">Date & Time</span>
                    <span className="text-sm font-bold text-gray-800 text-right">
                      {new Date(selectedDate).toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}, {selectedTime}
                    </span>
                 </div>
                 <div className="flex justify-between border-t border-gray-200 pt-3">
                    <span className="text-xs text-gray-500 font-medium uppercase mt-1">Total Amount</span>
                    <span className="text-lg font-black text-brand-red">₹{TOTAL_AMOUNT}</span>
                 </div>
              </div>

              <div className="space-y-3">
                <button 
                  onClick={handlePaymentAndConfirm}
                  className="w-full bg-brand-red text-white font-bold py-4 rounded-xl shadow-lg shadow-red-200 active:scale-[0.98] transition-all flex justify-between px-6 items-center"
                >
                  <span>Pay Securely</span>
                  <span>₹{TOTAL_AMOUNT}</span>
                </button>
                <button 
                  onClick={() => setShowConfirmation(false)}
                  className="w-full bg-white text-gray-700 font-bold py-4 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
           </div>
        </div>
      )}

    </div>
  );
};

export default BookingPage;