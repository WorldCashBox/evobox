export const siteConfig = {
  siteName: "Эвобокс",
  domain: "https://evoboxvl.ru",
  phone: "+7 (423) 2-799-759",
  email: "vl@worldcashbox.ru",
  address: "ул. Толстого 32а, офис 308",
  /**
   * Центр и метка на Яндекс.Картах (долгота, широта).
   * Точка: ул. Толстого, 32А, Владивосток (ориентир по картам Яндекс/2ГИС).
   */
  map: {
    lng: 131.91247,
    lat: 43.12109,
    zoom: 18,
  },
  workingHours: "Пн–Пт: 9:00–18:00 (время уточняйте по телефону)",
  companyDescription:
    "Эвобокс — официальный партнёр по решениям Эвотор: подбор смарт-терминалов и POS-систем, подключение, регистрация ККТ, обучение и техподдержка.",
  legal: {
    name: 'ООО "ВОРЛДКЭШБОКС"',
    brand: "WorldCashBox",
    inn: "2543082240",
    kpp: "253601001",
    ogrn: "1152543020629",
    city: "Владивосток",
    region: "Приморский край",
    postalCode: "690014",
    streetAddress: "ул. Толстого, д. 32А, офис 308",
  },
  parentSite: "https://worldcashbox.ru",
  ecosystemSites: {
    main: { label: "Кассы и оборудование", url: "https://worldcashbox.ru/" },
    digital: { label: "Разработка и CRM", url: "https://digital.worldcashbox.ru/" },
  },
  social: {
    vk: "",
    telegram: "",
  },
  seo: {
    defaultTitle: "Эвобокс — техподдержка Эвотор, ТС ПИоТ и кассы во Владивостоке",
    defaultDescription:
      "Партнёр Эвотор: техподдержка, ТС ПИоТ, маркировка, замена ФН и кассы под ключ во Владивостоке. Удалённая помощь из любого города.",
    keywords: [
      "купить Эвотор Владивосток",
      "техподдержка Эвотор",
      "ТС ПИоТ",
      "онлайн-кассы Эвотор",
      "Эвобокс",
      "кассы для магазина",
      "кассы для кафе",
      "партнёр Эвотор",
      "смарт-терминал Эвотор",
      "фискальный накопитель",
    ],
    ogImage: "/images/hero-terminal-photoroom.png",
  },
} as const;

export type SiteConfig = typeof siteConfig;
