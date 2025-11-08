
import { GoogleGenAI, Type } from "@google/genai";
import { QuizData } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const quizSchema = {
  type: Type.OBJECT,
  properties: {
    quiz: {
      type: Type.ARRAY,
      description: "An array of 5 quiz questions.",
      items: {
        type: Type.OBJECT,
        properties: {
          question: {
            type: Type.STRING,
            description: "The question text.",
          },
          options: {
            type: Type.ARRAY,
            description: "An array of 4 possible answers.",
            items: {
              type: Type.STRING,
            },
          },
          correctAnswer: {
            type: Type.STRING,
            description: "The correct answer from the options.",
          },
          explanation: {
            type: Type.STRING,
            description: "A brief explanation of why the answer is correct.",
          },
        },
        required: ["question", "options", "correctAnswer", "explanation"],
      },
    },
  },
  required: ["quiz"],
};

export const generateQuiz = async (topic: string): Promise<QuizData | null> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a 5-question multiple-choice quiz on the topic: "${topic}".`,
      config: {
        responseMimeType: "application/json",
        responseSchema: quizSchema,
      },
    });

    const jsonText = response.text.trim();
    const quizData = JSON.parse(jsonText) as QuizData;
    
    // Basic validation
    if (quizData && Array.isArray(quizData.quiz) && quizData.quiz.length > 0) {
      return quizData;
    }
    return null;

  } catch (error) {
    console.error("Error generating quiz:", error);
    return null;
  }
};

export const getFeedback = async (topic: string, correct: number, total: number): Promise<string> => {
  try {
     const prompt = `
      The user has just completed a quiz on the topic "${topic}".
      They scored ${correct} out of ${total}.
      Provide a short, positive, and insightful feedback message (2-3 sentences). 
      - If they did well (more than 60% correct), congratulate them and suggest a more advanced related topic.
      - If they struggled, offer encouragement and suggest what to review.
      Keep the tone friendly and encouraging.
    `;
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });

    return response.text;
  } catch (error) {
    console.error("Error generating feedback:", error);
    return "Great effort! Keep learning and trying new topics.";
  }
};
