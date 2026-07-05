import React, { useState } from 'react';
import { ShieldCheck, Lock, User, ArrowRight, Fingerprint } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

const LoginView = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate network delay for realism
    setTimeout(() => {
      if (username === 'admin' && password === 'admin123') {
        toast.success('Authentication successful');
        onLogin(true);
      } else {
        toast.error('Invalid credentials');
        setIsLoading(false);
      }
    }, 1000);
  };

  const handleBiometricAuth = async () => {
    setIsScanning(true);
    
    try {
      if (!window.PublicKeyCredential) {
        toast.error("Biometrics not supported on this browser.");
        setIsScanning(false);
        return;
      }

      const challenge = new Uint8Array(32);
      window.crypto.getRandomValues(challenge);

      const savedCredIdBase64 = localStorage.getItem('biometric_cred_id');
      
      if (savedCredIdBase64) {
        // Decode base64 to Uint8Array
        const binary = window.atob(savedCredIdBase64);
        const credId = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
          credId[i] = binary.charCodeAt(i);
        }
        
        await navigator.credentials.get({
          publicKey: {
            challenge,
            allowCredentials: [{
              id: credId,
              type: 'public-key',
              transports: ['internal']
            }],
            userVerification: 'required'
          }
        });
        
        toast.success('Biometric authentication successful');
        onLogin(true);
      } else {
        const userId = new Uint8Array(16);
        window.crypto.getRandomValues(userId);

        const credential = await navigator.credentials.create({
          publicKey: {
            challenge,
            rp: { name: "IoT Security Gateway" },
            user: {
              id: userId,
              name: "admin",
              displayName: "System Administrator"
            },
            pubKeyCredParams: [
              { type: "public-key", alg: -7 },
              { type: "public-key", alg: -257 }
            ],
            authenticatorSelection: {
              authenticatorAttachment: "platform", // Forces Touch ID / Windows Hello
              userVerification: "required"
            },
            timeout: 60000,
            attestation: "none"
          }
        });

        // Save for future logins
        const credIdBytes = new Uint8Array(credential.rawId);
        let binary = '';
        for (let i = 0; i < credIdBytes.byteLength; i++) {
          binary += String.fromCharCode(credIdBytes[i]);
        }
        localStorage.setItem('biometric_cred_id', window.btoa(binary));

        toast.success('Touch ID registered & authenticated successfully');
        onLogin(true);
      }
    } catch (error) {
      console.error(error);
      if (error.name === 'NotAllowedError') {
        toast.error('Authentication cancelled.');
      } else {
        toast.error('Biometric authentication failed: ' + error.message);
      }
      setIsScanning(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background UI Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-20" style={{ backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-slate-900/80 backdrop-blur-xl rounded-3xl border border-slate-700/50 shadow-2xl p-8 relative z-10"
      >
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center border border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
            <ShieldCheck className="w-8 h-8 text-emerald-400" />
          </div>
        </div>

        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white tracking-wide">SYSTEM LOGIN</h2>
          <p className="text-slate-400 text-sm mt-2">Enter your credentials to access the secure surveillance network.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <User className="w-5 h-5 text-slate-500" />
              </div>
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username (admin)"
                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all placeholder:text-slate-600"
                required
                disabled={isScanning}
              />
            </div>
            
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Lock className="w-5 h-5 text-slate-500" />
              </div>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password (admin123)"
                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all placeholder:text-slate-600"
                required
                disabled={isScanning}
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isLoading || isScanning}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {isLoading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            ) : (
              <>
                SECURE LOGIN
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 flex items-center justify-center gap-4">
          <div className="h-px bg-slate-800 flex-1"></div>
          <span className="text-slate-500 text-sm font-medium">OR</span>
          <div className="h-px bg-slate-800 flex-1"></div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-center">
          <button 
            onClick={handleBiometricAuth}
            disabled={isLoading || isScanning}
            type="button"
            className="relative group p-4 rounded-full bg-slate-800/50 border border-slate-700 hover:border-emerald-500/50 hover:bg-slate-800 transition-all duration-300 overflow-hidden"
          >
            {isScanning && (
              <motion.div 
                className="absolute inset-0 rounded-full border-2 border-emerald-500/50 pointer-events-none"
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            )}
            
            <Fingerprint className={`w-10 h-10 transition-colors duration-300 relative z-20 ${isScanning ? 'text-emerald-400' : 'text-slate-400 group-hover:text-emerald-400'}`} />
            
            {isScanning && (
              <motion.div 
                className="absolute left-0 right-0 h-1 bg-emerald-400/80 shadow-[0_0_10px_rgba(52,211,153,0.8)] z-30"
                initial={{ top: "10%" }}
                animate={{ top: "90%" }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear", repeatType: "reverse" }}
              />
            )}
          </button>
          <p className={`mt-3 text-sm font-medium transition-colors ${isScanning ? 'text-emerald-400 animate-pulse' : 'text-slate-500'}`}>
            {isScanning ? 'Scanning Biometrics...' : 'Use Fingerprint'}
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800 text-center text-xs text-slate-500 flex flex-col gap-1">
          <p>UNAUTHORIZED ACCESS IS STRICTLY PROHIBITED</p>
          <p>IoT Security Gateway v2.4.1</p>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginView;
