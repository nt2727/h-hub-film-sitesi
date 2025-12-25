
import React, { useState, useEffect } from 'react';
import { Play, Info, Sparkles, PlayCircle } from 'lucide-react';
import { Movie, Theme } from '../definitions';
import { enhanceMovieDescription } from '../logic/ai-handler';

interface HeroProps {
  movie: Movie | undefined;
  theme: Theme;
  onMoreInfo: (movie: Movie) => void;
  t: (key: any) => string;
}

const Hero: React.FC<HeroProps> = ({ movie, theme, onMoreInfo, t }) => {
  const isDark = theme === 'dark';
  const [desc, setDesc] = useState(movie?.description || '');
  const [working, setWorking] = useState(false);

  // Sync description when movie prop changes
  useEffect(() => {
    if (movie) {
      setDesc(movie.description);
    }
  }, [movie]);

  const triggerEnhancement = async () => {
    if (!movie) return;
    setWorking(true);
    const updated = await enhanceMovieDescription(movie.title, movie.description);
    setDesc(updated);
    setWorking(false);
  };

  if (!movie) return null;

  return (
    <div className="relative w-full h-[80vh] min-h-[600px] overflow-hidden rounded-[3rem] group shadow-2xl border border-white/5">
      
      {movie.videoUrl ? (
        <video 
          src={movie.videoUrl} 
          autoPlay 
          muted 
          loop 
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-[5000ms]"
        />
      ) : (
        <img src={movie.imageUrl} alt={movie.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]" />
      )}
      
      <div className={`absolute inset-0 bg-gradient-to-t ${isDark ? 'from-[#0b0b0b] via-[#0b0b0b]/40' : 'from-white via-white/30'} to-transparent z-10`} />
      <div className={`absolute inset-0 bg-gradient-to-r ${isDark ? 'from-[#0b0b0b]/80' : 'from-white/60'} via-transparent to-transparent z-10`} />

      <div className="absolute bottom-24 left-16 max-w-3xl space-y-8 z-20">
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <span className="bg-red-600 text-white px-3 py-1 rounded-lg text-xs font-black tracking-widest italic animate-pulse">TRENDİNG #1</span>
            <span className="text-yellow-500 font-black">★ {movie.rating}</span>
          </div>
          <h2 className="text-6xl md:text-8xl font-black italic tracking-tighter uppercase leading-none drop-shadow-2xl">{movie.title}</h2>
        </div>
        
        <p className={`text-xl leading-relaxed max-w-xl opacity-90 drop-shadow-md font-medium italic`}>{desc}</p>
        
        <div className="flex flex-wrap gap-6 pt-4">
          <button className="flex items-center space-x-4 bg-white text-black px-12 py-5 rounded-[1.5rem] font-black text-xl shadow-2xl hover:scale-105 transition-all active:scale-95 group/btn">
            <Play size={24} fill="black" className="group-hover/btn:animate-ping" />
            <span>{t('watch_now')}</span>
          </button>
          <button onClick={() => onMoreInfo(movie)} className={`flex items-center space-x-4 px-10 py-5 rounded-[1.5rem] font-black text-xl transition-all border-2 backdrop-blur-md hover:scale-105 active:scale-95 ${isDark ? 'bg-white/10 border-white/20 hover:bg-white/20' : 'bg-black/5 border-black/10 hover:bg-black/10'}`}>
            <Info size={24} />
            <span>{t('more_info')}</span>
          </button>
          <button onClick={triggerEnhancement} disabled={working} className="bg-indigo-600/90 backdrop-blur-md p-5 rounded-[1.5rem] hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20 group/ai relative">
            <Sparkles size={24} className={working ? 'animate-spin' : 'group-hover/ai:rotate-12 transition-transform'} />
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] font-bold px-3 py-1 rounded-full opacity-0 group-hover/ai:opacity-100 transition-opacity whitespace-nowrap">Gemini Geliştir</div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
