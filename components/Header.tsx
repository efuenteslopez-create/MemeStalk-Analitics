
import React, { useState } from 'react';
import ThemeToggle from './ThemeToggle';
import SearchIcon from './icons/SearchIcon';

interface HeaderProps {
  onSearch: (ticker: string) => void;
  currentTicker: string;
}

const Header: React.FC<HeaderProps> = ({ onSearch, currentTicker }) => {
  const [inputValue, setInputValue] = useState(currentTicker);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSearch(inputValue.trim());
    }
  };

  return (
    <header className="bg-light-card dark:bg-dark-card shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-xl sm:text-2xl font-bold text-light-accent dark:text-dark-accent tracking-tight">
              MemeStalk Analytics 🚀
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            <form onSubmit={handleSubmit} className="relative">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value.toUpperCase())}
                placeholder="ej., GME, AMC"
                className="w-32 sm:w-48 bg-light-bg dark:bg-dark-bg border border-gray-300 dark:border-gray-600 rounded-md py-2 pl-3 pr-10 focus:outline-none focus:ring-2 focus:ring-light-accent dark:focus:ring-dark-accent transition"
              />
              <button type="submit" className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-light-accent dark:hover:text-dark-accent">
                <SearchIcon />
              </button>
            </form>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
