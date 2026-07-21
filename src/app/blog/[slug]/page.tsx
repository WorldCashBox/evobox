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
      <section className="border-b border-slate-200 bg-slate-50 py-6 sm:py-8">
        <Container className="max-w-3xl">
          <Link
            href="/blog"
            className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-[var(--brand-accent)]"
          >
            <ArrowLeft className="size-4 shrink-0" aria-hidden />
            Все материалы
          </Link>
          <nav aria-label="Хлебные крошки">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-500">
              <li>
                <Link href="/blog" className="hover:text-[var(--brand-accent)]">
                  Полезные материалы
                </Link>
              </li>
              <li aria-hidden className="text-slate-300">
                /
              </li>
              <li className="max-w-[min(100%,28rem)] truncate text-slate-800" aria-current="page">
                {article.title}
              </li>
            </ol>
          </nav>
        </Container>
      </section>

      <article className="py-10 sm:py-14">
        <Container className="max-w-3xl">
          <header>
            <time dateTime={article.publishedAt} className="text-sm font-medium text-slate-500">
              {formatArticleDate(article.publishedAt)}
              {article.updatedAt !== article.publishedAt && (
                <>
                  {" "}
                  ·{" "}
                  <time dateTime={article.updatedAt} className="text-slate-400">
                    обновлено {formatArticleDate(article.updatedAt)}
                  </time>
                </>
              )}
            </time>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-balance text-slate-900 sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
              {article.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">{article.description}</p>
            {article.coverImage?.src && (
              <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={article.coverImage.src}
                  alt={article.coverImage.alt || article.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            {article.keywords.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Ключевые темы">
                {article.keywords.map((keyword) => (
                  <li
                    key={keyword}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600"
                  >
                    {keyword}
                  </li>
                ))}
              </ul>
            )}
          </header>

          <div className="mt-10">
            <ArticleSections sections={article.sections} />
          </div>

          <ArticleFaq items={article.faq} />

          {related.length > 0 && (
            <aside className="mt-14 border-t border-slate-200 pt-10" aria-labelledby="related-articles-title">
              <h2 id="related-articles-title" className="text-lg font-semibold text-slate-900">
                Ещё по теме
              </h2>
              <ul className="mt-4 space-y-3">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/blog/${item.slug}`}
                      className="group block rounded-xl border border-slate-200 bg-white px-4 py-3 transition-colors hover:border-[var(--brand-accent)]/40 hover:bg-orange-50/30"
                    >
                      <p className="font-medium text-slate-900 group-hover:text-[var(--brand-accent)]">{item.title}</p>
                      <p className="mt-1 line-clamp-2 text-sm text-slate-600">{item.description}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </Container>
      </article>

      <section id="article-consultation" className="scroll-mt-24 border-t border-slate-200 bg-slate-50 py-14">
        <Container className="max-w-xl">
          <h2 className="text-xl font-semibold text-slate-900">Остались вопросы по теме?</h2>
          <p className="mt-2 text-sm text-slate-600">
            Опишите задачу — менеджер EVOBOX свяжется с вами. Или{" "}
            <Link href="/catalog" className="font-medium text-[var(--brand-accent)] hover:underline">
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
