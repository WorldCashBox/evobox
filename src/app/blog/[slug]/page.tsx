import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BLOG_REVALIDATE_SECONDS,
  formatArticleDate,
  getArticleBySlug,
  getRelatedArticles,
  listArticles,
} from "@/lib/articles";
import { articlePageJsonLd } from "@/lib/schema";
import { articleOgImageUrl, buildMetadata } from "@/lib/seo";
import { coverObjectPosition } from "@/types/article";
import { Container } from "@/components/layout/Container";
import { ArticleFaq } from "@/components/blog/ArticleFaq";
import { ArticleSections } from "@/components/blog/ArticleSections";
import { JsonLd } from "@/components/seo/JsonLd";
import { LeadForm } from "@/components/ui/LeadForm";

export const revalidate = BLOG_REVALIDATE_SECONDS;

type PageProps = { params: { slug: string } };

export async function generateStaticParams() {
  const articles = await listArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const article = await getArticleBySlug(params.slug);
  if (!article) return {};
  return buildMetadata({
    title: article.title,
    description: article.description,
    path: `/blog/${article.slug}`,
    keywords: article.keywords,
    image: articleOgImageUrl(article.slug, article.coverImage?.src),
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
  });
}

export default async function ArticlePage({ params }: PageProps) {
  const article = await getArticleBySlug(params.slug);
  if (!article) notFound();

  const related = await getRelatedArticles(article.slug, article.keywords);

  return (
    <>
      <JsonLd data={articlePageJsonLd(article)} />
      <section className="border-b border-[var(--line)] bg-[var(--paper-muted)] py-6 sm:py-8">
        <Container className="max-w-3xl">
          <Link
            href="/blog"
            className="mb-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[var(--ink-soft)] transition-colors hover:text-ink-accent"
          >
            <ArrowLeft className="size-4 shrink-0" aria-hidden />
            Все материалы
          </Link>
          <nav aria-label="Хлебные крошки">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[var(--ink-soft)]">
              <li>
                <Link href="/blog" className="hover:text-ink-accent">
                  Полезные материалы
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="max-w-[min(100%,28rem)] truncate text-[var(--ink)]" aria-current="page">
                {article.title}
              </li>
            </ol>
          </nav>
        </Container>
      </section>

      <article className="border-b border-[var(--line)] bg-[var(--paper)] py-10 sm:py-14">
        <Container className="max-w-3xl">
          <header>
            <time dateTime={article.publishedAt} className="text-sm text-[var(--ink-soft)]">
              {formatArticleDate(article.publishedAt)}
              {article.updatedAt !== article.publishedAt ? (
                <>
                  {" "}
                  · обновлено {formatArticleDate(article.updatedAt)}
                </>
              ) : null}
            </time>
            <h1 className="mt-3 font-display text-balance text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
              {article.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[var(--ink-soft)]">{article.description}</p>
            {article.coverImage?.src ? (
              <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--paper-muted)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={article.coverImage.src}
                  alt={article.coverImage.alt || article.title}
                  className="h-full w-full object-cover"
                  style={{ objectPosition: coverObjectPosition(article.coverImage) }}
                />
              </div>
            ) : null}
            {article.keywords.length > 0 ? (
              <p className="mt-6 text-sm text-[var(--ink-soft)]" aria-label="Ключевые темы">
                {article.keywords.join(" · ")}
              </p>
            ) : null}
          </header>

          <div className="mt-10">
            <ArticleSections sections={article.sections} />
          </div>

          <ArticleFaq items={article.faq} />

          {related.length > 0 ? (
            <aside className="mt-14 border-t border-[var(--line)] pt-10" aria-labelledby="related-articles-title">
              <h2 id="related-articles-title" className="font-display text-lg font-semibold text-[var(--ink)]">
                Ещё по теме
              </h2>
              <ul className="mt-4 overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)]">
                {related.map((item) => (
                  <li key={item.slug} className="border-b border-[var(--line)] last:border-b-0">
                    <Link
                      href={`/blog/${item.slug}`}
                      className="group block px-4 py-3 transition-colors hover:bg-[var(--paper-muted)]"
                    >
                      <p className="font-medium text-[var(--ink)] group-hover:text-ink-accent">{item.title}</p>
                      <p className="mt-1 line-clamp-2 text-sm text-[var(--ink-soft)]">{item.description}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          ) : null}
        </Container>
      </article>

      <section
        id="article-consultation"
        className="scroll-mt-24 border-b border-[var(--line)] bg-[var(--paper-muted)] py-14"
      >
        <Container className="max-w-xl">
          <h2 className="font-display text-xl font-semibold text-[var(--ink)]">Остались вопросы по теме?</h2>
          <p className="mt-2 text-sm text-[var(--ink-soft)]">
            Опишите задачу — менеджер EVOBOX свяжется с вами. Или{" "}
            <Link href="/catalog" className="font-medium text-ink-accent underline-offset-4 hover:underline">
              посмотрите каталог терминалов
            </Link>
            .
          </p>
          <LeadForm formType="consultation" className="mt-6" title="Задать вопрос" submitLabel="Отправить" />
        </Container>
      </section>
    </>
  );
}
