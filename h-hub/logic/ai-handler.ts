
import { GoogleGenAI, Type } from "@google/genai";
import { AIRecommendation, AIReview } from "../definitions";

// Güvenlik kuralı: GoogleGenAI nesnesini her çağrıda taze oluşturuyoruz.
// Bu sayede process.env.API_KEY her zaman güncel kalır.

export interface UserTasteProfile {
  identity: string;
  summary: string;
  matchRate: number;
}

export const getMovieRecommendations = async (prompt: string): Promise<AIRecommendation[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Suggest 5 movies or TV series for: "${prompt}". JSON array of objects with 'title' and 'reason'.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              reason: { type: Type.STRING },
            },
            required: ["title", "reason"],
          },
        },
      },
    });
    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("AI Recommendation Error:", error);
    return [];
  }
};

export const getMovieAIReview = async (title: string): Promise<AIReview> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Review "${title}". JSON with 3 pros, 2 cons, 1 verdict.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            pros: { type: Type.ARRAY, items: { type: Type.STRING } },
            cons: { type: Type.ARRAY, items: { type: Type.STRING } },
            verdict: { type: Type.STRING },
          },
        },
      },
    });
    return JSON.parse(response.text || "{}");
  } catch (error) {
    return { pros: ["Etkileyici senaryo"], cons: ["Yavaş tempo"], verdict: "İzlemeye değer." };
  }
};

export const getUserTasteAnalysis = async (movieTitles: string[]): Promise<UserTasteProfile> => {
  if (movieTitles.length === 0) return { identity: "Kaşif", summary: "Listenizi oluşturun!", matchRate: 0 };
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze: [${movieTitles.join(", ")}]. JSON with identity (2 words), summary (1 sentence), matchRate (0-100).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            identity: { type: Type.STRING },
            summary: { type: Type.STRING },
            matchRate: { type: Type.NUMBER },
          },
        },
      },
    });
    return JSON.parse(response.text || "{}");
  } catch (error) {
    return { identity: "Sinefil", summary: "Harika seçimler!", matchRate: 90 };
  }
};

export const enhanceMovieDescription = async (title: string, originalDesc: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Rewrite description for "${title}" to be more cinematic (under 150 chars): ${originalDesc}`,
    });
    return response.text || originalDesc;
  } catch (error) {
    return originalDesc;
  }
};
