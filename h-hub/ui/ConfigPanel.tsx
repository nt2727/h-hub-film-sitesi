
import React, { useState, useEffect } from 'react';
import { X, User as UserIcon, Monitor, Play, Shield, Trash2, Save, CheckCircle } from 'lucide-react';
import { Theme, Language, User } from '../definitions';

interface ConfigPanelProps {
  theme: Theme;
  language: Language;
  user: User | null;
  initialTab?: 'profile' | 'appearance' | 'playback' | 'security';
  onClose: () => void;
  onThemeToggle: () => void;
  onLangChange: (lang: Language) => void;
  onResetList: () => void;
  t: (key: any) => string;
}

const ConfigPanel: React.FC<ConfigPanelProps> = ({ 
  theme, language, user, initialTab = 'profile', onClose, onThemeToggle, onLangChange, onResetList, t 
}) => {
  const isDark = theme === 'dark';
  const [activeTab, setActiveTab] = useState(initialTab);
  const [isSaved, setIsSaved] = useState(false);

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');

  useEffect(() => { if (user) { setName(user.name); setEmail(user.email); } }, [user]);

  const handleSave = () => {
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
        <div className={`w-64 p-8 border-r ${isDark ? 'bg-black/20 border-white/5' : 'bg-gray-50 border-gray-200'}`}>
          <h2 className="text-xl font-black italic tracking-tighter mb-10 text-red-600">{t('settings_title')}</h2>
          <nav className="space-y-2">
            {tabs.map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id as any)} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === tab.id ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'opacity-50 hover:opacity-100'}`}>
                <tab.icon size={18} />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
        <div className="flex-1 flex flex-col">
          <div className="p-10 flex-1 overflow-y-auto">
            {activeTab === 'profile' && user && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                <div className="flex items-center space-x-6">
                  <img src={user.avatar || `https://picsum.photos/seed/${user.email}/128/128`} className="w-24 h-24 rounded-2xl object-cover border-2 border-red-600 shadow-xl" />
                  <div>
                    <h3 className="text-2xl font-bold">{name}</h3>
                    <p className="opacity-50 text-sm">{email}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} className={`p-3 rounded-xl border outline-none ${isDark ? 'bg-white/5 border-white/10' : 'bg-gray-50 border-gray-200'}`} />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={`p-3 rounded-xl border outline-none ${isDark ? 'bg-white/5 border-white/10' : 'bg-gray-50 border-gray-200'}`} />
                </div>
              </div>
            )}
            {activeTab === 'appearance' && (
              <div className="space-y-8">
                <div className="flex items-center justify-between p-6 rounded-2xl bg-white/5">
                  <h4 className="font-bold">{t('settings_theme_mode')}</h4>
                  <button onClick={onThemeToggle} className="bg-red-600 text-white px-6 py-2 rounded-full font-bold text-xs">Değiştir</button>
                </div>
                <div className="flex items-center justify-between p-6 rounded-2xl bg-white/5">
                  <h4 className="font-bold">{t('settings_lang_mode')}</h4>
                  <div className="flex space-x-2">
                    <button onClick={() => onLangChange('tr')} className={`px-4 py-1 rounded-md text-xs font-bold ${language === 'tr' ? 'bg-red-600' : 'opacity-50'}`}>TR</button>
                    <button onClick={() => onLangChange('en')} className={`px-4 py-1 rounded-md text-xs font-bold ${language === 'en' ? 'bg-red-600' : 'opacity-50'}`}>EN</button>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="p-8 border-t flex justify-end items-center space-x-4">
            {isSaved && <span className="text-green-500 text-xs font-bold flex items-center space-x-1"><CheckCircle size={14} /><span>Ayarlar Kaydedildi</span></span>}
            <button onClick={handleSave} className="bg-indigo-600 text-white px-10 py-3 rounded-xl font-bold text-sm hover:bg-indigo-700 shadow-lg shadow-indigo-600/20">Kaydet</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfigPanel;
