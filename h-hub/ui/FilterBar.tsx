
import React from 'react';
import { Filter, Star, Calendar } from 'lucide-react';

interface FilterBarProps {
  selectedGenre: string;
  onGenreChange: (genre: string) => void;
  theme: 'light' | 'dark';
  t: (key: any) => string;
}

const FilterBar: React.FC<FilterBarProps> = ({ selectedGenre, onGenreChange, theme, t }) => {
  const isDark = theme === 'dark';
  const genres = ['filter_all', 'filter_action', 'filter_sci_fi', 'filter_animation', 'filter_drama'];

  return (
    <div className={`flex items-center justify-between p-4 rounded-2xl mb-8 border transition-all ${isDark ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200 shadow-sm'}`}>
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2 opacity-50">
          <Filter size={16} />
          <span className="text-[10px] font-bold uppercase tracking-widest">{t('filter_title')}</span>
        </div>
        
        <div className="flex space-x-2">
          {genres.map((g) => {
            const label = t(g as any);
            const isActive = selectedGenre === label || (g === 'filter_all' && selectedGenre === '');
            return (
              <button 
                key={g}
                onClick={() => onGenreChange(g === 'filter_all' ? '' : label)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${isActive ? 'bg-red-600 text-white' : 'hover:bg-white/10'}`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg border border-white/5 text-[10px] font-bold opacity-60">
          <Star size={12} className="text-yellow-500" />
          <span>PUAN: 8.0+</span>
        </div>
        <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg border border-white/5 text-[10px] font-bold opacity-60">
          <Calendar size={12} className="text-blue-500" />
          <span>YIL: 2020+</span>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
