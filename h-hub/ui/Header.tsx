
import React, { useState, useRef, useEffect } from 'react';
import { Moon, Sun, ChevronDown, Bell, User, LogOut, LogIn, Sparkles, CheckCheck, Trash2 } from 'lucide-react';
import { Theme, Language, User as UserType } from '../definitions';

export type ActiveSection = 'Home' | 'Movies' | 'Series' | 'MyList' | 'Popular';

interface HeaderProps {
  theme: Theme;
  language: Language;
  user: UserType | null;
  isSyncing?: boolean;
  activeSection: ActiveSection;
  onSectionChange: (sec: ActiveSection) => void;
  onThemeToggle: () => void;
  onProfileClick: () => void;
  onStoreClick: () => void;
  onLogout: () => void;
  onLoginClick: () => void;
  t: (key: any) => string;
}

const MOCK_NOTIFICATIONS = [
  { id: 1, title: 'Gemini Yeni Öneri', desc: 'Zevkine göre "Dune: Part Two" tam sana göre!', time: 'Şimdi', type: 'ai' },
  { id: 2, title: 'Arkadaşın İzliyor', desc: 'Ahmet şu an Interstellar izlemeye başladı.', time: '10 dk', type: 'social' },
  { id: 3, title: 'H-Hub Güncelleme', desc: 'Yeni 4K içerikler platforma eklendi.', time: '1 sa', type: 'info' }
];

