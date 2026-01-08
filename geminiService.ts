
import { GoogleGenAI, Type } from "@google/genai";
import { RecommendationRequest, RecommendationResponse } from "./types";

// Always use process.env.API_KEY directly as a named parameter
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCropRecommendations = async (params: RecommendationRequest): Promise<RecommendationResponse> => {
  const { temperature, rainfall, season, location } = params;
  
  const prompt = `Act as an expert agricultural scientist. Based on the following conditions:
  - Temperature: ${temperature}°C
  - Rainfall: ${rainfall}mm
  - Season: ${season}
  ${location ? `- Location: Latitude ${location.lat}, Longitude ${location.lng}` : ''}

  Recommend the top 3 crops that would yield the best results. Provide a confidence score (0.0 to 1.0) for each.
  Include a brief description for each recommendation.`;

  // Always use ai.models.generateContent with the model name and prompt together
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          crops: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                score: { type: Type.NUMBER },
                description: { type: Type.STRING },
                icon: { type: Type.STRING, description: "A simple emoji representing the crop" }
              },
              required: ["name", "score", "description", "icon"]
            }
          }
        },
        required: ["crops"]
      }
    }
  });

  try {
    // The .text property is used to extract the response string
    const data = JSON.parse(response.text || '{"crops": []}');
    return data as RecommendationResponse;
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    throw new Error("Invalid response format from AI");
  }
};