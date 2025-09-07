import { GoogleGenAI, Modality, Type } from '@google/genai';
import type { DiagnosisResult, Severity, Crop, Disease } from '../types';

// WARNING: This approach assumes `process.env.API_KEY` is replaced by a valid key during your build process.
// Hardcoding API keys in client-side code is a security risk.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    // This provides a clear error during development if the key is missing.
    const errorMsg = "Gemini API Key not found. Please ensure the API_KEY environment variable is configured in your build environment.";
    alert(errorMsg);
    throw new Error(errorMsg);
}

const ai = new GoogleGenAI({ apiKey: API_KEY });


// --- Helper Functions ---

const dataUrlToPart = (dataUrl: string) => {
    const match = dataUrl.match(/^data:(.+);base64,(.+)$/);
    if (!match) throw new Error("Invalid data URL");
    return { inlineData: { mimeType: match[1], data: match[2] } };
};


// --- Exported API Functions ---

export const diagnoseCrop = async (imageDataUrl: string): Promise<DiagnosisResult> => {
    try {
        const imagePart = dataUrlToPart(imageDataUrl);
        const prompt = `Analyze this image of a plant. 1. Identify the crop. 2. Identify the disease, if any. If healthy, state "Healthy". 3. Provide a short explanation. 4. List 2-3 practical prevention tips. 5. Suggest 2 generic types of products (like 'copper fungicide' or 'neem oil') for treatment and for each, provide a Google Shopping search URL. 6. Edit the image to show a perfectly healthy version. Your response must include both text analysis and the edited image. Format text strictly as:
Crop: [Name]
Disease: [Name]
Explanation: [Text]
Prevention:
- [Tip1]
- [Tip2]
Products:
- [Product1 Name]: [Google Shopping URL]
- [Product2 Name]: [Google Shopping URL]`;

        const result = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image-preview',
            contents: { parts: [imagePart, { text: prompt }] },
            config: { responseModalities: [Modality.IMAGE, Modality.TEXT] },
        });

        let textContent = '', healthyImage = '';
        for (const part of result.candidates[0].content.parts) {
            if (part.text) textContent += part.text;
            else if (part.inlineData) healthyImage = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }

        if (!textContent || !healthyImage) throw new Error('AI response was incomplete.');

        const cropName = textContent.match(/Crop:\s*(.*)/)?.[1]?.trim() ?? 'Unknown';
        const diseaseName = textContent.match(/Disease:\s*(.*)/)?.[1]?.trim() ?? 'Unknown';
        const explanation = textContent.match(/Explanation:\s*(.*)/)?.[1]?.trim() ?? 'No explanation provided.';
        const preventionTips = textContent.split(/Prevention:/i)[1]?.split(/Products:/i)[0]?.trim() ?? 'No tips provided.';
        const productsSection = textContent.split(/Products:/i)[1]?.trim() ?? '';
        const shoppingLinks = productsSection.split('\n')
            .map(line => {
                const parts = line.replace(/^- /, '').split(': ');
                if (parts.length < 2) return null;
                const productName = parts[0].trim();
                const searchUrl = parts.slice(1).join(': ').trim();
                return (searchUrl.startsWith('http')) ? { productName, searchUrl } : null;
            })
            .filter((link): link is { productName: string; searchUrl: string; } => link !== null);

        return { cropName, diseaseName, explanation, preventionTips, healthyImage, shoppingLinks };
    } catch (error) {
        console.error("Error in diagnoseCrop:", error);
        throw error;
    }
};

export const visualizeDisease = async (
    healthyImageDataUrl: string,
    crop: Crop,
    disease: Disease,
    severity: Severity
): Promise<string> => {
    try {
        const imagePart = dataUrlToPart(healthyImageDataUrl);
        const prompt = `This is a photo of a healthy ${crop.name} plant. Edit this image to show a ${severity} stage of ${disease.name}. The changes should be realistic. Only return the edited image.`;

        const result = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image-preview',
            contents: { parts: [imagePart, { text: prompt }] },
            config: { responseModalities: [Modality.IMAGE, Modality.TEXT] },
        });

        const imagePartResponse = result.candidates[0].content.parts.find(p => p.inlineData);
        if (!imagePartResponse || !imagePartResponse.inlineData) throw new Error("AI did not return an image.");

        return `data:${imagePartResponse.inlineData.mimeType};base64,${imagePartResponse.inlineData.data}`;
    } catch (error) {
        console.error("Error in visualizeDisease:", error);
        throw error;
    }
};

export const generateHealthyCropImage = async (
    cropName: string,
    view: 'full plant' | 'close-up'
): Promise<string> => {
    try {
        const prompt = `A single, healthy ${cropName} plant. ${view === 'full plant' ? 'Full plant view.' : 'Close-up view of its leaves.'} Realistic agricultural photography style. Plain background.`;
        
        const result = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt,
            config: { numberOfImages: 1, outputMimeType: 'image/jpeg', aspectRatio: '1:1' },
        });

        if (!result.generatedImages?.[0]?.image.imageBytes) throw new Error("AI did not return an image.");
        
        return `data:image/jpeg;base64,${result.generatedImages[0].image.imageBytes}`;
    } catch (error) {
        console.error("Error in generateHealthyCropImage:", error);
        throw error;
    }
};

interface DiseaseInfo {
    description: string;
    prevention: string;
}

export const getDiseaseInfo = async (
    cropName: string,
    diseaseName: string
): Promise<DiseaseInfo> => {
    try {
        const prompt = `Provide a concise description and prevention tips for "${diseaseName}" on "${cropName}".`;

        const result = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        description: { type: Type.STRING },
                        prevention: { type: Type.STRING },
                    },
                    required: ["description", "prevention"],
                },
            },
        });
        // FIX: Added .trim() to response text before parsing JSON to prevent errors from leading/trailing whitespace, aligning with best practices.
        return JSON.parse(result.text.trim());
    } catch (error) {
        console.error("Error in getDiseaseInfo:", error);
        throw error;
    }
};