
import { GoogleGenAI, Type } from "@google/genai";
import { ScheduleItem } from "../types";

export const getGeminiAdvice = async (schedule: ScheduleItem[]): Promise<any[]> => {
  if (!schedule || schedule.length === 0) return [];
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  const subjects = schedule.map(s => s.subject).join(', ');
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite-latest",
      contents: `Berikan tips belajar singkat dan persiapan yang perlu dibawa untuk mata pelajaran berikut: ${subjects}. Jawab dalam format JSON array.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              subject: { type: Type.STRING },
              tip: { type: Type.STRING },
              preparation: { type: Type.STRING }
            },
            required: ["subject", "tip", "preparation"]
          }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Gemini Error:", error);
    return [];
  }
};
