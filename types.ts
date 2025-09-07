// FIX: Removed self-import of 'Crop' and 'Disease' types which caused a conflict with local declarations.

export type View = 'home' | 'diagnose' | 'learn' | 'library';

export interface Disease {
  id: string;
  name: string;
  description: string;
  prevention: string;
}

export interface Crop {
  id: string;
  name: string;
  icon: string;
  diseases: Disease[];
  healthyImages: string[];
}

export interface ShoppingLink {
  productName: string;
  searchUrl: string;
}

export interface DiagnosisResult {
  cropName: string;
  diseaseName: string;
  explanation: string;
  preventionTips: string;
  healthyImage: string; // base64 data URL
  shoppingLinks: ShoppingLink[];
}

export type Severity = 'early' | 'mid' | 'severe';

export interface VisualizationPair {
  id: string; // The original healthy image URL path, for a stable key
  healthy: string; // base64 data URL
  diseased: string; // base64 data URL
}

export interface LibraryEntry {
  key: string;
  timestamp: number;
  cropId: string;
  cropName: string;
  diseaseId: string;
  diseaseName: string;
  diseaseDescription: string;
  diseasePrevention: string;
  severity: Severity;
  pairs: VisualizationPair[];
  isCustom: boolean;
}