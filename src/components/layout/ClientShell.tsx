"use client";

import type { ReactNode } from "react";
import { LeadRequestDialog } from "@/components/lead/LeadRequestDialog";
import { EvaAssistant } from "@/components/eva/EvaAssistant";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { EvaProvider } from "@/contexts/EvaContext";
import { LeadModalProvider } from "@/contexts/LeadModalContext";

export function ClientShell({ children }: { children: ReactNode }) {
  return (
    <LeadModalProvider>
      <EvaProvider>
        <a
          href="#main"
          className="sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:block focus:h-auto focus:w-auto focus:overflow-visible focus:rounded-lg focus:border focus:border-slate-200 focus:bg-white focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-slate-900 focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[var(--brand-accent)]"
        >
          Перейти к содержимому
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <LeadRequestDialog />
        <EvaAssistant />
      </EvaProvider>
    </LeadModalProvider>
  );
}
