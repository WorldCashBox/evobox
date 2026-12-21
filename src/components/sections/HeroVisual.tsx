"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils/cn";

const HERO_TERMINAL = "/images/hero-terminal-photoroom.png";

/**
 * Hero product stage — pointer parallax + scroll depth on fine pointers only.
 * CSS handles drift/pulse; JS adds subtle follow for marketing drama.
 */
export function HeroVisual({ className }: { className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [motion, setMotion] = useState({ px: 0, py: 0, scroll: 0 });
  const [live, setLive] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduced || !fine) return;

    setLive(true);
    const root = rootRef.current;
    if (!root) return;

    let raf = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onMove = (e: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = (e.clientX - cx) / (rect.width / 2);
      const ny = (e.clientY - cy) / (rect.height / 2);
      targetX = Math.max(-1, Math.min(1, nx)) * 18;
      targetY = Math.max(-1, Math.min(1, ny)) * 12;
    };

    const onScroll = () => {
      const y = Math.min(window.scrollY, 520);
      setMotion((m) => ({ ...m, scroll: y * 0.14 }));
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      setMotion((m) => ({ ...m, px: currentX, py: currentY }));
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const parallaxStyle =
    live
      ? {
          transform: `translate3d(${motion.px}px, ${motion.py + motion.scroll}px, 0)`,
        }
      : undefined;

  return (
    <div
      ref={rootRef}
      className={cn("hero-enter-media relative mx-auto w-full max-w-md lg:max-w-none lg:justify-self-end", className)}
    >
      <div
        className="pointer-events-none absolute left-1/2 top-[42%] -z-20 size-[min(120vw,640px)] -translate-x-1/2 -translate-y-1/2"
        aria-hidden
      >
        <div className="hero-glow-orbit size-full rounded-full" />
      </div>
      <div
        className="hero-glow-core pointer-events-none absolute inset-0 -z-10 scale-125 rounded-full"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-1/2 top-[58%] -z-[5] size-[88%] -translate-x-1/2 -translate-y-1/2"
        aria-hidden
      >
        <div className="hero-glow-ring size-full rounded-full" />
      </div>

      <div
        className={cn("hero-parallax-stage relative", live && "hero-parallax-live")}
        style={parallaxStyle}
      >
        <div className="hero-terminal-drift relative mx-auto aspect-[555/352] w-full max-w-lg lg:ml-auto lg:max-w-[34rem] xl:max-w-[38rem]">
          <Image
            src={HERO_TERMINAL}
            alt="Касса Эвотор — сервис и техподдержка Эвобокс"
            fill
            className="hero-terminal-img object-contain object-center"
            sizes="(max-width: 1024px) 90vw, 580px"
            quality={95}
            priority
          />
        </div>
      </div>
    </div>
  );
}
