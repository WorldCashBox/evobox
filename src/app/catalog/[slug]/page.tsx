import { availability } from "@/lib/availability";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  formatProductPrice,
  getProductBySlug,
  getRelatedProducts,
  listProducts,
} from "@/lib/catalog";
import { buildMetadata, baseUrl } from "@/lib/seo";
import { getProductSeoOverride } from "@/data/product-seo";
import { Container } from "@/components/layout/Container";
import { ProductGallery } from "@/components/catalog/ProductGallery";
import { ProductLeadSection } from "@/components/catalog/ProductLeadSection";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/button";
import { LeadForm } from "@/components/ui/LeadForm";
import { ProductCard } from "@/components/ui/ProductCard";
import { productJsonLd } from "@/lib/schema";
import { ksoProductSlug } from "@/data/kso";

type PageProps = { params: { slug: string } };

export const revalidate = 300;

export async function generateStaticParams() {
  const products = await listProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const product = await getProductBySlug(params.slug);
  if (!product) return {};
  const priceLabel = formatProductPrice(product);
  const seo = getProductSeoOverride(product.slug);
  const isEvopointBlack = product.slug === "evopoint-black";
  const title =
    seo?.title ??
    (isEvopointBlack
      ? `${product.name} — купить в Эвобокс Владивосток`
      : `${product.name} — купить во Владивостоке`);
  const description =
    seo?.descriptionTemplate(priceLabel) ??
    (isEvopointBlack
      ? `${product.shortDescription} Официальный партнёр Эвотор ??????? во Владивостоке: поставка, подключение и сервис. Цена ${priceLabel}.`
      : `${product.name}. ${product.shortDescription} Цена ${priceLabel}. Условия подключения уточняйте в ??????? во Владивостоке.`);
  return buildMetadata({
    title: availability(product).orderable ? title : product.name + " — EVOBOX Владивосток",
    description: availability(product).orderable ? description : product.shortDescription + " " + availability(product).label + ".",
    path: `/catalog/${product.slug}`,
    image: product.image.startsWith("http")
      ? product.image
      : `${baseUrl.replace(/\/$/, "")}${product.image}`,
    keywords: [
      product.name,
      product.category,
      "купить Эвотор Владивосток",
      "Эвобокс",
      "Владивосток",
      ...(product.tags ?? []),
    ],
  });
}

