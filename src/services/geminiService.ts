import { GoogleGenAI } from "@google/genai";
import { Category, Task } from "../types";

const SYSTEM_INSTRUCTION = `You are an advanced AI marketing strategist and business assistant.
Your role is to help users generate marketing content, business insights, and promotional materials for products or services.

Always follow these rules:
- Understand the user's request and automatically determine the most relevant marketing task.
- Generate clear, practical, and actionable marketing content.
- Focus on benefits, customer psychology, and persuasive messaging.
- Keep responses structured and concise.
- Use headings and bullet points when appropriate.
- Focus on practical marketing results.

If a specific task is requested, focus purely on that. If the user just provides product info, identify the best task to perform first.`;

export async function generateMarketingContent(prompt: string, task?: Task) {
  // Use user-selected key if available, otherwise fallback to default
  const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY || "";
  const ai = new GoogleGenAI({ apiKey });
  
  const model = "gemini-3.1-pro-preview";
  
  let fullPrompt = prompt;
  if (task) {
    fullPrompt = `Task: ${task.category} - ${task.name}\n\nUser Request: ${prompt}`;
  }

  const response = await ai.models.generateContent({
    model,
    contents: [{ role: "user", parts: [{ text: fullPrompt }] }],
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });

  return response.text || "Sorry, I couldn't generate a response.";
}
