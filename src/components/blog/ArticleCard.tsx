import Image from "next/image";
import Link from "next/link";
import { formatArticleDate } from "@/lib/articles";
import type { ArticleListItem } from "@/types/article";

export function ArticleCard({ article }: { article: ArticleListItem }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      {article.coverImage?.src ? (
        <div className="relative aspect-[16/9] w-full bg-slate-100">
          <Image
            src={article.coverImage.src}
            alt={article.coverImage.alt || article.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-6">
        <time dateTime={article.publishedAt} className="text-xs font-medium uppercase tracking-wide text-slate-500">
          {formatArticleDate(article.publishedAt)}
        </time>
        <h2 className="mt-3 text-xl font-bold tracking-tight text-slate-900 group-hover:text-[var(--brand-accent)]">
          <Link href={`/news/${article.slug}`} className="after:absolute after:inset-0">
            {article.title}
          </Link>
        </h2>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 line-clamp-3">{article.description}</p>
        {article.keywords.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Темы статьи">
            {article.keywords.slice(0, 3).map((keyword) => (
              <li
                key={keyword}
                className="rounded-full bg-[var(--brand-accent-soft)] px-2.5 py-1 text-xs font-medium text-[var(--brand-accent-hover)]"
              >
                {keyword}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
