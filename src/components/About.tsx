
import React from 'react';
import { PERSONAL_INFO } from '../constants';

const skillLogos: Record<string, string> = {
  "Kotlin": "kotlin",
  "Python": "python",
  "Java": "openjdk",
  "Jetpack Compose": "android",
  "Room Database": "sqlite",
  "MVVM": "dependencycheck",
  "Flows": "reactiveui",
  "Coroutines": "kotlin",
  "Android Studio": "androidstudio",
  "Git": "git",
  "Firebase": "firebase",
  "VS Code": "visualstudiocode",
  "IntelliJ IDEA": "intellijidea",
  "ML Kit": "google",
  "UI/UX Design": "figma",
  "Compose Documentation": "gitbook"
};

const skillColors: Record<string, string> = {
  "Language": "from-blue-500 to-cyan-500",
  "Android": "from-green-500 to-emerald-500",
  "Backend": "from-orange-500 to-red-500",
  "Storage": "from-indigo-500 to-blue-500",
  "Architecture": "from-purple-500 to-pink-500",
  "Version Control": "from-slate-500 to-slate-700",
  "IDE": "from-teal-500 to-emerald-500",
  "AI/ML": "from-violet-500 to-indigo-500",
  "Design": "from-pink-500 to-rose-500",
  "Async": "from-cyan-500 to-blue-500",
};

const About: React.FC = () => {
  const skills = [
    { name: "Kotlin", category: "Language" },
    { name: "Python", category: "Language" },
    { name: "Java", category: "Language" },
    { name: "Jetpack Compose", category: "Android" },
    { name: "Firebase", category: "Backend" },
    { name: "Room Database", category: "Storage" },
    { name: "MVVM", category: "Architecture" },
    { name: "Git", category: "Version Control" },
    { name: "Android Studio", category: "IDE" },
    { name: "ML Kit", category: "AI/ML" },
    { name: "UI/UX Design", category: "Design" },
    { name: "Coroutines", category: "Async" },
  ];

  return (
    <>
      <section id="about" className="py-20 md:py-32 px-4 md:px-12 bg-neutral-100/40 dark:bg-neutral-950 transition-colors duration-500 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-indigo-500/[0.03] dark:bg-indigo-500/5 blur-[80px] md:blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-5xl mx-auto space-y-8 md:space-y-12 relative z-10">
          <div className="space-y-4 md:space-y-6">
            <div className="inline-block px-4 md:px-5 py-1.5 md:py-2 rounded-full border border-indigo-200 dark:border-indigo-900/50 text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-indigo-600 dark:text-indigo-400 bg-white dark:bg-indigo-950/20 shadow-sm">
              01 // BIOGRAPHY
            </div>
            <h3 className="text-4xl sm:text-6xl md:text-8xl font-black leading-[1] md:leading-[0.9] tracking-tighter text-neutral-900 dark:text-white">
              BUILDING <span className="gradient-text italic font-medium">BEYOND</span><br className="hidden sm:block"/>THE SCREEN.
            </h3>
          </div>
          
          <div className="space-y-8 md:space-y-12 max-w-4xl">
            <p className="text-lg md:text-3xl lg:text-4xl text-neutral-600 dark:text-neutral-400 font-light leading-relaxed md:leading-tight tracking-tight">
              {PERSONAL_INFO.summary}
            </p>
            
            <div className="pt-10 md:pt-16 border-t border-neutral-200 dark:border-white/5">
              <div className="group inline-block">
                <p className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.3em] text-pink-500 dark:text-pink-400 mb-2 md:mb-4 font-black">Specialization</p>
                <p className="text-xl md:text-4xl text-neutral-900 dark:text-white font-black italic tracking-tighter">Native Android Architecture</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="py-20 md:py-32 px-4 md:px-12 bg-white dark:bg-[#080808] transition-colors duration-500">
        <div className="max-w-7xl mx-auto space-y-16 md:space-y-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-10">
            <div className="space-y-4 md:space-y-6">
              <div className="inline-block px-4 md:px-5 py-1.5 md:py-2 rounded-full border border-purple-200 dark:border-purple-900/50 text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-purple-600 dark:text-purple-400 bg-white dark:bg-purple-950/20 shadow-sm">
                02 // TECH STACK
              </div>
              <h3 className="text-5xl md:text-9xl font-black tracking-tighter leading-none text-neutral-900 dark:text-white">
                THE<br/><span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent opacity-10 dark:opacity-30">TOOLKIT</span>
              </h3>
            </div>
            <div className="max-w-sm">
              <p className="text-neutral-500 dark:text-neutral-500 text-[10px] md:text-sm font-black uppercase tracking-widest leading-relaxed border-l-[2px] md:border-l-[3px] border-indigo-500 pl-4 md:pl-8">
                Mastering the Android ecosystem to deliver fluid, high-fidelity applications with robust performance.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
            {skills.map((skill, idx) => (
              <div 
                key={idx} 
                className="group relative aspect-square flex flex-col items-center justify-center gap-3 md:gap-6 p-4 md:p-6 rounded-[1.5rem] md:rounded-[3rem] bg-neutral-50/50 dark:bg-neutral-900/10 border border-neutral-200 dark:border-white/5 hover:bg-white dark:hover:bg-white hover:border-indigo-500 transition-all duration-500 ease-in-out cursor-default overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-indigo-500/10"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${skillColors[skill.category]} opacity-0 group-hover:opacity-10 dark:group-hover:opacity-100 transition-opacity`}></div>
                
                <div className="relative z-10 w-10 h-10 md:w-14 md:h-14 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110">
                  <img 
                    src={`https://cdn.simpleicons.org/${skillLogos[skill.name] || 'android'}/4f46e5`} 
                    alt={skill.name}
                    className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition-all"
                  />
                </div>
                
                <div className="relative z-10 text-center space-y-0.5 md:space-y-1">
                  <p className="text-neutral-900 dark:text-white text-[9px] md:text-[11px] font-black uppercase tracking-widest group-hover:text-neutral-900 transition-colors">
                    {skill.name}
                  </p>
                  <p className="text-indigo-600 dark:text-indigo-400 text-[8px] md:text-[9px] uppercase tracking-widest font-black transition-colors">
                    {skill.category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
