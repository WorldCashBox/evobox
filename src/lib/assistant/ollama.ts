const OLLAMA_URL = (process.env.OLLAMA_URL ?? "http://127.0.0.1:11434").replace(/\/$/, "");
const OLLAMA_MODEL = process.env.OLLAMA_MODEL ?? "qwen2.5:3b";
const OLLAMA_FALLBACK_MODEL = (process.env.OLLAMA_FALLBACK_MODEL ?? "qwen2.5:1.5b").trim();
const OLLAMA_TIMEOUT_MS = Number(process.env.OLLAMA_TIMEOUT_MS ?? 90_000);

const CHAT_OPTIONS = {
  temperature: 0.3,
  num_ctx: Number(process.env.OLLAMA_NUM_CTX ?? 2048),
  num_predict: Number(process.env.OLLAMA_NUM_PREDICT ?? 180),
  num_gpu: 0,
};

export type ChatTurn = { role: "user" | "assistant"; content: string };

function isCudaError(message: string): boolean {
  return /cuda|gpu|ptx|stack-based buffer/i.test(message);
}

function friendlyOllamaError(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);

  if (error instanceof Error && error.name === "AbortError") {
    return "Ollama не ответила вовремя. Попробуйте снова через минуту.";
  }

  if (isCudaError(message)) {
    return "Ollama: ошибка GPU/CUDA. Нужен режим CPU или обновление драйвера.";
  }

  return message;
}

export async function checkOllamaHealth(): Promise<{
  ok: boolean;
  model: string;
  models?: string[];
  hasModel?: boolean;
  error?: string;
}> {
  try {
    const response = await fetch(`${OLLAMA_URL}/api/tags`, {
      signal: AbortSignal.timeout(8_000),
    });
    if (!response.ok) return { ok: false, model: OLLAMA_MODEL, error: `HTTP ${response.status}` };

    const data = (await response.json()) as { models?: { name?: string; model?: string }[] };
    const models = (data.models ?? []).map((m) => m.name ?? m.model ?? "");
    const hasModel = models.some(
      (name) => name === OLLAMA_MODEL || name.startsWith(`${OLLAMA_MODEL.split(":")[0]}:`),
    );

    return { ok: true, models, hasModel, model: OLLAMA_MODEL };
  } catch (error) {
    return {
      ok: false,
      model: OLLAMA_MODEL,
      error: error instanceof Error ? error.message : "Ollama unavailable",
    };
  }
}

async function requestChat(model: string, messages: { role: string; content: string }[]): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), OLLAMA_TIMEOUT_MS);

  try {
    const response = await fetch(`${OLLAMA_URL}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        model,
        stream: false,
        messages,
        options: CHAT_OPTIONS,
        keep_alive: process.env.OLLAMA_KEEP_ALIVE ?? "10m",
      }),
    });

    const raw = await response.text();

    if (!response.ok) {
      throw new Error(`Ollama HTTP ${response.status}: ${raw.slice(0, 300)}`);
    }

    const data = JSON.parse(raw) as { message?: { content?: string } };
    const answer = data.message?.content?.trim();

    if (!answer) {
      throw new Error("Ollama returned empty response");
    }

    return answer;
  } finally {
    clearTimeout(timer);
  }
}

export async function chatWithOllama({
  system,
  user,
  history = [],
}: {
  system: string;
  user: string;
  history?: ChatTurn[];
}): Promise<string> {
  const prior = history
    .filter((turn) => (turn.role === "user" || turn.role === "assistant") && typeof turn.content === "string")
    .map((turn) => ({ role: turn.role, content: turn.content.trim() }))
    .filter((turn) => turn.content);

  const messages = [{ role: "system", content: system }, ...prior, { role: "user", content: user }];

  const models = [OLLAMA_MODEL];
  if (OLLAMA_FALLBACK_MODEL && OLLAMA_FALLBACK_MODEL !== OLLAMA_MODEL) {
    models.push(OLLAMA_FALLBACK_MODEL);
  }

  let lastError: unknown;

  for (const model of models) {
    try {
      return await requestChat(model, messages);
    } catch (error) {
      lastError = error;
      console.error(`Ollama model ${model} failed:`, error);
    }
  }

  throw new Error(friendlyOllamaError(lastError));
}
