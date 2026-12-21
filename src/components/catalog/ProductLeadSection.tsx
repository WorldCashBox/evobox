"use client";

import { availability } from "@/lib/availability";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import type { Product } from "@/types/product";
import { Container } from "@/components/layout/Container";
import { LeadForm } from "@/components/ui/LeadForm";

function ProductLeadSectionInner({ product }: { product: Product }) {
  const searchParams = useSearchParams();
  const offer = availability(product);
  const consultation = searchParams.get("mode") === "consultation";

  return (
    <section
      id="lead-form"
      className="scroll-mt-24 border-b border-[var(--line)] bg-[var(--paper-muted)] py-14"
      aria-label={consultation ? "Консультация" : "Заявка на товар"}
    >
      <Container className="max-w-xl">
        {consultation ? (
          <>
            <h2 className="font-display text-xl font-semibold text-[var(--ink)]">
              Консультация по {product.name}
            </h2>
            <p className="mt-2 text-sm text-[var(--ink-soft)]">
              Ответим на вопросы по комплектам и подключению.
            </p>
            <LeadForm
              formType="consultation"
              productName={product.name}
              productSlug={product.slug}
              title="Получить консультацию"
              submitLabel="Запросить звонок"
              className="mt-6"
            />
          </>
        ) : (
          <>
            <h2 className="font-display text-xl font-semibold text-[var(--ink)]">
              {offer.action} · {product.name}
            </h2>
            <p className="mt-2 text-sm text-[var(--ink-soft)]">
              {offer.orderable ? "Уточним комплект, условия доставки и сроки запуска." : "Менеджер свяжется с вами и уточнит наличие и сроки поступления."}
            </p>
            <LeadForm
              formType={offer.orderable ? "product" : "consultation"}
              productName={offer.action + " · " + product.name}
              productSlug={product.slug}
              title={offer.action}
              submitLabel="Отправить заявку"
              className="mt-6"
            />
          </>
        )}
        <p className="mt-8 text-center text-sm text-[var(--ink-soft)]">
          {consultation ? (
            <>
              Есть вопрос по товару?{" "}
              <a
                href={`/catalog/${product.slug}?mode=product#lead-form`}
                className="font-medium text-ink-accent underline-offset-4 hover:underline"
              >
                {offer.action}
              </a>
            </>
          ) : (
            <>
              Нужна только консультация?{" "}
              <a
                href={`/catalog/${product.slug}?mode=consultation#lead-form`}
                className="font-medium text-ink-accent underline-offset-4 hover:underline"
              >
                Запросить консультацию
              </a>
            </>
          )}
        </p>
      </Container>
    </section>
  );
}

export function ProductLeadSection({ product }: { product: Product }) {
  return (
    <Suspense
      fallback={
        <section className="scroll-mt-24 border-b border-[var(--line)] bg-[var(--paper-muted)] py-14">
          <Container className="max-w-xl">
            <div className="h-64 animate-pulse rounded-[var(--radius-lg)] bg-[var(--paper)]" aria-hidden />
          </Container>
        </section>
      }
    >
      <ProductLeadSectionInner product={product} />
    </Suspense>
  );
}
