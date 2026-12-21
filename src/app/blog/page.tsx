import Link from "next/link";
import { BookOpen } from "lucide-react";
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
  title: "Полезные материалы — кассы Эвотор, маркировка, 54-ФЗ",
  description:
    "Статьи и гайды Эвобокс: выбор смарт-терминала Эвотор, регистрация ККТ, маркировка, интеграции и автоматизация торговли.",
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
      <PageHero
        eyebrow="База знаний"
        title="Полезные материалы"
        description="Практические статьи про смарт-терминалы Эвотор, регистрацию касс, маркировку и автоматизацию — без лишней теории, с фокусом на реальные задачи бизнеса."
      />

      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-14 sm:py-20">
        <Container>
          {articles.length > 0 ? (
            <ul
              className={cn(
                "grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--line)]",
                articles.length === 1 && "mx-auto max-w-md",
                articles.length === 2 && "mx-auto max-w-3xl sm:grid-cols-2",
                articles.length >= 3 && "sm:grid-cols-2 lg:grid-cols-3",
              )}
            >
              {articles.map((article) => (
                <li key={article.slug}>
                  <ArticleCard article={article} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mx-auto max-w-xl border border-dashed border-[var(--line)] bg-[var(--paper)] px-8 py-14 text-center">
              <BookOpen className="mx-auto size-10 text-[var(--ink-soft)]/40" aria-hidden />
              <h2 className="mt-4 font-display text-xl font-semibold text-[var(--ink)]">
                Скоро появятся новые материалы
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                Мы готовим статьи про выбор касс, маркировку и работу с Эвотор. А пока — задайте вопрос менеджеру.
              </p>
              <Button asChild className="mt-6">
                <Link href="#blog-consultation">Задать вопрос</Link>
              </Button>
            </div>
          )}
        </Container>
      </section>

      <section
        id="blog-consultation"
        className="scroll-mt-24 border-b border-[var(--line)] bg-[var(--paper-muted)] py-14"
      >
        <Container className="max-w-xl">
          <h2 className="font-display text-xl font-semibold text-[var(--ink)]">
            Нужна консультация по кассе?
          </h2>
          <p className="mt-2 text-sm text-[var(--ink-soft)]">
            Подберём модель Эвотор, поможем с регистрацией ККТ и настройкой под вашу нишу.
          </p>
          <LeadForm formType="consultation" className="mt-6" title="Задать вопрос" submitLabel="Отправить" />
        </Container>
      </section>
      <CtaBand
        title="Нужен разбор под вашу точку?"
        description="Оставьте заявку — подскажем модель и следующий шаг."
      />
    </>
  );
}
