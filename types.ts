
// Fix: Removed descriptive text in parentheses that caused syntax errors
export type Season = 'Kharif' | 'Rabi' | 'Zaid';

export interface RecommendationRequest {
  temperature: number;
  rainfall: number;
  season: string;
  location?: {
    lat: number;
    lng: number;
  };
}

export interface CropRecommendation {
  name: string;
  score: number;
  description: string;
  icon: string;
}

export interface RecommendationResponse {
  crops: CropRecommendation[];
}