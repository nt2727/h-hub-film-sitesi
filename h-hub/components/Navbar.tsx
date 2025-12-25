
import React, { useState, useRef, useEffect } from 'react';
import { Moon, Sun, ChevronDown, Bell, User, CreditCard, History, LogOut, CheckCircle2, Star, Zap, LogIn, CloudLightning, CloudCheck } from 'lucide-react';
import { Theme, Language, User as UserType } from '../types';

export type Category = 'Home' | 'Movies' | 'Series' | 'MyList' | 'Popular';

interface NavbarProps {
  theme: Theme;
  language: Language;
  user: UserType | null;
  isSyncing?: boolean;
  activeCategory: Category;
  setActiveCategory: (cat: Category) => void;
  toggleTheme: () => void;
  onProfileClick: () => void;
  onStoreClick: () => void;
  onLogout: () => void;
  onLoginClick: () => void;
  t: (key: any) => string;
}

const Navbar: React.FC<NavbarProps> = ({ 
  theme, language, user, isSyncing, activeCategory, setActiveCategory, 
  toggleTheme, onProfileClick, onStoreClick, onLogout, onLoginClick, t 
}) => {
  const isDark = theme === 'dark';
  const isLoggedIn = !!user;
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  
  const notifRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setIsNotifOpen(false);
      }
      if (accountRef.current && !accountRef.current.contains(event.target as Node)) {
        setIsAccountOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className={`fixed top-0 w-full h-16 z-50 transition-colors duration-300 ${isDark ? 'bg-black/90' : 'bg-gray-100/95 text-gray-900'} backdrop-blur-md px-8 flex items-center justify-between border-b ${isDark ? 'border-white/10' : 'border-gray-200'}`}>
      <div className="flex items-center space-x-12">
        <h1 
          className={`text-3xl font-bold tracking-tighter cursor-pointer ${isDark ? 'text-red-600' : 'text-red-500'}`}
          onClick={() => setActiveCategory('Home')}
        >
          H-HUB
        </h1>
        <ul className="hidden md:flex space-x-6 text-sm font-medium">
          {['Home', 'Movies', 'Series', 'MyList', 'Popular'].map((cat) => (
            <li 
              key={cat}
              onClick={() => setActiveCategory(cat as Category)}
              className={`cursor-pointer transition-all duration-300 relative py-1 ${activeCategory === cat ? 'text-red-500 font-bold scale-110' : 'opacity-70 hover:opacity-100 hover:text-red-400'}`}
            >
              {t(`nav_${cat.toLowerCase()}` as any)}
              {activeCategory === cat && <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-red-600 rounded-full" />}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center space-x-6">
        {/* Sync Status Indicator */}
        <div className="hidden sm:flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/5">
          {isSyncing ? (
            <div className="flex items-center space-x-2 text-[10px] font-bold text-indigo-400">
              <div className="w-2 h-2 bg-indigo-500 rounded-full animate-ping"></div>
              <span>SYNCING...</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2 text-[10px] font-bold opacity-30">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>SYNCED</span>
            </div>
          )}
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative" ref={notifRef}>
            <button onClick={() => setIsNotifOpen(!isNotifOpen)} className="p-2 hover:bg-white/10 rounded-full transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-1 right-1.5 w-2 h-2 bg-red-600 rounded-full border-2 border-black"></span>
            </button>
          </div>
          
          <div className="relative" ref={accountRef}>
            {isLoggedIn && user ? (
              <div onClick={() => setIsAccountOpen(!isAccountOpen)} className="flex items-center space-x-2 cursor-pointer group">
                <img src={user.avatar || `https://picsum.photos/seed/${user.email}/64/64`} className="w-8 h-8 rounded-full border-2 border-white/20 group-hover:border-red-600" />
                <span className="hidden sm:inline text-sm font-medium">{user.name}</span>
                <ChevronDown size={14} />
              </div>
            ) : (
              <button onClick={onLoginClick} className="bg-red-600 hover:bg-red-700 text-white px-4 py-1.5 rounded-full font-bold text-xs">Giriş Yap</button>
            )}

            {isLoggedIn && user && isAccountOpen && (
              <div className={`absolute right-0 mt-2 w-56 rounded-2xl shadow-2xl border ${isDark ? 'bg-[#181818] border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900'}`}>
                <div className="p-4 bg-gradient-to-br from-red-600/20 to-transparent border-b border-white/5">
                  <p className="font-bold text-sm truncate">{user.name}</p>
                  <p className="text-[10px] opacity-50 truncate">{user.email}</p>
                </div>
                <div className="p-2">
                  <button onClick={() => { setIsAccountOpen(false); onProfileClick(); }} className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-xs hover:bg-white/5 transition-colors">
                    <User size={14} className="text-red-500" />
                    <span>Profilim</span>
                  </button>
                  <button onClick={() => { setIsAccountOpen(false); onLogout(); }} className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-xs text-red-500 hover:bg-red-500/10 transition-colors">
                    <LogOut size={14} />
                    <span className="font-bold">Çıkış Yap</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <button onClick={toggleTheme} className={`relative w-12 h-6 rounded-full p-1 transition-colors duration-300 flex items-center ${isDark ? 'bg-white/10' : 'bg-gray-300'}`}>
          <div className={`w-4 h-4 rounded-full shadow-md flex items-center transition-all duration-300 transform ${isDark ? 'translate-x-6 bg-black' : 'translate-x-0 bg-white'}`}>
             {isDark ? <Moon size={10} className="text-yellow-400" /> : <Sun size={10} className="text-orange-500" />}
          </div>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
