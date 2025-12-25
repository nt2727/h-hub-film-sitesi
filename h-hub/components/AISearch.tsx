
import React, { useState } from 'react';
import { Search, Sparkles, Wand2, X, Lightbulb } from 'lucide-react';
import { getMovieRecommendations } from '../services/geminiService';
import { AIRecommendation, Theme } from '../types';

interface AISearchProps {
  theme: Theme;
  t: (key: any) => string;
}

const SUGGESTIONS_TR = [
  "Beyin yakan bilim kurgular",
  "Neşeli animasyonlar",
  "80'lerin aksiyon filmleri",
  "Yağmurlu havada izlenecekler",
  "Christopher Nolan tarzı"
];

const SUGGESTIONS_EN = [
  "Mind-bending sci-fi",
  "Happy animations",
  "80s action movies",
  "Cozy rainy day movies",
  "Christopher Nolan style"
];

const AISearch: React.FC<AISearchProps> = ({ theme, t }) => {
  const isDark = theme === 'dark';
  const [query, setQuery] = useState('');
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([]);
  const [loading, setLoading] = useState(false);

  const currentSuggestions = t('nav_home') === 'Home' ? SUGGESTIONS_EN : SUGGESTIONS_TR;

  const handleSearch = async (e?: React.FormEvent, customQuery?: string) => {
    if (e) e.preventDefault();
    const finalQuery = customQuery || query;
    if (!finalQuery.trim()) return;
    
    setLoading(true);
    const recs = await getMovieRecommendations(finalQuery);
    setRecommendations(recs);
    setLoading(false);
  };

  const handleTagClick = (tag: string) => {
    setQuery(tag);
    handleSearch(undefined, tag);
  };

  return (
    <div className={`p-8 rounded-3xl mb-12 border transition-all duration-500 shadow-2xl ${isDark ? 'bg-indigo-900/10 border-indigo-500/30' : 'bg-indigo-50 border-indigo-200 text-gray-900'}`}>
      <div className="flex items-center space-x-3 mb-6">
        <div className="bg-indigo-600 p-2 rounded-lg text-white shadow-lg animate-pulse">
          <Sparkles size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-black tracking-tight flex items-center space-x-2">
            <span>{t('ai_search_title')}</span>
          </h2>
          <p className="text-sm opacity-70">{t('ai_search_desc')}</p>
        </div>
      </div>

      <form onSubmit={handleSearch} className="relative mb-6 group">
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('ai_search_placeholder')}
          className={`w-full pl-12 pr-32 py-4 rounded-2xl outline-none border-2 transition-all ${isDark ? 'bg-black/50 border-indigo-500/20 focus:border-indigo-500 text-white' : 'bg-white border-indigo-300 focus:border-indigo-600'}`}
        />
        <Search className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${loading ? 'text-indigo-500' : 'opacity-40'}`} />
        <button 
          type="submit"
          disabled={loading}
          className="absolute right-2 top-2 bottom-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 rounded-xl font-bold flex items-center space-x-2 transition-all active:scale-95 disabled:opacity-50"
        >
          {loading ? <Wand2 size={18} className="animate-spin" /> : <Wand2 size={18} />}
          <span>{loading ? t('ai_search_loading') : t('ai_search_button')}</span>
        </button>
      </form>

      <div className="flex flex-wrap gap-2 mb-8">
        <span className="text-xs font-bold uppercase opacity-50 flex items-center mr-2">
          <Lightbulb size={12} className="mr-1" /> {t('ai_search_ideas')}:
        </span>
        {currentSuggestions.map((tag) => (
          <button
            key={tag}
            onClick={() => handleTagClick(tag)}
            className={`text-xs py-1.5 px-3 rounded-full border transition-all hover:scale-105 active:scale-95 ${isDark ? 'bg-indigo-500/10 border-indigo-500/30 hover:bg-indigo-500/20' : 'bg-white border-indigo-200 hover:border-indigo-400'}`}
          >
            {tag}
          </button>
        ))}
      </div>

      {recommendations.length > 0 && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex justify-between items-center">
            <h4 className="font-bold text-sm uppercase tracking-widest opacity-60">{t('ai_search_results')}</h4>
            <button onClick={() => setRecommendations([])} className="text-xs hover:text-red-500 flex items-center space-x-1 group">
              <X size={12} className="group-hover:rotate-90 transition-transform" />
              <span>{t('ai_search_clear')}</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommendations.map((rec, idx) => (
              <div 
                key={idx}
                className={`p-5 rounded-xl border-2 transition-all hover:scale-[1.02] cursor-pointer group ${isDark ? 'bg-black/40 border-indigo-500/10 hover:border-indigo-500/40' : 'bg-white border-indigo-50 shadow-sm hover:border-indigo-200'}`}
              >
                <h5 className="font-black text-indigo-500 group-hover:text-indigo-400 transition-colors truncate mb-1">{rec.title}</h5>
                <p className="text-xs opacity-80 italic leading-relaxed">"{rec.reason}"</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AISearch;
