
import React from 'react';
import { Home, User, Briefcase, Code, Github, Linkedin, Mail, Zap, GraduationCap, FileText, Download } from 'lucide-react';

const FloatingDock: React.FC = () => {
  const navItems = [
    { icon: <Home size={18} />, label: "Home", href: "home", color: "text-blue-500" },
    { icon: <User size={18} />, label: "About", href: "about", color: "text-indigo-500" },
    { icon: <Zap size={18} />, label: "Skills", href: "skills", color: "text-amber-500" },
    { icon: <GraduationCap size={18} />, label: "Edu", href: "education", color: "text-purple-500" },
    { icon: <Code size={18} />, label: "Proj", href: "projects", color: "text-rose-500" },
    { icon: <Briefcase size={18} />, label: "Exp", href: "experience", color: "text-emerald-500" },
  ];

  const resumeActions = [
    { 
      icon: <FileText size={18} />, 
      label: "Open Resume", 
      href: "/pdf/Rishabh-Resume.pdf",// Placeholder - User should replace with actual path
      action: "open",
      color: "text-orange-500" 
    },
    { 
      icon: <Download size={18} />, 
      label: "Download", 
      href: "/pdf/Rishabh-Resume.pdf", // Placeholder - User should replace with actual path
      action: "download",
      color: "text-cyan-500" 
    },
  ];

  const socialItems = [
    { icon: <Github size={18} />, href: "https://github.com/rishabh22126", color: "text-neutral-800 dark:text-neutral-200" },
    { icon: <Linkedin size={18} />, href: "https://linkedin.com/in/rishabhkumar9", color: "text-blue-600" },
    { icon: <Mail size={18} />, href: "mailto:rishabhkumar620546@gmail.com", color: "text-red-500" },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="fixed bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-[100] w-max max-w-[95vw]">
      <nav className="flex items-center gap-0.5 md:gap-1 px-2.5 md:px-3 py-1.5 md:py-2 rounded-full bg-white/95 dark:bg-neutral-900/95 backdrop-blur-2xl border border-neutral-200 dark:border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-x-auto no-scrollbar">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={`#${item.href}`}
            onClick={(e) => scrollToSection(e, item.href)}
            className={`p-2.5 md:p-3 rounded-full ${item.color} hover:bg-neutral-100 dark:hover:bg-white/10 transition-all duration-300 group relative shrink-0`}
          >
            {item.icon}
            <span className="absolute -top-10 md:-top-12 left-1/2 -translate-x-1/2 px-2 py-1 md:py-1.5 rounded-lg bg-black dark:bg-white text-[9px] md:text-[10px] text-white dark:text-black font-bold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-xl">
              {item.label}
            </span>
          </a>
        ))}
        
        <div className="w-[1px] h-5 md:h-6 bg-neutral-200 dark:bg-white/10 mx-1 md:mx-2 shrink-0" />
        
        {resumeActions.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            download={item.action === 'download'}
            className={`p-2.5 md:p-3 rounded-full ${item.color} hover:bg-neutral-100 dark:hover:bg-white/10 transition-all duration-300 group relative shrink-0`}
          >
            {item.icon}
            <span className="absolute -top-10 md:-top-12 left-1/2 -translate-x-1/2 px-2 py-1 md:py-1.5 rounded-lg bg-black dark:bg-white text-[9px] md:text-[10px] text-white dark:text-black font-bold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-xl">
              {item.label}
            </span>
          </a>
        ))}

        <div className="w-[1px] h-5 md:h-6 bg-neutral-200 dark:bg-white/10 mx-1 md:mx-2 shrink-0" />
        
        {socialItems.map((item, idx) => (
          <a
            key={idx}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`p-2.5 md:p-3 rounded-full ${item.color} hover:bg-neutral-100 dark:hover:bg-white/10 transition-all duration-300 shrink-0`}
          >
            {item.icon}
          </a>
        ))}
      </nav>
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default FloatingDock;
