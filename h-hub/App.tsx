
import React, { useState, useEffect, useCallback } from 'react';
import Header, { ActiveSection } from './ui/Header';
import Navigation from './ui/Navigation';
import Hero from './ui/Hero';
import ContentGallery from './ui/ContentGallery';
import SmartAssistant from './ui/SmartAssistant';
import TasteAnalysis from './ui/TasteAnalysis';
import Overlay from './ui/Overlay';
import ConfigPanel from './ui/ConfigPanel';
import AccessGate from './ui/AccessGate';
import FilterBar from './ui/FilterBar';
import ProfileSwitcher from './ui/ProfileSwitcher';
import SearchOverlay from './ui/SearchOverlay';
import CommunityFeed from './ui/CommunityFeed';
import StoreModal from './ui/StoreModal';
import { MOCK_MOVIES, MOCK_SERIES, TRANSLATIONS } from './app-data';
import { Movie, Theme, Language, AudioPreference, User, Profile } from './definitions';
import { LocalDatabase } from './logic/local-db';
import { getUserTasteAnalysis, UserTasteProfile } from './logic/ai-handler';
import { Baby, Info, ShieldAlert, Key } from 'lucide-react';

const DEFAULT_PROFILES: Profile[] = [
  { id: 'p1', name: 'Ana Profil', avatar: 'https://picsum.photos/seed/p1/200/200', isKids: false },
  { id: 'p2', name: 'Çocuk Modu', avatar: 'https://picsum.photos/seed/kids/200/200', isKids: true }
];

// Fix: Redefine the window.aistudio declaration to match the expected global AIStudio type
// This addresses the "identical modifiers" and "same type" errors during interface merging.
declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    readonly aistudio: AIStudio;
  }
}

