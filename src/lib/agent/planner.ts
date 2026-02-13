import OpenAI from "openai";
import { PLANNER_PROMPT } from "./prompts";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function runPlanner(intent: string, existingCode: string, mode: string) {
  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: PLANNER_PROMPT },
      {
        role: "user",
        content: `
MODE: ${mode}
USER INTENT: ${intent}

EXISTING CODE (if any):
${existingCode}
`,
      },
    ],
    temperature: 0,
  });

  return response.choices[0].message.content || "{}";
}
