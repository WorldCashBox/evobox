"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils/cn";

type ProductGalleryProps = {
  name: string;
  image: string;
  gallery?: string[];
};

export function ProductGallery({ name, image, gallery }: ProductGalleryProps) {
  const shots = gallery?.length ? gallery : [image];
  const [active, setActive] = useState(0);
  const current = shots[active] ?? image;

  return (
    <div className="space-y-3">
      <div className="hero-enter-media relative aspect-square max-h-[440px] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--paper)] lg:max-h-none">
        <Image
          src={current}
          alt={name}
          fill
          className="object-contain p-6"
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
        />
      </div>
      {shots.length > 1 ? (
        <ul className="flex flex-wrap gap-2" aria-label="Галерея товара">
          {shots.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Фото ${i + 1}`}
                aria-pressed={i === active}
                className={cn(
                  "relative size-16 overflow-hidden rounded-[var(--radius-sm)] border bg-[var(--paper-muted)] transition-colors sm:size-[4.5rem]",
                  i === active
                    ? "border-[var(--signal)] ring-2 ring-[var(--signal)]/30"
                    : "border-[var(--line)] hover:border-[var(--signal)]/50",
                )}
              >
                <Image src={src} alt="" fill className="object-contain p-1.5" sizes="72px" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
