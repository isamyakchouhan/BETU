import { NextResponse } from "next/server";
import type { EngineContext } from "@/lib/types";

/* =========================================================
   BETU — /api/chat
   Optional remote LLM adapter (OpenAI-compatible chat completions).
   Keys are read server-side only — never shipped to the client.

   When LLM_API_KEY is unset, this route answers honestly that the
   local engine is active (the client already runs the local engine,
   so it won't call the LLM fallback in normal operation).
   ========================================================= */

export const runtime = "nodejs";

interface ChatBody {
  message: string;
  context?: Partial<EngineContext>;
}

export async function POST(req: Request) {
  let body: ChatBody;
  try {
    body = (await req.json()) as ChatBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!body.message || typeof body.message !== "string") {
    return NextResponse.json(
      { error: "`message` (string) is required" },
      { status: 400 }
    );
  }

  if (typeof body.message !== "string" || body.message.length > 4000) {
    return NextResponse.json(
      { error: "Message too long" },
      { status: 400 }
    );
  }

  const key = process.env.LLM_API_KEY;
  const baseUrl = process.env.LLM_BASE_URL ?? "https://api.openai.com/v1";
  const model = process.env.LLM_MODEL ?? "gpt-4o-mini";

  if (!key) {
    return NextResponse.json({
      text: "(Server AI not configured — running the BETU local engine, which is what you're hearing.)",
      provider: "local",
      demo: true,
    });
  }

  try {
    const ctx = body.context ?? {};
    const persona = ctx.personality ?? "friendly";
    const system = [
      `You are ${ctx.aiName ?? "BETU"}, a personal AI voice companion.`,
      "You speak with natural warmth — short, human, conversational responses for speech.",
      `Personality: ${persona}.`,
      ctx.customPersonality
        ? `Custom behaviour instructions: ${ctx.customPersonality}`
        : undefined,
      ctx.language === "Hinglish"
        ? "Respond in natural Hinglish (mix of Hindi and English)."
        : ctx.language === "Hindi"
          ? "Respond in Hindi (natural Devanagari-influenced speech)."
          : undefined,
      "Be concise when appropriate, warm, and never robotic. Avoid repeating the user's name in every line.",
    ]
      .filter(Boolean)
      .join(" ");

    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: system },
          ...(ctx.history ?? []).slice(-6).map((h) => ({
            role: h.role === "user" ? "user" : "assistant",
            content: h.text,
          })),
          { role: "user", content: body.message },
        ],
        temperature: 0.75,
        max_tokens: 260,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("LLM provider error", res.status, errText);
      return NextResponse.json(
        { error: "LLM provider error", detail: errText, provider: "llm" },
        { status: 502 }
      );
    }

    const data = await res.json();
    const text: string =
      data?.choices?.[0]?.message?.content?.trim() ?? "";

    return NextResponse.json({ text, provider: "llm" });
  } catch (err) {
    console.error("BETU /api/chat error", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}