"use server";

import { answerPropertyInquiry } from "@/ai/flows/ai-chatbot-property-inquiries";

export async function getAiChatResponse(query: string) {
  try {
    const response = await answerPropertyInquiry({ query });
    return response.answer;
  } catch (error) {
    console.error("Error getting AI response:", error);
    return "I'm sorry, I'm having trouble connecting right now. Please try again later.";
  }
}
