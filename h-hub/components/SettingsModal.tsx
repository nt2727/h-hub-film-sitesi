
import React, { useState, useEffect } from 'react';
import { X, User as UserIcon, Monitor, Play, Shield, Trash2, Globe, Save, CheckCircle } from 'lucide-react';
import { Theme, Language, User } from '../types';

interface SettingsModalProps {
  theme: Theme;
  language: Language;
  user: User | null;
  initialTab?: 'profile' | 'appearance' | 'playback' | 'security';
  onClose: () => void;
  onToggleTheme: () => void;
  onLanguageChange: (lang: Language) => void;
  onClearList: () => void;
  t: (key: any) => string;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ 
  theme, 
  language, 
  user,
  initialTab = 'profile',
  onClose, 
  onToggleTheme, 
  onLanguageChange, 
  onClearList,
  t 
}) => {
  const isDark = theme === 'dark';
  const [activeTab, setActiveTab] = useState(initialTab);
  const [isSaved, setIsSaved] = useState(false);

  // Editable fields
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  const handleSave = () => {
    // In a real app, we would update the user globally
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const tabs = [
    { id: 'profile', label: t('settings_tab_profile'), icon: UserIcon },
    { id: 'appearance', label: t('settings_tab_appearance'), icon: Monitor },
    { id: 'playback', label: t('settings_tab_playback'), icon: Play },
    { id: 'security', label: t('settings_tab_security'), icon: Shield },
  ];

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />
      
      <div className={`relative w-full max-w-4xl h-[600px] rounded-3xl overflow-hidden flex shadow-2xl animate-in zoom-in-95 duration-300 border ${isDark ? 'bg-[#121212] border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900'}`}>
        
        {/* Sidebar Nav */}
        <div className={`w-64 p-8 border-r ${isDark ? 'bg-black/20 border-white/5' : 'bg-gray-50 border-gray-200'}`}>
          <h2 className="text-xl font-black italic tracking-tighter mb-10 flex items-center space-x-2 text-red-600">
            <span>{t('settings_title')}</span>
          </h2>
          <nav className="space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                  activeTab === tab.id 
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' 
                    : 'opacity-50 hover:opacity-100 hover:bg-white/5'
                }`}
              >
                <tab.icon size={18} />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>

          <div className="mt-auto absolute bottom-8 left-8">
             <button 
              onClick={onClose}
              className="text-xs opacity-50 hover:opacity-100 flex items-center space-x-2"
             >
               <X size={14} />
               <span>{language === 'tr' ? 'Kapat' : 'Close'}</span>
             </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex flex-col">
          <div className="p-10 flex-1 overflow-y-auto">
            {activeTab === 'profile' && user && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                <div className="flex items-center space-x-6">
                  <div className="relative group cursor-pointer">
                    <img 
                      src={user.avatar || `https://picsum.photos/seed/${user.email}/128/128`} 
                      className="w-24 h-24 rounded-2xl object-cover border-2 border-red-600 shadow-xl" 
                      alt="Avatar" 
                    />
                    <div className="absolute inset-0 bg-black/40 rounded-2xl opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                      <span className="text-[10px] font-bold">{language === 'tr' ? 'Değiştir' : 'Change'}</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{name}</h3>
                    <p className="opacity-50 text-sm">{email}</p>
                    <span className="inline-block mt-2 px-3 py-1 bg-indigo-600 text-[10px] font-bold rounded-full uppercase tracking-widest">{language === 'tr' ? 'Premium Üye' : 'Premium Member'}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold opacity-40">{language === 'tr' ? 'Görünen İsim' : 'Display Name'}</label>
                    <input 
                      type="text" 
                      value={name} 
                      onChange={(e) => setName(e.target.value)}
                      className={`w-full p-3 rounded-xl border ${isDark ? 'bg-white/5 border-white/10' : 'bg-gray-50 border-gray-200'} outline-none focus:border-red-600 transition-colors`} 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold opacity-40">{language === 'tr' ? 'E-Posta' : 'E-Mail'}</label>
                    <input 
                      type="email" 
                      value={email} 
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full p-3 rounded-xl border ${isDark ? 'bg-white/5 border-white/10' : 'bg-gray-50 border-gray-200'} outline-none focus:border-red-600 transition-colors`} 
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'appearance' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                <div className="flex items-center justify-between p-6 rounded-2xl border border-white/5 bg-white/5">
                  <div>
                    <h4 className="font-bold">{t('settings_theme_mode')}</h4>
                    <p className="text-xs opacity-50">{t('settings_theme_desc')}</p>
                  </div>
                  <button onClick={onToggleTheme} className={`px-6 py-2 rounded-full font-bold text-xs transition-all ${isDark ? 'bg-white text-black' : 'bg-black text-white'}`}>
                    {isDark ? (language === 'tr' ? 'Aydınlık Moda Geç' : 'Light Mode') : (language === 'tr' ? 'Karanlık Moda Geç' : 'Dark Mode')}
                  </button>
                </div>

                <div className="flex items-center justify-between p-6 rounded-2xl border border-white/5 bg-white/5">
                  <div>
                    <h4 className="font-bold">{t('settings_lang_mode')}</h4>
                    <p className="text-xs opacity-50">{t('settings_lang_desc')}</p>
                  </div>
                  <div className="flex items-center space-x-2 bg-black/20 p-1 rounded-lg">
                    <button 
                      onClick={() => onLanguageChange('tr')}
                      className={`px-4 py-1 rounded-md text-xs font-bold transition-all ${language === 'tr' ? 'bg-red-600 text-white' : 'opacity-50'}`}
                    >
                      TR
                    </button>
                    <button 
                      onClick={() => onLanguageChange('en')}
                      className={`px-4 py-1 rounded-md text-xs font-bold transition-all ${language === 'en' ? 'bg-red-600 text-white' : 'opacity-50'}`}
                    >
                      EN
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'playback' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                <div className="space-y-4">
                   <h4 className="text-[10px] uppercase font-bold opacity-40 tracking-widest">{t('settings_playback_quality')}</h4>
                   <div className="grid grid-cols-3 gap-4">
                     {['Auto', 'Saver', '4K Ultra'].map(q => (
                       <button key={q} className={`p-4 rounded-xl border text-xs font-bold transition-all ${q === '4K Ultra' ? 'border-red-600 bg-red-600/10' : 'border-white/10 hover:bg-white/5'}`}>
                         {q}
                       </button>
                     ))}
                   </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold">{t('settings_auto_next')}</h4>
                    <p className="text-xs opacity-50">Dizi izlerken otomatik geçiş sağlar.</p>
                  </div>
                  <div className="w-12 h-6 bg-red-600 rounded-full relative p-1 cursor-pointer">
                    <div className="w-4 h-4 bg-white rounded-full absolute right-1" />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                 <div className="p-6 rounded-2xl bg-red-900/10 border border-red-500/20">
                    <h4 className="font-bold text-red-500 mb-2 flex items-center space-x-2">
                      <Trash2 size={16} />
                      <span>{t('settings_clear_data')}</span>
                    </h4>
                    <p className="text-xs opacity-70 mb-4">{t('settings_clear_desc')}</p>
                    <button 
                      onClick={() => {
                        if(confirm('Are you sure?')) {
                          onClearList();
                        }
                      }}
                      className="px-6 py-2 bg-red-600/20 text-red-500 border border-red-500/30 rounded-lg text-xs font-bold hover:bg-red-600 hover:text-white transition-all"
                    >
                      {t('settings_clear_button')}
                    </button>
                 </div>
              </div>
            )}
          </div>

          <div className={`p-8 border-t flex justify-end items-center space-x-4 ${isDark ? 'border-white/5' : 'border-gray-100'}`}>
            {isSaved && (
              <span className="text-green-500 text-xs font-bold flex items-center space-x-1 animate-in fade-in slide-in-from-right-2">
                <CheckCircle size={14} />
                <span>{t('settings_saved')}</span>
              </span>
            )}
            <button 
              onClick={handleSave}
              className="bg-indigo-600 text-white px-10 py-3 rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all flex items-center space-x-2 active:scale-95 shadow-lg shadow-indigo-600/20"
            >
              <Save size={18} />
              <span>{t('settings_save')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
