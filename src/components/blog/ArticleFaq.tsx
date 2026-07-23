import type { ArticleFaqItem } from "@/types/article";

export function ArticleFaq({ items }: { items: ArticleFaqItem[] }) {
  if (!items.length) return null;

  return (
    <section className="mt-14 border-t border-[var(--line)] pt-10" aria-labelledby="article-faq-title">
      <h2 id="article-faq-title" className="font-display text-2xl font-bold tracking-tight text-[var(--ink)]">
        Частые вопросы
      </h2>
      <div className="mt-6 divide-y divide-[var(--line)] overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--paper)]">
        {items.map((item, idx) => (
          <details key={idx} className="group px-5 py-1">
            <summary className="cursor-pointer list-none rounded-[var(--radius-sm)] py-4 text-base font-semibold text-[var(--ink)] outline-none transition-colors marker:content-none hover:bg-[var(--paper-muted)] focus-visible:ring-2 focus-visible:ring-[var(--signal)] focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
              <span className="flex items-start justify-between gap-4">
                <span>{item.question}</span>
                <span
                  aria-hidden
                  className="mt-0.5 shrink-0 text-[var(--signal)] transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </span>
            </summary>
            <p className="pb-5 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
