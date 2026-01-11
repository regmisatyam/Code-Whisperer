import OpenAI from "openai";

// the integration will set these env vars
const openai = new OpenAI({ 
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024.
// do not change this unless explicitly requested by the user
export async function translatePseudocode(pseudocode: string): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5.1",
      messages: [
        {
          role: "system",
          content: "You are a helpful assistant that translates pseudocode into valid, executable Python code. Return ONLY the Python code, without any markdown formatting or explanations. If the pseudocode is ambiguous, make a reasonable assumption. Ensure the code is complete and runnable.",
        },
        {
          role: "user",
          content: pseudocode,
        },
      ],
      max_completion_tokens: 1024,
    });

    const content = response.choices[0].message.content || "";
    // Remove markdown code blocks if present
    return content.replace(/```python\n?/g, "").replace(/```/g, "").trim();
  } catch (error) {
    throw new Error("Failed to translate pseudocode: " + (error as Error).message);
  }
}
