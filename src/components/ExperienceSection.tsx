
import React from 'react';
import { EXPERIENCES } from '../constants';
import { Briefcase } from 'lucide-react';

const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-20 md:py-24 px-4 md:px-12 bg-white dark:bg-neutral-950 transition-colors duration-500 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-48 md:w-64 h-48 md:h-64 bg-emerald-500/[0.03] dark:bg-emerald-500/5 blur-[80px] md:blur-[100px] rounded-full"></div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="inline-block px-4 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-900/50 text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-400 bg-white dark:bg-emerald-950/20 mb-10 md:mb-12 shadow-sm">
          Professional Journey
        </div>
        
        <div className="space-y-12 md:space-y-16">
          {EXPERIENCES.map((exp, idx) => (
            <div key={idx} className="relative pl-8 md:pl-16 group">
              {/* Animated Gradient Timeline */}
              <div className="absolute top-0 bottom-0 left-[2.5px] md:left-[3px] w-[2px] bg-gradient-to-b from-indigo-500/50 dark:from-indigo-500 via-purple-500 to-transparent group-last:to-transparent" />
              
              {/* Icon / Marker */}
              <div className="absolute top-0 -left-3.5 md:-left-4 w-8 h-8 md:w-10 md:h-10 rounded-full bg-white dark:bg-neutral-900 border-2 border-indigo-500 flex items-center justify-center text-indigo-500 shadow-xl shadow-indigo-500/10 dark:shadow-indigo-500/20 z-10 group-hover:scale-110 transition-transform">
                <Briefcase size={14} className="md:w-[18px] md:h-[18px]" />
              </div>
              
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 md:gap-4 mb-6 md:mb-8">
                <div>
                  <h4 className="text-2xl md:text-4xl font-black text-neutral-900 dark:text-white tracking-tighter mb-1 leading-tight">
                    {exp.role}
                  </h4>
                  <p className="text-base md:text-xl text-indigo-600 dark:text-indigo-400 font-bold italic">
                    {exp.company} <span className="text-neutral-300 dark:text-neutral-700 mx-1 md:mx-2">/</span> {exp.location}
                  </p>
                </div>
                <span className="self-start text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] text-white bg-gradient-to-r from-indigo-500 to-purple-600 px-4 md:px-6 py-2 md:py-2.5 rounded-full shadow-lg shadow-indigo-500/20">
                  {exp.period}
                </span>
              </div>
              
              <ul className="space-y-3 md:space-y-5">
                {exp.details.map((detail, dIdx) => (
                  <li key={dIdx} className="flex items-start gap-3 md:gap-4 text-sm md:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed font-medium">
                    <span className="mt-1.5 md:mt-2 w-1.5 md:w-2 h-1.5 md:h-2 rounded-full bg-indigo-50 dark:bg-indigo-900 shrink-0 border border-indigo-500" />
                    {detail}
                  </li>
                ))}
              </ul>

              {/* Decorative Card Background on Hover */}
              <div className="absolute -inset-x-2 md:-inset-x-4 -inset-y-4 md:-inset-y-6 bg-neutral-50/50 dark:bg-white/5 rounded-2xl md:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity -z-10 shadow-xl shadow-neutral-200/50 dark:shadow-none border border-neutral-100 dark:border-white/5"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
