import Image from "next/image";
import { Sparkles } from "lucide-react";
import { homeAnchors } from "@/data/navigation";
import { Container } from "@/components/layout/Container";
import { HeroActions } from "@/components/sections/HeroActions";

const HERO_TERMINAL = "/images/hero-terminal-photoroom.png";

export function Hero() {
  return (
    <section
      id={homeAnchors.hero}
      className="relative scroll-mt-24 min-h-[min(92vh,920px)] overflow-hidden bg-[var(--brand-dark)] pb-20 pt-14 sm:pb-28 sm:pt-20"
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-black via-[#1a1208] to-[#2d1800]"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_85%_35%,rgba(255,102,0,0.16),transparent_55%)]"
        aria-hidden
      />
      <div className="hero-light-refract" aria-hidden />
      <div className="hero-light-refract-rim" aria-hidden />

      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-x-14">
          <div className="text-center lg:text-left">
            <p className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              <span className="text-[var(--brand-accent)]">EVO</span>BOX
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-orange-100 backdrop-blur-md">
              <Sparkles className="size-3.5 text-[var(--brand-accent-bright)]" aria-hidden />
              Партнёр Эвотор · Владивосток
            </p>
            <h1 className="mt-6 text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Кассы Эвотор с ценами как на официальном сайте
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-white/90 sm:text-lg lg:mx-0">
              Полный каталог, акции, рассрочка и запуск под ключ. Эва поможет подобрать модель за минуту.
            </p>
            <HeroActions />
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none lg:justify-self-end">
            <div
              className="pointer-events-none absolute inset-0 -z-10 scale-110 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,102,0,0.22),transparent_68%)] blur-2xl"
              aria-hidden
            />
            <div className="relative aspect-[555/352] w-full max-w-lg lg:ml-auto lg:max-w-xl">
              <Image
                src={HERO_TERMINAL}
                alt="Смарт-терминал Эвотор"
                fill
                className="object-contain object-center drop-shadow-[0_12px_40px_rgba(0,0,0,0.5)]"
                sizes="(max-width: 1024px) 100vw, 45vw"
                priority
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
