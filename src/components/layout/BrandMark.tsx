import Link from "next/link";
import { cn } from "@/lib/utils/cn";

type BrandMarkProps = {
  /** Передайте null, чтобы отрисовать без ссылки (например в hero) */
  href?: string | null;
  className?: string;
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
};

const sizeMap = {
  sm: "text-sm",
  md: "text-base sm:text-lg",
  lg: "text-4xl sm:text-5xl lg:text-6xl",
} as const;

export function BrandMark({ href = "/", className, size = "md", onClick }: BrandMarkProps) {
  const inner = (
    <span
      className={cn(
        "font-display inline-flex items-baseline gap-0.5 font-extrabold tracking-tight",
        sizeMap[size],
        className,
      )}
    >
      <span className="text-[var(--signal)]">ЭВО</span>
      <span>БОКС</span>
    </span>
  );

  if (href === null) return inner;

  return (
    <Link href={href} className="shrink-0" onClick={onClick} aria-label="Эвобокс — на главную">
      {inner}
    </Link>
  );
}
