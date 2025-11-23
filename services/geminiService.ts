import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { DailyRoutine } from '../types';

let genAI: GoogleGenAI | null = null;

const getGenAI = (): GoogleGenAI => {
  if (!genAI) {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.warn("API_KEY is missing. AI features will be disabled.");
      throw new Error("API Key missing");
    }
    genAI = new GoogleGenAI({ apiKey });
  }
  return genAI;
};

export const explainRoutine = async (routine: DailyRoutine): Promise<string> => {
  try {
    const ai = getGenAI();
    const model = 'gemini-2.5-flash';

    const amSteps = routine.am.map(s => `- ${s.name} (${s.type})`).join('\n');
    const pmSteps = routine.pm.map(s => `- ${s.name} (${s.type}): ${s.instructions || ''}`).join('\n');

    const prompt = `
      You are a professional dermatologist and skincare expert.
      Please analyze this skincare routine for ${routine.dayOfWeek}, which focuses on "${routine.focus}".

      Morning Routine:
      ${amSteps}

      Evening Routine:
      ${pmSteps}

      Explain simply why this specific combination is effective for today's focus. 
      Highlight any precautions (e.g., sun sensitivity with acids/retinols).
      Keep it encouraging and under 150 words.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "Could not generate advice at this time.";
  } catch (error) {
    console.error("Error explaining routine:", error);
    return "Unable to connect to the skincare advisor. Please check your API key.";
  }
};

export const chatWithDerm = async (userQuery: string, contextRoutine: DailyRoutine | null): Promise<string> => {
   try {
    const ai = getGenAI();
    const model = 'gemini-2.5-flash';
    
    let context = "";
    if (contextRoutine) {
        context = `
        Context - Current Day: ${contextRoutine.dayOfWeek}
        Focus: ${contextRoutine.focus}
        `;
    }

    const prompt = `
      You are a friendly, helpful skincare expert.
      ${context}
      User Query: "${userQuery}"
      
      Provide a concise, safe, and helpful answer. If the user asks about medical issues (acne cysts, rashes), advise them to see a doctor.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "I didn't catch that.";

   } catch (error) {
     console.error("Chat error", error);
     return "I'm having trouble thinking right now. Try again later.";
   }
}
