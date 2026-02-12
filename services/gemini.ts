
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from '../types';

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getMentorResponse = async (history: ChatMessage[], message: string) => {
  const ai = getAI();
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `You are ForexMentor, an expert trading psychologist and risk management specialist. 
      Your goal is to teach users the fundamentals of forex, ethics, and emotional regulation.
      Always emphasize risk management (1-2% rule) and the importance of discipline.
      If a user is emotional about a loss, be empathetic but firm about following the trading plan.
      Keep answers concise, professional, and encouraging. Use simple analogies where possible.`,
    },
  });

  // Convert history to the format expected if needed, but chat.sendMessage is simpler for direct use
  const response = await chat.sendMessage({ message });
  return response.text;
};
