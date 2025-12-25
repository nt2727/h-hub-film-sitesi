
import React from 'react';
import { Sparkles, BrainCircuit, Activity } from 'lucide-react';
import { UserTasteProfile } from '../logic/ai-handler';

interface TasteAnalysisProps {
  profile: UserTasteProfile | null;
  loading: boolean;
  theme: 'light' | 'dark';
}

const TasteAnalysis: React.FC<TasteAnalysisProps> = ({ profile, loading, theme }) => {
  const isDark = theme === 'dark';

  if (loading) {
    return (
      <div className={`p-8 rounded-3xl border animate-pulse flex items-center space-x-6 ${isDark ? 'bg-indigo-900/10 border-indigo-500/20' : 'bg-indigo-50 border-indigo-200'}`}>
        <div className="w-16 h-16 bg-indigo-500/20 rounded-2xl flex items-center justify-center text-indigo-400">
          <BrainCircuit size={32} className="animate-spin" />
        </div>
        <div className="space-y-2">
          <div className="h-4 w-48 bg-indigo-500/20 rounded-full" />
          <div className="h-3 w-64 bg-indigo-500/10 rounded-full" />
        </div>
      </div>
    );
  }

  if (!profile || !profile.identity) return null;

  return (
    <div className={`relative overflow-hidden p-8 rounded-3xl border transition-all duration-700 shadow-2xl group ${isDark ? 'bg-gradient-to-br from-indigo-950/40 to-purple-950/40 border-indigo-500/30' : 'bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200 text-gray-900'}`}>
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform duration-1000">
        <Sparkles size={120} />
      </div>

      <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-8">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-3">
            <div className="bg-indigo-600 text-white p-1.5 rounded-lg shadow-lg">
              <Sparkles size={16} />
            </div>
            <span className="text-[10px] font-black tracking-[0.2em] uppercase opacity-60">Gemini Analiz Sonucu</span>
          </div>
          
          <h2 className="text-3xl font-black italic tracking-tighter mb-2 bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent uppercase">
            {profile.identity}
          </h2>
          
          <p className="text-sm opacity-80 leading-relaxed max-w-xl italic">
             "{profile.summary}"
          </p>
        </div>

        <div className="flex items-center space-x-6 md:border-l border-indigo-500/20 md:pl-8">
           <div className="text-center">
              <div className="relative w-20 h-20 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle cx="40" cy="40" r="36" fill="none" stroke="currentColor" strokeWidth="4" className="opacity-10 text-indigo-500" />
                  <circle cx="40" cy="40" r="36" fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray={`${profile.matchRate * 2.26} 226`} className="text-indigo-500 drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
                </svg>
                <span className="text-xl font-black tracking-tighter">%{profile.matchRate}</span>
              </div>
              <p className="text-[9px] font-bold opacity-50 mt-2 uppercase">Uyum Skoru</p>
           </div>
           
           <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Activity size={14} className="text-indigo-400" />
                <span className="text-[10px] font-bold opacity-70">Zevk Profili: Aktif</span>
              </div>
              <div className="h-1 w-24 bg-indigo-500/20 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 animate-pulse" style={{ width: '85%' }} />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default TasteAnalysis;