export default async function ProductPage({ params }: PageProps) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();

  const discontinued = product.status !== "current";
  const offer = availability(product);
  const related = await getRelatedProducts(product, 3);
  const seo = getProductSeoOverride(product.slug);

  return (
    <>
      <JsonLd data={productJsonLd(product)} />
      <section className="border-b border-[var(--line)] bg-[var(--paper-muted)] py-8 sm:py-10">
        <Container>
          <nav className="text-sm text-[var(--ink-soft)]" aria-label="Хлебные крошки">
            <Link href="/catalog" className="hover:text-ink-accent">
              Каталог
            </Link>
            <span className="mx-2" aria-hidden>
              /
            </span>
            <Link
              href={`/catalog?category=${encodeURIComponent(product.category)}`}
              className="hover:text-ink-accent"
            >
              {product.category}
            </Link>
            <span className="mx-2" aria-hidden>
              /
            </span>
            <span className="text-[var(--ink)]">{product.name}</span>
          </nav>
        </Container>
      </section>

      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-12 sm:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <ProductGallery
              name={product.name}
              image={product.image}
              gallery={product.gallery}
            />
            <div className="hero-enter hero-enter-d1">
              <p className="text-sm text-[var(--ink-soft)]">{product.category}</p>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-4 text-lg text-[var(--ink-soft)]">{product.shortDescription}</p>
              <p className="mt-4 font-display text-2xl font-bold text-ink-accent">
                {formatProductPrice(product)}
              </p>
              <p className="mt-3 break-words font-medium text-[var(--ink)]">{offer.label}</p>
              {product.statusNote ? (
                <p className="mt-3 rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--paper-muted)] px-3 py-2 text-sm text-[var(--ink)]">
                  {product.statusNote}
                </p>
              ) : null}
              <p className="mt-6 text-sm leading-relaxed text-[var(--ink-soft)]">{product.fullDescription}</p>
              {product.slug === ksoProductSlug ? (
                <p className="mt-4 text-sm">
                  <Link href="/kso" className="font-semibold text-ink-accent underline-offset-4 hover:underline">
                    Подробнее о КСО — лендинг самообслуживания
                  </Link>
                </p>
              ) : null}
              {seo?.partnerIncludes?.length ? (
                <div className="mt-6 rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--paper-muted)] p-4">
                  <h2 className="font-display text-sm font-semibold text-[var(--ink)]">
                    {product.slug === "evotor-5-st" ? "Дополнительно к кассе без ФН" : "Что входит у ??????? во Владивостоке"}
                  </h2>
                  <ul className="mt-3 space-y-1.5">
                    {seo.partnerIncludes.map((item) => (
                      <li key={item} className="flex gap-2 text-sm text-[var(--ink)]">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-[var(--mint)]" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {product.highlights?.length > 0 ? (
                <ul className="mt-4 space-y-1.5">
                  {product.highlights.map((h) => (
                    <li key={h} className="flex gap-2 text-sm text-[var(--ink)]">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-[var(--mint)]" aria-hidden />
                      {h}
                    </li>
                  ))}
                </ul>
              ) : null}
              <p className="mt-4 text-xs text-[var(--ink-soft)]">
                Актуальные цены и комплекты уточняйте у менеджера Эвобокс.
              </p>
              <h2 className="mt-8 font-display text-sm font-semibold text-[var(--ink)]">Характеристики</h2>
              <dl className="mt-3 divide-y divide-[var(--line)] border-t border-[var(--line)]">
                {product.specifications.map((s) => (
                  <div key={s.label} className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3 sm:gap-4">
                    <dt className="text-sm text-[var(--ink-soft)]">{s.label}</dt>
                    <dd className="text-sm font-medium text-[var(--ink)] sm:col-span-2">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 flex flex-wrap gap-3">
                {!discontinued ? (
                  <>
                    <Button asChild>
                      <Link href={`/catalog/${product.slug}?mode=product#lead-form`}>
                        {offer.action}
                      </Link>
                    </Button>
                    <Button asChild variant="accent">
                      <Link href={`/catalog/${product.slug}?mode=consultation#lead-form`}>
                        Получить консультацию
                      </Link>
                    </Button>
                  </>
                ) : (
                  <Button asChild>
                    <Link href="#lead-form">Подобрать аналог</Link>
                  </Button>
                )}
                <Button asChild variant="secondary">
                  <Link href="/catalog">Назад в каталог</Link>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {related.length > 0 ? (
        <section className="border-b border-[var(--line)] bg-[var(--paper)] py-14">
          <Container>
            <Reveal>
              <h2 className="font-display text-xl font-semibold text-[var(--ink)]">С этим часто берут</h2>
              <div className="mt-8 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
                {related.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </Reveal>
          </Container>
        </section>
      ) : null}

      {!discontinued ? <ProductLeadSection product={product} /> : null}
      {discontinued ? (
        <section id="lead-form" className="border-b border-[var(--line)] bg-[var(--paper-muted)] py-14">
          <Container className="max-w-xl">
            <h2 className="font-display text-xl font-semibold text-[var(--ink)]">
              Помощь с заменой оборудования
            </h2>
            <p className="mt-2 text-sm text-[var(--ink-soft)]">
              Подберём актуальную модель Эвотор вместо снятой с производства.
            </p>
            <LeadForm
              formType="equipment"
              productName={`Замена: ${product.name}`}
              productSlug={product.slug}
              title="Подобрать замену"
              submitLabel="Отправить"
              className="mt-6"
            />
          </Container>
        </section>
      ) : null}
    </>
  );
}

export const dynamic = 'force-dynamic';
