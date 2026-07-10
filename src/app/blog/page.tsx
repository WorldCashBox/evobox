import Link from "next/link";
import { BookOpen } from "lucide-react";
import { BLOG_REVALIDATE_SECONDS, listArticles } from "@/lib/articles";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils/cn";
import { Container } from "@/components/layout/Container";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { Button } from "@/components/ui/button";
import { LeadForm } from "@/components/ui/LeadForm";

export const revalidate = BLOG_REVALIDATE_SECONDS;

export const metadata = buildMetadata({
  title: "Полезные материалы — кассы Эвотор, маркировка, 54-ФЗ",
  description:
    "Статьи и гайды EVOBOX: выбор смарт-терминала Эвотор, регистрация ККТ, маркировка, интеграции и автоматизация торговли.",
  path: "/blog",
  keywords: [
    "статьи про Эвотор",
    "маркировка товаров",
    "онлайн-касса 54-ФЗ",
    "автоматизация магазина",
    "смарт-терминал",
  ],
});

export default async function BlogPage() {
  const articles = await listArticles();

  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-white via-white to-slate-50 py-14 sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 top-0 h-64 w-64 rounded-full bg-[var(--brand-accent-soft)] blur-3xl"
        />
        <Container>
          <div className="flex max-w-3xl flex-col gap-4">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--brand-accent)]/20 bg-[var(--brand-accent-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--brand-accent-hover)]">
              <BookOpen className="size-3.5" aria-hidden />
              База знаний EVOBOX
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.65rem] lg:leading-tight">
              Полезные материалы
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Практические статьи про смарт-терминалы Эвотор, регистрацию касс, маркировку и автоматизацию — без
              лишней теории, с фокусом на реальные задачи бизнеса.
            </p>
          </div>
        </Container>
      </section>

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
              <BookOpen className="mx-auto size-10 text-slate-300" aria-hidden />
              <h2 className="mt-4 text-xl font-semibold text-slate-900">Скоро появятся новые материалы</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Мы готовим статьи про выбор касс, маркировку и работу с Эвотор. А пока — задайте вопрос менеджеру.
              </p>
              <Button asChild className="mt-6">
                <Link href="#blog-consultation">Задать вопрос</Link>
              </Button>
            </div>
          )}
        </Container>
      </section>

      <section id="blog-consultation" className="scroll-mt-24 border-t border-slate-200 bg-slate-50 py-14">
        <Container className="max-w-xl">
          <h2 className="text-xl font-semibold text-slate-900">Нужна консультация по кассе?</h2>
          <p className="mt-2 text-sm text-slate-600">
            Подберём модель Эвотор, поможем с регистрацией ККТ и настройкой под вашу нишу.
          </p>
          <LeadForm formType="consultation" className="mt-6" title="Задать вопрос" submitLabel="Отправить" />
        </Container>
      </section>
    </>
  );
}