const App: React.FC = () => {
  // --- States ---
  const [theme, setTheme] = useState<Theme>('dark');
  const [language, setLanguage] = useState<Language>('tr');
  const [user, setUser] = useState<User | null>(null);
  const [activeProfileId, setActiveProfileId] = useState('p1');
  const [myList, setMyList] = useState<string[]>([]);
  const [audioPrefs, setAudioPrefs] = useState<Record<string, AudioPreference>>({});
  
  const [isLoading, setIsLoading] = useState(true);
  const [hasApiKey, setHasApiKey] = useState(true);
  const [activeSection, setActiveSection] = useState<ActiveSection>('Home');
  const [selectedItem, setSelectedItem] = useState<Movie | null>(null);
  
  const [modals, setModals] = useState({
    store: false,
    config: false,
    auth: false,
    profiles: false,
    search: false,
    community: false
  });
  
  const [selectedGenre, setSelectedGenre] = useState('');
  const [tasteProfile, setTasteProfile] = useState<UserTasteProfile | null>(null);
  const [isAnalyzingTaste, setIsAnalyzingTaste] = useState(false);

  // --- Handlers ---
  const toggleModal = useCallback((name: keyof typeof modals, value: boolean) => {
    setModals(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleOpenKeySelector = async () => {
    try {
      await window.aistudio.openSelectKey();
      setHasApiKey(true); // Proceed after selection
    } catch (err) {
      console.error("Key selection failed", err);
    }
  };

  // --- Bootstrapping ---
  useEffect(() => {
    const bootstrap = async () => {
      try {
        // Check API Key security first
        const keySelected = await window.aistudio.hasSelectedApiKey();
        if (!keySelected && !process.env.API_KEY) {
          setHasApiKey(false);
        }

        const [savedTheme, savedLang, savedUser, savedList, savedAudio] = await Promise.all([
          LocalDatabase.fetchTheme(),
          LocalDatabase.fetchLang(),
          LocalDatabase.fetchUser(),
          LocalDatabase.fetchMyList(),
          LocalDatabase.fetchAudioPrefs()
        ]);
        setTheme(savedTheme);
        setLanguage(savedLang);
        setUser(savedUser);
        setMyList(savedList);
        setAudioPrefs(savedAudio);
      } catch (err) {
        console.error("Bootstrap error:", err);
      } finally {
        setIsLoading(false);
      }
    };
    bootstrap();
  }, []);

  // --- AI Taste Analysis Effect ---
  useEffect(() => {
    if (activeSection === 'MyList' && myList.length > 0) {
      const analyze = async () => {
        setIsAnalyzingTaste(true);
        const allContent = [...MOCK_MOVIES, ...MOCK_SERIES];
        const selectedTitles = allContent.filter(m => myList.includes(m.id)).map(m => m.title);
        const result = await getUserTasteAnalysis(selectedTitles);
        setTasteProfile(result);
        setIsAnalyzingTaste(false);
      };
      analyze();
    }
  }, [activeSection, myList.length]);

  // --- Helpers ---
  const translate = (key: string) => (TRANSLATIONS[language] as any)[key] || key;
  const activeProfile = DEFAULT_PROFILES.find(p => p.id === activeProfileId);
  const isKidsMode = activeProfile?.isKids;

  const filterContent = (items: Movie[]) => {
    let filtered = items;
    if (isKidsMode) filtered = filtered.filter(m => m.isForKids);
    if (selectedGenre) filtered = filtered.filter(m => m.genre === selectedGenre);
    return filtered;
  };

  const handleListToggle = (id: string) => {
    const updated = myList.includes(id) ? myList.filter(x => x !== id) : [...myList, id];
    setMyList(updated);
    LocalDatabase.syncMyList(updated);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0b0b0b] flex flex-col items-center justify-center text-white space-y-4">
        <div className="text-red-600 font-black animate-pulse tracking-tighter text-6xl italic">H-HUB</div>
        <div className="w-12 h-1 bg-red-600/20 rounded-full overflow-hidden">
          <div className="h-full bg-red-600 animate-[loading_1.5s_infinite]" />
        </div>
      </div>
    );
  }

  // Security Gate for API Key
  if (!hasApiKey) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-6">
        <div className="max-w-md w-full glass p-10 rounded-[3rem] border border-red-500/20 text-center space-y-8 animate-in zoom-in-95">
          <div className="w-20 h-20 bg-red-600/20 rounded-3xl flex items-center justify-center text-red-500 mx-auto">
            <ShieldAlert size={48} />
          </div>
          <div className="space-y-4">
            <h1 className="text-3xl font-black italic tracking-tighter text-white uppercase">Güvenlik Kontrolü</h1>
            <p className="text-gray-400 text-sm leading-relaxed italic">
              AI özelliklerini (Gemini) güvenle kullanabilmek için bir API anahtarı bağlamanız gerekmektedir. Anahtarınız tarayıcınızda güvenle saklanır.
            </p>
          </div>
          <button 
            onClick={handleOpenKeySelector}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-red-600/30 transition-all flex items-center justify-center space-x-3 active:scale-95"
          >
            <Key size={24} />
            <span>ANAHTARI BAĞLA</span>
          </button>
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">
            Fatura Dokümantasyonu: <a href="https://ai.google.dev/gemini-api/docs/billing" className="underline text-gray-400">ai.google.dev</a>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-all duration-700 ${isKidsMode ? 'bg-[#0f172a]' : theme === 'dark' ? 'bg-[#0b0b0b] text-white' : 'bg-gray-50 text-gray-900'}`}>
      
      {isKidsMode && <div className="fixed top-0 inset-x-0 h-1 z-[200] bg-gradient-to-r from-yellow-400 via-red-500 to-indigo-500 animate-pulse" />}

      <Header 
        theme={theme} language={language} user={user} activeSection={activeSection}
        onSectionChange={setActiveSection} 
        onThemeToggle={() => {
          const newTheme = theme === 'dark' ? 'light' : 'dark';
          setTheme(newTheme);
          LocalDatabase.syncTheme(newTheme);
        }}
        onProfileClick={() => toggleModal('profiles', true)} 
        onStoreClick={() => toggleModal('store', true)}
        onLogout={() => { setUser(null); LocalDatabase.syncUser(null); }}
        onLoginClick={() => toggleModal('auth', true)}
        t={translate}
      />
      
      <Navigation 
        theme={theme} language={language} activeSection={activeSection}
        onNavigate={setActiveSection} 
        onSearchClick={() => toggleModal('search', true)} 
        onStoreClick={() => toggleModal('store', true)} 
        onSettingsClick={() => toggleModal('config', true)} 
        onCommunityClick={() => toggleModal('community', true)} 
        t={translate}
      />
      
      <main className="pl-16 pt-16 min-h-screen">
        <div className="max-w-[1700px] mx-auto p-8 pb-32 space-y-16">
          
          {isKidsMode && (
            <div className="flex items-center space-x-3 bg-yellow-400 text-black px-8 py-4 rounded-[2rem] font-black italic shadow-2xl animate-float w-fit border-4 border-black">
              <Baby size={32} />
              <span className="text-xl uppercase tracking-tighter">{translate('kids_mode_active')}</span>
            </div>
          )}

          {activeSection === 'Home' && !selectedGenre && filterContent(MOCK_MOVIES).length > 0 && (
            <Hero movie={filterContent(MOCK_MOVIES)[0]} theme={theme} onMoreInfo={setSelectedItem} t={translate} />
          )}

          <div className="space-y-20">
            <FilterBar selectedGenre={selectedGenre} onGenreChange={setSelectedGenre} theme={theme} t={translate} />
            
            <SmartAssistant theme={theme} t={translate} />
            
            {activeSection === 'MyList' && myList.length > 0 && (
              <TasteAnalysis profile={tasteProfile} loading={isAnalyzingTaste} theme={theme} />
            )}
            
            <div className="space-y-16">
              {activeSection === 'MyList' ? (
                myList.length > 0 ? (
                  <ContentGallery 
                    title={translate('nav_mylist')} 
                    movies={filterContent([...MOCK_MOVIES, ...MOCK_SERIES].filter(m => myList.includes(m.id)))} 
                    theme={theme} onMovieClick={setSelectedItem} audioPrefs={audioPrefs} 
                    onAudioChange={(id, p) => {
                      const updated = {...audioPrefs, [id]: p};
                      setAudioPrefs(updated);
                      LocalDatabase.syncAudioPrefs(updated);
                    }} t={translate} 
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center py-32 text-center space-y-6 opacity-30">
                    <Info size={64} />
                    <div>
                      <h2 className="text-3xl font-black italic">{translate('mylist_empty')}</h2>
                      <p className="max-w-md mx-auto">{translate('mylist_empty_desc')}</p>
                    </div>
                  </div>
                )
              ) : (
                <>
                  <ContentGallery 
                    title={translate('popular_movies')} 
                    movies={filterContent(MOCK_MOVIES)} 
                    theme={theme} onMovieClick={setSelectedItem} audioPrefs={audioPrefs} 
                    onAudioChange={(id, p) => {
                      const updated = {...audioPrefs, [id]: p};
                      setAudioPrefs(updated);
                      LocalDatabase.syncAudioPrefs(updated);
                    }} t={translate} 
                  />
                  <ContentGallery 
                    title={translate('nav_series')} 
                    movies={filterContent(MOCK_SERIES)} 
                    theme={theme} onMovieClick={setSelectedItem} audioPrefs={audioPrefs} 
                    onAudioChange={(id, p) => {
                      const updated = {...audioPrefs, [id]: p};
                      setAudioPrefs(updated);
                      LocalDatabase.syncAudioPrefs(updated);
                    }} t={translate} 
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* --- Modals & Overlays --- */}
      {modals.search && <SearchOverlay theme={theme} onClose={() => toggleModal('search', false)} onSelectMovie={setSelectedItem} t={translate} />}
      {modals.community && <CommunityFeed theme={theme} onClose={() => toggleModal('community', false)} t={translate} />}
      {modals.store && <StoreModal theme={theme} onClose={() => toggleModal('store', false)} t={translate} />}
      {modals.profiles && <ProfileSwitcher profiles={DEFAULT_PROFILES} activeId={activeProfileId} onSelect={setActiveProfileId} onClose={() => toggleModal('profiles', false)} theme={theme} />}
      
      {selectedItem && (
        <Overlay 
          movie={selectedItem} theme={theme} 
          isInList={myList.includes(selectedItem.id)} 
          onListToggle={() => handleListToggle(selectedItem.id)} 
          onClose={() => setSelectedItem(null)} t={translate} 
        />
      )}
      
      {modals.auth && (
        <AccessGate 
          theme={theme} onClose={() => toggleModal('auth', false)} 
          onLogin={(u) => { setUser(u); LocalDatabase.syncUser(u); toggleModal('auth', false); }} 
          t={translate} 
        />
      )}
      
      {modals.config && (
        <ConfigPanel 
          theme={theme} language={language} user={user} 
          onClose={() => toggleModal('config', false)} 
          onThemeToggle={() => {}} 
          onLangChange={(l) => { setLanguage(l); LocalDatabase.syncLang(l); }} 
          onResetList={() => { setMyList([]); LocalDatabase.syncMyList([]); }} 
          t={translate} 
        />
      )}
    </div>
  );
};

export default App;
