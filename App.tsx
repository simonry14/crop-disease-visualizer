import React, { useState } from 'react';
import Home from './views/Home';
import Diagnose from './views/Diagnose';
import Learn from './views/Learn';
import Library from './views/Library';
import Header from './components/Header';
import ApiKeyModal from './components/ApiKeyModal';
import type { View } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [learnInitialState, setLearnInitialState] = useState<string | null>(null);
  const [isApiModalOpen, setIsApiModalOpen] = useState(false);

  const handleNavigateToLearn = (key: string) => {
    setLearnInitialState(key);
    setView('learn');
  };
  
  const handleHomeClick = () => {
    setLearnInitialState(null);
    setView('home');
  }

  const renderView = () => {
    switch (view) {
      case 'diagnose':
        return <Diagnose />;
      case 'learn':
        return <Learn initialState={learnInitialState} />;
      case 'library':
        return <Library onSelect={handleNavigateToLearn} />;
      case 'home':
      default:
        return <Home setView={setView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col">
      <Header 
        onHomeClick={handleHomeClick} 
        showHomeButton={view !== 'home'} 
        onSettingsClick={() => setIsApiModalOpen(true)}
      />
      <main className="flex-grow container mx-auto p-4 md:p-6 lg:p-8">
        {renderView()}
      </main>
      <footer className="text-center p-4 text-gray-500 text-sm">
        <p>Powered by Google Gemini</p>
      </footer>
      <ApiKeyModal isOpen={isApiModalOpen} onClose={() => setIsApiModalOpen(false)} />
    </div>
  );
};

export default App;
