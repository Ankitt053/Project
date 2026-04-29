import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface AnalysisResult {
  emotionalPressure: number;
  urgencyPhrases: string[];
  authorityImpersonation: {
    detected: boolean;
    mimickedEntity: string | null;
    explanation: string;
  };
  threatProfile: string;
  psychologicalTriggers: string[];
}

export async function analyzeText(text: string): Promise<AnalysisResult> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following input text for psychological triggers used in cyber-deception and social engineering:

Input Text: [${text}]`,
    config: {
      systemInstruction: `You are a forensic linguist specializing in cyber-deception. 
      Analyze the input for psychological triggers used in social engineering. 
      Identify the 'Emotional Pressure' level (1-10). 
      Highlight phrases that create artificial urgency. 
      Check for 'Authority Impersonation'—does the tone mimic a bank, government agency, or CEO?
      Provide a 'Psychological Threat Profile' summarizing how the message is trying to manipulate the reader.`,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          emotionalPressure: {
            type: Type.NUMBER,
            description: "An index from 1-10 representing the level of emotional pressure applied.",
          },
          urgencyPhrases: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Specific phrases that create an artificial sense of urgency.",
          },
          authorityImpersonation: {
            type: Type.OBJECT,
            properties: {
              detected: { type: Type.BOOLEAN },
              mimickedEntity: { type: Type.STRING, description: "The entity being mimicked, if any (e.g., 'Internal Revenue Service', 'Bank of America')." },
              explanation: { type: Type.STRING, description: "Analysis of how authority is impersonated." },
            },
            required: ["detected", "mimickedEntity", "explanation"],
          },
          threatProfile: {
            type: Type.STRING,
            description: "A comprehensive summary of the psychological manipulation tactics detected.",
          },
          psychologicalTriggers: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of identified psychological triggers (e.g., 'Fear of Loss', 'Social Proof', 'Curiosity').",
          },
        },
        required: ["emotionalPressure", "urgencyPhrases", "authorityImpersonation", "threatProfile", "psychologicalTriggers"],
      },
    },
  });

  const jsonStr = response.text?.trim() || "{}";
  return JSON.parse(jsonStr) as AnalysisResult;
}