const Header: React.FC<HeaderProps> = ({ 
  theme, language, user, isSyncing, activeSection, onSectionChange, 
  onThemeToggle, onProfileClick, onLogout, onLoginClick, t 
}) => {
  const isDark = theme === 'dark';
  const isLoggedIn = !!user;
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  
  const notifRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) setIsNotifOpen(false);
      if (accountRef.current && !accountRef.current.contains(event.target as Node)) setIsAccountOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className={`fixed top-0 w-full h-16 z-[100] transition-colors duration-300 ${isDark ? 'bg-black/90' : 'bg-gray-100/95 text-gray-900'} backdrop-blur-md px-8 flex items-center justify-between border-b ${isDark ? 'border-white/10' : 'border-gray-200'}`}>
      <div className="flex items-center space-x-12">
        <h1 
          className={`text-3xl font-bold tracking-tighter cursor-pointer ${isDark ? 'text-red-600' : 'text-red-500'}`}
          onClick={() => onSectionChange('Home')}
        >
          H-HUB
        </h1>
        <ul className="hidden md:flex space-x-6 text-sm font-medium">
          {['Home', 'Movies', 'Series', 'MyList', 'Popular'].map((sec) => (
            <li 
              key={sec}
              onClick={() => onSectionChange(sec as ActiveSection)}
              className={`cursor-pointer transition-all duration-300 relative py-1 ${activeSection === sec ? 'text-red-500 font-bold scale-110' : 'opacity-70 hover:opacity-100 hover:text-red-400'}`}
            >
              {t(`nav_${sec.toLowerCase()}` as any)}
              {activeSection === sec && <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-red-600 rounded-full" />}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center space-x-6">
        <div className="hidden sm:flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/5">
          {isSyncing ? (
            <div className="flex items-center space-x-2 text-[10px] font-bold text-indigo-400">
              <div className="w-2 h-2 bg-indigo-500 rounded-full animate-ping"></div>
              <span>UPDATING</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2 text-[10px] font-bold opacity-30">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>CLOUD SYNCED</span>
            </div>
          )}
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative" ref={notifRef}>
            <button 
              onClick={() => setIsNotifOpen(!isNotifOpen)} 
              className={`p-2 rounded-full transition-all relative ${isNotifOpen ? 'bg-red-600 text-white shadow-lg' : 'hover:bg-white/10'}`}
            >
              <Bell size={20} />
              {!isNotifOpen && <span className="absolute top-1 right-1.5 w-2 h-2 bg-red-600 rounded-full border-2 border-black animate-bounce"></span>}
            </button>

            {/* Notification Dropdown */}
            {isNotifOpen && (
              <div className={`absolute right-0 mt-4 w-80 rounded-[2rem] shadow-2xl border overflow-hidden animate-in slide-in-from-top-2 duration-300 ${isDark ? 'bg-[#181818] border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900'}`}>
                <div className="p-6 border-b border-white/5 flex items-center justify-between">
                  <h3 className="font-black italic text-sm uppercase tracking-tight">Bildirimler</h3>
                  <button className="text-[10px] font-bold opacity-40 hover:opacity-100 flex items-center space-x-1">
                    <CheckCheck size={12} />
                    <span>Tümünü Oku</span>
                  </button>
                </div>
                <div className="max-h-96 overflow-y-auto p-2">
                  {MOCK_NOTIFICATIONS.map((n) => (
                    <div key={n.id} className="p-4 rounded-2xl hover:bg-white/5 transition-colors cursor-pointer group flex items-start space-x-3 mb-1">
                      <div className={`p-2 rounded-xl shrink-0 ${n.type === 'ai' ? 'bg-indigo-600' : n.type === 'social' ? 'bg-red-600' : 'bg-gray-600'}`}>
                        {n.type === 'ai' ? <Sparkles size={14} /> : <Bell size={14} />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center mb-0.5">
                           <p className="font-bold text-xs truncate">{n.title}</p>
                           <span className="text-[8px] opacity-40">{n.time}</span>
                        </div>
                        <p className="text-[10px] opacity-60 line-clamp-2 leading-relaxed italic">{n.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-4 bg-white/5 border-t border-white/5 text-center">
                  <button className="text-[10px] font-black uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity">Tüm Bildirimleri Gör</button>
                </div>
              </div>
            )}
          </div>
          
          <div className="relative" ref={accountRef}>
            {isLoggedIn && user ? (
              <div onClick={() => setIsAccountOpen(!isAccountOpen)} className="flex items-center space-x-2 cursor-pointer group">
                <img src={user.avatar || `https://picsum.photos/seed/${user.email}/64/64`} className="w-8 h-8 rounded-full border-2 border-white/20 group-hover:border-red-600 transition-all" />
                <span className="hidden sm:inline text-sm font-medium">{user.name}</span>
                <ChevronDown size={14} className={`transition-transform duration-300 ${isAccountOpen ? 'rotate-180' : ''}`} />
              </div>
            ) : (
              <button onClick={onLoginClick} className="bg-red-600 hover:bg-red-700 text-white px-4 py-1.5 rounded-full font-bold text-xs shadow-lg shadow-red-600/20 active:scale-95 transition-all">Giriş Yap</button>
            )}

            {isLoggedIn && user && isAccountOpen && (
              <div className={`absolute right-0 mt-4 w-56 rounded-[1.5rem] shadow-2xl border overflow-hidden animate-in slide-in-from-top-2 duration-300 ${isDark ? 'bg-[#181818] border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900'}`}>
                <div className="p-5 bg-gradient-to-br from-red-600/20 to-transparent border-b border-white/5">
                  <p className="font-black italic text-sm truncate uppercase tracking-tighter">{user.name}</p>
                  <p className="text-[10px] opacity-40 truncate">{user.email}</p>
                </div>
                <div className="p-2">
                  <button onClick={() => { setIsAccountOpen(false); onProfileClick(); }} className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-bold hover:bg-white/5 transition-colors">
                    <User size={14} className="text-red-500" />
                    <span>Profil Paneli</span>
                  </button>
                  <button onClick={() => { setIsAccountOpen(false); onLogout(); }} className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-bold text-red-500 hover:bg-red-500/10 transition-colors">
                    <LogOut size={14} />
                    <span>Çıkış Yap</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <button onClick={onThemeToggle} className={`relative w-12 h-6 rounded-full p-1 transition-colors duration-300 flex items-center ${isDark ? 'bg-white/10' : 'bg-gray-300'}`}>
          <div className={`w-4 h-4 rounded-full shadow-md flex items-center justify-center transition-all duration-300 transform ${isDark ? 'translate-x-6 bg-black' : 'translate-x-0 bg-white'}`}>
             {isDark ? <Moon size={10} className="text-yellow-400" /> : <Sun size={10} className="text-orange-500" />}
          </div>
        </button>
      </div>
    </nav>
  );
};

export default Header;
