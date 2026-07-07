import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <Container className="max-w-lg text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-[var(--brand-accent)]">Ошибка 404</p>
        <h1 className="mt-3 text-3xl font-bold text-slate-900">Страница не найдена</h1>
        <p className="mt-4 text-slate-600">
          Возможно, ссылка устарела или страница была перемещена. Перейдите на главную или в каталог Эвотор.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button asChild>
            <Link href="/">На главную</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/catalog">Каталог</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
