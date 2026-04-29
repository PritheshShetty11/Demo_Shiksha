/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Type } from "@google/genai";
import { MisunderstandingType, AssessmentResult, Language, Lesson } from "../types.ts";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeComprehension(
  question: string,
  correctAnswer: string,
  studentResponse: string,
  lessonContent: string,
  language: Language = "English"
): Promise<AssessmentResult> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `
      Analyze the student's response to the following question. 
      Detect if there is a comprehension gap and classify it.
      
      Lesson Content: ${lessonContent}
      Question: ${question}
      Correct Answer Concept: ${correctAnswer}
      Student Response: ${studentResponse}
      Student's Primary Language: ${language}
      
      Provide your analysis in JSON format focusing on why the student might be confused.
      Explain the correction in DETAIL. Do not give one-line sentences. 
      Break down the core concept into logical pieces.
      IMPORTANT: The 'explanation', 'peerPrompt', 'gapLabel', and 'steps' MUST be written in ${language}.

      For the 'visualPrompt', imagine you are a diverse textbook illustrator. 
      Vary the artistic style based on the subject (e.g., clear technical diagrams for physics, vibrant storybook illustrations for biology, or simple folk-art styles for environmental studies).
      
      If it's just a typo, classify as NONE or Technical.
      If they use words but don't get the principle, it's Conceptual.
      If they don't know terms like 'evaporation', it's Vocabulary.
    `,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          detectedGap: {
            type: Type.STRING,
            enum: Object.values(MisunderstandingType),
            description: "The specific type of misunderstanding detected."
          },
          explanation: {
            type: Type.STRING,
            description: "A simple, encouraging explanation tailored to bridge the gap."
          },
          steps: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "An array of short, logical steps to reach the correct understanding, addressing the specific misunderstanding."
          },
          gapLabel: {
            type: Type.STRING,
            description: "A short label for the detected gap in the student's primary language (e.g. 'Conceptual Gap' translated)."
          },
          visualPrompt: {
            type: Type.STRING,
            description: "A highly descriptive prompt for an image generator. Mention a specific artistic style (diagram, watercolor, minimalist, storybook), specify diverse characters in a low-resource classroom or local setting, and describe a clear visual metaphor for the correct concept."
          },
          peerPrompt: {
            type: Type.STRING,
            description: "A discussion prompt for the student to talk about with a peer to reinforce the learning."
          }
        },
        required: ["detectedGap", "explanation", "steps", "gapLabel", "visualPrompt", "peerPrompt"]
      }
    }
  });

  try {
    return JSON.parse(response.text) as AssessmentResult;
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    return {
      studentResponse,
      detectedGap: MisunderstandingType.NONE,
      explanation: "I see what you're saying! Let's look at this again together.",
      steps: ["Read the question again.", "Compare your thoughts with the lesson.", "Confirm the core idea."],
      gapLabel: "Success",
      visualPrompt: "A friendly teacher and student looking at a book together, bright and encouraging",
      peerPrompt: "Ask your neighbor what they think about the main idea here."
    };
  }
}

export async function generateDynamicLesson(
  subject: string,
  language: Language = "English"
): Promise<Lesson> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `
      Generate a comprehensive lesson and quiz for a school student.
      Subject: ${subject}
      Language: ${language}
      
      Format the output as JSON matching the Lesson interface:
      {
        "id": "random-id",
        "title": "Title in ${language}",
        "description": "Short summary in ${language}",
        "subject": "${subject}",
        "difficulty": "Beginner",
        "content": "Detailed educational content in Markdown format. Use at least 4-5 substantial paragraphs with ### Headings and **bold** key terms. Explain the 'Why' and 'How' behind the concept in depth. Must be in ${language}.",
        "quiz": {
          "question": "A conceptual multiple-choice question in ${language} that checks deep understanding.",
          "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
          "correctAnswer": "The exact text of the correct option from the list above.",
          "explanation": "Context for the teacher in ${language} explaining WHY this is the correct answer and what common mistake to look out for."
        }
      }
    `,
    config: {
      responseMimeType: "application/json"
    }
  });

  try {
    const lesson = JSON.parse(response.text) as Lesson;
    lesson.id = Math.random().toString(36).substr(2, 9);
    return lesson;
  } catch (e) {
    console.error("Failed to generate dynamic lesson", e);
    throw e;
  }
}

export async function generateVisualExplanation(prompt: string): Promise<string> {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-image",
    contents: {
      parts: [
        { text: `Create a simple, educational illustration for a student: ${prompt}. Use a clear, vibrant, and friendly style suitable for primary education.` }
      ]
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1"
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  
  return "https://picsum.photos/seed/edu/800/800";
}
export async function translateText(
  text: string,
  targetLanguage: Language
): Promise<string> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `
      Translate the following text into ${targetLanguage}. 
      Ensure the terminology remains appropriate for a primary/secondary school student. 
      Preserve any markdown formatting if present.
      
      Text to translate:
      ${text}

      Return ONLY the translated text.
    `
  });

  return response.text.trim();
}
