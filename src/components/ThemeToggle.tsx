
import React from 'react';
import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ isDark, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className="fixed top-4 md:top-6 right-4 md:right-6 z-[110] p-3.5 md:p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-indigo-500/30 text-neutral-800 dark:text-white shadow-xl hover:scale-110 active:scale-95 transition-all duration-300 backdrop-blur-md group overflow-hidden"
      aria-label="Toggle Theme"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      {isDark ? (
        <Sun size={18} className="relative z-10 text-amber-400 animate-[spin_8s_linear_infinite] md:w-5 md:h-5" />
      ) : (
        <Moon size={18} className="relative z-10 text-indigo-500 fill-indigo-500/20 md:w-5 md:h-5" />
      )}
    </button>
  );
};

export default ThemeToggle;
