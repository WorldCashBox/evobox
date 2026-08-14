import Image from "next/image";
import Link from "next/link";
import { formatArticleDate } from "@/lib/articles";
import { coverFocusStyle, type ArticleListItem } from "@/types/article";

export function ArticleCard({ article }: { article: ArticleListItem }) {
  const focusCss = coverFocusStyle(article.coverImage);
  return (
    <article className="group relative flex h-full flex-col bg-[var(--paper)]">
      {article.coverImage?.src ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--line)] bg-[var(--paper-muted)]">
          <Image
            src={article.coverImage.src}
            alt={article.coverImage.alt || article.title}
            fill
            className={`object-cover transition-transform duration-[var(--duration-base)] ease-[var(--ease-out)] ${focusCss?.transform ? "" : "group-hover:scale-[1.02]"}`}
            style={focusCss}
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <time dateTime={article.publishedAt} className="text-xs text-[var(--ink-soft)]">
          {formatArticleDate(article.publishedAt)}
        </time>
        <h2 className="mt-3 font-display text-xl font-bold tracking-tight text-[var(--ink)] group-hover:text-ink-accent">
          <Link href={`/news/${article.slug}`} className="after:absolute after:inset-0">
            {article.title}
          </Link>
        </h2>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--ink-soft)] line-clamp-3">
          {article.description}
        </p>
        {article.keywords.length > 0 ? (
          <p className="mt-5 text-xs leading-snug text-[var(--ink-soft)]">
            {article.keywords.slice(0, 3).join(" · ")}
          </p>
        ) : null}
      </div>
    </article>
  );
}
