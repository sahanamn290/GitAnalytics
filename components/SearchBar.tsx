import React from 'react';
import { useState } from 'react';
import { useUserStore } from '../store/useUserStore';
import { SearchIcon } from './Icons';

interface SearchBarProps {
  variant?: 'default' | 'prominent';
}

const SearchBar: React.FC<SearchBarProps> = ({ variant = 'default' }) => {
  const [username, setUsername] = useState('');
  const fetchUserData = useUserStore((state) => state.fetchUserData);
  const status = useUserStore((state) => state.status);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      fetchUserData(username.trim());
    }
  };
  
  const isProminent = variant === 'prominent';

  const iconClasses = `absolute top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground ${isProminent ? 'left-5' : 'left-3'}`;
  const inputClasses = `
    flex w-full rounded-full border border-input bg-background/50 py-2 shadow-sm transition-colors 
    file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground 
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 
    disabled:cursor-not-allowed disabled:opacity-50
    ${isProminent ? 'h-14 pl-12 pr-5 text-base' : 'h-10 pl-10 pr-3 text-sm'}
  `;

  return (
    <form onSubmit={handleSubmit} className="relative w-full">
      <SearchIcon className={iconClasses} />
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter GitHub username..."
        disabled={status === 'loading'}
        className={inputClasses}
      />
    </form>
  );
};

export default SearchBar;