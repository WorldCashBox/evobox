import Link from "next/link";
import { Newspaper } from "lucide-react";
import { BLOG_REVALIDATE_SECONDS, listArticles } from "@/lib/articles";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils/cn";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { Button } from "@/components/ui/button";
import { LeadForm } from "@/components/ui/LeadForm";
import { CtaBand } from "@/components/layout/CtaBand";

export const revalidate = BLOG_REVALIDATE_SECONDS;

export const metadata = buildMetadata({
  title: "Новости и материалы про Эвотор — EVOBOX",
  description:
    "Новости и практические материалы EVOBOX: выбор касс Эвотор, регистрация ККТ, маркировка и запуск точки во Владивостоке.",
  path: "/news",
  keywords: [
    "новости Эвотор",
    "выбор кассы",
    "регистрация ККТ",
    "маркировка",
    "EVOBOX",
  ],
});

export default async function NewsPage() {
  const articles = await listArticles();

  return (
    <>
      <PageHero
        eyebrow="Новости"
        title="Новости и полезные материалы"
        description="Разборы моделей Эвотор, регистрация ККТ и маркировка — с фокусом на запуск бизнеса во Владивостоке."
      />

      <section className="py-14 sm:py-20">
        <Container>
          {articles.length > 0 ? (
            <div
              className={cn(
                "grid gap-6",
                articles.length === 1 && "mx-auto max-w-md",
                articles.length === 2 && "mx-auto max-w-3xl sm:grid-cols-2",
                articles.length >= 3 && "sm:grid-cols-2 lg:grid-cols-3",
              )}
            >
              {articles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-slate-300 bg-white px-8 py-14 text-center">
              <Newspaper className="mx-auto size-10 text-slate-300" aria-hidden />
              <h2 className="mt-4 text-xl font-semibold text-slate-900">Скоро появятся новости</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Пока можете задать вопрос Эве или менеджеру.
              </p>
              <Button asChild className="mt-6">
                <Link href="#news-consultation">Задать вопрос</Link>
              </Button>
            </div>
          )}
        </Container>
      </section>

      <section id="news-consultation" className="scroll-mt-24 border-t border-slate-200 bg-slate-50 py-14">
        <Container className="max-w-xl">
          <h2 className="text-xl font-semibold text-slate-900">Нужна консультация по кассе?</h2>
          <p className="mt-2 text-sm text-slate-600">
            Подберём модель Эвотор, поможем с регистрацией ККТ и настройкой под вашу нишу.
          </p>
          <LeadForm formType="consultation" className="mt-6" title="Задать вопрос" submitLabel="Отправить" />
        </Container>
      </section>
      <CtaBand title="Хотите разбор под вашу точку?" description="Оставьте заявку — пришлём варианты с ценами «от»." />
    </>
  );
}
