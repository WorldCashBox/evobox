import Link from "next/link";
import { homeAnchors } from "@/data/navigation";
import { BrandMark } from "@/components/layout/BrandMark";
import { Container } from "@/components/layout/Container";
import { HeroPrimaryCta } from "@/components/sections/HeroActions";
import { HeroVisual } from "@/components/sections/HeroVisual";

/**
 * Warm dealer hero — bold marketing register: depth, glow, staggered copy.
 */
export function Hero() {
  return (
    <section
      id={homeAnchors.hero}
      className="hero-stage relative scroll-mt-24 overflow-hidden pb-20 pt-12 sm:pb-24 sm:pt-16 lg:min-h-[min(92vh,880px)] lg:pb-28 lg:pt-20"
    >
      <div className="hero-bg-base pointer-events-none absolute inset-0" aria-hidden />
      <div className="hero-bg-warm pointer-events-none absolute inset-0" aria-hidden />
      <div className="hero-bg-cool pointer-events-none absolute inset-0" aria-hidden />
      <div className="hero-bg-grid pointer-events-none absolute inset-0" aria-hidden />
      <div className="hero-light-refract" aria-hidden />
      <div className="hero-light-refract-rim" aria-hidden />
      <div className="hero-floor-fade pointer-events-none absolute inset-x-0 bottom-0 h-32" aria-hidden />

      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-x-14 xl:gap-x-20">
          <div className="max-w-xl text-white lg:py-6">
            <div className="hero-enter">
              <BrandMark href={null} size="lg" className="text-white" />
            </div>
            <p className="hero-enter hero-enter-d1 mt-5 text-sm font-medium tracking-wide text-orange-100/80">
              Партнёр Эвотор · Владивосток
            </p>
            <h1 className="hero-enter-bold hero-enter-d2 mt-6 font-display text-balance text-[1.75rem] font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.85rem] xl:text-[3.15rem]">
              Кассы Эвотор для вашей точки{" "}
              <span className="hero-headline-glow">во Владивостоке</span>
            </h1>
            <p className="hero-enter hero-enter-d3 mt-5 max-w-md text-pretty text-base leading-relaxed text-orange-50/95 sm:text-lg">
              Подберём модель, соберём комплект и доведём до первого чека. Эва поможет за пару
              вопросов — менеджер подтвердит условия.
            </p>
            <div className="hero-enter hero-enter-d4 mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <HeroPrimaryCta className="hero-cta-glow" />
              <Link
                href="/catalog"
                className="text-sm font-medium text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                Смотреть каталог
              </Link>
              <Link
                href="/promotions"
                className="text-sm font-semibold text-[var(--signal-bright)] underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                Смотреть акции
              </Link>
            </div>
            <ul className="hero-enter hero-enter-d5 mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs font-medium text-orange-100/75 sm:text-sm">
              <li>Подбор под нишу</li>
              <li>Запуск под ключ</li>
              <li>Рассрочка 3–6 мес.</li>
            </ul>
          </div>

          <HeroVisual />
        </div>
      </Container>
    </section>
  );
}
