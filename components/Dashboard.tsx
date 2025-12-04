import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TOOLS } from '../constants';
import { Crown, Lock, ChevronRight, Sparkles, X, Calendar, ArrowRight } from 'lucide-react';
import { usePremium } from './PremiumContext';

const Dashboard: React.FC = () => {
  const { isPremium, usageCount, maxFreeUses } = usePremium();
  const navigate = useNavigate();
  const [showWhatsNew, setShowWhatsNew] = useState(false);

  return (
    <div className="space-y-8 md:space-y-10">
      {/* HERO SECTION - 3D Cinematic & Lighter */}
      <div className={`relative w-full rounded-3xl md:rounded-[2.5rem] overflow-hidden shadow-2xl isolate group min-h-[260px] flex flex-col justify-center transition-all duration-500 transform hover:scale-[1.01] ${isPremium ? 'bg-gradient-to-br from-slate-900 via-amber-950 to-black border border-amber-500/40 shadow-amber-900/30 ring-1 ring-amber-500/20' : 'bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 border border-slate-700/50 shadow-black/50 ring-1 ring-white/10'}`}>
         
         {/* 3D Depth Inner Shadow */}
         <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(0,0,0,0.6)] pointer-events-none rounded-[2.5rem] z-20"></div>

         {/* Animated Grid Lines Background (Lighter) */}
         <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)] animate-grid-flow pointer-events-none opacity-60"></div>
         
         {/* --- RANDOM LASER LINES --- */}
         
         {/* Laser 1: Top-Left to Bottom-Right */}
         <div className={`absolute w-[150%] h-[2px] bg-gradient-to-r from-transparent via-white to-transparent opacity-0 animate-laser-diag-1 -rotate-45 pointer-events-none blur-[2px] ${isPremium ? 'via-amber-400' : 'via-indigo-400'}`}></div>
         
         {/* Laser 2: Top-Right to Bottom-Left (Slower) */}
         <div className={`absolute w-[150%] h-[1px] bg-gradient-to-r from-transparent via-white to-transparent opacity-0 animate-laser-diag-2 rotate-45 pointer-events-none blur-[1px] delay-700 ${isPremium ? 'via-yellow-300' : 'via-purple-400'}`}></div>

         {/* Laser 3: Horizontal Scan (Classic) */}
         <div className={`absolute top-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent animate-scan-laser pointer-events-none ${isPremium ? 'via-amber-400/50' : 'via-indigo-400/50'}`}></div>

         {/* Content Wrapper */}
         <div className="relative z-30 w-full p-6 md:p-10 flex flex-col gap-6">
            
            {/* Top Bar: Badge & Upgrade Button */}
            <div className="flex items-center justify-between w-full">
               <div className={`px-3 py-1 rounded-full border text-[10px] font-bold uppercase tracking-widest backdrop-blur-md flex items-center gap-2 shadow-lg ${isPremium ? 'bg-amber-950/40 border-amber-500/50 text-amber-300' : 'bg-slate-800/60 border-indigo-400/30 text-indigo-300'}`}>
                  <div className={`w-2 h-2 rounded-full ${isPremium ? 'bg-amber-400 shadow-[0_0_10px_#fbbf24]' : 'bg-indigo-400 shadow-[0_0_10px_#6366f1]'} animate-pulse`}></div>
                  {isPremium ? 'Pro Active' : 'Version 2.0'}
               </div>

               {/* Upgrade Button (Top Right) */}
               {!isPremium && (
                 <button 
                    onClick={() => navigate('/plans')}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 text-black text-xs font-black shadow-[0_0_25px_rgba(245,158,11,0.4)] hover:scale-105 active:scale-95 transition-all animate-pulse-slow border-t border-white/40"
                 >
                    <Crown size={14} fill="currentColor" />
                    <span>UPGRADE PRO</span>
                    <ChevronRight size={14} className="opacity-60" />
                 </button>
               )}
            </div>

            {/* Main Typography */}
            <div className="space-y-2 md:space-y-4 max-w-3xl">
               <h1 className={`text-5xl md:text-7xl font-black italic tracking-tighter text-transparent bg-clip-text drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] animate-text-shimmer bg-[length:200%_auto] py-2 ${isPremium ? 'bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-500' : 'bg-gradient-to-r from-white via-indigo-200 to-slate-400'}`}>
                  SONIX {isPremium ? 'PRO' : 'TOOLS'}
               </h1>
               <p className={`text-sm md:text-lg max-w-lg leading-relaxed font-semibold tracking-wide ${isPremium ? 'text-amber-100/70' : 'text-slate-300'}`}>
                  {isPremium 
                    ? "Welcome to the ultimate developer experience. All limits removed." 
                    : "Premium offline utilities with cinematic UI. Upgrade to unlock full potential."}
               </p>
            </div>

            {/* What's New Button (3D UI) */}
            <div className="pt-2">
               <button
                  onClick={() => setShowWhatsNew(true)}
                  className={`relative group overflow-hidden rounded-xl px-5 py-2.5 transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 active:shadow-none shadow-lg w-fit
                     ${isPremium
                        ? 'bg-gradient-to-r from-amber-600 to-yellow-600 shadow-amber-900/40 border border-amber-400/30'
                        : 'bg-gradient-to-r from-indigo-600 to-violet-600 shadow-indigo-900/40 border border-indigo-400/30'
                     }
                  `}
               >
                  {/* Glass Sheen */}
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 rotate-12 scale-150 blur-md pointer-events-none"></div>
                  
                  <div className="relative flex items-center gap-3">
                     <div className={`p-1.5 rounded-lg backdrop-blur-sm ${isPremium ? 'bg-black/20 text-amber-200' : 'bg-black/20 text-indigo-100'}`}>
                        <Sparkles size={16} className="animate-pulse" />
                     </div>
                     <div className="flex flex-col items-start text-left">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-white/70">Latest Update</span>
                        <div className="flex items-center gap-1">
                           <span className="text-sm font-bold text-white leading-none">What's New in this App</span>
                           <ArrowRight size={14} className="text-white/80 group-hover:translate-x-1 transition-transform" />
                        </div>
                     </div>
                  </div>
               </button>
            </div>

         </div>
      </div>

      {/* Tools Grid Section */}
      <div id="tools-grid" className="scroll-mt-24">
        <h2 className="text-lg md:text-2xl font-bold text-slate-800 dark:text-slate-200 mb-6 flex items-center gap-3">
          <div className={`w-1 h-6 md:h-8 rounded-full ${isPremium ? 'bg-gradient-to-b from-amber-400 to-yellow-600' : 'bg-gradient-to-b from-indigo-500 to-purple-600'}`}></div>
          All Tools
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
          {TOOLS.map((tool) => {
            const isLocked = !isPremium && usageCount >= maxFreeUses;
            return (
              <Link 
                key={tool.id} 
                to={tool.path}
                onClick={(e) => {
                   if (isLocked) {
                       e.preventDefault();
                       navigate('/plans');
                   }
                }}
                className={`group relative border p-4 md:p-5 rounded-2xl md:rounded-[1.5rem] hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col h-full active:scale-95 md:active:scale-100 ${isPremium ? 'bg-slate-900 border-amber-900/30 hover:shadow-amber-500/10' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:shadow-indigo-500/10 dark:hover:shadow-black/40'}`}
              >
                <div className={`w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl flex items-center justify-center mb-3 md:mb-4 transition-all duration-300 shadow-inner group-hover:shadow-lg ${isPremium ? 'bg-slate-800 text-amber-500 group-hover:bg-gradient-to-br group-hover:from-amber-500 group-hover:to-yellow-600 group-hover:text-black' : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 group-hover:bg-gradient-to-br group-hover:from-indigo-500 group-hover:to-purple-600 group-hover:text-white'}`}>
                  <tool.icon size={20} className="md:w-7 md:h-7" />
                </div>
                
                <h3 className="text-sm md:text-lg font-bold text-slate-800 dark:text-slate-100 mb-1 leading-tight">
                  {tool.name}
                </h3>
                <p className="hidden md:block text-slate-500 dark:text-slate-400 text-xs md:text-sm leading-relaxed line-clamp-2 mb-auto opacity-80">
                  {tool.description}
                </p>

                {/* Status Badges */}
                {isPremium ? (
                  <span className="absolute top-3 right-3 md:top-4 md:right-4 bg-gradient-to-r from-amber-400 to-yellow-600 text-black border border-amber-300 text-[9px] md:text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-sm flex items-center gap-1">
                    PRO <Crown size={8} fill="currentColor" />
                  </span>
                ) : (
                  <div className="absolute top-3 right-3 md:top-4 md:right-4 flex flex-col items-end gap-1">
                     <span className={`text-[9px] md:text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm border ${usageCount >= maxFreeUses ? 'bg-red-500 text-white border-red-600' : 'bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 border-indigo-100 dark:border-slate-700'}`}>
                       {usageCount >= maxFreeUses ? 'LOCKED' : `${maxFreeUses - usageCount}/${maxFreeUses} Left`}
                     </span>
                  </div>
                )}
                
                {/* Lock Overlay if limit reached */}
                {isLocked && (
                    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center z-20">
                        <Lock size={24} className="text-white drop-shadow-lg" />
                    </div>
                )}
              </Link>
            );
          })}
        </div>
      </div>

      {/* What's New Modal */}
      {showWhatsNew && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in" onClick={() => setShowWhatsNew(false)}>
           <div 
             className={`w-full max-w-sm bg-slate-900 border rounded-3xl p-6 shadow-2xl animate-slide-up relative overflow-hidden ${isPremium ? 'border-amber-500/30 shadow-amber-900/20' : 'border-slate-700 shadow-black/50'}`}
             onClick={e => e.stopPropagation()}
           >
              {/* Header Gradient */}
              <div className={`absolute top-0 left-0 w-full h-1.5 ${isPremium ? 'bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600' : 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500'}`}></div>

              {/* Close Button */}
              <button 
                onClick={() => setShowWhatsNew(false)} 
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>

              {/* Title */}
              <div className="mb-6">
                 <div className="flex items-center gap-2 mb-1">
                    <Sparkles size={20} className={isPremium ? 'text-amber-400' : 'text-indigo-400'} />
                    <h3 className="text-xl font-bold text-white">What's New</h3>
                 </div>
                 <p className="text-slate-400 text-sm">Discover the latest improvements.</p>
              </div>

              {/* Update Info */}
              <div className="bg-slate-800/50 rounded-xl p-4 mb-6 border border-slate-700/50">
                 <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Version 2.1.0</span>
                    <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400 bg-slate-800 px-2 py-1 rounded-md border border-slate-700">
                       <Calendar size={12} />
                       <span>Oct 27, 2023</span>
                    </div>
                 </div>
                 <div className="space-y-3">
                    {[
                      { title: "Zip Archiver", desc: "Create .zip files locally" },
                      { title: "Barcode Generator", desc: "Create custom barcodes" },
                      { title: "3D Dashboard UI", desc: "Enhanced visual experience" },
                      { title: "Performance Boost", desc: "Faster load times" }
                    ].map((item, i) => (
                       <div key={i} className="flex items-start gap-3">
                          <div className={`mt-1.5 w-1.5 h-1.5 rounded-full shadow-[0_0_8px] ${isPremium ? 'bg-amber-500 shadow-amber-500' : 'bg-indigo-500 shadow-indigo-500'}`}></div>
                          <div>
                             <p className="text-sm font-bold text-slate-200">{item.title}</p>
                             <p className="text-xs text-slate-500">{item.desc}</p>
                          </div>
                       </div>
                    ))}
                 </div>
              </div>

              <button 
                onClick={() => setShowWhatsNew(false)}
                className={`w-full py-3 rounded-xl font-bold text-sm transition-all active:scale-95 ${
                  isPremium 
                    ? 'bg-gradient-to-r from-amber-500 to-yellow-600 text-black hover:shadow-[0_0_20px_rgba(245,158,11,0.3)]' 
                    : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-[0_0_20px_rgba(99,102,241,0.3)]'
                }`}
              >
                 Awesome, Let's Go!
              </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;