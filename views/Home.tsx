import React from 'react';
import type { View } from '../types';
import { CameraIcon, LeafIcon, LibraryIcon } from '../components/Icons';

interface HomeProps {
  setView: (view: View) => void;
}

const Home: React.FC<HomeProps> = ({ setView }) => {

  const features = [
    {
      view: 'diagnose' as View,
      icon: CameraIcon,
      title: 'Diagnose',
      description: 'Upload a photo of an affected plant to get an instant AI diagnosis and care recommendations.'
    },
    {
      view: 'learn' as View,
      icon: LeafIcon,
      title: 'Learn',
      description: 'Interactively explore how different diseases appear on various crops at different stages of infection.'
    },
    {
      view: 'library' as View,
      icon: LibraryIcon,
      title: 'Library',
      description: 'Browse, review, and manage your personal collection of generated disease visualizations.'
    }
  ];

  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <div className="max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-300 via-yellow-300 to-green-400 mb-4">
          Crop Disease Visualizer
        </h2>
        <p className="text-lg md:text-xl text-gray-300 mb-12">
          Diagnose plant diseases with a photo and visualize symptoms with AI to protect your harvest.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.view}
              onClick={() => setView(feature.view)}
              role="button"
              tabIndex={0}
              onKeyPress={(e) => (e.key === 'Enter' || e.key === ' ') && setView(feature.view)}
              className="bg-gray-800/50 p-6 rounded-xl border border-gray-700/50 shadow-lg hover:bg-gray-700/70 hover:border-green-500/50 transition-all duration-300 transform hover:-translate-y-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900"
            >
              <feature.icon className="w-12 h-12 mx-auto text-green-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;