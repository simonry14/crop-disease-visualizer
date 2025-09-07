import React, { useState, useEffect } from 'react';
import { getElevenLabsApiKey, saveElevenLabsApiKey } from '../services/apiKeyService';
import Button from './Button';

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ isOpen, onClose }) => {
  const [elevenLabsKey, setElevenLabsKey] = useState('');

  useEffect(() => {
    if (isOpen) {
      setElevenLabsKey(getElevenLabsApiKey() || '');
    }
  }, [isOpen]);

  const handleSave = () => {
    saveElevenLabsApiKey(elevenLabsKey);
    onClose();
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-gray-800 rounded-xl shadow-2xl p-6 w-full max-w-md border border-gray-700"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-2xl font-bold text-green-400 mb-4">API Key Settings</h2>
        <div className="space-y-6">
            <div>
                <h3 className="font-semibold text-lg text-yellow-300">ElevenLabs API Key</h3>
                <p className="text-gray-400 mb-2 text-sm">
                    Optional: Provide your own key for the "Read Aloud" feature. Your key is saved securely in your browser's local storage.
                </p>
                <label htmlFor="elevenlabs-key-input" className="sr-only">
                    ElevenLabs API Key
                </label>
                <input
                    id="elevenlabs-key-input"
                    type="password"
                    value={elevenLabsKey}
                    onChange={(e) => setElevenLabsKey(e.target.value)}
                    className="w-full bg-gray-700 border-gray-600 rounded-md p-2 focus:ring-green-500 focus:border-green-500 text-white"
                    placeholder="Enter your ElevenLabs API key"
                />
            </div>
        </div>
        <div className="mt-8 flex justify-end gap-4">
          <Button onClick={onClose} variant="secondary">
            Cancel
          </Button>
          <Button onClick={handleSave}>
            Save Key
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ApiKeyModal;