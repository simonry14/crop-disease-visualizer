import React, { useState, useCallback } from 'react';
import FileUpload from '../components/FileUpload';
import Button from '../components/Button';
import Spinner from '../components/Spinner';
import { diagnoseCrop } from '../services/geminiService';
import type { DiagnosisResult } from '../types';
import { SpeakerIcon, DownloadIcon, ShoppingCartIcon } from '../components/Icons';
import { useTTS } from '../hooks/useTTS';
import ImageModal from '../components/ImageModal';


const fileToDataUrl = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = (error) => reject(error);
    });
};

const Diagnose: React.FC = () => {
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [result, setResult] = useState<DiagnosisResult | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [showHealthy, setShowHealthy] = useState(false);
    const { speak, isSpeaking } = useTTS();
    const [modalImage, setModalImage] = useState<string | null>(null);

    const handleFileSelect = useCallback(async (file: File) => {
        setResult(null);
        setError(null);
        setShowHealthy(false);
        setImageFile(file);
        const url = await fileToDataUrl(file);
        setImageUrl(url);
    }, []);

    const handleDiagnose = async () => {
        if (!imageUrl) return;
        setIsLoading(true);
        setError(null);
        setResult(null);
        try {
            const diagnosis = await diagnoseCrop(imageUrl);
            setResult(diagnosis);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const textToSpeak = result ? `Diagnosis: ${result.cropName} with ${result.diseaseName}. ${result.explanation}. Prevention tips: ${result.preventionTips}` : '';
    const currentImage = showHealthy && result ? result.healthyImage : imageUrl;

    return (
        <>
            <div className="space-y-6">
                <h2 className="text-3xl font-bold text-center text-green-400">Diagnose My Crop</h2>
                
                {!imageUrl && <FileUpload onFileSelect={handleFileSelect} disabled={isLoading} />}

                {imageUrl && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Left Column: Image and Actions */}
                        <div className="space-y-4">
                            <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-gray-800 shadow-lg group">
                                <button onClick={() => setModalImage(currentImage)} className="w-full h-full block">
                                    <img 
                                        src={currentImage!} 
                                        alt={showHealthy ? 'AI generated healthy version' : 'Uploaded crop'} 
                                        className="w-full h-full object-contain" 
                                    />
                                </button>
                                {result && (
                                    <div className="absolute top-2 left-2 bg-black/50 text-white px-3 py-1 rounded-full text-sm font-semibold">
                                        {showHealthy ? "AI Healthy Version" : "Your Original Image"}
                                    </div>
                                )}
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4">
                            {result && (
                                    <Button onClick={() => setShowHealthy(s => !s)} variant="secondary" className="w-full">
                                        {showHealthy ? 'Show Original' : 'Show Healthy Version'}
                                    </Button>
                                )}
                                <Button onClick={handleDiagnose} isLoading={isLoading} disabled={!imageUrl || isLoading} className="w-full">
                                    {result ? 'Diagnose Again' : 'Diagnose'}
                                </Button>
                            </div>
                        </div>

                        {/* Right Column: Results */}
                        <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
                            <h3 className="text-2xl font-bold mb-4 text-yellow-300">Analysis</h3>
                            {isLoading && (
                                <div className="flex flex-col items-center justify-center h-full">
                                    <Spinner size="lg" />
                                    <p className="mt-4 text-gray-400">AI is analyzing your crop...</p>
                                </div>
                            )}
                            {error && (
                                <div className="text-red-400 bg-red-900/50 p-4 rounded-lg">
                                    <p className="font-bold">Error</p>
                                    <p>{error}</p>
                                </div>
                            )}
                            {result && !isLoading && (
                                <div className="space-y-4 text-gray-200">
                                    <div>
                                        <h4 className="font-semibold text-green-400">Crop</h4>
                                        <p>{result.cropName}</p>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-green-400">Disease</h4>
                                        <p>{result.diseaseName}</p>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-green-400">Explanation</h4>
                                        <p>{result.explanation}</p>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-green-400">Prevention Tips</h4>
                                        <ul className="list-disc list-inside space-y-1">
                                            {result.preventionTips.split(/-\s|\*\s/g).filter(tip => tip.trim()).map((tip, i) => <li key={i}>{tip.trim()}</li>)}
                                        </ul>
                                    </div>

                                    {result.shoppingLinks && result.shoppingLinks.length > 0 && (
                                        <div>
                                            <h4 className="font-semibold text-green-400">Recommended Products</h4>
                                            <div className="flex flex-col gap-2 mt-2">
                                                {result.shoppingLinks.map((link, i) => (
                                                    <a 
                                                        key={i} 
                                                        href={link.searchUrl} 
                                                        target="_blank" 
                                                        rel="noopener noreferrer"
                                                        className="flex items-center gap-3 bg-gray-700/50 p-3 rounded-lg hover:bg-gray-700 transition-colors"
                                                    >
                                                        <ShoppingCartIcon className="w-6 h-6 text-yellow-300 flex-shrink-0" />
                                                        <span className="text-gray-200 hover:underline">Find &quot;{link.productName}&quot; online</span>
                                                    </a>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    <div className="pt-4 flex gap-4">
                                        <Button onClick={() => speak(textToSpeak)} variant='secondary' Icon={SpeakerIcon}>
                                            {isSpeaking ? 'Stop' : 'Read Aloud'}
                                        </Button>
                                        <Button disabled variant='secondary' Icon={DownloadIcon}>Download Report</Button>
                                    </div>
                                </div>
                            )}
                            {!result && !isLoading && !error && (
                                <div className="flex items-center justify-center h-full text-gray-500">
                                    <p>Upload an image and click "Diagnose" to see the AI analysis here.</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
            <ImageModal imageUrl={modalImage} onClose={() => setModalImage(null)} />
        </>
    );
};

export default Diagnose;
