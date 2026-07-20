"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useLeadModal } from "@/contexts/LeadModalContext";
import { useEva } from "@/contexts/EvaContext";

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
  const router = useRouter();
  const { openModal } = useLeadModal();
  const { openEva } = useEva();

  return (
    <section className="border-t border-slate-200 bg-[var(--brand-dark)] py-14 sm:py-16">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">{description}</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button
            type="button"
            size="lg"
            className="w-full border-0 bg-[var(--brand-accent)] text-white hover:bg-[var(--brand-accent-hover)] sm:w-auto"
            onClick={() => {
              router.replace("/", { scroll: false });
              openModal();
            }}
          >
            {primaryLabel}
          </Button>
          <Button
            type="button"
            size="lg"
            variant="outline"
            className="w-full border-white/30 bg-white/5 text-white hover:bg-white/10 hover:text-white sm:w-auto"
            onClick={() => openEva(true)}
          >
            {secondaryLabel}
          </Button>
        </div>
      </div>
      <p className="mx-auto mt-4 max-w-6xl px-4 text-xs text-white/50 sm:px-6 lg:px-8">
        Или напишите на{" "}
        <Link href="/contacts" className="underline-offset-2 hover:underline">
          странице контактов
        </Link>
        .
      </p>
    </section>
  );
}
