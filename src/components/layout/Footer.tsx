import Link from "next/link";
import { mainNav } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { formatPhoneHref } from "@/lib/utils/formatPhone";
import { BrandMark } from "./BrandMark";
import { Container } from "./Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--ink)] text-white">
      <Container className="py-14 sm:py-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <BrandMark href="/" size="md" className="text-white" />
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              {siteConfig.companyDescription}
            </p>
            <a
              href={formatPhoneHref(siteConfig.phone)}
              className="mt-6 inline-block font-display text-lg font-semibold text-white hover:text-[var(--signal-bright)]"
            >
              {siteConfig.phone}
            </a>
            <p className="mt-2 text-sm text-white/55">{siteConfig.address}</p>
          </div>

          <nav aria-label="Разделы сайта" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {mainNav.map((item) => (
              <Link key={item.href} href={item.href} className="text-white/70 hover:text-white">
                {item.label}
              </Link>
            ))}
            <Link href="/contacts" className="text-white/70 hover:text-white">
              Контакты
            </Link>
            <Link href="/privacy-policy" className="text-white/70 hover:text-white">
              Конфиденциальность
            </Link>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.siteName}. Партнёр Эвотор, Владивосток
          </p>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            <a href={siteConfig.ecosystemSites.main.url} rel="noopener noreferrer" className="hover:text-white/70">
              {siteConfig.ecosystemSites.main.label}
            </a>
            <a
              href={siteConfig.ecosystemSites.digital.url}
              rel="noopener noreferrer"
              className="hover:text-white/70"
            >
              {siteConfig.ecosystemSites.digital.label}
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
