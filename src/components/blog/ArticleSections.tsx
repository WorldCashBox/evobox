import Image from "next/image";
import type { ArticleSection } from "@/types/article";
import { cn } from "@/lib/utils/cn";

export function ArticleSections({
  sections,
  className,
}: {
  sections: ArticleSection[];
  className?: string;
}) {
  if (!sections.length) return null;

  return (
    <div className={cn("space-y-6", className)}>
      {sections.map((section, idx) => {
        if (section.type === "image" && section.src) {
          const alt = section.alt || section.caption || "";
          return (
            <figure
              key={idx}
              className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--paper-muted)]"
            >
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={section.src}
                  alt={alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 768px"
                />
              </div>
              {section.caption || section.alt ? (
                <figcaption className="px-4 py-2 text-center text-sm text-[var(--ink-soft)]">
                  {section.caption || section.alt}
                </figcaption>
              ) : null}
            </figure>
          );
        }
        if (section.type === "h2") {
          return (
            <h2
              key={idx}
              className="scroll-mt-28 font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-[1.65rem]"
            >
              {section.content as string}
            </h2>
          );
        }
        if (section.type === "h3") {
          return (
            <h3 key={idx} className="font-display text-xl font-semibold text-[var(--ink)]">
              {section.content as string}
            </h3>
          );
        }
        if (section.type === "ul") {
          return (
            <ul key={idx} className="space-y-2.5">
              {(section.content as string[]).map((item, i) => (
                <li key={i} className="flex gap-2.5 text-[var(--ink-soft)]">
                  <span className="mt-2.5 size-1 shrink-0 rounded-full bg-[var(--mint)]" aria-hidden />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p
            key={idx}
            className="max-w-prose text-base leading-relaxed text-[var(--ink-soft)] sm:text-[1.05rem] sm:leading-8"
          >
            {section.content as string}
          </p>
        );
      })}
    </div>
  );
}
