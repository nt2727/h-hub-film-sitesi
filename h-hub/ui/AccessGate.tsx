
import React, { useState } from 'react';
import { X, Mail, Lock, User, ArrowRight } from 'lucide-react';
import { Theme, User as UserType } from '../definitions';

interface AccessGateProps {
  theme: Theme;
  onClose: () => void;
  onLogin: (userData: UserType) => void;
  t: (key: any) => string;
}

const AccessGate: React.FC<AccessGateProps> = ({ theme, onClose, onLogin, t }) => {
  const isDark = theme === 'dark';
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Fix: Removed 'profiles' and 'activeProfileId' to strictly satisfy User type
    onLogin({ 
      name: name || email.split('@')[0], 
      email: email || 'guest@hhub.ai',
      avatar: `https://picsum.photos/seed/${email}/200/200`
    });
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-xl animate-in fade-in" onClick={onClose} />
      <div className={`relative w-full max-w-md p-10 rounded-[2.5rem] border shadow-2xl animate-in zoom-in-95 ${isDark ? 'bg-[#121212] border-white/5 text-white' : 'bg-white border-gray-200 text-gray-900'}`}>
        <button onClick={onClose} className="absolute top-8 right-8 opacity-40 hover:opacity-100 transition-all"><X size={24} /></button>
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black italic tracking-tighter text-red-600 mb-2">H-HUB</h2>
          <p className="text-sm opacity-50 font-bold uppercase tracking-widest italic">Giriş Yap</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" placeholder="Ad Soyad" value={name} onChange={(e) => setName(e.target.value)} className={`w-full p-4 rounded-2xl outline-none ${isDark ? 'bg-white/5 border border-white/5' : 'bg-gray-50 border border-gray-100'}`} />
          <input type="email" placeholder="E-posta" value={email} onChange={(e) => setEmail(e.target.value)} className={`w-full p-4 rounded-2xl outline-none ${isDark ? 'bg-white/5 border border-white/5' : 'bg-gray-50 border border-gray-100'}`} />
          <button type="submit" className="w-full bg-red-600 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-red-600/30 hover:bg-red-700 transition-all flex items-center justify-center space-x-2">
            <span>Devam Et</span>
            <ArrowRight size={20} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default AccessGate;
