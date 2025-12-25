
import React, { useState } from 'react';
import { Play, Info, Sparkles } from 'lucide-react';
import { Movie, Theme } from '../types';
import { enhanceMovieDescription } from '../services/geminiService';

interface FeaturedProps {
  movie: Movie;
  theme: Theme;
  onMoreInfo: (movie: Movie) => void;
  t: (key: any) => string;
}

const Featured: React.FC<FeaturedProps> = ({ movie, theme, onMoreInfo, t }) => {
  const isDark = theme === 'dark';
  const [desc, setDesc] = useState(movie.description);
  const [isEnhancing, setIsEnhancing] = useState(false);

  const handleAIStatus = async () => {
    setIsEnhancing(true);
    const newDesc = await enhanceMovieDescription(movie.title, movie.description);
    setDesc(newDesc);
    setIsEnhancing(false);
  };

  return (
    <div className="relative w-full h-[80vh] min-h-[500px] overflow-hidden rounded-3xl group shadow-2xl">
      <img 
        src={movie.imageUrl} 
        alt={movie.title}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]"
      />
      <div className={`absolute inset-0 bg-gradient-to-t ${isDark ? 'from-[#0b0b0b] via-[#0b0b0b]/40' : 'from-white via-white/30'} to-transparent`} />
      <div className={`absolute inset-0 bg-gradient-to-r ${isDark ? 'from-[#0b0b0b]/80' : 'from-white/60'} via-transparent to-transparent`} />

      <div className="absolute bottom-20 left-12 max-w-2xl space-y-6">
        <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-none animate-in slide-in-from-left-8 duration-700">
          {movie.title}
        </h2>
        <div className="flex items-center space-x-4 text-sm font-semibold">
          <span className="bg-red-600 px-2 py-0.5 rounded shadow-lg shadow-red-600/20">{t('nav_home') === 'Home' ? 'NEW' : 'YENİ'}</span>
          <span className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{movie.year}</span>
          <span className="border px-2 py-0.5 rounded-full border-current">{movie.genre}</span>
          <span className="text-yellow-500">★ {movie.rating}</span>
        </div>
        <p className={`text-lg leading-relaxed ${isDark ? 'text-gray-200' : 'text-gray-800'} animate-in slide-in-from-bottom-4 duration-1000 delay-300`}>
          {desc}
        </p>
        
        <div className="flex flex-wrap gap-4 animate-in slide-in-from-bottom-8 duration-1000 delay-500">
          <button className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-bold transition-all transform hover:scale-105 shadow-xl shadow-red-600/20 active:scale-95">
            <Play size={20} fill="currentColor" />
            <span>{t('watch_now')}</span>
          </button>
          <button 
            onClick={() => onMoreInfo(movie)}
            className={`flex items-center space-x-2 px-8 py-3 rounded-full font-bold transition-all border transform hover:scale-105 active:scale-95 ${isDark ? 'bg-white/10 border-white/20 hover:bg-white/20' : 'bg-black/5 border-black/10 hover:bg-black/10 text-gray-900'}`}
          >
            <Info size={20} />
            <span>{t('more_info')}</span>
          </button>
          <button 
            onClick={handleAIStatus}
            disabled={isEnhancing}
            className={`flex items-center space-x-2 px-4 py-3 rounded-full font-bold transition-all bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-50 shadow-lg shadow-indigo-600/20`}
          >
            <Sparkles size={18} className={isEnhancing ? 'animate-spin' : ''} />
            <span className="text-sm">{isEnhancing ? t('ai_thinking') : t('ai_enhance')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Featured;
