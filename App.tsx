import React from 'react';
import { useEffect, useState } from 'react';
import Header from './components/Header';
import { useUserStore } from './store/useUserStore';
import Dashboard from './components/Dashboard';
import { DashboardSkeleton } from './components/skeletons/DashboardSkeleton';
import { GithubIcon } from './components/Icons';
import SearchBar from './components/SearchBar';

type Theme = 'light' | 'dark' | 'system';

function App() {
  const [theme, setTheme] = useState<Theme>('light');
  const { status, error } = useUserStore();

  useEffect(() => {
    const root = window.document.documentElement;
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    
    if (theme === 'system') {
      root.classList.remove('light', 'dark');
      root.classList.add(systemTheme);
    } else {
      root.classList.remove('light', 'dark');
      root.classList.add(theme);
    }
  }, [theme]);
  
  const getEffectiveTheme = () => {
    if (theme !== 'system') return theme;
    // Memoize this or put it in a state if it causes performance issues.
    // For now, this is fine as it's only called on render.
    if (typeof window !== 'undefined') {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light'; // Default for SSR
  };

  const renderContent = () => {
    switch (status) {
      case 'loading':
        return <DashboardSkeleton />;
      case 'success':
        return <Dashboard effectiveTheme={getEffectiveTheme()} />;
      case 'error':
        return (
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold text-destructive mb-2">An Error Occurred</h2>
            <p className="text-muted-foreground">{error}</p>
          </div>
        );
      case 'idle':
      default:
        return (
          <div className="flex flex-col items-center justify-center pt-10 text-center">
            <GithubIcon className="w-24 h-24 mb-6 text-muted-foreground/50" />
            <h1 className="text-3xl font-bold tracking-tight">GitHub Analytics Dashboard</h1>
            <p className="text-muted-foreground mt-2 max-w-md mb-8">
              Enter a GitHub username below to generate an analytics dashboard.
            </p>
            <div className="w-full max-w-lg">
              <SearchBar variant="prominent" />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="relative min-h-screen w-full">
      {/* Animated Aurora Background */}
       <div
        className="fixed top-0 left-0 w-full h-full -z-10 transition-all duration-1000 animate-aurora"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 80% 80% at 50% -20%, hsl(var(--primary) / 0.3), transparent), radial-gradient(ellipse 80% 80% at 50% 120%, hsl(var(--destructive) / 0.15), transparent)',
        }}
       ></div>

      <div className="relative flex flex-col min-h-screen bg-background/90">
        <Header theme={theme} setTheme={setTheme} showSearch={status !== 'idle'} />
        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {renderContent()}
        </main>
        <footer className="py-6 text-center text-sm text-muted-foreground">
          Built with React, Tailwind CSS, and the GitHub API.
        </footer>
      </div>
    </div>
  );
}

export default App;