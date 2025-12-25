
import React from 'react';
import { X, Play, Plus, ThumbsUp, Star, Check } from 'lucide-react';
import { Movie, Theme } from '../types';

interface MovieModalProps {
  movie: Movie;
  onClose: () => void;
  theme: Theme;
  isInList: boolean;
  onToggleList: () => void;
  t: (key: any) => string;
}

const MovieModal: React.FC<MovieModalProps> = ({ movie, onClose, theme, isInList, onToggleList, t }) => {
  const isDark = theme === 'dark';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-8 overflow-hidden">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      <div className={`relative w-full max-w-4xl max-h-full overflow-y-auto rounded-2xl shadow-2xl animate-in zoom-in-95 duration-300 ${isDark ? 'bg-[#181818] text-white' : 'bg-white text-gray-900'}`}>
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/80 text-white rounded-full transition-colors"
        >
          <X size={24} />
        </button>

        <div className="relative h-96 w-full">
          <img src={movie.imageUrl} alt={movie.title} className="w-full h-full object-cover" />
          <div className={`absolute inset-0 bg-gradient-to-t ${isDark ? 'from-[#181818]' : 'from-white'} via-transparent to-transparent`} />
          <div className="absolute bottom-8 left-12 right-12">
            <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase italic tracking-tighter">{movie.title}</h2>
            <div className="flex flex-wrap gap-4">
              <button className="flex items-center space-x-2 bg-white text-black px-8 py-3 rounded font-bold hover:bg-white/90 transition-all active:scale-95">
                <Play size={20} fill="black" />
                <span>{t('modal_play')}</span>
              </button>
              <button 
                onClick={onToggleList}
                className={`p-3 border rounded-full transition-all active:scale-95 ${
                  isInList 
                  ? 'bg-red-600 border-red-600 text-white' 
                  : 'bg-white/10 border-white/20 hover:bg-white/20'
                }`}
              >
                {isInList ? <Check size={20} /> : <Plus size={20} />}
              </button>
              <button className="p-3 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 transition-all">
                <ThumbsUp size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="p-12 pt-0 grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center space-x-4 text-sm font-bold">
              <span className="text-green-500">98% {t('modal_match')}</span>
              <span className="opacity-60">{movie.year}</span>
              <span className="border px-1 text-xs">4K Ultra HD</span>
              <span className="opacity-60">{movie.duration}</span>
            </div>
            
            <p className="text-lg leading-relaxed opacity-90">
              {movie.description}
            </p>
          </div>

          <div className="space-y-4 text-sm">
            <div>
              <span className="opacity-50 font-bold uppercase text-[10px] tracking-widest block mb-1">{t('modal_cast')}</span> 
              {movie.cast?.join(', ')}
            </div>
            <div>
              <span className="opacity-50 font-bold uppercase text-[10px] tracking-widest block mb-1">{t('modal_genre')}</span> 
              {movie.genre}
            </div>
            <div>
              <span className="opacity-50 font-bold uppercase text-[10px] tracking-widest block mb-1">{t('modal_director')}</span> 
              {movie.director}
            </div>
            <div className="pt-4 flex items-center space-x-2">
              <Star className="text-yellow-500 fill-yellow-500" size={16} />
              <span className="font-bold">{movie.rating} IMDb</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
