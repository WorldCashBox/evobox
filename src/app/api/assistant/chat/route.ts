import { conversation, record } from "../../../../lib/sites";
import { NextResponse } from "next/server";
import { generateAssistantReply, sanitizeHistory } from "../../../../lib/assistant/chat";
import { checkLeadRateLimit } from "../../../../lib/lead/rateLimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
/** LLM может отвечать дольше дефолтного лимита Vercel/proxy */
export const maxDuration = 120;

function clientIp(request: Request): string {
  const xf = request.headers.get("x-forwarded-for");
  if (xf) return xf.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (!checkLeadRateLimit(`assistant-chat:${ip}`, 30, 60_000)) {
    return NextResponse.json({ error: "Слишком много запросов. Попробуйте позже." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректный запрос" }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Некорректный запрос" }, { status: 400 });
  }

  const data = body as { message?: unknown; history?: unknown };
  const message = typeof data.message === "string" ? data.message.slice(0, 500) : "";

  if (!message.trim()) {
    return NextResponse.json({ error: "Пустое сообщение" }, { status: 400 });
  }

  try {
    const conversationId = conversation(true);
    const reply = await generateAssistantReply(message, sanitizeHistory(data.history));
    if (conversationId) await record("turns", { conversationId, message, answer: reply.answer });
    return NextResponse.json(reply);
  } catch (error) {
    console.error("Assistant chat error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Не удалось получить ответ" },
      { status: 500 },
    );
  }
}
