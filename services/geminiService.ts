import { GoogleGenAI } from "@google/genai";

// Initialize the client with the API key from the environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateProfessionalHeadshot = async (
  imageBase64: string,
  stylePrompt: string
): Promise<string> => {
  try {
    // Construct a specific prompt for the headshot task
    // We want to instruct the model to EDIT the image
    const prompt = `Transform this selfie into a high-quality professional headshot. 
    Maintain the person's facial identity strictly, but upgrade the lighting to studio quality.
    ${stylePrompt}
    Ensure the output is photorealistic, high resolution, and suitable for a LinkedIn profile or corporate website.`;

    // Remove the data URL prefix if present to get just the base64 string
    const base64Data = imageBase64.split(',')[1];
    const mimeType = imageBase64.substring(imageBase64.indexOf(':') + 1, imageBase64.indexOf(';'));

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
    });

    // Iterate through parts to find the image
    const candidates = response.candidates;
    if (candidates && candidates.length > 0) {
        const parts = candidates[0].content.parts;
        for (const part of parts) {
            if (part.inlineData && part.inlineData.data) {
                return `data:image/png;base64,${part.inlineData.data}`;
            }
        }
    }

    throw new Error("No image generated in response");

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
