import React, { useState, useEffect, useRef } from 'react';
import { 
  User, MapPin, CreditCard, HelpCircle, LogOut, 
  ChevronRight, Edit2, Camera, Bell, Shield, 
  Wallet, Gift, ChevronLeft, Languages,
  Plus, Trash2, Check, Smartphone, Mail, Lock, AlertTriangle,
  ChevronDown, ChevronUp, ToggleRight, ToggleLeft, Copy, Share2
} from 'lucide-react';
import { AppRoute, Language, TranslationDictionary } from '../types';

interface UserProfile {
  name: string;
  email: string;
  mobile: string;
  photo?: string;
}

interface Address {
  id: string;
  type: 'Home' | 'Work' | 'Other';
  text: string;
}

interface PaymentMethod {
  id: string;
  type: 'Card' | 'UPI';
  title: string;
  subtitle: string;
  icon: 'visa' | 'mastercard' | 'upi';
}

interface ProfilePageProps {
  user: UserProfile | null;
  onLogout: () => void;
  onUpdateUser: (updatedUser: UserProfile) => void;
  onNavigate: (route: AppRoute) => void;
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
  translations: TranslationDictionary;
}

type ProfileView = 'main' | 'edit' | 'address' | 'payment' | 'help' | 'language' | 'notifications' | 'privacy' | 'referral';

