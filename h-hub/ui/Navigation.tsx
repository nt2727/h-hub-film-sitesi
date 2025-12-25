
import React from 'react';
import { Search, Home, Users, Bookmark, Hourglass, ShoppingCart, Settings, Gift } from 'lucide-react';
import { Theme, Language } from '../definitions';
import { ActiveSection } from './Header';

interface NavigationProps {
  theme: Theme;
  language: Language;
  activeSection: ActiveSection;
  onNavigate: (section: ActiveSection) => void;
  onSearchClick: () => void;
  onStoreClick: () => void;
  onSettingsClick: () => void;
  onCommunityClick: () => void;
  t: (key: any) => string;
}

const Navigation: React.FC<NavigationProps> = ({ 
  theme, activeSection, onNavigate, onSearchClick, onStoreClick, onSettingsClick, onCommunityClick, t 
}) => {
  const isDark = theme === 'dark';
  
  const groups = [
    { icon: Search, label: t('sidebar_search'), action: onSearchClick, id: 'Search' },
    { icon: Home, label: t('sidebar_home'), action: () => onNavigate('Home'), id: 'Home' },
    { icon: Users, label: t('sidebar_community'), action: onCommunityClick, id: 'Community' },
    { icon: Bookmark, label: t('sidebar_mylist'), action: () => onNavigate('MyList'), id: 'MyList' },
    { icon: Hourglass, label: t('sidebar_later'), action: () => onNavigate('Popular'), id: 'Later' },
    { icon: ShoppingCart, label: t('sidebar_store'), action: onStoreClick, id: 'Store' },
    { icon: Settings, label: t('sidebar_settings'), action: onSettingsClick, id: 'Settings' }
  ];

  const checkActive = (id: string) => {
    if (id === 'Home' && activeSection === 'Home') return true;
    if (id === 'MyList' && activeSection === 'MyList') return true;
    if (id === 'Later' && activeSection === 'Popular') return true;
    return false;
  };

  return (
    <div className={`fixed left-0 top-16 h-[calc(100vh-64px)] w-16 flex flex-col items-center py-8 z-40 border-r transition-colors duration-300 ${isDark ? 'bg-black border-white/5' : 'bg-white border-gray-200 text-gray-700'}`}>
      <div className="flex-1 flex flex-col items-center space-y-10 w-full">
        {groups.map((item, idx) => (
          <div key={idx} className="group relative cursor-pointer" onClick={item.action}>
            <item.icon size={22} className={`transition-all duration-300 ${checkActive(item.id) ? 'text-red-600 scale-125 drop-shadow-[0_0_8px_rgba(220,38,38,0.5)]' : isDark ? 'hover:text-red-500' : 'hover:text-red-600'}`} />
            <div className={`absolute left-14 py-1 px-2 rounded text-[10px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-xl ${isDark ? 'bg-white text-black' : 'bg-black text-white'}`}>
              {item.label}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-auto pb-4 group relative cursor-pointer flex flex-col items-center" onClick={onStoreClick}>
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-yellow-500 to-red-500 flex items-center justify-center text-white shadow-lg shadow-orange-500/20 group-hover:scale-110 transition-transform">
          <Gift size={20} />
        </div>
      </div>
    </div>
  );
};

export default Navigation;
