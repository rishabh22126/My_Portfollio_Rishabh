
import React from 'react';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from "../constants.ts";


const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 md:px-6 pt-16 md:pt-10 pb-24 md:pb-20 bg-neutral-50/30 dark:bg-[#0a0a0a] transition-colors duration-500">
      {/* Animated Background Blobs */}
      <div className="absolute top-0 -left-10 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-purple-200/50 dark:bg-purple-900/20 rounded-full mix-blend-multiply dark:mix-blend-overlay filter blur-[60px] md:blur-[100px] opacity-40 dark:opacity-30 animate-blob"></div>
      <div className="absolute top-0 -right-10 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-100/50 dark:bg-amber-900/20 rounded-full mix-blend-multiply dark:mix-blend-overlay filter blur-[60px] md:blur-[100px] opacity-40 dark:opacity-30 animate-blob animation-delay-2000"></div>

      {/* Background Large Text - Responsive sizing */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <h1 className="text-[25vw] md:text-[20vw] font-black uppercase whitespace-nowrap opacity-[0.04] dark:opacity-[0.03] leading-none tracking-tighter bg-gradient-to-b from-indigo-500/30 to-transparent dark:from-indigo-500 bg-clip-text text-transparent">
          DEVELOPER
        </h1>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
        {/* Top Meta Info */}
        <div className="w-full flex justify-between items-start mb-10 md:mb-16">
          <div className="flex flex-col gap-1">
            <span className="text-[9px] md:text-[11px] uppercase tracking-[0.3em] md:tracking-[0.4em] text-indigo-600 dark:text-indigo-400 font-black flex items-center gap-2">
              <Sparkles size={10} className="text-indigo-500" /> OPEN FOR WORK
            </span>
            <div className="flex items-center gap-1.5 md:gap-2">
              <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_12px_#10b981]" />
              <span className="text-[9px] md:text-[10px] font-black text-neutral-500 dark:text-neutral-400 uppercase tracking-widest">Active Status</span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
             <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-neutral-400">Main Focus</span>
             <p className="text-[10px] md:text-sm font-black text-neutral-900 dark:text-white uppercase tracking-tighter">
               Android & <span className="gradient-text">Compose</span>
             </p>
          </div>
        </div>

        {/* Central Visual Section */}
        <div className="relative group w-full flex flex-col items-center">
          {/* Main Portrait Frame - Responsive width */}
          <div className="relative w-full max-w-[220px] sm:max-w-[260px] md:max-w-[360px] aspect-[4/5] overflow-hidden rounded-[2.5rem] md:rounded-[3.5rem] p-[2px] bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 shadow-2xl shadow-neutral-300/40 dark:shadow-none transition-all duration-700 group-hover:shadow-indigo-500/20">
            <div className="w-full h-full bg-neutral-100 dark:bg-neutral-900 rounded-[2.4rem] md:rounded-[3.4rem] overflow-hidden">
              <img 
                src="/images/ProfileRK.jpg" 
                alt={PERSONAL_INFO.name}
                className="w-full h-full object-cover grayscale brightness-105 contrast-[1.02] dark:brightness-95 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000 scale-[1.02] group-hover:scale-100"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/10 dark:from-black/60 via-transparent to-transparent opacity-40 group-hover:opacity-10 transition-opacity pointer-events-none" />
          </div>

          {/* IMPACTFUL NAME DISPLAY - Better responsive fonts */}
          <div className="mt-8 md:mt-14 text-center pointer-events-none">
            <div className="flex flex-col items-center">
              <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] font-black uppercase tracking-tighter leading-[0.85] text-neutral-900 dark:text-white transition-all duration-500 group-hover:tracking-tight">
                Rishabh
              </h2>
              <div className="flex items-center gap-3 md:gap-10">
                <span className="h-[2px] md:h-[3px] w-8 md:w-40 bg-gradient-to-r from-transparent to-indigo-500/30 dark:to-indigo-500/60 hidden sm:block"></span>
                <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] font-black uppercase tracking-tighter leading-[0.85] gradient-text italic">
                  Kumar
                </h2>
                <span className="h-[2px] md:h-[3px] w-8 md:w-40 bg-gradient-to-l from-transparent to-purple-500/30 dark:to-purple-500/60 hidden sm:block"></span>
              </div>
            </div>
          </div>

          {/* Scroll Visual - Hidden on small mobile */}
          <div className="absolute top-1/2 -right-8 md:-right-24 translate-y-[-50%] hidden md:flex flex-col items-center gap-6">
             <div className="p-4 md:p-6 rounded-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 text-indigo-600 dark:text-white animate-bounce shadow-2xl shadow-indigo-500/10">
                <ArrowDownRight size={24} />
             </div>
             <p className="text-[10px] md:text-[11px] font-black text-indigo-500/60 dark:text-indigo-400/60 uppercase vertical-text tracking-[0.6em] rotate-180">
               EXPLORE PORTFOLIO
             </p>
          </div>
        </div>

        {/* Dynamic Tagline - Responsive text */}
        <div className="mt-8 md:mt-20 text-center space-y-4 md:space-y-6 max-w-4xl px-2">
           <h3 className="text-xl md:text-4xl lg:text-5xl font-light tracking-tighter text-neutral-500 dark:text-neutral-400 leading-[1.2] md:leading-[1.1]">
             Building <span className="text-neutral-900 dark:text-white font-bold italic">fluid</span> mobile experiences 
             with a core obsession over <span className="text-indigo-600 dark:text-indigo-400 font-medium border-b-2 border-indigo-500/20 dark:border-indigo-500/30">architecture & design</span>.
           </h3>
        </div>
      </div>
      
      {/* Subtle Bottom Glow */}
      <div className="absolute bottom-0 right-0 w-[400px] md:w-[800px] h-[200px] md:h-[400px] bg-indigo-500/[0.04] dark:bg-indigo-500/5 rounded-full blur-[80px] md:blur-[140px] pointer-events-none" />

    </section>
  );

};

export default Hero;
