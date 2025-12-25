
import React from 'react';
import { Movie, Theme, AudioPreference } from '../types';
import { Volume2, Type as SubIcon, Disc } from 'lucide-react';

interface MovieListProps {
  title: string;
  movies: Movie[];
  theme: Theme;
  onMovieClick: (movie: Movie) => void;
  audioPrefs: Record<string, AudioPreference>;
  onSetAudioPref: (movieId: string, pref: AudioPreference) => void;
  t: (key: any) => string;
}

const MovieList: React.FC<MovieListProps> = ({ 
  title, 
  movies, 
  theme, 
  onMovieClick, 
  audioPrefs, 
  onSetAudioPref,
  t 
}) => {
  const isDark = theme === 'dark';

  return (
    <div className="py-8">
      <h3 className={`text-2xl font-bold mb-6 flex items-center space-x-2 ${!isDark && 'text-gray-900'}`}>
        <span className="w-1 h-8 bg-red-600 inline-block rounded-full"></span>
        <span>{title}</span>
      </h3>
      
      <div className="flex overflow-x-auto gap-6 pb-4 no-scrollbar scroll-smooth">
        {movies.map((movie) => {
          const currentPref = audioPrefs[movie.id] || 'original';

          return (
            <div 
              key={movie.id}
              className="flex-none w-64 group cursor-pointer relative"
            >
              {/* Film Poster & Controls */}
              <div className="overflow-hidden rounded-xl h-96 relative shadow-lg transition-transform duration-300 group-hover:-translate-y-2 group-hover:shadow-2xl">
                <img 
                  src={movie.imageUrl} 
                  alt={movie.title}
                  onClick={() => onMovieClick(movie)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Audio/Subtitle Options Bar (Always Visible but Aesthetic) */}
                <div className="absolute top-3 left-3 right-3 flex justify-center space-x-1 p-1 bg-black/60 backdrop-blur-md rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-white/10">
                  <button 
                    onClick={(e) => { e.stopPropagation(); onSetAudioPref(movie.id, 'dubbed'); }}
                    className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-md transition-all active:scale-95 ${currentPref === 'dubbed' ? 'bg-red-600 text-white font-bold' : 'hover:bg-white/10 text-white/60'}`}
                  >
                    <Volume2 size={14} className="mb-0.5" />
                    <span className="text-[7px] uppercase tracking-tighter">DUB</span>
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); onSetAudioPref(movie.id, 'subtitled'); }}
                    className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-md transition-all active:scale-95 ${currentPref === 'subtitled' ? 'bg-red-600 text-white font-bold' : 'hover:bg-white/10 text-white/60'}`}
                  >
                    <SubIcon size={14} className="mb-0.5" />
                    <span className="text-[7px] uppercase tracking-tighter">ALT</span>
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); onSetAudioPref(movie.id, 'original'); }}
                    className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-md transition-all active:scale-95 ${currentPref === 'original' ? 'bg-red-600 text-white font-bold' : 'hover:bg-white/10 text-white/60'}`}
                  >
                    <Disc size={14} className="mb-0.5" />
                    <span className="text-[7px] uppercase tracking-tighter">ORJ</span>
                  </button>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => onMovieClick(movie)} />
                
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <button 
                    onClick={() => onMovieClick(movie)}
                    className="w-full bg-white text-black py-2 rounded-lg font-bold mb-2 text-sm hover:bg-red-600 hover:text-white transition-colors"
                  >
                    {t('nav_home') === 'Home' ? 'EXAMINE' : 'İNCELE'}
                  </button>
                  <p className="text-white text-[10px] line-clamp-2 italic">{movie.description}</p>
                </div>
              </div>
              
              <div className="mt-3">
                <div className="flex items-start justify-between space-x-2">
                  <h4 className={`font-bold truncate text-sm flex-1 ${!isDark && 'text-gray-900'}`}>{movie.title}</h4>
                  {/* Active Indicator Badge */}
                  <span className="text-[8px] bg-red-600 text-white px-1.5 py-0.5 rounded font-black italic tracking-tighter uppercase">
                    {currentPref === 'dubbed' ? 'DUB' : currentPref === 'subtitled' ? 'ALT' : 'ORJ'}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[10px] mt-1 opacity-60">
                  <span>{movie.year} • {movie.genre}</span>
                  <span className="text-yellow-500 font-bold">★ {movie.rating}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MovieList;
