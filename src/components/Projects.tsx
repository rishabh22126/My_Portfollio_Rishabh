
import React from 'react';
import { Github, ArrowRight, ExternalLink } from 'lucide-react';
import { PROJECTS } from "../constants.ts";


const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 md:py-24 px-4 md:px-12 bg-white dark:bg-[#050505] transition-colors duration-500 relative">
      <div className="absolute top-1/2 left-0 w-[300px] md:w-96 h-[300px] md:h-96 bg-blue-500/[0.03] dark:bg-blue-500/5 blur-[80px] md:blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div className="space-y-4">
            <div className="inline-block px-4 py-1.5 rounded-full border border-rose-200 dark:border-rose-900/50 text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] text-rose-600 dark:text-rose-400 bg-white dark:bg-rose-950/20 shadow-sm">
              Portfolio Highlight
            </div>
            <h3 className="text-5xl md:text-7xl font-black tracking-tighter text-neutral-900 dark:text-white">PROJECTS</h3>
          </div>
          <p className="max-w-xs text-neutral-500 dark:text-neutral-500 text-[10px] md:text-sm font-bold uppercase tracking-widest italic">
            Visualizing ideas into <span className="text-indigo-600 dark:text-indigo-500">interactive</span> mobile products.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {PROJECTS.map((project, idx) => (
            <div key={project.id} className="group flex flex-col space-y-4 md:space-y-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] md:rounded-[2.5rem] bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-white/5 shadow-xl shadow-neutral-200/50 dark:shadow-none group-hover:shadow-2xl group-hover:shadow-indigo-500/10 transition-all duration-500">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Overlay - touch friendly */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/95 to-purple-800/95 opacity-0 group-hover:opacity-100 md:group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center gap-4 md:gap-6 p-6 md:p-8">
                  <p className="text-white text-center text-xs md:text-base font-medium leading-relaxed scale-90 group-hover:scale-100 transition-transform duration-500">
                    {project.description[0]}
                  </p>
                  <div className="flex gap-3 md:gap-4">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-3 md:p-4 rounded-full bg-white text-indigo-600 hover:scale-110 transition-transform shadow-xl">
                        <Github size={20} className="md:w-6 md:h-6" />
                      </a>
                    )}
                    <button className="p-3 md:p-4 rounded-full bg-indigo-500 text-white hover:scale-110 transition-transform shadow-xl">
                      <ExternalLink size={20} className="md:w-6 md:h-6" />
                    </button>
                  </div>
                </div>

                {/* Index Number */}
                <div className="absolute top-4 left-4 md:top-6 md:left-6 w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/30 backdrop-blur-md border border-white/40 flex items-center justify-center text-white font-black text-[10px] md:text-xs">
                  0{idx + 1}
                </div>
              </div>
              
              <div className="flex flex-col space-y-2 md:space-y-3 px-2 md:px-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-xl md:text-2xl font-black tracking-tight text-neutral-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-500 transition-colors">
                    {project.title}
                  </h4>
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-neutral-200 dark:border-neutral-800 flex items-center justify-center group-hover:bg-indigo-600 dark:group-hover:bg-indigo-500 group-hover:border-indigo-600 dark:group-hover:border-indigo-500 group-hover:text-white transition-all duration-300 text-neutral-400 dark:text-neutral-600">
                    <ArrowRight size={16} className="md:w-5 md:h-5" />
                  </div>
                </div>
                <p className="text-neutral-400 dark:text-neutral-500 font-bold text-[10px] md:text-xs uppercase tracking-widest">{project.subtitle}</p>
                <div className="flex flex-wrap gap-1.5 md:gap-2 pt-1">
                  {project.tech.map(t => (
                    <span key={t} className="text-[8px] md:text-[9px] font-black uppercase tracking-wider bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 px-2.5 md:px-3 py-1 md:py-1.5 rounded-full border border-indigo-100 dark:border-indigo-800/50">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