const ProfilePage: React.FC<ProfilePageProps> = ({ 
  user, 
  onLogout, 
  onUpdateUser, 
  currentLanguage,
  onLanguageChange,
  translations
}) => {
  const [view, setView] = useState<ProfileView>('main');
  
  // --- LOCAL STATE & PERSISTENCE ---
  const [editForm, setEditForm] = useState<UserProfile>(user || { name: '', email: '', mobile: '', photo: '' });
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Addresses
  const [addresses, setAddresses] = useState<Address[]>(() => {
    const saved = localStorage.getItem('servizo_addresses');
    return saved ? JSON.parse(saved) : [
      { id: '1', type: 'Home', text: '123, Green Park, New Delhi' }
    ];
  });
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({ type: 'Home', text: '' });

  // Payments
  const [payments, setPayments] = useState<PaymentMethod[]>(() => {
    const saved = localStorage.getItem('servizo_payments');
    return saved ? JSON.parse(saved) : [
      { id: '1', type: 'Card', title: 'HDFC Bank Credit Card', subtitle: '**** 4589', icon: 'visa' }
    ];
  });
  const [isAddingPayment, setIsAddingPayment] = useState(false);
  const [newPayment, setNewPayment] = useState({ type: 'UPI', value: '' });

  // Notifications
  const [notificationSettings, setNotificationSettings] = useState(() => {
    const saved = localStorage.getItem('servizo_notifs');
    return saved ? JSON.parse(saved) : { push: true, sms: true, email: false, promo: true };
  });

  // Effects to save to LocalStorage
  useEffect(() => localStorage.setItem('servizo_addresses', JSON.stringify(addresses)), [addresses]);
  useEffect(() => localStorage.setItem('servizo_payments', JSON.stringify(payments)), [payments]);
  useEffect(() => localStorage.setItem('servizo_notifs', JSON.stringify(notificationSettings)), [notificationSettings]);

  // Sync edit form when user prop changes
  useEffect(() => {
    if (user) setEditForm(user);
  }, [user]);

  // --- HANDLERS ---

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser(editForm);
    setView('main');
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setEditForm(prev => ({ ...prev, photo: event.target!.result as string }));
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleAddAddress = () => {
    if (!newAddress.text) return;
    const addr: Address = {
      id: Date.now().toString(),
      type: newAddress.type as any,
      text: newAddress.text
    };
    setAddresses([...addresses, addr]);
    setNewAddress({ type: 'Home', text: '' });
    setIsAddingAddress(false);
  };

  const handleDeleteAddress = (id: string) => {
    setAddresses(addresses.filter(a => a.id !== id));
  };

  const handleAddPayment = () => {
    if (!newPayment.value) return;
    const pay: PaymentMethod = {
      id: Date.now().toString(),
      type: newPayment.type as any,
      title: newPayment.type === 'UPI' ? newPayment.value : 'New Card',
      subtitle: newPayment.type === 'UPI' ? 'Linked Bank Account' : `**** ${newPayment.value.slice(-4)}`,
      icon: newPayment.type === 'UPI' ? 'upi' : 'mastercard'
    };
    setPayments([...payments, pay]);
    setNewPayment({ type: 'UPI', value: '' });
    setIsAddingPayment(false);
  };

  const handleDeletePayment = (id: string) => {
    setPayments(payments.filter(p => p.id !== id));
  };

  const toggleNotification = (key: string) => {
    setNotificationSettings((prev: any) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleShareReferral = async () => {
    const shareData = {
      title: 'Join Servizo!',
      text: 'Use my code SERVIZO2024 to get ₹50 off on your first home service booking! Download the app now.',
      url: 'https://servizo.app/refer/SERVIZO2024'
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Error sharing', err);
      }
    } else {
      navigator.clipboard.writeText(`Use my code SERVIZO2024 to join Servizo!`);
      alert('Referral code copied to clipboard!');
    }
  };

  // --- RENDER VIEWS ---

  // 1. EDIT PROFILE
  if (view === 'edit') {
    return (
      <SubPageLayout title={translations.editProfile} onBack={() => setView('main')}>
        <div className="flex justify-center mb-8">
            <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
              <div className="w-28 h-28 rounded-full bg-gray-200 border-4 border-white shadow-md overflow-hidden">
                <img 
                   src={editForm.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(editForm.name || 'User')}&background=1C1C1C&color=fff&size=200`} 
                   alt="Profile" 
                   className="w-full h-full object-cover" 
                 />
              </div>
              <button type="button" className="absolute bottom-1 right-1 bg-brand-red text-white p-2 rounded-full shadow-lg hover:bg-red-600 transition-colors">
                <Camera size={16} />
              </button>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*"
                onChange={handlePhotoUpload}
              />
            </div>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-5">
            <InputGroup label="Full Name" value={editForm.name} onChange={v => setEditForm({...editForm, name: v})} />
            <InputGroup label="Email Address" value={editForm.email} onChange={v => setEditForm({...editForm, email: v})} type="email" />
            <InputGroup label="Mobile Number" value={editForm.mobile} onChange={v => setEditForm({...editForm, mobile: v})} type="tel" />
            
            <button type="submit" className="w-full bg-brand-dark text-white font-bold py-4 rounded-xl shadow-lg active:scale-[0.98] transition-all mt-8">
              {translations.saveChanges}
            </button>
          </form>
      </SubPageLayout>
    );
  }

  // 2. REFERRAL PAGE
  if (view === 'referral') {
    return (
      <SubPageLayout title="Refer & Earn" onBack={() => setView('main')}>
         <div className="flex flex-col items-center text-center pt-6 space-y-6">
            <div className="w-40 h-40 bg-purple-50 rounded-full flex items-center justify-center relative mb-4">
              <Gift size={80} className="text-purple-600 animate-bounce" />
              <div className="absolute top-0 right-0 w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-xl shadow-md">
                ₹
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-black text-gray-800 mb-2">Invite Friends, Get ₹50</h2>
              <p className="text-sm text-gray-500 max-w-[250px] mx-auto leading-relaxed">
                Share your unique code. When your friend books their first service, you get ₹50 in your wallet instantly!
              </p>
            </div>

            <div className="w-full bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl p-4 flex items-center justify-between">
               <div className="flex flex-col items-start">
                 <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Your Referral Code</span>
                 <span className="text-xl font-black text-brand-dark tracking-widest">SERVIZO2024</span>
               </div>
               <button 
                 onClick={() => {
                   navigator.clipboard.writeText('SERVIZO2024');
                   alert('Code copied!');
                 }}
                 className="p-2 text-brand-red hover:bg-red-50 rounded-lg transition-colors"
               >
                 <Copy size={20} />
               </button>
            </div>

            <button 
              onClick={handleShareReferral}
              className="w-full bg-purple-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-purple-200 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
               <Share2 size={20} /> Share with Friends
            </button>
         </div>
      </SubPageLayout>
    );
  }

  // 3. MANAGE ADDRESSES
  if (view === 'address') {
    return (
      <SubPageLayout title={translations.manageAddress} onBack={() => setView('main')}>
        <div className="space-y-4">
          {addresses.map(addr => (
            <div key={addr.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex justify-between items-center group">
              <div className="flex items-start gap-3">
                 <div className="p-2 bg-gray-50 rounded-lg text-brand-red">
                   {addr.type === 'Home' ? <Wallet size={20} /> : <MapPin size={20} />}
                 </div>
                 <div>
                   <h3 className="font-bold text-sm text-gray-800">{addr.type}</h3>
                   <p className="text-xs text-gray-500 mt-1 max-w-[200px]">{addr.text}</p>
                 </div>
              </div>
              <button onClick={() => handleDeleteAddress(addr.id)} className="p-2 text-gray-300 hover:text-red-500 transition-colors">
                <Trash2 size={18} />
              </button>
            </div>
          ))}

          {isAddingAddress ? (
            <div className="bg-gray-50 p-4 rounded-xl border border-brand-red/20 animate-fade-in">
              <h3 className="font-bold text-sm mb-3">Add New Address</h3>
              <div className="space-y-3">
                 <div className="flex gap-2">
                   {['Home', 'Work', 'Other'].map(t => (
                     <button key={t} onClick={() => setNewAddress({...newAddress, type: t})} className={`px-3 py-1.5 rounded-lg text-xs font-bold ${newAddress.type === t ? 'bg-brand-red text-white' : 'bg-white border text-gray-600'}`}>
                       {t}
                     </button>
                   ))}
                 </div>
                 <textarea 
                   placeholder="Enter full address" 
                   value={newAddress.text} 
                   onChange={e => setNewAddress({...newAddress, text: e.target.value})}
                   className="w-full p-3 rounded-lg border text-sm focus:outline-none focus:border-brand-red"
                 />
                 <div className="flex gap-2">
                   <button onClick={handleAddAddress} className="flex-1 bg-brand-red text-white py-2 rounded-lg text-sm font-bold">Save</button>
                   <button onClick={() => setIsAddingAddress(false)} className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg text-sm font-bold">Cancel</button>
                 </div>
              </div>
            </div>
          ) : (
            <button onClick={() => setIsAddingAddress(true)} className="w-full py-4 border-2 border-dashed border-gray-200 rounded-xl text-gray-400 font-bold flex items-center justify-center gap-2 hover:border-brand-red/50 hover:text-brand-red transition-all">
               <Plus size={20} /> Add New Address
            </button>
          )}
        </div>
      </SubPageLayout>
    );
  }

  // 4. PAYMENT METHODS
  if (view === 'payment') {
    return (
      <SubPageLayout title={translations.paymentMethods} onBack={() => setView('main')}>
         <div className="space-y-4">
           {payments.map(pay => (
             <div key={pay.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex justify-between items-center">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-6 bg-gray-100 rounded flex items-center justify-center">
                      {pay.icon === 'upi' ? <Smartphone size={16} /> : <CreditCard size={16} />}
                   </div>
                   <div>
                     <h3 className="font-bold text-sm text-gray-800">{pay.title}</h3>
                     <p className="text-xs text-gray-500">{pay.subtitle}</p>
                   </div>
                </div>
                <button onClick={() => handleDeletePayment(pay.id)} className="p-2 text-gray-300 hover:text-red-500">
                  <Trash2 size={18} />
                </button>
             </div>
           ))}

           {isAddingPayment ? (
             <div className="bg-gray-50 p-4 rounded-xl border border-brand-red/20 animate-fade-in">
               <h3 className="font-bold text-sm mb-3">Add Payment Method</h3>
               <div className="space-y-3">
                  <div className="flex gap-2">
                    {['Card', 'UPI'].map(t => (
                      <button key={t} onClick={() => setNewPayment({...newPayment, type: t as any})} className={`flex-1 py-1.5 rounded-lg text-xs font-bold ${newPayment.type === t ? 'bg-brand-red text-white' : 'bg-white border text-gray-600'}`}>
                        {t}
                      </button>
                    ))}
                  </div>
                  <input 
                    type={newPayment.type === 'Card' ? 'number' : 'text'}
                    placeholder={newPayment.type === 'Card' ? 'Card Number' : 'UPI ID (e.g. user@okicici)'}
                    value={newPayment.value}
                    onChange={e => setNewPayment({...newPayment, value: e.target.value})}
                    className="w-full p-3 rounded-lg border text-sm focus:outline-none focus:border-brand-red"
                  />
                  <div className="flex gap-2">
                    <button onClick={handleAddPayment} className="flex-1 bg-brand-red text-white py-2 rounded-lg text-sm font-bold">Save</button>
                    <button onClick={() => setIsAddingPayment(false)} className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg text-sm font-bold">Cancel</button>
                  </div>
               </div>
             </div>
           ) : (
             <button onClick={() => setIsAddingPayment(true)} className="w-full py-4 border-2 border-dashed border-gray-200 rounded-xl text-gray-400 font-bold flex items-center justify-center gap-2 hover:border-brand-red/50 hover:text-brand-red transition-all">
                <Plus size={20} /> Add Payment Method
             </button>
           )}
         </div>
      </SubPageLayout>
    );
  }

  // 5. LANGUAGE
  if (view === 'language') {
    const langs = [
      { code: 'en', name: 'English', native: 'English' },
      { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
      { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી' }
    ];

    return (
      <SubPageLayout title={translations.language} onBack={() => setView('main')}>
         <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
           {langs.map((l) => (
             <button 
               key={l.code}
               onClick={() => onLanguageChange(l.code as Language)}
               className={`w-full p-4 flex items-center justify-between border-b border-gray-50 last:border-0 transition-colors ${currentLanguage === l.code ? 'bg-red-50' : 'hover:bg-gray-50'}`}
             >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${currentLanguage === l.code ? 'bg-brand-red text-white' : 'bg-gray-100 text-gray-500'}`}>
                    {l.code.toUpperCase()}
                  </div>
                  <div className="text-left">
                    <p className={`font-bold text-sm ${currentLanguage === l.code ? 'text-brand-red' : 'text-gray-800'}`}>{l.name}</p>
                    <p className="text-xs text-gray-400">{l.native}</p>
                  </div>
                </div>
                {currentLanguage === l.code && <Check size={20} className="text-brand-red" />}
             </button>
           ))}
         </div>
      </SubPageLayout>
    );
  }

  // 6. HELP & SUPPORT
  if (view === 'help') {
    const faqs = [
      { q: "How do I book a service?", a: "Navigate to the Home tab, choose a category, select a provider, and pick a time slot." },
      { q: "Can I reschedule my booking?", a: "Yes, you can reschedule up to 2 hours before the scheduled time from the Bookings tab." },
      { q: "Is payment secure?", a: "Absolutely. We use industry-standard encryption for all transactions." },
      { q: "What if I'm not satisfied?", a: "We offer a 100% satisfaction guarantee. Contact support for a re-work or refund." }
    ];

    return (
      <SubPageLayout title={translations.helpSupport} onBack={() => setView('main')}>
         <div className="space-y-6">
           {/* Contact Cards - Updated to direct links */}
           <div className="grid grid-cols-2 gap-3">
              <a href="tel:1800123456" className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center justify-center gap-2 hover:border-brand-red/50 transition-all">
                 <Smartphone size={24} className="text-brand-red" />
                 <span className="font-bold text-sm text-gray-700">Call Us</span>
                 <span className="text-xs text-gray-400">1800-123-456</span>
              </a>
              <a href="mailto:help@servizo.app" className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center justify-center gap-2 hover:border-brand-red/50 transition-all">
                 <Mail size={24} className="text-brand-red" />
                 <span className="font-bold text-sm text-gray-700">Email Us</span>
                 <span className="text-xs text-gray-400">help@servizo.app</span>
              </a>
           </div>

           <div>
             <h3 className="font-bold text-gray-800 mb-3">Frequently Asked Questions</h3>
             <div className="space-y-3">
               {faqs.map((faq, i) => (
                 <FaqItem key={i} question={faq.q} answer={faq.a} />
               ))}
             </div>
           </div>
         </div>
      </SubPageLayout>
    );
  }

  // 7. NOTIFICATIONS
  if (view === 'notifications') {
    return (
      <SubPageLayout title={translations.notifications} onBack={() => setView('main')}>
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
           <NotificationToggle 
             label="Push Notifications" 
             desc="Receive updates about your booking status"
             active={notificationSettings.push} 
             onToggle={() => toggleNotification('push')} 
           />
           <div className="h-[1px] bg-gray-50 mx-4" />
           <NotificationToggle 
             label="SMS Notifications" 
             desc="Get text messages for OTPs and reminders"
             active={notificationSettings.sms} 
             onToggle={() => toggleNotification('sms')} 
           />
           <div className="h-[1px] bg-gray-50 mx-4" />
           <NotificationToggle 
             label="Email Updates" 
             desc="Receive invoices and monthly newsletters"
             active={notificationSettings.email} 
             onToggle={() => toggleNotification('email')} 
           />
           <div className="h-[1px] bg-gray-50 mx-4" />
           <NotificationToggle 
             label="Promotional Offers" 
             desc="Stay updated with latest discounts"
             active={notificationSettings.promo} 
             onToggle={() => toggleNotification('promo')} 
           />
        </div>
      </SubPageLayout>
    );
  }

  // 8. PRIVACY
  if (view === 'privacy') {
    return (
      <SubPageLayout title={translations.privacy} onBack={() => setView('main')}>
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
             <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                   <Lock size={20} className="text-gray-400" />
                   <div className="text-left">
                     <p className="font-bold text-sm text-gray-800">Change Password</p>
                     <p className="text-xs text-gray-400">Update your login credentials</p>
                   </div>
                </div>
                <ChevronRight size={18} className="text-gray-300" />
             </button>
             <div className="h-[1px] bg-gray-50 mx-4" />
             <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                   <Shield size={20} className="text-gray-400" />
                   <div className="text-left">
                     <p className="font-bold text-sm text-gray-800">Data Management</p>
                     <p className="text-xs text-gray-400">Request account data copy</p>
                   </div>
                </div>
                <ChevronRight size={18} className="text-gray-300" />
             </button>
          </div>

          <div className="bg-red-50 p-4 rounded-xl border border-red-100 flex items-start gap-3">
             <AlertTriangle size={24} className="text-red-500 shrink-0" />
             <div>
                <h3 className="font-bold text-sm text-red-800">Delete Account</h3>
                <p className="text-xs text-red-600 mt-1 mb-3 leading-relaxed">
                  Permanently remove your account and all associated data. This action cannot be undone.
                </p>
                <button className="text-xs font-bold bg-white text-red-600 border border-red-200 px-3 py-1.5 rounded-lg">
                  Proceed to Delete
                </button>
             </div>
          </div>
        </div>
      </SubPageLayout>
    );
  }

  // --- MAIN PROFESSIONAL VIEW ---
  return (
    <div className="bg-gray-50 min-h-screen animate-fade-in pb-24">
      
      {/* Professional Header */}
      <div className="bg-[#1C1C1C] text-white pt-8 pb-16 px-6 rounded-b-[2.5rem] relative shadow-lg">
        <div className="flex justify-between items-start mb-6">
           <div>
              <h1 className="text-2xl font-bold">My Profile</h1>
              <p className="text-xs text-gray-400 mt-1">Manage your account</p>
           </div>
           <button onClick={() => setView('edit')} className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
              <Edit2 size={18} />
           </button>
        </div>

        <div className="flex items-center gap-4">
           <div className="w-16 h-16 rounded-full border-2 border-brand-red p-0.5 overflow-hidden">
              <img 
                src={user?.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=333&color=fff&size=200`} 
                alt="Profile" 
                className="w-full h-full object-cover rounded-full" 
              />
           </div>
           <div>
              <h2 className="text-xl font-bold">{user?.name || 'Guest User'}</h2>
              <p className="text-sm text-gray-400">{user?.mobile || user?.email || 'Not logged in'}</p>
           </div>
        </div>
      </div>

      <div className="px-5 -mt-10 relative z-10 space-y-5">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
           <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center">
              <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-2">
                 <Wallet size={16} />
              </div>
              <p className="text-xs text-gray-500 font-medium">Wallet Balance</p>
              <p className="text-lg font-bold text-gray-800">₹0.00</p>
           </div>
           <button 
             onClick={() => setView('referral')}
             className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center text-left hover:border-brand-red/30 transition-all active:scale-[0.98]"
           >
              <div className="w-8 h-8 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center mb-2">
                 <Gift size={16} />
              </div>
              <p className="text-xs text-gray-500 font-medium">Refer & Earn</p>
              <p className="text-lg font-bold text-gray-800">Get ₹50</p>
           </button>
        </div>

        {/* Menu Items */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
           <MenuItem icon={<MapPin size={20} />} label={translations.manageAddress} onClick={() => setView('address')} />
           <div className="h-[1px] bg-gray-50 mx-4"></div>
           <MenuItem icon={<CreditCard size={20} />} label={translations.paymentMethods} onClick={() => setView('payment')} />
           <div className="h-[1px] bg-gray-50 mx-4"></div>
           <MenuItem icon={<Languages size={20} />} label={translations.language} onClick={() => setView('language')} badge={currentLanguage.toUpperCase()} />
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
           <MenuItem icon={<Bell size={20} />} label={translations.notifications} onClick={() => setView('notifications')} />
           <div className="h-[1px] bg-gray-50 mx-4"></div>
           <MenuItem icon={<Shield size={20} />} label={translations.privacy} onClick={() => setView('privacy')} />
           <div className="h-[1px] bg-gray-50 mx-4"></div>
           <MenuItem icon={<HelpCircle size={20} />} label={translations.helpSupport} onClick={() => setView('help')} />
        </div>

        <button 
          onClick={onLogout}
          className="w-full bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center justify-center space-x-2 text-brand-red font-bold hover:bg-red-50 transition-colors"
        >
           <LogOut size={18} />
           <span>{translations.logout}</span>
        </button>

        <p className="text-center text-[10px] text-gray-300 font-medium pb-2">v1.3.0 • Made with ❤️</p>
      </div>
    </div>
  );
};

// --- HELPER COMPONENTS ---

const SubPageLayout: React.FC<{ title: string; onBack: () => void; children: React.ReactNode }> = ({ title, onBack, children }) => (
  <div className="min-h-screen bg-gray-50 animate-slide-up pb-20">
    <div className="bg-white p-4 flex items-center shadow-sm sticky top-0 z-10">
      <button onClick={onBack} className="mr-3 p-1 rounded-full hover:bg-gray-100">
        <ChevronLeft size={24} />
      </button>
      <h1 className="font-bold text-lg">{title}</h1>
    </div>
    <div className="p-4">{children}</div>
  </div>
);

const MenuItem: React.FC<{ icon: React.ReactNode; label: string; onClick: () => void; badge?: string }> = ({ icon, label, onClick, badge }) => (
  <button onClick={onClick} className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors group">
    <div className="flex items-center space-x-4">
      <div className="text-gray-400 group-hover:text-brand-dark transition-colors">{icon}</div>
      <span className="font-semibold text-gray-700 text-sm">{label}</span>
    </div>
    <div className="flex items-center space-x-2">
      {badge && <span className="bg-gray-100 text-gray-600 text-[10px] font-bold px-2 py-0.5 rounded-md">{badge}</span>}
      <ChevronRight size={18} className="text-gray-300 group-hover:text-gray-500" />
    </div>
  </button>
);

const InputGroup: React.FC<{ label: string; value: string; onChange?: (val: string) => void; readOnly?: boolean; type?: string }> = ({ label, value, onChange, readOnly, type = "text" }) => (
  <div className="space-y-1">
    <label className="text-xs font-bold text-gray-500 uppercase">{label}</label>
    <input 
      type={type} 
      value={value}
      onChange={e => onChange && onChange(e.target.value)}
      readOnly={readOnly}
      className={`w-full border rounded-xl px-4 py-3 text-sm font-medium outline-none ${readOnly ? 'bg-gray-100 text-gray-500 cursor-not-allowed border-gray-200' : 'bg-white border-gray-200 focus:border-brand-red focus:ring-1 focus:ring-brand-red'}`}
    />
  </div>
);

const NotificationToggle: React.FC<{ label: string; desc: string; active: boolean; onToggle: () => void }> = ({ label, desc, active, onToggle }) => (
  <div className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
     <div>
       <p className="font-bold text-sm text-gray-800">{label}</p>
       <p className="text-xs text-gray-400">{desc}</p>
     </div>
     <button onClick={onToggle} className={`transition-colors ${active ? 'text-brand-red' : 'text-gray-300'}`}>
        {active ? <ToggleRight size={32} /> : <ToggleLeft size={32} />}
     </button>
  </div>
);

const FaqItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full p-4 flex justify-between items-center text-left">
         <span className="font-bold text-sm text-gray-700">{question}</span>
         {isOpen ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
      </button>
      {isOpen && (
        <div className="px-4 pb-4 text-xs text-gray-500 leading-relaxed bg-gray-50/50">
          {answer}
        </div>
      )}
    </div>
  );
};

export default ProfilePage;