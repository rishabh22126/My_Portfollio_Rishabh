
import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { ArrowUpRight, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-32 px-6 md:px-12 bg-white dark:bg-[#050505] transition-colors duration-500 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-indigo-500/10 dark:bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto text-center space-y-16 relative z-10">
        <div className="relative overflow-hidden inline-block w-full">
           <h2 className="text-6xl md:text-[12rem] font-black tracking-tighter leading-none select-none text-neutral-100 dark:text-neutral-900 uppercase">
             CONNECT
           </h2>
           <div className="absolute inset-0 flex items-center justify-center">
              <h2 className="text-5xl md:text-8xl font-black tracking-tighter leading-none gradient-text uppercase">
                GET IN TOUCH
              </h2>
           </div>
        </div>
        
        <div className="space-y-8">
          <a 
            href={`mailto:${PERSONAL_INFO.email}`}
            className="text-3xl md:text-6xl font-black text-black dark:text-white hover:text-indigo-500 transition-all inline-flex items-center gap-6 group"
          >
            <span className="border-b-4 border-indigo-500 group-hover:border-purple-500 transition-colors">
              {PERSONAL_INFO.email}
            </span>
            <div className="p-4 rounded-full bg-indigo-500 text-white group-hover:rotate-45 group-hover:scale-110 transition-all duration-500 shadow-xl shadow-indigo-500/20">
              <ArrowUpRight size={32} />
            </div>
          </a>
          <p className="text-neutral-400 dark:text-neutral-500 font-black text-xs uppercase tracking-[0.5em]">Available for worldwide collaboration.</p>
        </div>

        <div className="pt-24 border-t border-neutral-100 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] text-neutral-400 dark:text-neutral-500 font-black uppercase tracking-[0.3em]">
          <div className="flex items-center gap-2">
            © {new Date().getFullYear()} Rishabh Kumar <Heart size={10} className="text-rose-500 fill-rose-500" />
          </div>
          <div className="flex gap-12">
            <a href={`https://${PERSONAL_INFO.github}`} target="_blank" className="hover:text-indigo-500 transition-colors relative group">
              Github
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-indigo-500 group-hover:w-full transition-all"></span>
            </a>
            <a href={`https://${PERSONAL_INFO.linkedin}`} target="_blank" className="hover:text-purple-500 transition-colors relative group">
              Linkedin
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-purple-500 group-hover:w-full transition-all"></span>
            </a>
          </div>
          <div className="flex items-center gap-1">
                 <span className="text-purple-500">Rishabh Patel</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
