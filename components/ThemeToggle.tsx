import React from 'react';
import { SunIcon, MoonIcon, LaptopIcon } from './Icons';

type Theme = 'light' | 'dark' | 'system';

interface ThemeToggleProps {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, setTheme }) => {
  const handleToggle = () => {
    if (theme === 'light') setTheme('dark');
    else if (theme === 'dark') setTheme('system');
    else setTheme('light');
  };

  return (
    <button
      onClick={handleToggle}
      aria-label="Toggle theme"
      className="inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-10 w-10"
    >
      {theme === 'light' && <SunIcon className="h-6 w-6" />}
      {theme === 'dark' && <MoonIcon className="h-6 w-6" />}
      {theme === 'system' && <LaptopIcon className="h-6 w-6" />}
    </button>
  );
};

export default ThemeToggle;