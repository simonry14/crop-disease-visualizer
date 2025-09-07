
import React, { useRef } from 'react';
import { CameraIcon, UploadIcon } from './Icons';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, disabled }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
    event.target.value = ''; // Reset input
  };

  return (
    <div className="w-full p-6 border-2 border-dashed border-gray-600 rounded-xl bg-gray-800 text-center">
      <div className="flex flex-col md:flex-row justify-center items-center gap-4">
        <input
          type="file"
          accept="image/*"
          capture="environment"
          ref={cameraInputRef}
          onChange={handleFileChange}
          className="hidden"
          disabled={disabled}
        />
        <button
          onClick={() => cameraInputRef.current?.click()}
          disabled={disabled}
          className="flex-1 w-full md:w-auto flex flex-col items-center justify-center gap-2 px-6 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-800 disabled:cursor-not-allowed"
        >
          <CameraIcon className="w-8 h-8" />
          <span className="font-semibold">Take Photo</span>
        </button>

        <span className="text-gray-400 font-bold">OR</span>

        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          disabled={disabled}
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={disabled}
          className="flex-1 w-full md:w-auto flex flex-col items-center justify-center gap-2 px-6 py-4 bg-gray-700 text-gray-200 rounded-lg hover:bg-gray-600 transition-colors disabled:bg-gray-800 disabled:cursor-not-allowed"
        >
          <UploadIcon className="w-8 h-8" />
          <span className="font-semibold">Upload Image</span>
        </button>
      </div>
       <p className="mt-4 text-sm text-gray-400">Capture or upload an image of the affected crop.</p>
    </div>
  );
};

export default FileUpload;
