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
    <div className={cn("space-y-5", className)}>
      {sections.map((section, idx) => {
        if (section.type === "image" && section.src) {
          const alt = section.alt || section.caption || "";
          return (
            <figure key={idx} className="overflow-hidden rounded-2xl bg-slate-100">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={section.src}
                  alt={alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 768px"
                />
              </div>
              {(section.caption || section.alt) && (
                <figcaption className="px-4 py-2 text-center text-sm text-slate-500">
                  {section.caption || section.alt}
                </figcaption>
              )}
            </figure>
          );
        }
        if (section.type === "h2") {
          return (
            <h2
              key={idx}
              className="scroll-mt-28 border-l-4 border-[var(--brand-accent)] pl-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.65rem]"
            >
              {section.content as string}
            </h2>
          );
        }
        if (section.type === "h3") {
          return (
            <h3 key={idx} className="text-xl font-semibold text-slate-900">
              {section.content as string}
            </h3>
          );
        }
        if (section.type === "ul") {
          return (
            <ul key={idx} className="list-disc space-y-2 pl-6 text-slate-700 marker:text-[var(--brand-accent)]">
              {(section.content as string[]).map((item, i) => (
                <li key={i} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={idx} className="text-base leading-relaxed text-slate-700 sm:text-[1.05rem] sm:leading-8">
            {section.content as string}
          </p>
        );
      })}
    </div>
  );
}
