
import React from 'react';
import { Theme } from '../definitions';
import { ExternalLink } from 'lucide-react';

interface SpotlightProps {
  type: 'banner' | 'card' | 'small';
  theme: Theme;
  label?: string;
}

const Spotlight: React.FC<SpotlightProps> = ({ type, theme, label }) => {
  const isDark = theme === 'dark';

  if (type === 'banner') {
    return (
      <div className={`w-full h-24 rounded-2xl overflow-hidden relative group cursor-pointer border transition-all ${isDark ? 'bg-white/5 border-white/10 hover:border-indigo-500/50' : 'bg-gray-200/50 border-gray-300 hover:border-indigo-400'}`}>
        <div className="absolute top-2 right-2 z-10 bg-black/40 backdrop-blur-md px-2 py-0.5 rounded text-[8px] uppercase tracking-widest text-white/70">SPONSORLU</div>
        <div className="flex items-center h-full px-8 space-x-6">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg">
            H
          </div>
          <div>
            <h4 className="font-bold text-sm">{label || "H-Hub Premium'u Keşfedin"}</h4>
            <p className="text-xs opacity-60">En yüksek kalitede sinema deneyimi için üyeliğinizi yükseltin.</p>
          </div>
          <div className="ml-auto">
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-indigo-700 transition-colors flex items-center space-x-2">
              <span>Hemen Katıl</span>
              <ExternalLink size={12} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default Spotlight;
