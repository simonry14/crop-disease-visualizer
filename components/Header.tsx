
import React from 'react';
import { LeafIcon, CogIcon } from './Icons';

interface HeaderProps {
  onHomeClick: () => void;
  showHomeButton: boolean;
  onSettingsClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onHomeClick, showHomeButton, onSettingsClick }) => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm border-b border-green-500/20 shadow-lg sticky top-0 z-10">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <LeafIcon className="w-8 h-8 text-green-400" />
          <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Crop Disease Visualizer
          </h1>
        </div>
        <div className="flex items-center gap-4">
          {showHomeButton && (
            <button
              onClick={onHomeClick}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50"
            >
              Home
            </button>
          )}
          <button
            onClick={onSettingsClick}
            className="p-2 text-gray-300 hover:text-white hover:bg-gray-700 rounded-full transition-colors"
            aria-label="Settings"
          >
            <CogIcon className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;