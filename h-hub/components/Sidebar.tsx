
import React from 'react';
import { Search, Home, Users, Bookmark, Hourglass, ShoppingCart, Settings, Gift } from 'lucide-react';
import { Theme, Language } from '../types';
import { Category } from './Navbar';

interface SidebarProps {
  theme: Theme;
  language: Language;
  activeCategory: Category;
  onNavigate: (category: Category) => void;
  onSearchClick: () => void;
  onStoreClick: () => void;
  onSettingsClick: () => void;
  t: (key: any) => string;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  theme, 
  activeCategory, 
  onNavigate, 
  onSearchClick, 
  onStoreClick, 
  onSettingsClick,
  t 
}) => {
  const isDark = theme === 'dark';
  
  const iconGroups = [
    { icon: Search, label: t('sidebar_search'), action: onSearchClick, id: 'Search' },
    { icon: Home, label: t('sidebar_home'), action: () => onNavigate('Home'), id: 'Home' },
    { icon: Users, label: t('sidebar_community'), action: () => alert('Topluluk özelliği yakında sizlerle!'), id: 'Community' },
    { icon: Bookmark, label: t('sidebar_mylist'), action: () => onNavigate('MyList'), id: 'MyList' },
    { icon: Hourglass, label: t('sidebar_later'), action: () => onNavigate('Popular'), id: 'Later' },
    { icon: ShoppingCart, label: t('sidebar_store'), action: onStoreClick, id: 'Store' },
    { icon: Settings, label: t('sidebar_settings'), action: onSettingsClick, id: 'Settings' }
  ];

  const isActive = (id: string) => {
    if (id === 'Home' && activeCategory === 'Home') return true;
    if (id === 'MyList' && activeCategory === 'MyList') return true;
    if (id === 'Later' && activeCategory === 'Popular') return true;
    return false;
  };

  return (
    <div className={`fixed left-0 top-16 h-[calc(100vh-64px)] w-16 flex flex-col items-center py-8 z-40 border-r transition-colors duration-300 ${isDark ? 'bg-black border-white/5' : 'bg-white border-gray-200 text-gray-700'}`}>
      <div className="flex-1 flex flex-col items-center space-y-10 w-full">
        {iconGroups.map((item, idx) => (
          <div 
            key={idx} 
            className="group relative cursor-pointer"
            onClick={item.action}
          >
            <item.icon 
              size={22} 
              className={`transition-all duration-300 ${
                isActive(item.id) 
                ? 'text-red-600 scale-125 drop-shadow-[0_0_8px_rgba(220,38,38,0.5)]' 
                : isDark ? 'hover:text-red-500' : 'hover:text-red-600'
              }`} 
            />
            {/* Tooltip */}
            <div className={`absolute left-14 py-1 px-2 rounded text-[10px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-xl ${isDark ? 'bg-white text-black' : 'bg-black text-white'}`}>
              {item.label}
            </div>
          </div>
        ))}
      </div>

      {/* Küçük Sidebar Reklamı / Özel Teklif */}
      <div className="mt-auto pb-4 group relative cursor-pointer flex flex-col items-center" onClick={onStoreClick}>
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-yellow-500 to-red-500 flex items-center justify-center text-white shadow-lg shadow-orange-500/20 group-hover:scale-110 transition-transform">
          <Gift size={20} />
        </div>
        <div className={`absolute left-14 bottom-4 py-2 px-3 rounded text-[10px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl ${isDark ? 'bg-white text-black' : 'bg-black text-white'}`}>
          <p className="font-bold">{t('sidebar_offer_title')}</p>
          <p className="opacity-70">{t('sidebar_offer_desc')}</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
