
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function generateAIResponse(topic, history, studentAnswer) {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const prompt = `
  You are an adaptive tutor.
  Topic: ${topic}
  History: ${history}
  Student Answer: ${studentAnswer || "None"}

  If no answer: explain briefly and ask one question.
  If answer exists: evaluate and ask next question.
  `;

  const result = await model.generateContent(prompt);
  return result.response.text();
}
