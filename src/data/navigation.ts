export const mainNav = [
  { href: "/services", label: "Услуги" },
  { href: "/catalog", label: "Каталог" },
  { href: "/promotions", label: "Акции" },
  { href: "/solutions", label: "Решения" },
  { href: "/news", label: "Новости" },
  { href: "/contacts", label: "Контакты" },
] as const;

/** Доп. ссылки в подвале / мобильном «Ещё» */
export const secondaryNav = [
  { href: "/kso", label: "КСО самообслуживание" },
  { href: "/offers", label: "Предложения" },
] as const;

/** Якоря на главной */
export const homeAnchors = {
  hero: "hero",
  paths: "paths",
  equipment: "equipment",
  trust: "trust",
  leadForm: "lead-form",
  contacts: "contacts",
  /** legacy — секции могут использоваться на внутренних страницах */
  promos: "promos",
  offers: "offers",
  categories: "categories",
  benefits: "benefits",
  solutions: "solutions",
  services: "services",
  partner: "partner-evobox",
  audience: "audience",
  evotorAdvantages: "evotor-advantages",
} as const;
