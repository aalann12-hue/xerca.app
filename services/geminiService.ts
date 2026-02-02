
import { GoogleGenAI } from "@google/genai";

// Función interna para validar la estructura de la clave antes de usarla
const validateKey = (key: any): string | null => {
  if (typeof key !== 'string') return null;
  const trimmed = key.trim();
  // Una clave de Gemini válida empieza con AIza y suele tener más de 30 caracteres
  if (trimmed.startsWith('AIza') && trimmed.length > 20) {
    return trimmed;
  }
  return null;
};

export const geminiService = {
  async generateJobDescription(problem: string): Promise<string> {
    const rawKey = process.env.API_KEY;
    const validKey = validateKey(rawKey);

    if (!validKey) {
      console.warn("XERCA: Usando descripción original (IA no configurada)");
      return problem;
    }

    try {
      const ai = new GoogleGenAI({ apiKey: validKey });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Optimiza esta descripción de trabajo para un marketplace en Argentina. Sé profesional y breve: "${problem}"`,
      });
      return response.text || problem;
    } catch (error) {
      console.error("XERCA IA Error:", error);
      return problem;
    }
  },

  async simulateChatResponse(history: { role: string; text: string }[]): Promise<string> {
    const rawKey = process.env.API_KEY;
    const validKey = validateKey(rawKey);

    if (!validKey) {
      return "¡Hola! Soy el asistente de Xerca. En este momento estoy en modo mantenimiento, pero pronto podré asesorarte con IA.";
    }

    try {
      const ai = new GoogleGenAI({ apiKey: validKey });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: history.map(h => `${h.role}: ${h.text}`).join('\n'),
        config: {
          systemInstruction: "Eres un asistente de XERCA, un marketplace argentino. Habla como un profesional local amable (usa 'che', 'viste').",
        }
      });
      return response.text || "De acuerdo, avisame cómo querés proceder.";
    } catch (error) {
      return "Dale, che. Lo reviso y te aviso.";
    }
  }
};
