
import React from 'react';
import { X, MessageSquare, Heart, Play, Users, Flame } from 'lucide-react';
import { Theme } from '../definitions';

interface CommunityFeedProps {
  onClose: () => void;
  theme: Theme;
  t: (key: any) => string;
}

const FEED_DATA = [
  { user: 'Ahmet Y.', movie: 'Interstellar', action: 'izledi ve bayıldı!', time: '2 dk önce', avatar: 'https://i.pravatar.cc/150?u=a' },
  { user: 'Selim K.', movie: 'The Boys', action: 'yeni bölüme başladı.', time: '15 dk önce', avatar: 'https://i.pravatar.cc/150?u=b' },
  { user: 'Elif S.', movie: 'Inception', action: 'şunu sordu: "Rüya mıydı?"', time: '1 saat önce', avatar: 'https://i.pravatar.cc/150?u=c' },
];

const CommunityFeed: React.FC<CommunityFeedProps> = ({ onClose, theme, t }) => {
  const isDark = theme === 'dark';

  return (
    <div className="fixed inset-y-0 right-0 w-full max-w-md z-[250] shadow-[-20px_0_50px_rgba(0,0,0,0.5)] animate-in slide-in-from-right duration-500">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-xl" onClick={onClose} />
      
      <div className={`relative h-full flex flex-col border-l ${isDark ? 'bg-[#121212] border-white/5 text-white' : 'bg-white border-gray-200 text-gray-900'}`}>
        <div className="p-8 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center space-x-3">
            <div className="bg-red-600 p-2 rounded-xl shadow-lg shadow-red-600/20"><Users size={24} /></div>
            <div>
              <h2 className="text-2xl font-black italic tracking-tighter uppercase leading-none">{t('community_feed')}</h2>
              <span className="text-[10px] font-bold opacity-40">CANLI • 4,281 AKTİF</span>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-all"><X size={24} /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-8 no-scrollbar">
          <div className="p-6 rounded-3xl bg-gradient-to-br from-red-600/20 to-transparent border border-red-500/10">
            <h3 className="flex items-center space-x-2 font-black italic mb-4"><Flame size={18} className="text-orange-500" /> <span>ŞU AN POPÜLER</span></h3>
            <div className="flex -space-x-3">
              {[1,2,3,4,5].map(i => <img key={i} src={`https://i.pravatar.cc/150?u=${i}`} className="w-10 h-10 rounded-full border-2 border-[#121212]" />)}
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[10px] font-bold">+120</div>
            </div>
            <p className="text-xs mt-4 opacity-70"><b>Dune: Part Two</b> şu an platformda en çok tartışılan içerik.</p>
          </div>

          <div className="space-y-6">
            {FEED_DATA.map((item, idx) => (
              <div key={idx} className="group relative flex space-x-4 animate-in fade-in slide-in-from-bottom-2">
                <img src={item.avatar} className="w-12 h-12 rounded-2xl object-cover shadow-lg" />
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-black italic text-sm">{item.user}</span>
                    <span className="text-[10px] opacity-40">{item.time}</span>
                  </div>
                  <p className="text-xs opacity-70">
                    <span className="text-red-500 font-bold">{item.movie}</span> {item.action}
                  </p>
                  <div className="flex items-center space-x-4 pt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="flex items-center space-x-1 text-[10px] hover:text-red-500"><Heart size={12} /> <span>12</span></button>
                    <button className="flex items-center space-x-1 text-[10px] hover:text-blue-500"><MessageSquare size={12} /> <span>Yorum</span></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-8 border-t border-white/5">
          <button className="w-full bg-white/5 hover:bg-white/10 border border-white/10 p-4 rounded-2xl font-bold flex items-center justify-center space-x-2 transition-all">
            <Play size={16} />
            <span>Sen de Bir Şeyler Paylaş</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommunityFeed;
