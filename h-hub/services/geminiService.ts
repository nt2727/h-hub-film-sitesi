
import { GoogleGenAI, Type } from "@google/genai";
import { AIRecommendation } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getMovieRecommendations = async (prompt: string): Promise<AIRecommendation[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Suggest 5 movies based on this user mood or request: "${prompt}". Provide the response as a JSON array of objects with 'title' and 'reason'.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: 'Movie title' },
              reason: { type: Type.STRING, description: 'Short catchy reason why it matches the prompt' },
            },
            required: ["title", "reason"],
          },
        },
      },
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Gemini Error:", error);
    return [];
  }
};

export const enhanceMovieDescription = async (title: string, originalDesc: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Rewrite this movie description for "${title}" to be more dramatic, cinematic, and shorter (under 200 characters). Original: ${originalDesc}`,
    });
    return response.text || originalDesc;
  } catch (error) {
    return originalDesc;
  }
};
