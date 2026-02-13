import OpenAI from "openai";
import { GENERATOR_PROMPT } from "./prompts";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function runGenerator(plan: string, existingCode: string, mode: string) {
  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: GENERATOR_PROMPT },
      {
        role: "user",
        content: `
MODE: ${mode}

PLAN:
${plan}

EXISTING CODE (if modifying):
${existingCode}

Generate deterministic React UI code.
`,
      },
    ],
    temperature: 0,
  });

  return response.choices[0].message.content || "";
}
