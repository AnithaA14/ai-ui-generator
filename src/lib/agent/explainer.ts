import OpenAI from "openai";
import { EXPLAINER_PROMPT } from "./prompts";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function runExplainer(plan: string, code: string) {
  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: EXPLAINER_PROMPT },
      {
        role: "user",
        content: `
PLAN:
${plan}

CODE:
${code}

Explain the decisions.
`,
      },
    ],
    temperature: 0.2,
  });

  return response.choices[0].message.content || "";
}
