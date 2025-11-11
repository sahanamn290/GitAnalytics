import React from 'react';
import SearchBar from './SearchBar';
import ThemeToggle from './ThemeToggle';
import { GithubIcon } from './Icons';

type Theme = 'light' | 'dark' | 'system';

interface HeaderProps {
    theme: Theme;
    setTheme: (theme: Theme) => void;
    showSearch: boolean;
}

const Header: React.FC<HeaderProps> = ({ theme, setTheme, showSearch }) => {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/60 backdrop-blur-xl">
            <div className="container flex h-16 max-w-screen-2xl items-center justify-between mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mr-4 flex items-center">
                    <GithubIcon className="h-7 w-7 mr-2" />
                    <span className="font-bold text-lg hidden sm:inline-block">GitHub Analytics</span>
                </div>
                <div className="flex items-center justify-end space-x-2">
                    {showSearch && (
                        <div className="w-full flex-1 md:w-auto md:flex-none max-w-sm">
                            <SearchBar variant="default" />
                        </div>
                    )}
                    <ThemeToggle theme={theme} setTheme={setTheme} />
                </div>
            </div>
        </header>
    );
};

export default Header;