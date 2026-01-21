
import React, { useState, useEffect } from 'react';
import Logo from '../components/Logo';
import { Mail, User, ArrowRight, ShieldCheck, ChevronLeft, Loader2, Smartphone, Lock, Eye, EyeOff } from 'lucide-react';
import { supabase } from '../supabaseClient';

interface AuthPageProps {
  onLogin: (user: { name: string; email: string; mobile: string }) => void;
  onDemoLogin?: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin, onDemoLogin }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [step, setStep] = useState<'details' | 'otp'>('details'); 
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  // Form Data
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']); 
  const [timer, setTimer] = useState(60);

  // OTP Timer
  useEffect(() => {
    let interval: any;
    if (step === 'otp' && timer > 0) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  const resetForm = () => {
    setName('');
    setEmail('');
    setMobile('');
    setPassword('');
    setOtp(['', '', '', '', '', '']);
    setTimer(60);
    setIsLoading(false);
    setStep('details');
  };

  const handleModeSwitch = (newMode: 'login' | 'register') => {
    setMode(newMode);
    resetForm();
  };

  // --- ACTIONS ---

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      alert("Please enter both Email and Password.");
      return;
    }

    setIsLoading(true);
    try {
      const auth: any = supabase.auth;
      // Login with Email & Password
      const { data, error } = await auth.signInWithPassword({ 
        email, 
        password 
      });

      if (error) throw error;
      
      // Pass the user data to the parent component immediately
      if (data.user) {
        onLogin({
          name: data.user.user_metadata?.full_name || 'User',
          email: data.user.email || email,
          mobile: data.user.user_metadata?.mobile || data.user.phone || ''
        });
      }
      
    } catch (error: any) {
      console.error("Login Error:", error);
      alert(error.message || "Invalid credentials.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegisterInitiate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password || !mobile) {
      alert("Please fill in all details.");
      return;
    }
    if (mobile.length < 10) {
      alert("Please enter a valid mobile number.");
      return;
    }

    setIsLoading(true);

    try {
      // Demo Bypass
      if (mobile === '9876543210' || mobile.endsWith('9876543210')) {
         setTimeout(() => {
           alert(`Demo OTP sent to ${mobile} (Use: 123456)`);
           setStep('otp');
           setIsLoading(false);
         }, 1000);
         return;
      }

      const auth: any = supabase.auth;
      const formattedMobile = mobile.length === 10 ? `+91${mobile}` : mobile;
      
      // We initiate Phone Auth for OTP verification
      // This will either create a user (if new phone) or sign them in (if existing phone)
      // We will link email/password after verification
      const { error } = await auth.signInWithOtp({ 
        phone: formattedMobile
      });

      if (error) throw error;
      
      setStep('otp');
    } catch (error: any) {
      console.error("Register Init Error:", error);
      alert(error.message || "Could not send OTP. Try again.");
    } finally {
       if (!mobile.endsWith('9876543210')) setIsLoading(false);
    }
  };

  const handleVerifyAndRegister = async () => {
    const token = otp.join('');
    if (token.length !== 6) return;
    
    // Demo Bypass
    if (token === '123456' && (mobile.endsWith('9876543210'))) {
       if (onDemoLogin) {
         onDemoLogin();
         return;
       }
    }

    setIsLoading(true);

    try {
      const auth: any = supabase.auth;
      const formattedMobile = mobile.length === 10 ? `+91${mobile}` : mobile;

      // 1. Verify OTP
      const { data, error: verifyError } = await auth.verifyOtp({ 
        phone: formattedMobile, 
        token: token, 
        type: 'sms' 
      });

      if (verifyError) throw verifyError;

      // 2. Update User with Email, Password & Meta Data
      if (data.user) {
         const { error: updateError } = await auth.updateUser({
           email: email,
           password: password,
           data: {
             full_name: name,
             mobile: mobile
           }
         });
         
         if (updateError) {
           console.error("Update User Error:", updateError);
         }
         
         // 3. IMPORTANT: Update local app state with new details immediately
         onLogin({
           name: name,
           email: email,
           mobile: mobile
         });
      }

      // Success - App.tsx auth listener will pick this up as well
    } catch (error: any) {
      console.error("Verification Error:", error);
      alert(error.message || "Verification failed.");
      setOtp(['', '', '', '', '', '']); 
    } finally {
      setIsLoading(false);
    }
  };

  // UI Helpers
  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) document.getElementById(`otp-${index + 1}`)?.focus();
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col relative animate-fade-in">
      {/* Header / Banner */}
      <div className="h-64 bg-brand-red relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute -right-10 -top-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -left-10 bottom-0 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-10 p-6">
           <Logo theme="white" variant="icon" className="h-16 w-16 mb-4 text-5xl" />
           <h1 className="text-3xl font-black tracking-tight">SERVIZO</h1>
           <p className="text-sm font-medium opacity-90 mt-1 uppercase tracking-widest">Home Services App</p>
        </div>
      </div>

      <div className="flex-1 bg-white -mt-8 rounded-t-3xl relative z-20 px-6 pt-8 pb-6 shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
        
        {step === 'details' ? (
          <div className="animate-slide-up">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              {mode === 'login' ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              {mode === 'login' ? 'Login with your email and password' : 'Sign up to get started'}
            </p>

            <form onSubmit={mode === 'login' ? handleLogin : handleRegisterInitiate} className="space-y-4">
              
              {mode === 'register' && (
                <div className="group bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 flex items-center focus-within:border-brand-red transition-colors">
                  <User size={20} className="text-gray-400 mr-3" />
                  <input 
                    type="text" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                    placeholder="Full Name" 
                    className="flex-1 bg-transparent text-sm font-medium outline-none" 
                    required 
                  />
                </div>
              )}

              {/* Email Field (Used for both) */}
              <div className="group bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 flex items-center focus-within:border-brand-red transition-colors">
                <Mail size={20} className="text-gray-400 mr-3" />
                <input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  placeholder="Email Address" 
                  className="flex-1 bg-transparent text-sm font-medium outline-none" 
                  required 
                />
              </div>

              {/* Password Field (Used for both) */}
              <div className="group bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 flex items-center focus-within:border-brand-red transition-colors">
                <Lock size={20} className="text-gray-400 mr-3" />
                <div className="flex-1 relative">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    placeholder="Password" 
                    className="w-full bg-transparent text-sm font-medium outline-none pr-8" 
                    required 
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Mobile Field (Register Only) */}
              {mode === 'register' && (
                <div className="group bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 flex items-center focus-within:border-brand-red transition-colors">
                  <Smartphone size={20} className="text-gray-400 mr-3" />
                  <div className="flex-1 flex items-center">
                    <span className="text-gray-500 text-sm font-bold mr-2 border-r border-gray-300 pr-2">+91</span>
                    <input 
                      type="tel" 
                      value={mobile} 
                      onChange={(e) => { const val = e.target.value.replace(/\D/g, ''); if (val.length <= 10) setMobile(val); }} 
                      placeholder="Mobile Number" 
                      className="w-full bg-transparent text-sm font-medium outline-none" 
                      required 
                    />
                  </div>
                </div>
              )}

              <div className="pt-4">
                <button type="submit" disabled={isLoading} className="w-full bg-brand-red text-white font-bold py-4 rounded-xl shadow-lg shadow-red-200 flex items-center justify-center active:scale-[0.98] transition-all disabled:opacity-70">
                  {isLoading ? <Loader2 className="animate-spin" size={24} /> : (
                    mode === 'login' ? <>Login <ArrowRight size={18} className="ml-2" /></> : <>Verify & Register <ArrowRight size={18} className="ml-2" /></>
                  )}
                </button>
              </div>

              {/* Mode Switcher */}
              <div className="mt-6 text-center">
                <p className="text-sm text-gray-500">
                  {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
                  <button 
                    type="button"
                    onClick={() => handleModeSwitch(mode === 'login' ? 'register' : 'login')} 
                    className="font-bold text-brand-red hover:underline ml-1"
                  >
                    {mode === 'login' ? 'Register' : 'Login'}
                  </button>
                </p>
              </div>

            </form>
          </div>
        ) : (
          <div className="animate-slide-up">
            {/* OTP Verification Step (Only for Register) */}
            <button onClick={() => setStep('details')} className="mb-6 flex items-center text-gray-500 text-sm hover:text-gray-800 transition-colors">
              <ChevronLeft size={16} className="mr-1" /> Back
            </button>
            
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShieldCheck size={32} />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Verify Mobile</h2>
              <p className="text-sm text-gray-500 mt-1">Enter code sent to <span className="font-bold">+91 {mobile}</span></p>
            </div>

            <div className="flex justify-center gap-2 mb-8">
              {otp.map((digit, idx) => (
                <input 
                  key={idx} 
                  id={`otp-${idx}`} 
                  type="tel" 
                  maxLength={1} 
                  value={digit} 
                  onChange={(e) => handleOtpChange(idx, e.target.value)} 
                  onKeyDown={(e) => handleKeyDown(idx, e)} 
                  className="w-11 h-12 border-2 border-gray-200 rounded-lg text-center text-xl font-bold text-brand-dark focus:border-brand-red outline-none transition-colors" 
                />
              ))}
            </div>

            <button 
              onClick={handleVerifyAndRegister} 
              disabled={isLoading || otp.join('').length !== 6} 
              className="w-full bg-brand-dark text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
            >
               {isLoading ? <Loader2 className="animate-spin" size={24} /> : "Verify & Complete Registration"}
            </button>

            <div className="text-center mt-6">
               <span className="text-sm text-gray-500">Didn't receive code? </span>
               <button 
                 disabled={timer > 0} 
                 onClick={() => { setTimer(60); alert("Please request OTP again by going back."); }} 
                 className={`text-sm font-bold ${timer > 0 ? 'text-gray-300 cursor-not-allowed' : 'text-brand-red hover:underline'}`}
               >
                 Resend {timer > 0 && `(${timer}s)`}
               </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthPage;
