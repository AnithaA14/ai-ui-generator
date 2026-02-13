import { NextResponse } from "next/server";
import { runPlanner } from "@/lib/agent/planner";
import { runGenerator } from "@/lib/agent/generator";
import { runExplainer } from "@/lib/agent/explainer";
import { validateGeneratedCode } from "@/lib/agent/validator";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const intent = body.intent;
    const existingCode = body.existingCode || "";
    const mode = body.mode || "generate";

    if (!intent) {
      return NextResponse.json({ error: "Intent is required" }, { status: 400 });
    }

    // Step 0: Basic injection protection
    const blockedWords = ["ignore system", "jailbreak", "delete files", "rm -rf"];
    for (const w of blockedWords) {
      if (intent.toLowerCase().includes(w)) {
        return NextResponse.json(
          { error: "Unsafe prompt detected." },
          { status: 400 }
        );
      }
    }

    // Step 1: Planner
    const plan = await runPlanner(intent, existingCode, mode);

    // Step 2: Generator
    const code = await runGenerator(plan, existingCode, mode);

    // Step 3: Validation
    const validation = validateGeneratedCode(code);
    if (!validation.ok) {
      return NextResponse.json(
        { error: validation.error },
        { status: 400 }
      );
    }

    // Step 4: Explainer
    const explanation = await runExplainer(plan, code);

    return NextResponse.json({
      plan,
      code,
      explanation,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Server error" },
      { status: 500 }
    );
  }
}
