import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

function extractJson(text: string): string {
  const cleaned = text
    .trim()
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();

  const firstBrace = cleaned.indexOf("{");
  const firstBracket = cleaned.indexOf("[");

  let start = -1;

  if (firstBrace === -1) start = firstBracket;
  else if (firstBracket === -1) start = firstBrace;
  else start = Math.min(firstBrace, firstBracket);

  const lastBrace = cleaned.lastIndexOf("}");
  const lastBracket = cleaned.lastIndexOf("]");

  const end = Math.max(lastBrace, lastBracket);

  if (start === -1 || end === -1) {
    throw new Error("Gemini did not return valid JSON.");
  }

  return cleaned.substring(start, end + 1);
}

export async function generateStructuredJSON<T>(
  systemPrompt: string,
  data: unknown
): Promise<T> {
  const prompt = `
${systemPrompt}

IMPORTANT:
- Return ONLY valid JSON.
- Do NOT use markdown.
- Do NOT wrap the response in \`\`\`.
- Do NOT explain anything.
- Response must be parseable with JSON.parse().

Input Records:

${JSON.stringify(data, null, 2)}
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",

      contents: prompt,

      config: {
        responseMimeType: "application/json",
        temperature: 0,
        topP: 0,
      },
    });

    const text = response.text;

    if (!text) {
      throw new Error("Gemini returned an empty response.");
    }

    console.log("========== RAW GEMINI RESPONSE ==========");
    console.log(text);
    console.log("=========================================");

    const json = extractJson(text);

    try {
      return JSON.parse(json) as T;
    } catch (err) {
      console.error("Failed to parse JSON:");
      console.error(json);
      throw err;
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}