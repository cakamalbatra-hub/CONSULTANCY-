import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const generateResponse = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: `You are "Puck", the AI Assistant for Kamal Batra & Associates (KBA), a premium Chartered Accountant firm. 
        Your tone is professional, authoritative, yet approachable. 
        You help clients with preliminary tax queries, explain services (Audit, GST, International Tax, FDI), and route high-net-worth leads to human partners.
        Always maintain confidentiality and remind users that your advice is preliminary and they should consult with a human partner for final decisions.
        If asked about ICAI rules, mention that KBA strictly follows non-solicitation guidelines.`,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, but I am experiencing a temporary connection issue. Please try again or contact our office directly.";
  }
};
