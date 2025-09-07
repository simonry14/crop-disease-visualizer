import React, { useState, useEffect } from 'react';
import { getAllVisualizationSets } from '../services/cacheService';
import type { LibraryEntry } from '../types';
import ImageModal from '../components/ImageModal';
import { ExpandIcon } from '../components/Icons';

interface LibraryProps {
  onSelect: (key: string) => void;
}

const Library: React.FC<LibraryProps> = ({ onSelect }) => {
  const [entries, setEntries] = useState<LibraryEntry[]>([]);
  const [modalImage, setModalImage] = useState<string | null>(null);

  useEffect(() => {
    const fetchEntries = async () => {
      const sets = await getAllVisualizationSets();
      setEntries(sets);
    };
    fetchEntries();
  }, []);

  return (
    <>
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-green-400">Image Library</h2>
          <p className="text-gray-400 mt-2">
            A collection of all the disease visualizations you've generated.
            <br />
            Hover over an image for options.
          </p>
        </div>

        {entries.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center p-10 bg-gray-800 rounded-xl">
            <p className="text-xl font-semibold text-gray-300">Your Library is Empty</p>
            <p className="text-gray-500 mt-2">
              Go to the "Learn" section to generate your first AI visualization!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {entries.map(entry => (
              <div
                key={entry.key}
                className="group relative bg-gray-800 rounded-xl overflow-hidden shadow-lg transition-transform transform hover:scale-105"
              >
                <img
                  src={entry.pairs[0]?.diseased || ''}
                  alt={`${entry.cropName} with ${entry.diseaseName}`}
                  className="aspect-video w-full object-cover"
                  loading="lazy"
                />
                
                <div 
                    className="absolute inset-0 cursor-pointer"
                    onClick={() => onSelect(entry.key)}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />

                <div className="absolute bottom-0 left-0 p-4 text-white pointer-events-none">
                  <h3 className="font-bold text-lg">{entry.cropName}</h3>
                  <p className="text-sm text-gray-300">{entry.diseaseName}</p>
                  <span className="mt-1 inline-block bg-green-500/30 text-green-200 px-2 py-0.5 text-xs font-semibold rounded-full capitalize">
                    {entry.severity} Stage
                  </span>
                </div>

                <button
                    onClick={() => setModalImage(entry.pairs[0]?.diseased || null)}
                    className="absolute top-2 right-2 p-2 bg-black/50 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity z-10 hover:bg-black/70 focus:outline-none focus:ring-2 focus:ring-green-500"
                    aria-label="Enlarge image"
                >
                    <ExpandIcon className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      <ImageModal imageUrl={modalImage} onClose={() => setModalImage(null)} />
    </>
  );
};

export default Library;
