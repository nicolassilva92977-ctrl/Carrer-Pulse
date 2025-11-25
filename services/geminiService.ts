import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY is not set. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const generationConfig = {
  temperature: 0.7,
  topP: 1,
  topK: 1,
};

export const generateSummary = async (role: string, experience: string, skills: string): Promise<string> => {
  const prompt = `
    O cliente do Career Pulse é um "${role}" com "${experience}" de experiência, especializado em "${skills}". 
    Ele quer uma seção "Sobre Mim" que destaque sua paixão e resultados.
    Crie uma seção "Sobre Mim" para o currículo. Vamos pensar passo a passo, incorporando a energia do Career Pulse.
    Responda com um parágrafo conciso e profissional.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: generationConfig
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error generating summary:", error);
    return "Desculpe, não foi possível gerar o resumo. Tente novamente.";
  }
};

export const generateAchievements = async (jobTitle: string, responsibilities: string): Promise<string> => {
  const prompt = `
    Ajude-me a transformar minhas responsabilidades em conquistas impactantes para um currículo no estilo do Career Pulse.
    Minha função era "${jobTitle}" e minha principal responsabilidade era "${responsibilities}".
    Gere 3 bullet points de conquistas, usando verbos de ação e, se possível, adicionando métricas ou resultados quantificáveis.
    O resultado deve ser um texto com cada bullet point começando com '• '.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: generationConfig,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error generating achievements:", error);
    return "• Desculpe, não foi possível gerar as conquistas. Tente novamente.";
  }
};
