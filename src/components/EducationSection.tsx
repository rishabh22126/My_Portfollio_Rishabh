
import React from 'react';
import { EDUCATION } from "../constants.ts";

import { GraduationCap, MapPin, Calendar, Award } from 'lucide-react';

const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-20 md:py-32 px-4 md:px-12 bg-neutral-50/50 dark:bg-[#050505] transition-colors duration-500 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[800px] h-[300px] md:h-[800px] bg-purple-500/[0.03] dark:bg-purple-500/5 blur-[80px] md:blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-8 mb-12 md:20">
          <div className="space-y-4 md:space-y-6">
            <div className="inline-block px-4 md:px-5 py-1.5 md:py-2 rounded-full border border-purple-200 dark:border-purple-900/50 text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-purple-600 dark:text-purple-400 bg-white dark:bg-purple-950/20 shadow-sm">
              03 // ACADEMIC JOURNEY
            </div>
            <h3 className="text-5xl md:text-8xl font-black tracking-tighter text-neutral-900 dark:text-white leading-[0.9]">EDUCATION</h3>
          </div>
          <p className="max-w-xs text-neutral-500 dark:text-neutral-500 text-[10px] md:text-sm font-black uppercase tracking-widest italic leading-relaxed md:border-r-4 border-purple-500 md:pr-8 md:text-right">
            Building the <span className="text-purple-600">foundation</span> for technical excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:gap-10">
          {EDUCATION.map((edu, idx) => (
            <div 
              key={idx} 
              className="group relative p-6 md:p-14 rounded-[2rem] md:rounded-[4rem] bg-white dark:bg-neutral-900/20 border border-neutral-200 dark:border-white/5 hover:border-purple-500/50 transition-all duration-500 shadow-xl md:shadow-2xl shadow-neutral-200/60 dark:shadow-none"
            >
              {/* Corner Badge - Scaled for mobile */}
              <div className="absolute top-2 right-2 md:-top-4 md:-right-4 w-12 h-12 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 text-white flex items-center justify-center shadow-xl rotate-12 group-hover:rotate-0 transition-transform">
                <Award size={20} className="md:w-8 md:h-8" />
              </div>

              <div className="flex flex-col gap-6 md:gap-8 relative z-10">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 md:gap-6 pr-10 md:pr-0">
                  <div className="space-y-2 md:space-y-3">
                    <div className="flex items-center gap-3 md:gap-4 text-purple-600 dark:text-purple-500">
                      <GraduationCap size={28} strokeWidth={2.5} className="md:w-9 md:h-9" />
                      <h4 className="text-xl md:text-5xl font-black text-neutral-900 dark:text-white tracking-tighter">
                        {edu.degree}
                      </h4>
                    </div>
                    <p className="text-base md:text-3xl font-bold gradient-text italic tracking-tight">
                      {edu.field}
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap lg:flex-col gap-2 md:gap-2">
                    <div className="flex items-center gap-1.5 text-neutral-400 dark:text-neutral-500 text-[9px] md:text-[11px] font-black uppercase tracking-widest bg-neutral-50 dark:bg-white/5 px-3 md:px-4 py-1.5 md:py-2 rounded-full">
                      <Calendar size={12} className="text-purple-500 md:w-3.5 md:h-3.5" />
                      {edu.period}
                    </div>
                    <div className="flex items-center gap-1.5 text-neutral-400 dark:text-neutral-500 text-[9px] md:text-[11px] font-black uppercase tracking-widest bg-neutral-50 dark:bg-white/5 px-3 md:px-4 py-1.5 md:py-2 rounded-full">
                      <MapPin size={12} className="text-indigo-500 md:w-3.5 md:h-3.5" />
                      {edu.location}
                    </div>
                  </div>
                </div>

                <div className="h-[1px] w-full bg-neutral-100 dark:bg-white/5"></div>

                <div>
                  <p className="text-base md:text-xl font-black text-neutral-800 dark:text-neutral-100 mb-4 md:mb-6 uppercase tracking-tighter">
                    {edu.institution}
                  </p>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">
                    {edu.details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-3 md:gap-4 text-neutral-600 dark:text-neutral-400 text-sm md:text-base font-medium leading-relaxed group/item">
                        <span className="mt-1.5 md:mt-2 w-1.5 md:w-2 h-1.5 md:h-2 rounded-full bg-purple-500 group-hover/item:scale-125 transition-transform shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
