"use client";

import { Button } from "@/components/ui/button";
import { useLeadModal } from "@/contexts/LeadModalContext";
import { cn } from "@/lib/utils/cn";

/** Primary hero action — support-first, not product selection. */
export function HeroPrimaryCta({ className }: { className?: string }) {
  const { openModal } = useLeadModal();

  return (
    <Button
      type="button"
      size="lg"
      className={cn(
        "border-0 bg-[var(--signal)] text-white hover:bg-[var(--signal-hover)]",
        className,
      )}
      onClick={() => openModal()}
    >
      Нужна техподдержка
    </Button>
  );
}
