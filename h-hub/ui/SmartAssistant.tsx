
import React, { useState } from 'react';
import { Search, Sparkles, Wand2, X, Lightbulb } from 'lucide-react';
import { getMovieRecommendations } from '../logic/ai-handler';
import { AIRecommendation, Theme } from '../definitions';

interface SmartAssistantProps {
  theme: Theme;
  t: (key: any) => string;
}

const SmartAssistant: React.FC<SmartAssistantProps> = ({ theme, t }) => {
  const isDark = theme === 'dark';
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<AIRecommendation[]>([]);
  const [busy, setBusy] = useState(false);

  const performSearch = async (e?: React.FormEvent, manualQuery?: string) => {
    if (e) e.preventDefault();
    const q = manualQuery || query;
    if (!q.trim()) return;
    setBusy(true);
    const recs = await getMovieRecommendations(q);
    setResults(recs);
    setBusy(false);
  };

  return (
    <div className={`p-8 rounded-3xl mb-12 border transition-all duration-500 shadow-2xl ${isDark ? 'bg-indigo-900/10 border-indigo-500/30' : 'bg-indigo-50 border-indigo-200 text-gray-900'}`}>
      <div className="flex items-center space-x-3 mb-6">
        <div className="bg-indigo-600 p-2 rounded-lg text-white shadow-lg animate-pulse"><Sparkles size={24} /></div>
        <div>
          <h2 className="text-2xl font-black tracking-tight">{t('ai_search_title')}</h2>
          <p className="text-sm opacity-70">Sizin için en uygun filmi Gemini ile bulalım.</p>
        </div>
      </div>
      <form onSubmit={performSearch} className="relative mb-6">
        <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('ai_search_placeholder')} className={`w-full pl-12 pr-32 py-4 rounded-2xl outline-none border-2 transition-all ${isDark ? 'bg-black/50 border-indigo-500/20 focus:border-indigo-500 text-white' : 'bg-white border-indigo-300 focus:border-indigo-600'}`} />
        <Search className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${busy ? 'text-indigo-500' : 'opacity-40'}`} />
        <button type="submit" disabled={busy} className="absolute right-2 top-2 bottom-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 rounded-xl font-bold flex items-center space-x-2">
          {busy ? <Wand2 size={18} className="animate-spin" /> : <Wand2 size={18} />}
          <span>{busy ? '...' : t('ai_search_button')}</span>
        </button>
      </form>
      {results.length > 0 && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h4 className="font-bold text-sm uppercase opacity-60">Gemini Önerileri</h4>
            <button onClick={() => setResults([])} className="text-xs hover:text-red-500 flex items-center space-x-1"><X size={12} /><span>{t('ai_search_clear')}</span></button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {results.map((rec, idx) => (
              <div key={idx} className={`p-5 rounded-xl border-2 transition-all hover:scale-[1.02] cursor-pointer ${isDark ? 'bg-black/40 border-indigo-500/10 hover:border-indigo-500/40' : 'bg-white border-indigo-50 hover:border-indigo-200'}`}>
                <h5 className="font-black text-indigo-500 truncate mb-1">{rec.title}</h5>
                <p className="text-xs opacity-80 italic">"{rec.reason}"</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SmartAssistant;
