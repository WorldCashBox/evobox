"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useLeadModal } from "@/contexts/LeadModalContext";
import { useEva } from "@/contexts/EvaContext";
import { Reveal } from "@/components/motion/Reveal";

type CtaBandProps = {
  title: string;
  description: string;
  primaryLabel?: string;
  secondaryLabel?: string;
};

export function CtaBand({
  title,
  description,
  primaryLabel = "Оставить заявку",
  secondaryLabel = "Спросить Эву",
}: CtaBandProps) {
  const { openModal } = useLeadModal();
  const { openEva } = useEva();

  return (
    <section className="bg-[var(--ink)] py-14 sm:py-16">
      <Reveal className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">{description}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button
            type="button"
            size="lg"
            className="border-0 bg-[var(--signal)] text-white hover:bg-[var(--signal-hover)]"
            onClick={() => openModal()}
          >
            {primaryLabel}
          </Button>
          <button
            type="button"
            className="text-sm font-medium text-white/65 transition-colors hover:text-white"
            onClick={() => openEva(true)}
          >
            {secondaryLabel}
          </button>
        </div>
      </Reveal>
      <p className="mx-auto mt-6 max-w-6xl px-4 text-xs text-white/45 sm:px-6 lg:px-8">
        Или напишите на{" "}
        <Link href="/contacts" className="underline-offset-2 hover:underline">
          странице контактов
        </Link>
        .
      </p>
    </section>
  );
}
