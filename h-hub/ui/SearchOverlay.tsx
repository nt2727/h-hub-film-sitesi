
import React, { useState, useEffect } from 'react';
import { X, Search, Sparkles, Film, Tv, Command } from 'lucide-react';
import { Movie, Theme } from '../definitions';
import { MOCK_MOVIES, MOCK_SERIES } from '../app-data';

interface SearchOverlayProps {
  onClose: () => void;
  onSelectMovie: (movie: Movie) => void;
  theme: Theme;
  t: (key: any) => string;
}

const SearchOverlay: React.FC<SearchOverlayProps> = ({ onClose, onSelectMovie, theme, t }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Movie[]>([]);
  const isDark = theme === 'dark';

  useEffect(() => {
    if (query.trim().length > 1) {
      const all = [...MOCK_MOVIES, ...MOCK_SERIES];
      const filtered = all.filter(m => 
        m.title.toLowerCase().includes(query.toLowerCase()) || 
        m.genre.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [query]);

  return (
    <div className="fixed inset-0 z-[300] flex flex-col items-center pt-24 px-4">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-2xl animate-in fade-in" onClick={onClose} />
      
      <div className="relative w-full max-w-3xl space-y-8 animate-in slide-in-from-top-12 duration-500">
        <div className="relative group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-red-600" size={32} />
          <input 
            autoFocus
            type="text" 
            placeholder={t('sidebar_search') + '... (Film, dizi veya tür yazın)'}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-white/5 border-2 border-white/10 p-8 pl-20 rounded-[2.5rem] text-3xl font-black italic tracking-tighter outline-none focus:border-red-600 focus:bg-white/10 transition-all text-white placeholder:opacity-30"
          />
          <div className="absolute right-8 top-1/2 -translate-y-1/2 flex items-center space-x-2 opacity-30">
            <Command size={16} />
            <span className="text-xs font-bold">ESC</span>
          </div>
        </div>

        {results.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[50vh] overflow-y-auto no-scrollbar pb-12">
            {results.map(movie => (
              <div 
                key={movie.id} 
                onClick={() => { onSelectMovie(movie); onClose(); }}
                className="flex items-center space-x-4 p-4 rounded-3xl bg-white/5 border border-white/5 hover:border-red-600/50 hover:bg-white/10 transition-all cursor-pointer group"
              >
                <img src={movie.imageUrl} className="w-20 h-28 object-cover rounded-xl shadow-lg group-hover:scale-105 transition-transform" />
                <div>
                  <h4 className="font-black italic text-xl uppercase tracking-tighter text-red-600">{movie.title}</h4>
                  <p className="text-sm opacity-50 flex items-center space-x-2">
                    {movie.id.startsWith('s') ? <Tv size={14} /> : <Film size={14} />}
                    <span>{movie.genre} • {movie.year}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : query.length > 1 ? (
          <div className="text-center py-12 space-y-4">
             <div className="text-4xl">🍿</div>
             <p className="font-bold opacity-40 italic">Sonuç bulunamadı, ancak Gemini sizin için araştırabilir!</p>
          </div>
        ) : (
          <div className="flex flex-wrap justify-center gap-3 opacity-40">
            {['Inception', 'Nolan', 'Sci-Fi', '2024'].map(tag => (
              <button key={tag} onClick={() => setQuery(tag)} className="px-4 py-2 border border-white/20 rounded-full text-xs font-bold hover:bg-white/10 transition-all">#{tag}</button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchOverlay;
