"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { X } from "lucide-react";
import { useEva } from "@/contexts/EvaContext";
import { useLeadModal } from "@/contexts/LeadModalContext";
import { businessTypes } from "@/data/eva";
import assistantFaq from "@/data/assistant/faq.json";
import { formatProductPrice, getProductBySlug as getSeedProduct } from "@/data/products";
import { trackEvaLead } from "@/lib/yandex-metrika";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils/cn";

type Step = "welcome" | "business" | "needs" | "result" | "chat";

type ChatMsg = { role: "eva" | "user"; text: string; isError?: boolean };

type CatalogProduct = {
  id: string;
  slug: string;
  name: string;
  priceFromRub: number;
  status: "current" | "archive" | "discontinued";
  category: string;
  image: string;
  shortDescription: string;
  priceNote?: string;
};

type Suggestion = { id: string; label: string };

const NEED_OPTIONS = [
  { id: "marking", label: "Маркировка / ЕГАИС" },
  { id: "acquiring", label: "Эквайринг и СБП" },
  { id: "mobile", label: "Мобильность / выезд" },
  { id: "horeca", label: "Меню и общепит" },
  { id: "start", label: "Старт под ключ" },
] as const;

const WELCOME_CHIPS = assistantFaq.entries.filter((e) => e.id !== "fallback").slice(0, 4);

const DEFAULT_WELCOME =
  assistantFaq.welcome ||
  "Я Эва. Помогу подобрать кассу Эвотор. Спросите или пройдите короткий подбор.";

