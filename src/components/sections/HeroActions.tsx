"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useEva } from "@/contexts/EvaContext";
import { useLeadModal } from "@/contexts/LeadModalContext";

export function HeroActions() {
  const { openModal } = useLeadModal();
  const { openEva } = useEva();

  return (
    <div className="hero-rise hero-rise-delay-3 mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Button
        type="button"
        size="lg"
        className="w-full border-0 bg-[var(--signal)] text-white shadow-[0_0_40px_rgba(255,102,0,0.3)] hover:bg-[var(--signal-hover)] sm:w-auto"
        onClick={() => openModal()}
      >
        Подобрать кассу
      </Button>
      <Button
        type="button"
        size="lg"
        variant="outline"
        className="w-full border-white/35 bg-transparent text-white hover:bg-white/10 hover:text-white sm:w-auto"
        onClick={() => openEva(true)}
      >
        Спросить Эву
      </Button>
      <Button
        type="button"
        size="lg"
        variant="ghost"
        className="w-full text-white/80 hover:bg-white/10 hover:text-white sm:w-auto"
        asChild
      >
        <Link href="/catalog">Каталог</Link>
      </Button>
    </div>
  );
}
