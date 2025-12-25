
import React, { useState } from 'react';
import { X, Mail, Lock, User, Github, Chrome, ArrowRight } from 'lucide-react';
import { Theme, User as UserType } from '../types';

interface AuthModalProps {
  theme: Theme;
  onClose: () => void;
  onLogin: (userData: UserType) => void;
  t: (key: any) => string;
}

const AuthModal: React.FC<AuthModalProps> = ({ theme, onClose, onLogin, t }) => {
  const isDark = theme === 'dark';
  const [mode, setMode] = useState<'login' | 'register'>('login');
  
  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple validation and default names if empty
    const finalName = name || (email.split('@')[0]) || 'Guest User';
    const finalEmail = email || 'guest@hhub.ai';
    
    onLogin({
      name: finalName,
      email: finalEmail
    });
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-xl animate-in fade-in duration-500" onClick={onClose} />
      
      <div className={`relative w-full max-w-md p-10 rounded-[2.5rem] border shadow-[0_0_50px_rgba(220,38,38,0.15)] animate-in zoom-in-95 duration-300 ${isDark ? 'bg-[#121212] border-white/5 text-white' : 'bg-white border-gray-200 text-gray-900'}`}>
        <button onClick={onClose} className="absolute top-8 right-8 opacity-40 hover:opacity-100 hover:rotate-90 transition-all">
          <X size={24} />
        </button>

        <div className="text-center mb-10">
          <h2 className="text-4xl font-black italic tracking-tighter text-red-600 mb-2">H-HUB</h2>
          <p className="text-sm opacity-50 font-bold uppercase tracking-widest">
            {mode === 'login' ? (isDark ? 'Welcome Back' : 'Hoş Geldiniz') : (isDark ? 'Join the Hub' : 'Aramıza Katıl')}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30 group-focus-within:text-red-500 transition-colors" size={18} />
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={isDark ? "Full Name" : "Ad Soyad"}
                className={`w-full pl-12 pr-4 py-4 rounded-2xl outline-none border-2 transition-all ${isDark ? 'bg-white/5 border-white/5 focus:border-red-600/50' : 'bg-gray-50 border-gray-100 focus:border-red-500/50'}`}
              />
            </div>
          )}

          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30 group-focus-within:text-red-500 transition-colors" size={18} />
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="E-mail"
              className={`w-full pl-12 pr-4 py-4 rounded-2xl outline-none border-2 transition-all ${isDark ? 'bg-white/5 border-white/5 focus:border-red-600/50' : 'bg-gray-50 border-gray-100 focus:border-red-500/50'}`}
            />
          </div>

          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30 group-focus-within:text-red-500 transition-colors" size={18} />
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={`w-full pl-12 pr-4 py-4 rounded-2xl outline-none border-2 transition-all ${isDark ? 'bg-white/5 border-white/5 focus:border-red-600/50' : 'bg-gray-50 border-gray-100 focus:border-red-500/50'}`}
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-red-600 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-red-600/30 hover:bg-red-700 hover:scale-[1.02] transition-all flex items-center justify-center space-x-2 active:scale-95"
          >
            <span>{mode === 'login' ? (isDark ? 'LOG IN' : 'GİRİŞ YAP') : (isDark ? 'SIGN UP' : 'KAYDOL')}</span>
            <ArrowRight size={20} />
          </button>
        </form>

        <div className="mt-8 flex items-center justify-center space-x-4 opacity-50">
          <div className="h-px flex-1 bg-current opacity-20" />
          <span className="text-[10px] font-bold uppercase tracking-widest">{isDark ? 'or continue with' : 'veya şununla devam et'}</span>
          <div className="h-px flex-1 bg-current opacity-20" />
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <button onClick={() => onLogin({ name: 'Google User', email: 'google@test.com' })} className={`flex items-center justify-center space-x-2 py-3 rounded-xl border transition-all hover:bg-white/5 ${isDark ? 'border-white/10' : 'border-gray-200'}`}>
            <Chrome size={18} />
            <span className="text-xs font-bold">Google</span>
          </button>
          <button onClick={() => onLogin({ name: 'Github Developer', email: 'git@test.com' })} className={`flex items-center justify-center space-x-2 py-3 rounded-xl border transition-all hover:bg-white/5 ${isDark ? 'border-white/10' : 'border-gray-200'}`}>
            <Github size={18} />
            <span className="text-xs font-bold">Github</span>
          </button>
        </div>

        <p className="mt-10 text-center text-xs opacity-50">
          {mode === 'login' ? (isDark ? "Don't have an account?" : "Hesabın yok mu?") : (isDark ? "Already have an account?" : "Zaten hesabın var mı?")}{' '}
          <button 
            onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
            className="text-red-500 font-bold hover:underline"
          >
            {mode === 'login' ? (isDark ? 'Create now' : 'Hemen oluştur') : (isDark ? 'Sign in' : 'Giriş yap')}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthModal;
