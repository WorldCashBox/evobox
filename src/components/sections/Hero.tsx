import Image from "next/image";
import { homeAnchors } from "@/data/navigation";
import { BrandMark } from "@/components/layout/BrandMark";
import { Container } from "@/components/layout/Container";
import { HeroActions } from "@/components/sections/HeroActions";

const HERO_TERMINAL = "/images/hero-terminal-photoroom.png";

export function Hero() {
  return (
    <section
      id={homeAnchors.hero}
      className="relative scroll-mt-24 min-h-[min(90vh,880px)] overflow-hidden bg-[var(--ink)] pb-16 pt-12 text-white sm:pb-24 sm:pt-16"
    >
      <div className="hero-ambient" aria-hidden />

      <Container className="relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="text-center lg:col-span-6 lg:text-left">
            <div className="hero-rise">
              <BrandMark href={null} size="lg" className="text-white" />
            </div>
            <p className="hero-rise hero-rise-delay-1 mt-4 font-display text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
              Партнёр Эвотор · Владивосток
            </p>
            <h1 className="hero-rise hero-rise-delay-2 mt-6 font-display text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[2.35rem] lg:leading-[1.15]">
              Кассы Эвотор — цены как на официальном сайте
            </h1>
            <p className="hero-rise hero-rise-delay-2 mx-auto mt-5 max-w-md text-pretty text-base leading-relaxed text-white/75 sm:text-lg lg:mx-0">
              Подбор, ФН, регистрация и поддержка. Эва поможет выбрать модель за минуту.
            </p>
            <HeroActions />
          </div>

          <div className="relative mx-auto w-full max-w-md lg:col-span-6 lg:max-w-none">
            <div
              className="pointer-events-none absolute inset-8 -z-0 rounded-full bg-[radial-gradient(circle,rgba(255,102,0,0.25),transparent_65%)] blur-2xl"
              aria-hidden
            />
            <div className="hero-rise hero-rise-delay-2 relative aspect-[555/352] w-full">
              <Image
                src={HERO_TERMINAL}
                alt="Смарт-терминал Эвотор"
                fill
                className="object-contain object-center drop-shadow-[0_20px_50px_rgba(0,0,0,0.55)]"
                sizes="(max-width: 1024px) 100vw, 48vw"
                priority
              />
            </div>
          </div>
        </div>
      </Container>
      <div className="receipt-edge absolute inset-x-0 bottom-0" aria-hidden />
    </section>
  );
}