export function EvaAssistant() {
  const { isOpen, skipWelcome, closeEva, openEva } = useEva();
  const { openModal } = useLeadModal();
  const [step, setStep] = useState<Step>("welcome");
  const [businessId, setBusinessId] = useState<string | null>(null);
  const [needs, setNeeds] = useState<string[]>([]);
  const [catalog, setCatalog] = useState<CatalogProduct[]>([]);
  const [messages, setMessages] = useState<ChatMsg[]>([{ role: "eva", text: DEFAULT_WELCOME }]);
  const [input, setInput] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [chatBusy, setChatBusy] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setStep(skipWelcome ? "business" : "welcome");
    }
  }, [isOpen, skipWelcome]);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/catalog")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { products?: CatalogProduct[] } | null) => {
        if (!cancelled && data?.products) setCatalog(data.products);
      })
      .catch(() => {
        /* seed fallback below */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (step !== "chat") return;
    let cancelled = false;
    fetch("/api/assistant/suggestions")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { welcome?: string; suggestions?: Suggestion[] } | null) => {
        if (cancelled || !data) return;
        if (data.welcome) {
          setMessages((m) => (m.length === 1 && m[0]?.role === "eva" ? [{ role: "eva", text: data.welcome! }] : m));
        }
        if (data.suggestions?.length) setSuggestions(data.suggestions);
      })
      .catch(() => {
        setSuggestions(WELCOME_CHIPS.map((e) => ({ id: e.id, label: e.label })));
      });
    return () => {
      cancelled = true;
    };
  }, [step]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, chatBusy, step]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const recommendations = useMemo(() => {
    const bt = businessTypes.find((b) => b.id === businessId);
    const slugs = bt?.productSlugs ?? ["evotor-7-3", "evotor-6", "evotor-5i"];
    return slugs
      .map((s) => {
        const live = catalog.find((p) => p.slug === s);
        if (live) return live;
        const seed = getSeedProduct(s);
        if (!seed) return null;
        return {
          id: seed.id,
          slug: seed.slug,
          name: seed.name,
          priceFromRub: seed.priceFromRub,
          status: seed.status,
          category: seed.category,
          image: seed.image,
          shortDescription: seed.shortDescription,
          priceNote: seed.priceNote,
        } satisfies CatalogProduct;
      })
      .filter((p): p is CatalogProduct => Boolean(p));
  }, [businessId, catalog]);

  function reset() {
    abortRef.current?.abort();
    abortRef.current = null;
    setChatBusy(false);
    setStep("welcome");
    setBusinessId(null);
    setNeeds([]);
    setMessages([{ role: "eva", text: DEFAULT_WELCOME }]);
    setInput("");
    setSuggestions([]);
  }

  function toggleNeed(id: string) {
    setNeeds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function historyForApi(msgs: ChatMsg[]): { role: "user" | "assistant"; content: string }[] {
    return msgs
      .filter((m) => !m.isError)
      .map((m) => ({
        role: m.role === "eva" ? ("assistant" as const) : ("user" as const),
        content: m.text,
      }))
      .slice(-6);
  }

  async function askEva(text: string, priorMessages?: ChatMsg[]) {
    const trimmed = text.trim();
    if (!trimmed || chatBusy) return;

    const prior = priorMessages ?? messages;
    const nextMessages: ChatMsg[] = [...prior, { role: "user", text: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setChatBusy(true);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch("/api/assistant/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          message: trimmed,
          history: historyForApi(prior),
        }),
      });

      const data = (await res.json().catch(() => null)) as { answer?: string; error?: string } | null;

      if (!res.ok) {
        throw new Error(data?.error || `Ошибка ${res.status}`);
      }

      const answer =
        data?.answer?.trim() ||
        "Не удалось получить ответ. Попробуйте ещё раз или оставьте заявку менеджеру.";

      setMessages((m) => [...m, { role: "eva", text: answer }]);
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        setMessages((m) => [...m, { role: "eva", text: "Ответ остановлен." }]);
      } else {
        setMessages((m) => [
          ...m,
          {
            role: "eva",
            text: "Сейчас не могу ответить. Попробуйте ещё раз или оставьте заявку менеджеру.",
            isError: true,
          },
        ]);
      }
    } finally {
      setChatBusy(false);
      if (abortRef.current === controller) abortRef.current = null;
    }
  }

  function stopChat() {
    abortRef.current?.abort();
  }

  function openLeadFromEva() {
    trackEvaLead({ businessId, needs });
    closeEva();
    openModal();
  }

  const chips = suggestions.length
    ? suggestions
    : WELCOME_CHIPS.map((e) => ({ id: e.id, label: e.label }));

  return (
    <>
      <button
        type="button"
        onClick={() => openEva(false)}
        className={cn(
          "btn-press motion-fab-enter fixed bottom-5 right-5 z-[var(--z-eva)] min-h-11 rounded-[var(--radius-md)] bg-[var(--signal)] px-4 py-3 text-sm font-semibold text-white hover:bg-[var(--signal-hover)]",
          isOpen && "pointer-events-none invisible",
        )}
        aria-label="Открыть ассистента Эву"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        Эва
      </button>

      <Dialog
        open={isOpen}
        onOpenChange={(open) => {
          if (!open) {
            closeEva();
            setTimeout(reset, 200);
          }
        }}
      >
        <DialogContent
          showCloseButton={false}
          motion="corner"
          className={cn(
            // Keep default DialogContent z (modal+1): z-eva (90) sits under overlay (100) and blocks clicks.
            "fixed bottom-5 right-5 left-auto top-auto flex h-[min(640px,calc(100vh-2.5rem))] w-[min(400px,calc(100vw-1.5rem))] max-w-none translate-x-0 translate-y-0 flex-col gap-0 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--paper)] p-0",
          )}
        >
          <div className="flex items-center justify-between border-b border-[var(--line)] bg-[var(--ink)] px-4 py-3 text-white">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--signal)] font-display text-sm font-bold">
                Э
              </div>
              <div>
                <DialogTitle className="font-display text-sm font-semibold text-white">Эва</DialogTitle>
                <p className="text-xs text-white/65">Ассистент EVOBOX</p>
              </div>
            </div>
            <DialogClose
              className="btn-press inline-flex size-11 items-center justify-center rounded-[var(--radius-md)] text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
              aria-label="Закрыть"
            >
              <X className="size-5" />
            </DialogClose>
          </div>

          <div className="flex-1 overflow-y-auto bg-[var(--paper)] p-4">
            {step === "welcome" && (
              <div className="space-y-4">
                <p className="text-sm leading-relaxed text-[var(--ink-soft)]">
                  Привет! Я <strong className="text-[var(--ink)]">Эва</strong>. Помогу подобрать кассу Эвотор
                  под ваш бизнес во Владивостоке.
                </p>
                <Button type="button" className="w-full" onClick={() => setStep("business")}>
                  Подобрать кассу
                </Button>
                <Button type="button" variant="outline" className="w-full" onClick={() => setStep("chat")}>
                  Задать вопрос
                </Button>
                <div>
                  <p className="text-sm text-[var(--ink-soft)]">Частые вопросы</p>
                  <ul className="mt-2 overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)]">
                    {WELCOME_CHIPS.map((f) => (
                      <li key={f.id} className="border-b border-[var(--line)] last:border-b-0">
                        <button
                          type="button"
                          className="block w-full bg-[var(--paper)] px-3 py-3 text-left text-sm text-[var(--ink)] transition-colors hover:bg-[var(--paper-muted)]"
                          onClick={() => {
                            const base: ChatMsg[] = [{ role: "eva", text: DEFAULT_WELCOME }];
                            setStep("chat");
                            setMessages(base);
                            void askEva(f.label, base);
                          }}
                        >
                          {f.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {step === "business" && (
              <div className="space-y-2">
                <p className="text-sm font-medium text-[var(--ink)]">Какой у вас бизнес?</p>
                <ul className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)]">
                  {businessTypes.map((b) => (
                    <li key={b.id} className="border-b border-[var(--line)] last:border-b-0">
                      <button
                        type="button"
                        className="w-full bg-[var(--paper)] px-4 py-3 text-left text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--paper-muted)]"
                        onClick={() => {
                          setBusinessId(b.id);
                          setStep("needs");
                        }}
                      >
                        {b.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {step === "needs" && (
              <div className="space-y-3">
                <p className="text-sm font-medium text-[var(--ink)]">Что важно? (можно несколько)</p>
                <ul className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)]">
                  {NEED_OPTIONS.map((n) => (
                    <li key={n.id} className="border-b border-[var(--line)] last:border-b-0">
                      <button
                        type="button"
                        className={cn(
                          "w-full px-4 py-3 text-left text-sm font-medium transition-colors",
                          needs.includes(n.id)
                            ? "bg-[var(--ink-accent-soft)] text-ink-accent"
                            : "bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--paper-muted)]",
                        )}
                        onClick={() => toggleNeed(n.id)}
                        aria-pressed={needs.includes(n.id)}
                      >
                        {n.label}
                      </button>
                    </li>
                  ))}
                </ul>
                <Button type="button" className="mt-1 w-full" onClick={() => setStep("result")}>
                  Показать рекомендации
                </Button>
              </div>
            )}

            {step === "result" && (
              <div className="space-y-4">
                <p className="text-sm text-[var(--ink-soft)]">
                  Вот что обычно подходит. Цены «от», как у Эвотор.
                </p>
                <ul className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)]">
                  {recommendations.map((p) =>
                    p ? (
                      <li key={p.id} className="border-b border-[var(--line)] last:border-b-0">
                        <Link
                          href={`/catalog/${p.slug}`}
                          onClick={closeEva}
                          className="flex gap-3 bg-[var(--paper)] p-3 transition-colors hover:bg-[var(--paper-muted)]"
                        >
                          <div className="relative size-14 shrink-0 overflow-hidden rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--paper-muted)]">
                            <Image src={p.image} alt="" fill className="object-contain p-1" sizes="56px" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-[var(--ink)]">{p.name}</p>
                            <p className="text-sm tabular-nums text-ink-accent">{formatProductPrice(p)}</p>
                          </div>
                        </Link>
                      </li>
                    ) : null,
                  )}
                </ul>
                <Button type="button" className="w-full" onClick={openLeadFromEva}>
                  Оставить заявку менеджеру
                </Button>
                <Button type="button" variant="outline" className="w-full" onClick={reset}>
                  Начать заново
                </Button>
              </div>
            )}

            {step === "chat" && (
              <div className="space-y-3">
                <div className="space-y-2.5" aria-live="polite">
                  {messages.map((m, i) => (
                    <div
                      key={`${m.role}-${i}`}
                      className={cn(
                        "max-w-[90%] rounded-[var(--radius-md)] px-3 py-2 text-sm leading-relaxed",
                        m.role === "eva"
                          ? m.isError
                            ? "bg-red-50 text-red-900"
                            : "bg-[var(--paper-muted)] text-[var(--ink)]"
                          : "ml-auto bg-[var(--signal)] text-white",
                      )}
                    >
                      {m.text}
                    </div>
                  ))}
                  {chatBusy ? (
                    <div className="max-w-[90%] rounded-[var(--radius-md)] bg-[var(--paper-muted)] px-3 py-2 text-sm text-[var(--ink-soft)]">
                      Эва печатает…
                    </div>
                  ) : null}
                  <div ref={messagesEndRef} />
                </div>

                {!chatBusy && messages.filter((m) => m.role === "user").length === 0 ? (
                  <div>
                    <p className="text-xs text-[var(--ink-soft)]">Быстрые вопросы</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {chips.slice(0, 6).map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          className="rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--paper)] px-2.5 py-1.5 text-left text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--paper-muted)]"
                          onClick={() => void askEva(s.label)}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            )}
          </div>

          {step === "chat" ? (
            <div className="border-t border-[var(--line)] bg-[var(--paper)] p-3">
              <form
                className="flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  void askEva(input);
                }}
              >
                <label className="sr-only" htmlFor="eva-chat-input">
                  Вопрос Эве
                </label>
                <input
                  id="eva-chat-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ваш вопрос…"
                  disabled={chatBusy}
                  className="min-h-11 min-w-0 flex-1 rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--paper)] px-3 text-sm text-[var(--ink)] outline-none placeholder:text-[var(--ink-soft)] focus-visible:ring-2 focus-visible:ring-[var(--signal)] disabled:opacity-60"
                />
                {chatBusy ? (
                  <Button type="button" size="sm" variant="outline" className="min-h-11 shrink-0" onClick={stopChat}>
                    Стоп
                  </Button>
                ) : (
                  <Button type="submit" size="sm" className="min-h-11 shrink-0" disabled={!input.trim()}>
                    Отправить
                  </Button>
                )}
              </form>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                <button
                  type="button"
                  className="inline-flex min-h-9 items-center text-xs font-medium text-ink-accent underline-offset-4 hover:underline"
                  onClick={openLeadFromEva}
                >
                  Оставить заявку
                </button>
                <button
                  type="button"
                  className="inline-flex min-h-9 items-center text-xs font-medium text-[var(--ink-soft)] underline-offset-4 hover:underline"
                  onClick={() => setStep("business")}
                >
                  Или подобрать кассу по шагам
                </button>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
