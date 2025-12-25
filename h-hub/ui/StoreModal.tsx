
import React, { useState } from 'react';
import { X, ShoppingBag, Zap, CreditCard, Star, CheckCircle, Package, ArrowRight } from 'lucide-react';
import { Theme } from '../definitions';

interface StoreModalProps {
  onClose: () => void;
  theme: Theme;
  t: (key: any) => string;
}

const StoreModal: React.FC<StoreModalProps> = ({ onClose, theme, t }) => {
  const isDark = theme === 'dark';
  const [activeTab, setActiveTab] = useState<'plans' | 'items'>('plans');

  return (
    <div className="fixed inset-0 z-[350] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-2xl animate-in fade-in" onClick={onClose} />
      
      <div className={`relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[3rem] shadow-2xl border animate-in zoom-in-95 duration-500 ${isDark ? 'bg-[#0f0f0f] border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900'}`}>
        <button onClick={onClose} className="absolute top-8 right-8 z-50 p-2 hover:bg-white/5 rounded-full"><X size={24} /></button>

        <div className="grid md:grid-cols-12 h-full min-h-[600px]">
          {/* Sidebar */}
          <div className="md:col-span-4 p-12 border-r border-white/5 bg-white/5">
            <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center shadow-xl shadow-red-600/20 mb-8"><ShoppingBag size={32} /></div>
            <h2 className="text-4xl font-black italic tracking-tighter uppercase leading-none mb-12">H-HUB STORE</h2>
            
            <nav className="space-y-4">
              <button onClick={() => setActiveTab('plans')} className={`w-full flex items-center space-x-4 p-4 rounded-2xl font-bold transition-all ${activeTab === 'plans' ? 'bg-red-600 text-white' : 'hover:bg-white/5 opacity-50'}`}>
                <Zap size={20} />
                <span>Üyelik Planları</span>
              </button>
              <button onClick={() => setActiveTab('items')} className={`w-full flex items-center space-x-4 p-4 rounded-2xl font-bold transition-all ${activeTab === 'items' ? 'bg-red-600 text-white' : 'hover:bg-white/5 opacity-50'}`}>
                <Package size={20} />
                <span>Sinema Market</span>
              </button>
            </nav>

            <div className="mt-20 p-6 rounded-3xl bg-indigo-600 text-white">
               <h4 className="font-bold mb-2 flex items-center space-x-2"><Star size={16} fill="white" /> <span>H-Points</span></h4>
               <p className="text-[10px] opacity-70 font-bold uppercase tracking-widest mb-4">Mevcut Bakiyeniz</p>
               <div className="text-3xl font-black tracking-tighter">1,250</div>
            </div>
          </div>

          {/* Content */}
          <div className="md:col-span-8 p-12">
            {activeTab === 'plans' ? (
              <div className="space-y-8 animate-in slide-in-from-right-8">
                <div>
                   <h3 className="text-2xl font-black italic tracking-tight uppercase mb-2">Premium Üyelik Seç</h3>
                   <p className="opacity-50 text-sm">Sınırları kaldırın, 4K sinema keyfini başlatın.</p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="p-8 rounded-[2.5rem] border border-white/10 bg-white/5 hover:border-red-600 transition-all group relative">
                    <span className="text-[10px] font-bold opacity-50 uppercase tracking-widest block mb-4">Aylık Paket</span>
                    <div className="text-4xl font-black italic tracking-tighter mb-6">49.90 TL <span className="text-sm opacity-30 font-normal">/ay</span></div>
                    <ul className="space-y-3 mb-10">
                      <li className="flex items-center space-x-2 text-xs font-bold opacity-70"><CheckCircle size={14} className="text-green-500" /> <span>4K Ultra HD</span></li>
                      <li className="flex items-center space-x-2 text-xs font-bold opacity-70"><CheckCircle size={14} className="text-green-500" /> <span>Reklamsız Deneyim</span></li>
                    </ul>
                    <button className="w-full py-4 rounded-2xl bg-white text-black font-black text-xs hover:bg-red-600 hover:text-white transition-all">SATIN AL</button>
                  </div>

                  <div className="p-8 rounded-[2.5rem] border-2 border-red-600 bg-red-600/10 relative overflow-hidden group">
                    <div className="absolute top-4 right-4 bg-red-600 text-white px-2 py-0.5 rounded text-[8px] font-black uppercase italic">En Popüler</div>
                    <span className="text-[10px] font-bold text-red-500 uppercase tracking-widest block mb-4">Yıllık Paket</span>
                    <div className="text-4xl font-black italic tracking-tighter mb-6">499.00 TL <span className="text-sm opacity-50 font-normal">/yıl</span></div>
                    <ul className="space-y-3 mb-10">
                      <li className="flex items-center space-x-2 text-xs font-bold"><CheckCircle size={14} className="text-red-500" /> <span>Tüm Ayrıcalıklar</span></li>
                      <li className="flex items-center space-x-2 text-xs font-bold"><CheckCircle size={14} className="text-red-500" /> <span>2 Ay Ücretsiz</span></li>
                    </ul>
                    <button className="w-full py-4 rounded-2xl bg-red-600 text-white font-black text-xs hover:bg-red-700 transition-all shadow-xl shadow-red-600/30">ABONE OL</button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-8 animate-in slide-in-from-right-8">
                 <div>
                   <h3 className="text-2xl font-black italic tracking-tight uppercase mb-2">Sinema Market</h3>
                   <p className="opacity-50 text-sm">İzleme keyfinizi atıştırmalıklarla taçlandırın.</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: 'Popcorn Dev Boy', price: '75 TL', icon: '🍿' },
                    { name: 'Nachos Special', price: '90 TL', icon: '🌮' },
                    { name: 'Double Combo', price: '120 TL', icon: '🥤' },
                    { name: 'Gift Card 250', price: '250 TL', icon: '🎁' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-red-600 transition-all group cursor-pointer">
                      <div className="flex items-center space-x-4">
                        <span className="text-3xl">{item.icon}</span>
                        <div>
                          <h4 className="font-bold text-sm">{item.name}</h4>
                          <span className="text-[10px] opacity-40 font-bold">{item.price}</span>
                        </div>
                      </div>
                      <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoreModal;
