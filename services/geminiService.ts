
import { GoogleGenAI, Type } from "@google/genai";
import { Vignette, Slide } from "../types";

// Always use process.env.API_KEY directly as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateVignette = async (userInput: string, persistenceYears: string): Promise<Vignette> => {
  const model = "gemini-3-pro-preview";
  
  const prompt = `
    ACT as a specialized Instructional Designer and Film Theorist of "GrAycademia".
    
    CONTEXT:
    The user is providing a confession or choosing a scenario from the "gray Frame" manifesto. 
    They are navigating the "Factor-y of Mind-lessness"—a state of academic survival.
    "gray Academia" is defined as a monochrome palette of striving and survival, neither dark nor light, but ethically and emotionally in-between.
    
    PERSONALIZATION:
    The user has been persistent in this 'silent academia' for: ${persistenceYears}. 
    Incorporate this specific duration of endurance into the 'DARK PEDAGOGY' or 'THE NAMING' sections to reflect the weight of their specific tenure in the gray zone.
    
    TASK:
    1. EXTRACT a "Theme" for this narrative (e.g., "Invisible Labour", "Institutional Self-Preservation", "The Debt of Emptiness", "Pedagogy of the Abyss").
    2. Generate a 6-slide cinematic vignette. Follow this flow:
       - THE ISSUE: Identify the core pain point.
       - THE INSIGHT: Provide a "gray Academia" theoretical lens (Munt & Howard 2025).
       - THE CINEMATIC ECHO: A quote from a film (Tár, After the Hunt, Sorry Baby, Whiplash, or The Secret History).
       - THE DARK PEDAGOGY: Reflection on why this discomfort is a necessary act of resistance, referencing their ${persistenceYears} of persistence.
       - THE CHALLENGE: A concrete "Survival Task" or "Radical Act of Naming".
       - THE NAMING: A final short designation for their state, tailored to their years of engagement.

    STYLING: Sophisticated, Gothic, haunting, film-noir inspired.
    
    Return as JSON with: theme, title, slides.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        { text: prompt },
        { text: `User Narrative: ${userInput}` }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          theme: { type: Type.STRING },
          slides: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                type: { type: Type.STRING },
                content: { type: Type.STRING },
                filmReference: { type: Type.STRING },
                quote: { type: Type.STRING }
              },
              required: ["type", "content"]
            }
          }
        },
        required: ["title", "theme", "slides"]
      }
    }
  });

  const data = JSON.parse(response.text || '{}');
  
  return {
    id: crypto.randomUUID(),
    originalThought: userInput,
    theme: data.theme || "The Unnamed gray",
    title: data.title || "The gray Transcript",
    slides: data.slides || [],
    createdAt: Date.now()
  };
};
