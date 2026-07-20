import Link from "next/link";
import { mainNav, secondaryNav } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { formatPhoneHref } from "@/lib/utils/formatPhone";
import { BrandMark } from "./BrandMark";
import { Container } from "./Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--ink)] text-white">
      <div className="receipt-edge" aria-hidden />
      <Container className="py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <BrandMark href="/" size="md" className="text-white" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
              {siteConfig.companyDescription}
            </p>
          </div>
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-wider text-white/45">
              Разделы
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {[...mainNav, ...secondaryNav].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-white/75 transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-wider text-white/45">
              Контакты
            </p>
            <ul className="mt-3 space-y-2 text-sm text-white/75">
              <li>
                <a href={formatPhoneHref(siteConfig.phone)} className="hover:text-white">
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                  {siteConfig.email}
                </a>
              </li>
              <li className="leading-snug">{siteConfig.address}</li>
            </ul>
          </div>
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-wider text-white/45">
              Экосистема
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href={siteConfig.ecosystemSites.main.url}
                  className="text-white/75 hover:text-white"
                  rel="noopener noreferrer"
                >
                  {siteConfig.ecosystemSites.main.label}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.ecosystemSites.digital.url}
                  className="text-white/75 hover:text-white"
                  rel="noopener noreferrer"
                >
                  {siteConfig.ecosystemSites.digital.label}
                </a>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-white/75 hover:text-white">
                  Политика конфиденциальности
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-white/45">
          © {year} {siteConfig.siteName}. Партнёр Эвотор · Владивосток
        </p>
      </Container>
    </footer>
  );
}
