
import React from 'react';
import { User, Plus, Check } from 'lucide-react';
import { Profile } from '../definitions';

interface ProfileSwitcherProps {
  profiles: Profile[];
  activeId: string;
  onSelect: (id: string) => void;
  onClose: () => void;
  theme: 'light' | 'dark';
}

const ProfileSwitcher: React.FC<ProfileSwitcherProps> = ({ profiles, activeId, onSelect, onClose, theme }) => {
  const isDark = theme === 'dark';

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-8">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-2xl" onClick={onClose} />
      
      <div className="relative text-center space-y-12">
        <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter text-white uppercase">Kim İzliyor?</h2>
        
        <div className="flex flex-wrap justify-center gap-12">
          {profiles.map((p) => (
            <div 
              key={p.id} 
              onClick={() => { onSelect(p.id); onClose(); }}
              className="group cursor-pointer space-y-4"
            >
              <div className={`relative w-32 h-32 md:w-48 md:h-48 rounded-3xl overflow-hidden border-4 transition-all transform group-hover:scale-110 group-hover:border-red-600 ${p.id === activeId ? 'border-red-600' : 'border-white/10'}`}>
                <img src={p.avatar} className="w-full h-full object-cover" />
                {p.id === activeId && (
                  <div className="absolute inset-0 bg-red-600/20 flex items-center justify-center">
                    <Check size={48} className="text-white drop-shadow-lg" />
                  </div>
                )}
              </div>
              <p className={`text-xl font-bold transition-colors ${p.id === activeId ? 'text-red-600' : 'text-white group-hover:text-red-500'}`}>{p.name}</p>
              {p.isKids && <span className="inline-block bg-yellow-500 text-black text-[10px] font-black px-2 py-0.5 rounded-full uppercase">ÇOCUK</span>}
            </div>
          ))}
          
          <div className="group cursor-pointer space-y-4 opacity-50 hover:opacity-100">
            <div className="w-32 h-32 md:w-48 md:h-48 rounded-3xl border-4 border-dashed border-white/20 flex items-center justify-center transition-all transform group-hover:scale-110">
              <Plus size={48} className="text-white" />
            </div>
            <p className="text-xl font-bold text-white">Profil Ekle</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSwitcher;
