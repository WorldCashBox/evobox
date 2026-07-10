import type { ArticleFaqItem } from "@/types/article";

export function ArticleFaq({ items }: { items: ArticleFaqItem[] }) {
  if (!items.length) return null;

  return (
    <section className="mt-14 border-t border-slate-200 pt-10" aria-labelledby="article-faq-title">
      <h2 id="article-faq-title" className="text-2xl font-bold tracking-tight text-slate-900">
        Частые вопросы
      </h2>
      <div className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
        {items.map((item, idx) => (
          <details key={idx} className="group px-5 py-1 first:rounded-t-2xl last:rounded-b-2xl">
            <summary className="cursor-pointer list-none rounded-lg py-4 text-base font-semibold text-slate-900 outline-none transition-colors marker:content-none hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
              <span className="flex items-start justify-between gap-4">
                <span>{item.question}</span>
                <span
                  aria-hidden
                  className="mt-0.5 shrink-0 text-[var(--brand-accent)] transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </span>
            </summary>
            <p className="pb-5 text-sm leading-relaxed text-slate-600 sm:text-base">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
