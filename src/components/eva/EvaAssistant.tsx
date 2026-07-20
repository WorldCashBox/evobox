"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { MessageCircle, Sparkles, X } from "lucide-react";
import { useEva } from "@/contexts/EvaContext";
import { useLeadModal } from "@/contexts/LeadModalContext";
import { businessTypes, evaFaq, matchEvaFaq } from "@/data/eva";
import { formatProductPrice, getProductBySlug as getSeedProduct } from "@/data/products";
import { trackEvaLead } from "@/lib/yandex-metrika";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

type Step = "welcome" | "business" | "needs" | "result" | "chat";

type ChatMsg = { role: "eva" | "user"; text: string };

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

const NEED_OPTIONS = [
  { id: "marking", label: "Маркировка / ЕГАИС" },
  { id: "acquiring", label: "Эквайринг и СБП" },
  { id: "mobile", label: "Мобильность / выезд" },
  { id: "horeca", label: "Меню и общепит" },
  { id: "start", label: "Старт под ключ" },
] as const;

export function EvaAssistant() {
  const { isOpen, skipWelcome, closeEva, openEva } = useEva();
  const { openModal } = useLeadModal();
  const [step, setStep] = useState<Step>("welcome");
  const [businessId, setBusinessId] = useState<string | null>(null);
  const [needs, setNeeds] = useState<string[]>([]);
  const [catalog, setCatalog] = useState<CatalogProduct[]>([]);
  const [messages, setMessages] = useState<ChatMsg[]>([
    { role: "eva", text: "Я Эва — помогу подобрать кассу Эвотор. Спросите или пройдите короткий подбор." },
  ]);
  const [input, setInput] = useState("");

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
    setStep("welcome");
    setBusinessId(null);
    setNeeds([]);
    setMessages([
      { role: "eva", text: "Я Эва — помогу подобрать кассу Эвотор. Спросите или пройдите короткий подбор." },
    ]);
    setInput("");
  }

  function toggleNeed(id: string) {
    setNeeds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function sendChat() {
    const text = input.trim();
    if (!text) return;
    const faq = matchEvaFaq(text);
    const answer =
      faq?.answer ??
      "Могу подсказать по моделям, ценам, ФН, регистрации и маркировке. Или давайте подберём кассу по вопросам — нажмите «Подобрать».";
    setMessages((m) => [...m, { role: "user", text }, { role: "eva", text: answer }]);
    setInput("");
  }

  function openLeadFromEva() {
    trackEvaLead({ businessId, needs });
    closeEva();
    openModal();
  }

  return (
    <>
      <button
        type="button"
        onClick={() => openEva(false)}
        className={cn(
          "fixed bottom-5 right-5 z-[90] flex items-center gap-2 rounded-full bg-[var(--brand-accent)] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/30 transition hover:bg-[var(--brand-accent-hover)]",
          isOpen && "pointer-events-none opacity-0",
        )}
        aria-label="Открыть ассистента Эву"
      >
        <Sparkles className="size-4" aria-hidden />
        Эва
      </button>

      {isOpen ? (
        <div
          className="fixed bottom-5 right-5 z-[95] flex h-[min(640px,calc(100vh-2.5rem))] w-[min(400px,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          role="dialog"
          aria-label="Ассистент Эва"
        >
          <div className="flex items-center justify-between border-b border-slate-100 bg-[var(--brand-dark)] px-4 py-3 text-white">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-[var(--brand-accent)] text-lg font-bold">
                Э
              </div>
              <div>
                <p className="text-sm font-semibold">Эва</p>
                <p className="text-xs text-white/70">Ассистент EVOBOX · Эвотор</p>
              </div>
            </div>
            <button
              type="button"
              className="rounded-lg p-2 text-white/80 hover:bg-white/10 hover:text-white"
              aria-label="Закрыть"
              onClick={() => {
                closeEva();
                setTimeout(reset, 200);
              }}
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {step === "welcome" && (
              <div className="space-y-4">
                <p className="text-sm leading-relaxed text-slate-700">
                  Привет! Я <strong>Эва</strong> — помогу подобрать кассу Эвотор под ваш бизнес во Владивостоке.
                </p>
                <Button type="button" className="w-full" onClick={() => setStep("business")}>
                  Подобрать кассу
                </Button>
                <Button type="button" variant="outline" className="w-full" onClick={() => setStep("chat")}>
                  <MessageCircle className="mr-2 size-4" />
                  Задать вопрос
                </Button>
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Частые вопросы</p>
                  {evaFaq.slice(0, 4).map((f) => (
                    <button
                      key={f.question}
                      type="button"
                      className="block w-full rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-left text-sm text-slate-700 hover:border-[var(--brand-accent)]/40"
                      onClick={() => {
                        setStep("chat");
                        setMessages((m) => [
                          ...m,
                          { role: "user", text: f.question },
                          { role: "eva", text: f.answer },
                        ]);
                      }}
                    >
                      {f.question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === "business" && (
              <div className="space-y-3">
                <p className="text-sm font-medium text-slate-900">Какой у вас бизнес?</p>
                {businessTypes.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-left text-sm font-medium text-slate-800 hover:border-[var(--brand-accent)] hover:bg-[var(--brand-accent-soft)]"
                    onClick={() => {
                      setBusinessId(b.id);
                      setStep("needs");
                    }}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            )}

            {step === "needs" && (
              <div className="space-y-3">
                <p className="text-sm font-medium text-slate-900">Что важно? (можно несколько)</p>
                {NEED_OPTIONS.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    className={cn(
                      "w-full rounded-xl border px-4 py-3 text-left text-sm font-medium",
                      needs.includes(n.id)
                        ? "border-[var(--brand-accent)] bg-[var(--brand-accent-soft)] text-[var(--brand-accent-hover)]"
                        : "border-slate-200 text-slate-800 hover:border-[var(--brand-accent)]/50",
                    )}
                    onClick={() => toggleNeed(n.id)}
                  >
                    {n.label}
                  </button>
                ))}
                <Button type="button" className="mt-2 w-full" onClick={() => setStep("result")}>
                  Показать рекомендации
                </Button>
              </div>
            )}

            {step === "result" && (
              <div className="space-y-4">
                <p className="text-sm text-slate-700">Вот что обычно подходит. Цены — «от», как у Эвотор.</p>
                <div className="space-y-3">
                  {recommendations.map((p) =>
                    p ? (
                      <Link
                        key={p.id}
                        href={`/catalog/${p.slug}`}
                        onClick={closeEva}
                        className="flex gap-3 rounded-xl border border-slate-200 p-3 hover:border-[var(--brand-accent)]/50"
                      >
                        <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-slate-50">
                          <Image src={p.image} alt="" fill className="object-contain p-1" sizes="64px" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-900">{p.name}</p>
                          <p className="text-sm text-[var(--brand-accent)]">{formatProductPrice(p)}</p>
                        </div>
                      </Link>
                    ) : null,
                  )}
                </div>
                <Button type="button" className="w-full" onClick={openLeadFromEva}>
                  Оставить заявку менеджеру
                </Button>
                <Button type="button" variant="outline" className="w-full" onClick={reset}>
                  Начать заново
                </Button>
              </div>
            )}

            {step === "chat" && (
              <div className="flex h-full flex-col">
                <div className="flex-1 space-y-3">
                  {messages.map((m, i) => (
                    <div
                      key={`${m.role}-${i}`}
                      className={cn(
                        "max-w-[90%] rounded-2xl px-3 py-2 text-sm leading-relaxed",
                        m.role === "eva"
                          ? "bg-slate-100 text-slate-800"
                          : "ml-auto bg-[var(--brand-accent)] text-white",
                      )}
                    >
                      {m.text}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {step === "chat" ? (
            <div className="border-t border-slate-100 p-3">
              <form
                className="flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  sendChat();
                }}
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ваш вопрос…"
                  className="min-w-0 flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-[var(--brand-accent)] focus:ring-2"
                />
                <Button type="submit" size="sm">
                  Отпр.
                </Button>
              </form>
              <button
                type="button"
                className="mt-2 text-xs font-medium text-[var(--brand-accent)]"
                onClick={() => setStep("business")}
              >
                Или подобрать кассу по шагам →
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
