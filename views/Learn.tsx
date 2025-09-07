import React, { useState, useEffect, useCallback } from 'react';
import { CROPS } from '../constants';
import type { Crop, Disease, Severity, VisualizationPair } from '../types';
import { visualizeDisease, generateHealthyCropImage, getDiseaseInfo } from '../services/geminiService';
import { saveVisualizationSet, getVisualizationSet } from '../services/cacheService';
import Spinner from '../components/Spinner';
import Button from '../components/Button';
import { SpeakerIcon, MagicWandIcon, GridIcon } from '../components/Icons';
import { useTTS } from '../hooks/useTTS';
import ImageModal from '../components/ImageModal';

interface LearnProps {
    initialState?: string | null;
}

const imageDataCache = new Map<string, string>();

const imagePathToDataUrl = async (url: string): Promise<string> => {
    if (imageDataCache.has(url)) {
        return imageDataCache.get(url)!;
    }
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Network response was not ok for image: ${url}`);
        const originalBlob = await response.blob();
        
        const blobToConvert = (originalBlob.type && originalBlob.type !== 'application/octet-stream')
            ? originalBlob
            : new Blob([originalBlob], { type: 'image/jpeg' });

        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => {
                const dataUrl = reader.result as string;
                imageDataCache.set(url, dataUrl);
                resolve(dataUrl);
            };
            reader.onerror = reject;
            reader.readAsDataURL(blobToConvert);
        });
    } catch (error) {
        console.error("Error fetching or converting image:", error);
        throw error;
    }
};

const Learn: React.FC<LearnProps> = ({ initialState = null }) => {
    type Mode = 'library' | 'custom';
    const [mode, setMode] = useState<Mode>('library');

    // Library Mode State
    const [selectedCrop, setSelectedCrop] = useState<Crop | null>(null);
    const [selectedDisease, setSelectedDisease] = useState<Disease | null>(null);
    const [customDiseaseInput, setCustomDiseaseInput] = useState('');
    
    // Custom Mode State
    const [customCrop, setCustomCrop] = useState('');
    const [customDisease, setCustomDisease] = useState('');
    const [customDiseaseInfo, setCustomDiseaseInfo] = useState<Disease | null>(null);
    const [customHealthyImages, setCustomHealthyImages] = useState<string[]>([]);

    // Shared State
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [severity, setSeverity] = useState<Severity>('severe');
    const [visualizationPairs, setVisualizationPairs] = useState<VisualizationPair[]>([]);
    const [modalImage, setModalImage] = useState<string | null>(null);
    const { speak, isSpeaking } = useTTS();

    const resetAllState = (newMode: Mode) => {
        setMode(newMode);
        setSelectedCrop(null);
        setSelectedDisease(null);
        setCustomDiseaseInput('');
        setCustomCrop('');
        setCustomDisease('');
        setCustomDiseaseInfo(null);
        setCustomHealthyImages([]);
        setVisualizationPairs([]);
        setError(null);
        setIsLoading(false);
    };

    const handleGenerateCustom = async () => {
        if (!customCrop || !customDisease) {
            setError("Please enter both a crop and a disease name.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setCustomHealthyImages([]);
        setVisualizationPairs([]);
        setCustomDiseaseInfo(null);

        try {
            const [info, healthyFull, healthyCloseup] = await Promise.all([
                getDiseaseInfo(customCrop, customDisease),
                generateHealthyCropImage(customCrop, 'full plant'),
                generateHealthyCropImage(customCrop, 'close-up')
            ]);
            
            setCustomDiseaseInfo({
                id: `custom-${customDisease.toLowerCase().replace(/\s+/g, '_')}`,
                name: customDisease.charAt(0).toUpperCase() + customDisease.slice(1),
                description: info.description,
                prevention: info.prevention,
            });
            setCustomHealthyImages([healthyFull, healthyCloseup]);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred during custom generation.');
            setIsLoading(false);
        }
    };
    
    const handleVisualizeCustomDiseaseOnLibraryCrop = async () => {
        if (!selectedCrop || !customDiseaseInput) {
            setError("Please select a crop and enter a disease name.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setVisualizationPairs([]);
        setSelectedDisease(null);

        try {
            const info = await getDiseaseInfo(selectedCrop.name, customDiseaseInput);
            const newDisease: Disease = {
                id: `custom-lib-${customDiseaseInput.toLowerCase().replace(/\s+/g, '_')}`,
                name: customDiseaseInput.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
                description: info.description,
                prevention: info.prevention,
            };
            setSelectedDisease(newDisease);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred while fetching disease info.');
            setIsLoading(false);
        }
    };
    
    useEffect(() => {
        if (initialState) {
            const loadFromLibrary = async () => {
                setIsLoading(true);
                setError(null);
                resetAllState('library');
                try {
                    const entry = await getVisualizationSet(initialState);
                    if (entry) {
                        const crop = CROPS.find(c => c.id === entry.cropId);
                        if (crop) {
                            const loadedDisease: Disease = {
                                id: entry.diseaseId,
                                name: entry.diseaseName,
                                description: entry.diseaseDescription,
                                prevention: entry.diseasePrevention,
                            };
                            setSelectedCrop(crop);
                            setSelectedDisease(loadedDisease);
                            setSeverity(entry.severity);
                            setVisualizationPairs(entry.pairs);
                        } else {
                           setError(`Could not find crop with ID: ${entry.cropId}`);
                        }
                    } else {
                        setError(`Could not find a library entry with the key: ${initialState}`);
                    }
                } catch (err) {
                    setError(err instanceof Error ? err.message : 'Failed to load from library.');
                } finally {
                    setIsLoading(false);
                }
            };
            loadFromLibrary();
        }
    }, [initialState]);
    
    const runVisualization = useCallback(async (
        healthyImages: string[], 
        crop: Crop, 
        disease: Disease, 
        sev: Severity, 
        isLocal: boolean
    ) => {
        setIsLoading(true);
        setError(null);
        setVisualizationPairs([]);

        try {
            const promises = healthyImages.map(async (healthyImage, index) => {
                const healthyDataUrl = isLocal ? await imagePathToDataUrl(healthyImage) : healthyImage;
                const diseasedDataUrl = await visualizeDisease(healthyDataUrl, crop, disease, sev);
                return { id: isLocal ? healthyImage : `custom-${index}`, healthy: healthyDataUrl, diseased: diseasedDataUrl };
            });
            const results = await Promise.all(promises);
            setVisualizationPairs(results);

            await saveVisualizationSet({
                cropId: crop.id,
                cropName: crop.name,
                diseaseId: disease.id,
                diseaseName: disease.name,
                diseaseDescription: disease.description,
                diseasePrevention: disease.prevention,
                severity: sev,
                pairs: results,
                isCustom: mode === 'custom',
            });

        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred during visualization.');
        } finally {
            setIsLoading(false);
        }
    }, [mode]);

    useEffect(() => {
        if (initialState) return; 
        
        if (mode === 'library' && selectedCrop && selectedDisease) {
            runVisualization(selectedCrop.healthyImages, selectedCrop, selectedDisease, severity, true);
        }
        else if (mode === 'custom' && customHealthyImages.length > 0 && customDiseaseInfo) {
            const tempCrop: Crop = { id: `custom-${customCrop.toLowerCase().replace(/\s+/g, '_')}`, name: customCrop, icon: '❓', diseases: [], healthyImages: [] };
            runVisualization(customHealthyImages, tempCrop, customDiseaseInfo, severity, false);
        } else {
            setVisualizationPairs([]);
        }
    }, [mode, selectedCrop, selectedDisease, customHealthyImages, customDiseaseInfo, severity, customCrop, runVisualization, initialState]);

    const effectiveDisease = mode === 'library' ? selectedDisease : customDiseaseInfo;
    const textToSpeak = effectiveDisease ? `Disease: ${effectiveDisease.name}. ${effectiveDisease.description}. Prevention: ${effectiveDisease.prevention}` : '';
    const showResults = !isLoading && visualizationPairs.length > 0 && effectiveDisease;

    return (
        <>
            <div className="space-y-8">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-green-400 mb-2">Learn About Diseases</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">Visualize diseases on a curated list of common crops, or generate a new visualization from scratch for any plant.</p>
                </div>

                <div className="flex justify-center p-1 bg-gray-800 rounded-xl max-w-md mx-auto">
                    <button onClick={() => resetAllState('library')} className={`w-1/2 flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-colors ${mode === 'library' ? 'bg-green-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`}>
                        <GridIcon className="w-5 h-5" /> Common Crops
                    </button>
                    <button onClick={() => resetAllState('custom')} className={`w-1/2 flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-colors ${mode === 'custom' ? 'bg-green-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`}>
                        <MagicWandIcon className="w-5 h-5" /> Custom Generation
                    </button>
                </div>

                <div className="space-y-6">
                    {mode === 'library' ? (
                        <>
                            <div className="p-4 bg-gray-800/50 border border-gray-700/50 rounded-xl">
                                <h3 className="text-lg font-semibold mb-3 text-yellow-300">1. Select a Crop</h3>
                                <div className="grid grid-cols-4 sm:grid-cols-8 gap-4">
                                    {CROPS.map(crop => (
                                        <button key={crop.id} onClick={() => { setSelectedCrop(crop); setSelectedDisease(null); setCustomDiseaseInput(''); }} className={`flex flex-col items-center p-3 rounded-lg transition-all ${selectedCrop?.id === crop.id ? 'bg-green-600 ring-2 ring-green-400' : 'bg-gray-700 hover:bg-gray-600'}`}>
                                            <span className="text-4xl">{crop.icon}</span>
                                            <span className="mt-1 text-sm font-medium">{crop.name}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                            {selectedCrop && (
                                <div className="p-4 bg-gray-800/50 border border-gray-700/50 rounded-xl space-y-6">
                                    <div>
                                        <h3 className="text-lg font-semibold mb-3 text-yellow-300">2. Select a Disease for {selectedCrop.name}</h3>
                                        <div className="flex flex-wrap gap-3">
                                            {selectedCrop.diseases.map(disease => (
                                                <button key={disease.id} onClick={() => { setSelectedDisease(disease); setCustomDiseaseInput(''); }} className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${selectedDisease?.id === disease.id && !customDiseaseInput ? 'bg-green-600 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}>
                                                    {disease.name}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold mb-3 text-gray-300">Or, visualize a different disease</h3>
                                        <div className="flex flex-col sm:flex-row gap-3 items-end">
                                            <div className="flex-grow w-full">
                                                <label htmlFor="custom-disease-library" className="sr-only">Disease Name</label>
                                                <input 
                                                    id="custom-disease-library" 
                                                    type="text" 
                                                    value={customDiseaseInput} 
                                                    onChange={e => setCustomDiseaseInput(e.target.value)} 
                                                    placeholder="e.g., Southern Rust" 
                                                    className="w-full bg-gray-700 border-gray-600 rounded-md p-2 focus:ring-green-500 focus:border-green-500"
                                                />
                                            </div>
                                            <Button onClick={handleVisualizeCustomDiseaseOnLibraryCrop} isLoading={isLoading && !!customDiseaseInput} disabled={!customDiseaseInput || isLoading}>
                                                Visualize
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="p-4 bg-gray-800/50 border border-gray-700/50 rounded-xl">
                            <h3 className="text-lg font-semibold mb-3 text-yellow-300">Create a Visualization from Scratch</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                                <div className="md:col-span-1">
                                    <label htmlFor="custom-crop" className="block text-sm font-medium text-gray-300 mb-1">Crop Name</label>
                                    <input id="custom-crop" type="text" value={customCrop} onChange={e => setCustomCrop(e.target.value)} placeholder="e.g., Strawberry" className="w-full bg-gray-700 border-gray-600 rounded-md p-2 focus:ring-green-500 focus:border-green-500"/>
                                </div>
                                <div className="md:col-span-1">
                                    <label htmlFor="custom-disease" className="block text-sm font-medium text-gray-300 mb-1">Disease Name</label>
                                    <input id="custom-disease" type="text" value={customDisease} onChange={e => setCustomDisease(e.target.value)} placeholder="e.g., Powdery Mildew" className="w-full bg-gray-700 border-gray-600 rounded-md p-2 focus:ring-green-500 focus:border-green-500"/>
                                </div>
                                <Button onClick={handleGenerateCustom} isLoading={isLoading} className="w-full md:w-auto" Icon={MagicWandIcon}>Generate</Button>
                            </div>
                        </div>
                    )}

                    {!effectiveDisease && !isLoading && !initialState && (
                         <div className="text-center p-8 bg-gray-800/50 border-2 border-dashed border-gray-700 rounded-xl">
                            <p className="text-gray-400">
                                {mode === 'library' ? 'Select a crop and disease to see the visualization.' : 'Enter a crop and disease to generate a new visualization.'}
                            </p>
                        </div>
                    )}

                    {isLoading && (
                        <div className="flex flex-col items-center justify-center p-8 bg-gray-800/50 rounded-xl">
                            <Spinner size="lg" />
                            <p className="mt-4 text-gray-400">
                                {initialState ? 'Loading from library...' : (mode === 'custom' ? 'Generating healthy images and disease info...' : 'Generating visualizations...')}
                            </p>
                        </div>
                    )}
                    
                    {error && !isLoading && (
                         <div className="text-red-400 bg-red-900/50 p-4 rounded-lg">{error}</div>
                    )}

                    {showResults && (
                        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                            <div className="lg:col-span-2 bg-gray-800 p-6 rounded-xl shadow-lg self-start">
                                <h3 className="text-2xl font-bold mb-4 text-yellow-300">{effectiveDisease.name}</h3>
                                <div className="space-y-4 text-gray-200">
                                    <div>
                                        <h4 className="font-semibold text-green-400">Description</h4>
                                        <p>{effectiveDisease.description}</p>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-green-400">Prevention</h4>
                                        <p>{effectiveDisease.prevention}</p>
                                    </div>
                                    <div className="pt-4 flex items-center gap-4">
                                         <Button onClick={() => speak(textToSpeak)} variant='secondary' Icon={SpeakerIcon} disabled={!textToSpeak}>
                                            {isSpeaking ? 'Stop' : 'Read Aloud'}
                                        </Button>
                                    </div>
                                </div>
                            </div>

                            <div className="lg:col-span-3 space-y-4">
                                <div className="p-4 bg-gray-800 rounded-xl">
                                    <h3 className="text-lg font-semibold mb-3 text-yellow-300">Visualize Disease Stages</h3>
                                    <div className="flex items-center gap-4">
                                        <label htmlFor="severity" className="whitespace-nowrap">Severity:</label>
                                        <input type="range" id="severity" min="0" max="2" step="1"
                                            value={['early', 'mid', 'severe'].indexOf(severity)}
                                            onChange={e => setSeverity(['early', 'mid', 'severe'][parseInt(e.target.value)] as Severity)}
                                            className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-green-500"
                                            disabled={isLoading}
                                        />
                                    </div>
                                    <div className="flex justify-between text-xs text-gray-400 px-1">
                                        <span>Early</span><span>Mid</span><span>Severe</span>
                                    </div>
                                </div>
                                <div className="space-y-6">
                                    {visualizationPairs.map(pair => (
                                        <div key={pair.id} className="p-4 bg-gray-800 rounded-xl">
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <button onClick={() => setModalImage(pair.healthy)} className="w-full block rounded-lg overflow-hidden focus:outline-none focus:ring-2 focus:ring-green-500">
                                                        <img src={pair.healthy} alt="Healthy original" className="w-full h-auto object-cover aspect-square"/>
                                                    </button>
                                                    <p className="text-center text-sm text-gray-400 mt-2">Healthy</p>
                                                </div>
                                                <div>
                                                    <button onClick={() => setModalImage(pair.diseased)} className="w-full block rounded-lg overflow-hidden focus:outline-none focus:ring-2 focus:ring-green-500">
                                                        <img src={pair.diseased} alt={`AI visualization of ${effectiveDisease.name}`} className="w-full h-auto object-cover aspect-square"/>
                                                    </button>
                                                    <p className="text-center text-sm text-gray-400 mt-2 capitalize">{`${severity} stage of ${effectiveDisease.name}`}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <ImageModal imageUrl={modalImage} onClose={() => setModalImage(null)} />
        </>
    );
};

export default Learn;
