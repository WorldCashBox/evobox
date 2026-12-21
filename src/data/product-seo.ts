/**
 * Local SEO / CTR overrides for high-impression catalog pages.
 * Prices still come from products.imported.json (cron-safe).
 */
export type ProductSeoOverride = {
  title: string;
  descriptionTemplate: (priceLabel: string) => string;
  partnerIncludes: string[];
};

export const productSeoOverrides: Record<string, ProductSeoOverride> = {
  "evotor-5i": {
    title: "Эвотор 5i купить во Владивостоке — цена и подключение",
    descriptionTemplate: (price) =>
      `Эвотор 5i (касса + терминал) от ${price} во Владивостоке. Эвобокс: поставка, ФН, регистрация ККТ и настройка эквайринга. Официальный партнёр Эвотор.`,
    partnerIncludes: [
      "Подбор комплекта под выезд и курьеров",
      "ФН 15 или 36 мес. и регистрация в ФНС",
      "Настройка Эвотор.PAY и проверка чека",
      "Удалённая поддержка после запуска",
    ],
  },
  "evotor-5-st": {
    title: "Эвотор 5 ST купить во Владивостоке — мобильная касса",
    descriptionTemplate: (price) =>
      `Эвотор 5 ST от ${price}: мобильная касса с печатью чеков. Эвобокс во Владивостоке — поставка, ФН, регистрация ККТ и запуск под ключ.`,
    partnerIncludes: [
      "Бюджетный комплект для небольших точек",
      "ФН и постановка на учёт в ФНС",
      "Подключение ОФД и проверка отчётов",
      "Обучение кассира на точке или удалённо",
    ],
  },
  "evotor-6": {
    title: "Эвотор 6 купить во Владивостоке — касса 3 в 1",
    descriptionTemplate: (price) =>
      `Эвотор 6 от ${price}: касса, сканер и пин-пад в одном корпусе. Рекомендуем для ТС ПИоТ и маркировки. Эвобокс — партнёр во Владивостоке.`,
    partnerIncludes: [
      "Комплект под маркировку и ТС ПИоТ",
      "ФН, ОФД и регистрация ККТ",
      "Настройка сканера марок и разрешительного режима",
      "Сервис и техподдержка после продажи",
    ],
  },
  "evotor-kso-kiosk": {
    title: "КСО Киоск Эвотор купить во Владивостоке — касса самообслуживания",
    descriptionTemplate: (price) =>
      `Касса самообслуживания Эвотор от ${price}. Эвобокс: подбор конфигурации, регистрация ККТ, эквайринг и запуск зоны самообслуживания во Владивостоке.`,
    partnerIncludes: [
      "Расчёт конфигурации: пол, прилавок или полки",
      "ФН / ФР, ОФД и регистрация ККТ в ФНС",
      "Эквайринг, СБП и интеграция с учётом",
      "Обучение персонала и поддержка после запуска",
    ],
  },
};

export function getProductSeoOverride(slug: string): ProductSeoOverride | undefined {
  return productSeoOverrides[slug];
}
