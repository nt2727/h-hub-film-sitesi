
import React from 'react';
import { Theme } from '../types';
import { ExternalLink } from 'lucide-react';

interface AdSlotProps {
  type: 'banner' | 'card' | 'small';
  theme: Theme;
  label?: string;
  image?: string;
}

const AdSlot: React.FC<AdSlotProps> = ({ type, theme, label, image }) => {
  const isDark = theme === 'dark';

  if (type === 'banner') {
    return (
      <div className={`w-full h-24 rounded-2xl overflow-hidden relative group cursor-pointer border transition-all ${isDark ? 'bg-white/5 border-white/10 hover:border-indigo-500/50' : 'bg-gray-200/50 border-gray-300 hover:border-indigo-400'}`}>
        <div className="absolute top-2 right-2 z-10 bg-black/40 backdrop-blur-md px-2 py-0.5 rounded text-[8px] uppercase tracking-widest text-white/70">Sponsorlu</div>
        <div className="flex items-center h-full px-8 space-x-6">
          <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-500/20">
            AD
          </div>
          <div>
            <h4 className="font-bold text-sm">{label || "H-Hub Premium'a Geçin"}</h4>
            <p className="text-xs opacity-60">Reklamsız deneyim ve 4K içerikler için hemen yükseltin.</p>
          </div>
          <div className="ml-auto">
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-indigo-700 transition-colors flex items-center space-x-2">
              <span>İncele</span>
              <ExternalLink size={12} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'card') {
    return (
      <div className={`flex-none w-64 rounded-xl overflow-hidden border transition-all group cursor-pointer ${isDark ? 'bg-white/5 border-white/10 hover:border-yellow-500/50' : 'bg-gray-100 border-gray-200 hover:border-yellow-400'}`}>
        <div className="relative h-40 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 flex items-center justify-center">
          <div className="absolute top-2 right-2 bg-black/40 backdrop-blur-md px-2 py-0.5 rounded text-[8px] uppercase tracking-widest text-white/70">Reklam</div>
          <span className="text-4xl">🍿</span>
        </div>
        <div className="p-4">
          <h5 className="font-bold text-sm mb-1 truncate">Sinema Keyfi Paketi</h5>
          <p className="text-[10px] opacity-60 line-clamp-2 italic mb-3">Patlamış mısır ve içecek menülerinde H-Hub üyelerine özel %20 indirim!</p>
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-bold text-yellow-500">Kodu Al: HHUB20</span>
            <ExternalLink size={12} className="opacity-40" />
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default AdSlot;
