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
  const faqHit = matchFaqMessage(message);
  async function faqReply() {
    if (faqHit.id !== "price" && faqHit.id !== "kso") return { id: faqHit.id, answer: faqHit.answer };
    const products = (await getCurrentProducts()).filter(p => faqHit.id === "kso"
      ? p.slug === "evotor-kso-kiosk"
      : ["Смарт-терминалы", "Линейка Power"].includes(p.category));
    const prices = products.map(p => p.name + " — " + formatProductPrice(p)).join(", ");
    return { id: faqHit.id, answer: (prices ? prices + ". " : "") + "Уточните комплектацию и стоимость у менеджера." };
  }

  if (faqHit.score >= FAQ_STRONG_SCORE) {
    return faqReply();
  }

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
