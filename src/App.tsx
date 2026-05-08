
import React, { useEffect, useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import ExperienceSection from './components/ExperienceSection';
import EducationSection from './components/EducationSection';
import FloatingDock from './components/FloatingDock';
import Footer from './components/Footer';
import ThemeToggle from './components/ThemeToggle';


function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Sync theme state with document class for Tailwind dark mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.05,
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    document.querySelectorAll('.reveal').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-white dark:bg-[#0a0a0a] text-black dark:text-white selection:bg-black dark:selection:bg-white selection:text-white dark:selection:text-black transition-colors duration-500">
      <style>{`
        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: all 1s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .reveal-visible {
          opacity: 1;
          transform: translateY(0);
        }
        .vertical-text {
          writing-mode: vertical-rl;
        }
      `}</style>

      {/* Subtle Grain Overlay - Moved to lower z-index to avoid obscuring interactive elements */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02] dark:opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-[5]"></div>

      <ThemeToggle isDark={isDarkMode} onToggle={() => setIsDarkMode(!isDarkMode)} />
      <FloatingDock />
      
      <main className="relative overflow-hidden z-10">
        <section className="reveal">
          <Hero />
        </section>
        
        <section className="reveal">
          <About />
        </section>
        
        <section className="reveal" id="education">
          <EducationSection />
        </section>
        
        <section className="reveal">
          <Projects />
        </section>
        
        <section className="reveal">
          <ExperienceSection />
        </section>
      </main>

      <section className="reveal z-10">
        <Footer />
      </section>
    </div>
  );
}

export default App;
