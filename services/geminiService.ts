import { GoogleGenAI, Type } from "@google/genai";
import { Campaign, Insight } from "../types";

// This service handles all AI interactions.
// It allows using a custom key provided in settings, or falls back to env.

export const createAIClient = (apiKey: string) => {
  return new GoogleGenAI({ apiKey });
};

// Analyze a specific campaign for performance issues (Flash model for speed)
export const analyzeCampaignAI = async (apiKey: string, campaign: Campaign): Promise<string> => {
  if (!apiKey) return "API Key missing. Please configure in Settings.";
  
  const ai = createAIClient(apiKey);
  
  try {
    const prompt = `
      Analyze this Facebook Ad campaign data:
      Name: ${campaign.name}
      Spend: $${campaign.spend}
      ROAS: ${campaign.roas}
      CTR: ${campaign.ctr}%
      
      Provide a concise 2-sentence recommendation on whether to scale, pause, or optimize.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "No analysis available.";
  } catch (error) {
    console.error("AI Error:", error);
    return "Failed to analyze campaign due to API error.";
  }
};

// Strategic Insights using Thinking Mode (Pro model)
export const generateStrategicInsights = async (apiKey: string, campaigns: Campaign[]): Promise<Insight[]> => {
  if (!apiKey) return [];

  const ai = createAIClient(apiKey);
  const campaignSummary = campaigns.map(c => `${c.name}: ROAS ${c.roas}, Spend $${c.spend}`).join('\n');

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `
        Act as a senior marketing strategist. Analyze these campaigns:
        ${campaignSummary}
        
        Identify 3 key insights (1 Opportunity, 1 Risk, 1 Trend).
        Return purely JSON data with this schema:
        [
          { "type": "opportunity", "title": "...", "description": "...", "impact": "..." },
          { "type": "risk", "title": "...", "description": "...", "impact": "..." },
          { "type": "trend", "title": "...", "description": "...", "impact": "..." }
        ]
      `,
      config: {
        responseMimeType: "application/json",
        // Using thinking budget for deeper analysis of the portfolio
        thinkingConfig: { thinkingBudget: 1024 }, 
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              type: { type: Type.STRING, enum: ["opportunity", "risk", "trend"] },
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              impact: { type: Type.STRING }
            }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as Insight[];
    }
    return [];
  } catch (error) {
    console.error("Strategic Insight Error:", error);
    return [];
  }
};

// Chat Bot functionality using Flash Lite for low latency
export const chatWithMarketingBot = async (apiKey: string, message: string, context: string): Promise<string> => {
  if (!apiKey) return "Please configure your Gemini API Key in settings.";

  const ai = createAIClient(apiKey);
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-lite-latest',
      config: {
        systemInstruction: `You are a helpful Facebook Ads assistant. Context of current dashboard: ${context}`
      },
      contents: message,
    });

    return response.text || "I couldn't generate a response.";
  } catch (error) {
    return "Error communicating with AI service.";
  }
};
