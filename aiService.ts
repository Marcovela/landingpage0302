
import { GoogleGenAI } from "@google/genai";

export const improveDescription = async (name: string, currentDesc: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Eres un experto en ventas industriales para la empresa "Grupo Arce Sur E.I.R.L" en el sur del Perú. 
      Somos especialistas en Malla Rachel, trabajos estructurales y tensionado profesional.
      Mejora la siguiente descripción para que sea más profesional, persuasiva y técnica, resaltando la durabilidad y acabado. 
      Usa español peruano si es necesario.
      Producto/Servicio: ${name}
      Descripción actual: ${currentDesc}
      Devuelve SOLO la descripción mejorada en un máximo de 30 palabras.`,
    });

    return response.text || currentDesc;
  } catch (error) {
    console.error("AI Error:", error);
    return currentDesc;
  }
};
