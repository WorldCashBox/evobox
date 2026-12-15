import Image from "next/image";
import Link from "next/link";
import { getActivePromotions } from "@/lib/promotions";
import { getCurrentProducts } from "@/lib/catalog";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";

/**
 * Dense mid-page beat: cutout flush on black + active promo.
 * Same black as the PNG — no plate/frame; edge fade softens the cropped wrist.
 */
export async function HomeSpotlightSection() {
  const promo = (await getActivePromotions())[0];
  const products = await getCurrentProducts();
  const product = products.find(p => p.slug === "evotor-6") ?? products.find(p => p.slug === "evotor-7-3");

  if (!promo || !product) return null;

  return (
    <section className="bg-[var(--paper)] py-16 sm:py-20">
      <Container>
        <Reveal>
          <div className="grid items-stretch overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line)] bg-black lg:grid-cols-12">
            <div className="relative min-h-[280px] overflow-hidden bg-black lg:col-span-7 lg:min-h-[420px]">
              <Image
                src="/images/hero-evotor-6.png"
                alt={product.name}
                fill
                className="card-media-zoom scale-[1.06] object-cover object-[42%_55%]"
                sizes="(max-width: 1024px) 100vw, 58vw"
                quality={90}
                priority={false}
              />
              <div
                className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-black to-transparent lg:w-[18%]"
                aria-hidden
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-black to-transparent"
                aria-hidden
              />
            </div>
            <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:col-span-5 lg:px-12 lg:py-14">
              <p className="text-sm text-white/55">{promo.shortTitle}</p>
              <h2 className="mt-3 font-display text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
                {promo.title}
              </h2>
              <p className="mt-4 text-pretty text-sm leading-relaxed text-white/70 sm:text-base">
                {promo.description}
              </p>
              {promo.priceHint ? (
                <p className="mt-6 font-display text-lg font-semibold text-[var(--signal-bright)]">
                  {promo.priceHint}
                </p>
              ) : null}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  href={`/promotions/${promo.slug}`}
                  className="btn-press inline-flex h-11 items-center rounded-lg bg-[var(--signal)] px-5 text-sm font-semibold text-white hover:bg-[var(--signal-hover)]"
                >
                  {promo.ctaLabel}
                </Link>
                <Link
                  href={`/catalog/${product.slug}`}
                  className="text-sm font-medium text-white/65 transition-colors hover:text-white"
                >
                  {product.name}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
