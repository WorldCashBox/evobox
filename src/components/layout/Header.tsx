"use client";

import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useEva } from "@/contexts/EvaContext";
import { useLeadModal } from "@/contexts/LeadModalContext";
import { mainNav, secondaryNav } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { formatPhoneHref } from "@/lib/utils/formatPhone";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";
import { BrandMark } from "./BrandMark";
import { Container } from "./Container";

export function Header() {
  const pathname = usePathname();
  const { openModal } = useLeadModal();
  const { openEva } = useEva();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function closeMenu() {
    setOpen(false);
  }

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header
      className={cn(
        "motion-header sticky top-0 z-[var(--z-header)] border-b border-[var(--line)] bg-[var(--paper)]/95 backdrop-blur-md",
        scrolled && "motion-header-scrolled",
      )}
    >
      <Container className="flex h-[var(--header-h)] items-center justify-between gap-3">
        <BrandMark size="md" onClick={closeMenu} className="text-[var(--ink)]" />

        <nav
          className="hidden min-w-0 flex-1 items-center justify-center gap-1 lg:flex"
          aria-label="Основное меню"
        >
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive(item.href)
                  ? "text-ink-accent"
                  : "text-[var(--ink-soft)] hover:bg-[var(--paper-muted)] hover:text-[var(--ink)]",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={formatPhoneHref(siteConfig.phone)}
            className="hidden items-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-semibold text-ink-accent transition-colors hover:bg-[var(--ink-accent-soft)] md:inline-flex"
            title={siteConfig.phone}
          >
            <Phone className="size-4 shrink-0" aria-hidden />
            <span className="hidden xl:inline">{siteConfig.phone}</span>
            <span className="xl:hidden">Звонок</span>
          </a>

          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="hidden text-ink-accent hover:bg-[var(--ink-accent-soft)] lg:inline-flex"
            onClick={() => openEva(true)}
          >
            Эва
          </Button>

          <Button type="button" size="sm" className="hidden sm:inline-flex" onClick={() => openModal()}>
            Заявка
          </Button>

          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-lg border border-[var(--line)] text-[var(--ink)] lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      {open && (
        <div
          id="mobile-nav"
          className="motion-nav-panel border-t border-[var(--line)] bg-[var(--paper)] lg:hidden"
        >
          <Container className="flex flex-col gap-1 py-4">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-base font-medium",
                  isActive(item.href)
                    ? "bg-[var(--ink-accent-soft)] text-ink-accent"
                    : "text-[var(--ink)]",
                )}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
            <p className="mt-3 px-3 text-sm text-[var(--ink-soft)]">Ещё</p>
            {secondaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2.5 text-base text-[var(--ink-soft)]"
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-4 flex flex-col gap-2 border-t border-[var(--line)] pt-4">
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => {
                  closeMenu();
                  openEva(true);
                }}
              >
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
