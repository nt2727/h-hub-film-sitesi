
import React, { useState, useEffect } from 'react';
import { X, Play, Plus, ThumbsUp, Star, Check, Sparkles, TrendingUp, TrendingDown, PlayCircle } from 'lucide-react';
import { Movie, Theme, AIReview } from '../definitions';
import { getMovieAIReview } from '../logic/ai-handler';

interface OverlayProps {
  movie: Movie;
  onClose: () => void;
  theme: Theme;
  isInList: boolean;
  onListToggle: () => void;
  t: (key: any) => string;
}

const Overlay: React.FC<OverlayProps> = ({ movie, onClose, theme, isInList, onListToggle, t }) => {
  const isDark = theme === 'dark';
  const [aiReview, setAiReview] = useState<AIReview | null>(null);
  const [isLoadingReview, setIsLoadingReview] = useState(false);
  const [isPlayingTrailer, setIsPlayingTrailer] = useState(false);

  useEffect(() => {
    const fetchReview = async () => {
      setIsLoadingReview(true);
      const res = await getMovieAIReview(movie.title);
      setAiReview(res);
      setIsLoadingReview(false);
    };
    fetchReview();
  }, [movie.title]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-8 overflow-hidden">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md animate-in fade-in" onClick={onClose} />
      
      <div className={`relative w-full max-w-5xl max-h-full overflow-y-auto rounded-[2rem] shadow-2xl animate-in zoom-in-95 ${isDark ? 'bg-[#121212] text-white border border-white/5' : 'bg-white text-gray-900'}`}>
        <button onClick={onClose} className="absolute top-6 right-6 z-[110] p-2 bg-black/50 hover:bg-black/80 text-white rounded-full transition-all"><X size={24} /></button>

        <div className="relative h-[450px] w-full group overflow-hidden">
          {isPlayingTrailer && movie.videoUrl ? (
            <video src={movie.videoUrl} autoPlay controls className="w-full h-full object-cover" />
          ) : (
            <>
              <img src={movie.imageUrl} alt={movie.title} className="w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-110" />
              <div className={`absolute inset-0 bg-gradient-to-t ${isDark ? 'from-[#121212]' : 'from-white'} via-transparent to-transparent`} />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                <button onClick={() => setIsPlayingTrailer(true)} className="bg-white/20 backdrop-blur-md p-6 rounded-full text-white hover:scale-110 transition-transform">
                  <PlayCircle size={64} fill="currentColor" />
                </button>
              </div>
            </>
          )}

          <div className="absolute bottom-10 left-12 right-12 z-20">
            <h2 className="text-5xl md:text-6xl font-black mb-6 uppercase italic tracking-tighter leading-none">{movie.title}</h2>
            <div className="flex flex-wrap gap-4">
              <button className="flex items-center space-x-3 bg-red-600 text-white px-10 py-4 rounded-xl font-black text-lg hover:bg-red-700 shadow-xl shadow-red-600/30 transition-all active:scale-95">
                <Play size={24} fill="white" />
                <span>ŞİMDİ İZLE</span>
              </button>
              <button onClick={onListToggle} className={`p-4 border rounded-2xl transition-all active:scale-95 ${isInList ? 'bg-red-600 border-red-600 text-white shadow-lg' : 'bg-white/10 border-white/20 hover:bg-white/20'}`}>
                {isInList ? <Check size={24} /> : <Plus size={24} />}
              </button>
            </div>
          </div>
        </div>

        <div className="p-12 grid md:grid-cols-12 gap-12">
          {/* Main Content */}
          <div className="md:col-span-7 space-y-8">
            <div className="flex items-center space-x-4 text-sm font-black">
              <span className="text-green-500 bg-green-500/10 px-2 py-1 rounded">%{Math.floor(Math.random()*15)+85} Eşleşme</span>
              <span className="opacity-40">{movie.year}</span>
              <span className="border border-current px-1.5 rounded text-[10px]">4K ULTRA HD</span>
              <span className="opacity-40">{movie.duration}</span>
            </div>
            <p className="text-xl leading-relaxed opacity-90 italic">"{movie.description}"</p>
            
            <div className="flex space-x-2 pt-4">
               {movie.cast?.map(c => <span key={c} className="bg-white/5 px-3 py-1 rounded-full text-[10px] font-bold border border-white/5">{c}</span>)}
            </div>
          </div>

          {/* AI Insights Panel */}
          <div className="md:col-span-5">
            <div className={`p-8 rounded-[2rem] border transition-all ${isDark ? 'bg-indigo-950/20 border-indigo-500/20' : 'bg-indigo-50 border-indigo-200'}`}>
               <div className="flex items-center space-x-3 mb-6">
                 <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-lg"><Sparkles size={20} /></div>
                 <h3 className="font-black italic text-lg uppercase tracking-tight">{t('ai_review_title')}</h3>
               </div>
               
               {isLoadingReview ? (
                 <div className="space-y-4 animate-pulse">
                   <div className="h-4 bg-indigo-500/20 rounded w-full" />
                   <div className="h-4 bg-indigo-500/20 rounded w-3/4" />
                   <div className="h-4 bg-indigo-500/20 rounded w-1/2" />
                 </div>
               ) : aiReview ? (
                 <div className="space-y-6">
                   <div className="space-y-3">
                     <p className="text-[10px] font-black opacity-50 uppercase flex items-center"><TrendingUp size={12} className="mr-2 text-green-500" /> {t('ai_pros')}</p>
                     <ul className="space-y-2">
                       {aiReview.pros.map((p,i) => <li key={i} className="text-sm font-medium border-l-2 border-green-500 pl-3">{p}</li>)}
                     </ul>
                   </div>
                   <div className="space-y-3">
                     <p className="text-[10px] font-black opacity-50 uppercase flex items-center"><TrendingDown size={12} className="mr-2 text-red-500" /> {t('ai_cons')}</p>
                     <ul className="space-y-2 opacity-70">
                       {aiReview.cons.map((c,i) => <li key={i} className="text-sm border-l-2 border-red-500 pl-3">{c}</li>)}
                     </ul>
                   </div>
                   <div className="pt-4 border-t border-indigo-500/20 italic text-sm font-bold text-indigo-400">
                     “{aiReview.verdict}”
                   </div>
                 </div>
               ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overlay;
