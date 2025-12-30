import dotenv from "dotenv";
import path from "path";
dotenv.config({ path: path.resolve(process.cwd(), '../.env') });

import { Groq } from "groq-sdk";

// Supported model (currently active)
const MODEL = "llama-3.1-8b-instant";

export const analyzeCodeWithAI = async (codeChunk) => {
  if (!codeChunk) return "No code chunk provided";

  // Initialize Groq client lazily to ensure env vars are loaded
  const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

  const prompt = `
You are a senior software architect.

Analyze the following code and explain:
1. What this code does
2. Key functions/classes
3. Architecture insights

IMPORTANT OUTPUT RULES:
- Provide the response in PLAIN TEXT only.
- Do NOT use Markdown formatting.
- Do NOT use asterisks (*) for bold/lists.
- Do NOT use hash signs (#) for headers.
- Do NOT use backticks (\`) for code.
- Use simple numbering (1. 2. 3.) or hyphens (-) for lists.
- Ensure proper spacing and newlines between sections for readability.

CODE:
${codeChunk}
`;

  try {
    // Use Groq SDK chat.completions.create
    const response = await client.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: MODEL,
      max_tokens: 500
    });

    // Check the output
    return response.choices[0]?.message?.content || "No response from AI";

  } catch (error) {
    console.error("AI failed:", error.response?.data || error.message);
    return "AI analysis failed for this chunk";
  }
};
