import Image from "next/image";
import Link from "next/link";
import { BrandMark } from "@/components/layout/BrandMark";
import { Container } from "@/components/layout/Container";
import { ksoContent, formatKsoPrice, ksoProductSlug } from "@/data/kso";
import { KsoHeroCta } from "@/components/kso/KsoHeroCta";

export function KsoHero() {
  const { hero } = ksoContent;

  return (
    <section className="relative min-h-[min(92vh,820px)] overflow-hidden bg-[var(--ink)]">
      <div className="absolute inset-0" aria-hidden>
        <Image
          src={hero.image}
          alt=""
          fill
          priority
          className="object-cover object-right opacity-95"
          sizes="100vw"
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--ink)] from-[18%] via-[var(--ink)]/80 via-[50%] to-transparent to-[92%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/65 via-transparent to-[var(--ink)]/25" />
      </div>

      <Container className="relative z-10 flex min-h-[min(92vh,820px)] flex-col justify-end pb-14 pt-28 sm:pb-20 sm:pt-32">
        <div className="max-w-xl text-white">
          <BrandMark href={null} size="lg" className="text-white" />
          <p className="mt-5 text-sm font-medium tracking-wide text-orange-100/80">{hero.eyebrow}</p>
          <h1 className="mt-4 text-balance font-display text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl">
            {hero.title}
          </h1>
          <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-orange-50/95 sm:text-lg">
            {hero.subtitle}
          </p>
          <p className="mt-6 font-display text-2xl font-bold text-[var(--signal-bright)]">
            {formatKsoPrice()}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <KsoHeroCta label={hero.ctaPrimary} />
            <Link
              href={`/catalog/${ksoProductSlug}`}
              className="text-sm font-semibold text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              {hero.ctaSecondary}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
