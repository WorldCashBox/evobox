export const mainNav = [
  { href: "/catalog", label: "Каталог" },
  { href: "/promotions", label: "Акции" },
  { href: "/offers", label: "Предложения" },
  { href: "/solutions", label: "Решения" },
  { href: "/services", label: "Сервисы" },
  { href: "/news", label: "Новости" },
  { href: "/contacts", label: "Контакты" },
] as const;

/** Якоря на главной */
export const homeAnchors = {
  hero: "hero",
  promos: "promos",
  offers: "offers",
  categories: "categories",
  benefits: "benefits",
  equipment: "equipment",
  solutions: "solutions",
  services: "services",
  partner: "partner-evobox",
  audience: "audience",
  evotorAdvantages: "evotor-advantages",
  leadForm: "lead-form",
  contacts: "contacts",
} as const;
