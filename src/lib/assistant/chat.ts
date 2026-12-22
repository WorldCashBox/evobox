import { configured, officeDecision } from "@/lib/sites";
import { FAQ_STRONG_SCORE, matchFaqMessage } from "@/lib/assistant/faq";
import { buildKnowledgeBase } from "@/lib/assistant/knowledge";
import { formatProductPrice, getCurrentProducts } from "@/lib/catalog";
import { chatWithOllama, type ChatTurn } from "@/lib/assistant/ollama";
import { SYSTEM_PROMPT, buildUserMessage, trimAssistantAnswer } from "@/lib/assistant/prompt";

export type AssistantReply = {
  id: string;
  answer: string;
};

export function sanitizeHistory(raw: unknown): ChatTurn[] {
  if (!Array.isArray(raw)) return [];

  const maxTurns = Number(process.env.CHAT_HISTORY_TURNS ?? 6);

  return raw
    .filter(
      (turn): turn is { role: string; content: string } =>
        Boolean(turn) &&
        typeof turn === "object" &&
        (turn.role === "user" || turn.role === "assistant") &&
        typeof turn.content === "string",
    )
    .slice(-maxTurns)
    .map((turn) => ({
      role: turn.role as "user" | "assistant",
      content: turn.content.trim().slice(0, 500),
    }))
    .filter((turn) => turn.content);
}

export async function generateAssistantReply(
  message: string,
  history: ChatTurn[] = [],
): Promise<AssistantReply> {
  const current = await getCurrentProducts().catch(() => []);
  const prices = (kso: boolean) => current.filter(p => kso
    ? p.slug === "evotor-kso-kiosk"
    : ["Смарт-терминалы", "Линейка Power"].includes(p.category))
    .map(p => p.name + " — " + formatProductPrice(p)).join(", ").slice(0, 5000);
  const catalog = current.filter(p => ["Смарт-терминалы", "Линейка Power", "КСО"].includes(p.category)
    || ["fn-15", "fn-36", "scanner-2d", "ofd-evotor", "marking-app"].includes(p.slug))
    .map(p => p.name + " — " + formatProductPrice(p) + ". " + p.shortDescription).join("\n").slice(0, 8000);
  const plan = await officeDecision({ message, history: history.slice(-12), catalog, price: prices(false), kso: prices(true) });
  if (plan) {
    if (plan.kind === "model" && plan.system && plan.user) {
      try {
        const answer = trimAssistantAnswer(await chatWithOllama({ system: plan.system, user: plan.user, history }));
        if (answer) return { id: "llm", answer };
      } catch { /* Office supplied the fallback for this question. */ }
    }
    return { id: plan.reply.id, answer: plan.reply.answer };
  }
  const faqHit = matchFaqMessage(message);
  async function faqReply() {
    if (faqHit.id !== "price" && faqHit.id !== "kso") return { id: faqHit.id, answer: faqHit.answer };
    const list = prices(faqHit.id === "kso");
    return { id: faqHit.id, answer: (list ? list + ". " : "") + "Уточните комплектацию и стоимость у менеджера." };
  }

  // A disconnected Office must never bypass the administrator's text-only mode.
  if (configured() || faqHit.score >= FAQ_STRONG_SCORE) return faqReply();

  try {
    const answer = trimAssistantAnswer(
      await chatWithOllama({
        system: SYSTEM_PROMPT,
        user: buildUserMessage(await buildKnowledgeBase(), message),
        history,
      }),
    );

    return { id: "llm", answer };
  } catch (error) {
    console.warn("Ollama unavailable, FAQ fallback:", error instanceof Error ? error.message : error);
    return faqReply();
  }
}
