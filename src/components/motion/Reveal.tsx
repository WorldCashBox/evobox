"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils/cn";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger offset in ms when several reveals enter together */
  delay?: number;
  as?: "div" | "section" | "li" | "article";
};

/**
 * Below-fold fade/slide-up. Above-fold and reduced-motion stay visible —
 * no flash-hide on hydrate.
 */
export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const Tag = as as ElementType;
  const ref = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const rect = el.getBoundingClientRect();
    const inView = rect.top < window.innerHeight * 0.9 && rect.bottom > 0;
    if (inView) {
      setVisible(true);
      return;
    }

    setArmed(true);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const style =
    delay > 0 ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined;

  return (
    <Tag
      ref={ref}
      className={cn(
        className,
        armed && !visible && "motion-reveal-pending",
        armed && visible && "motion-reveal-in",
      )}
      style={style}
    >
      {children}
    </Tag>
  );
}
