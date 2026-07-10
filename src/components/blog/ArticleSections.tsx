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
