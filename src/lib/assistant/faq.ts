import faqData from "@/data/assistant/faq.json";

export type FaqEntry = {
  id: string;
  label: string;
  keywords: string[];
  answer: string;
};

export type FaqFile = {
  welcome: string;
  entries: FaqEntry[];
};

export const assistantFaq = faqData as FaqFile;

export type FaqMatch = FaqEntry & { score: number };

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/ё/g, "е")
    .replace(/[^a-zа-я0-9\s]/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function matchFaqMessage(message: string): FaqMatch {
  const normalized = normalize(message);
  const fallback = assistantFaq.entries.find((entry) => entry.id === "fallback");
  if (!fallback) {
    throw new Error("assistant FAQ missing fallback entry");
  }

  if (!normalized) {
    return { ...fallback, score: 0 };
  }

  let best: FaqMatch | null = null;

  for (const entry of assistantFaq.entries) {
    if (entry.id === "fallback") continue;

    const labelNorm = normalize(entry.label);
    if (labelNorm && (normalized === labelNorm || normalized.includes(labelNorm))) {
      return { ...entry, score: 100 };
    }

    let score = 0;
    for (const keyword of entry.keywords) {
      if (normalized.includes(normalize(keyword))) {
        score += keyword.length > 4 ? 2 : 1;
      }
    }

    if (!best || score > best.score) {
      best = { ...entry, score };
    }
  }

  if (best && best.score > 0) return best;
  return { ...fallback, score: 0 };
}

export function getSuggestions() {
  return {
    welcome: assistantFaq.welcome,
    suggestions: assistantFaq.entries
      .filter((entry) => entry.id !== "fallback")
      .map((entry) => ({ id: entry.id, label: entry.label })),
  };
}

/** Порог «уверенного» FAQ-хита — сразу ответ без Ollama. */
export const FAQ_STRONG_SCORE = 1;
