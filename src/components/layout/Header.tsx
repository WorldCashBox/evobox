"use client";

import { Menu, Phone, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useEva } from "@/contexts/EvaContext";
import { useLeadModal } from "@/contexts/LeadModalContext";
import { mainNav } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { formatPhoneHref } from "@/lib/utils/formatPhone";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";
import { Container } from "./Container";

export function Header() {
  const pathname = usePathname();
  const { openModal } = useLeadModal();
  const { openEva } = useEva();
  const [open, setOpen] = useState(false);

  function closeMenu() {
    setOpen(false);
  }

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <Container className="flex h-14 items-center justify-between gap-3 sm:h-16 sm:gap-4">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-1.5 font-bold tracking-tight"
          onClick={closeMenu}
        >
          <span className="rounded-md bg-[var(--evo-orange)] px-2 py-0.5 text-sm text-white">ЭВО</span>
          <span className="rounded-md bg-[var(--evo-green)] px-2 py-0.5 text-sm text-white">BOX</span>
        </Link>

        <nav
          className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 xl:flex"
          aria-label="Основное меню"
        >
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-2.5 py-2 text-sm font-medium transition-colors hover:bg-slate-50 hover:text-[var(--brand-accent)]",
                isActive(item.href) ? "text-[var(--brand-accent)]" : "text-slate-600",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href={formatPhoneHref(siteConfig.phone)}
            className="hidden items-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-semibold text-[var(--brand-accent)] transition-colors hover:bg-orange-50 hover:text-[var(--brand-accent-hover)] md:inline-flex"
            title={siteConfig.phone}
          >
            <Phone className="size-4 shrink-0" aria-hidden />
            <span className="hidden 2xl:inline">{siteConfig.phone}</span>
            <span className="2xl:hidden">Позвонить</span>
          </a>

          <Button
            type="button"
            size="sm"
            variant="outline"
            className="hidden shrink-0 border-[var(--brand-accent)]/30 text-[var(--brand-accent)] hover:bg-[var(--brand-accent-soft)] lg:inline-flex"
            onClick={() => openEva(true)}
          >
            <Sparkles className="mr-1.5 size-3.5" aria-hidden />
            Эва
          </Button>

          <Button
            type="button"
            size="sm"
            className="hidden shrink-0 sm:inline-flex"
            onClick={() => openModal()}
          >
            <span className="hidden lg:inline">Оставить заявку</span>
            <span className="lg:hidden">Заявка</span>
          </Button>

          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      {open && (
        <div id="mobile-nav" className="border-t border-slate-200 bg-white xl:hidden">
          <Container className="py-4">
            <nav className="flex flex-col gap-1" aria-label="Мобильное меню">
              {mainNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-lg px-3 py-2.5 text-base font-medium transition-colors",
                    isActive(item.href)
                      ? "bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]"
                      : "text-slate-800 hover:bg-slate-50",
                  )}
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              ))}

              <p className="mt-4 px-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
                Экосистема
              </p>
              <a
                href={siteConfig.ecosystemSites.main.url}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 transition-colors hover:bg-slate-50"
                rel="noopener noreferrer"
                onClick={closeMenu}
              >
                {siteConfig.ecosystemSites.main.label}
              </a>
              <a
                href={siteConfig.ecosystemSites.digital.url}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 transition-colors hover:bg-slate-50"
                rel="noopener noreferrer"
                onClick={closeMenu}
              >
                {siteConfig.ecosystemSites.digital.label}
              </a>
            </nav>

            <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4">
              <a
                href={formatPhoneHref(siteConfig.phone)}
                className="inline-flex items-center gap-2 px-3 py-2 text-base font-semibold text-[var(--brand-accent)]"
              >
                <Phone className="size-4" aria-hidden />
                {siteConfig.phone}
              </a>
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => {
                  closeMenu();
                  openEva(true);
                }}
              >
                <Sparkles className="mr-2 size-4" aria-hidden />
                Спросить Эву
              </Button>
              <Button
                type="button"
                className="w-full"
                onClick={() => {
                  closeMenu();
                  openModal();
                }}
              >
                Оставить заявку
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
