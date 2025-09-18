
import { GoogleGenAI, Type } from "@google/genai";
import { ReviewResult } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });


const reviewSchema = {
  type: Type.OBJECT,
  properties: {
    bugs: {
      type: Type.ARRAY,
      description: "List of potential bugs or logic errors.",
      items: {
        type: Type.OBJECT,
        properties: {
          line: { type: Type.INTEGER, description: "The line number of the issue." },
          issue: { type: Type.STRING, description: "A concise description of the bug." },
          suggestion: { type: Type.STRING, description: "A concrete suggestion to fix the bug." },
        },
        required: ["issue", "suggestion"],
      },
    },
    performance: {
      type: Type.ARRAY,
      description: "List of performance bottlenecks or optimization opportunities.",
      items: {
        type: Type.OBJECT,
        properties: {
          line: { type: Type.INTEGER, description: "The line number of the performance issue." },
          issue: { type: Type.STRING, description: "A concise description of the performance issue." },
          suggestion: { type: Type.STRING, description: "A suggestion for optimization." },
        },
        required: ["issue", "suggestion"],
      },
    },
    style: {
      type: Type.ARRAY,
      description: "List of styling inconsistencies or readability issues.",
      items: {
        type: Type.OBJECT,
        properties: {
          line: { type: Type.INTEGER, description: "The line number of the style issue." },
          issue: { type: Type.STRING, description: "A concise description of the style issue." },
          suggestion: { type: Type.STRING, description: "A suggestion to improve code style." },
        },
        required: ["issue", "suggestion"],
      },
    },
    suggestions: {
      type: Type.ARRAY,
      description: "General suggestions for refactoring, best practices, or code simplification.",
      items: {
        type: Type.OBJECT,
        properties: {
          line: { type: Type.INTEGER, description: "The line number relevant to the suggestion." },
          issue: { type: Type.STRING, description: "A description of the area for improvement." },
          suggestion: { type: Type.STRING, description: "A concrete suggestion for improvement." },
        },
        required: ["issue", "suggestion"],
      },
    },
  },
  required: ["bugs", "performance", "style", "suggestions"],
};

export const reviewCode = async (code: string, language: string): Promise<ReviewResult> => {
  const prompt = `
    Act as a world-class senior software engineer and code reviewer.
    Your task is to provide a comprehensive and constructive review of the following ${language} code.

    Analyze the code for the following aspects:
    1.  **Bugs:** Identify any potential bugs, logic errors, or edge cases that are not handled correctly.
    2.  **Performance:** Point out any performance bottlenecks or suggest more efficient alternatives.
    3.  **Style:** Check for adherence to common style guides for the language, consistency, and readability.
    4.  **Suggestions:** Offer suggestions for refactoring, simplification, or using better programming practices.

    For each finding, provide the line number if applicable, a clear description of the issue, and a concrete suggestion for improvement.

    The user's code is provided below:
    \`\`\`${language.toLowerCase()}
    ${code}
    \`\`\`

    Please format your entire response as a single JSON object that strictly adheres to the provided schema. Do not include any text, explanations, or code blocks outside of the JSON object.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: reviewSchema,
      },
    });

    const jsonText = response.text.trim();
    const result: ReviewResult = JSON.parse(jsonText);
    return result;
  } catch (error) {
    console.error("Error reviewing code:", error);
    let errorMessage = "Failed to get review from Gemini.";
    if (error instanceof Error) {
        errorMessage += ` Details: ${error.message}`;
    }
    throw new Error(errorMessage);
  }
};
