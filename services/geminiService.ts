import { GoogleGenAI, Type } from "@google/genai";
import { DashboardData, AIAnalysisResult } from "../types";

const initGenAI = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("Gemini API Key is missing. AI features will be disabled.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const analyzeDashboardData = async (data: DashboardData): Promise<AIAnalysisResult> => {
  const ai = initGenAI();
  if (!ai) {
    throw new Error("API Key not configured");
  }

  // Optimize payload size
  const summaryData = {
    totalRevenue: data.totalRevenue,
    trend: data.revenueTrend,
    categories: data.categoryDistribution,
  };

  const prompt = `
    Analyze this sales dashboard data JSON.
    Provide 3 key analytical observations (trends) and 1 actionable business recommendation.
    
    Data: ${JSON.stringify(summaryData)}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            trends: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of 3 analytical observations about the data."
            },
            recommendation: {
              type: Type.STRING,
              description: "One actionable business recommendation based on the trends."
            }
          },
          required: ["trends", "recommendation"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AIAnalysisResult;
    }
    throw new Error("No response text generated");

  } catch (error) {
    console.error("Gemini analysis failed:", error);
    throw error;
  }
};