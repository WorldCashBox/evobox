export type Promotion = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  badge?: string;
  priceHint?: string;
  ctaLabel: string;
  active: boolean;
  sortOrder: number;
  body: string[];
  conditions: string[];
  relatedOfferSlug?: string;
  sourceUrl?: string;
  image?: string;
};

export const promotions: Promotion[] = [
  {
    slug: "kassa-za-100",
    title: "Новая онлайн-касса Эвотор на специальных условиях",
    shortTitle: "Касса на спецусловиях",
    description:
      "Подберём комплект смарт-терминала Эвотор под вашу точку и зафиксируем актуальные партнёрские условия. Итоговая цена зависит от модели и акции Эвотор на момент заявки.",
    badge: "Акция",
    priceHint: "условия у менеджера",
    ctaLabel: "Узнать условия",
    active: true,
    sortOrder: 1,
    body: [
      "Эвобокс помогает оформить покупку кассы Эвотор с учётом действующих акций производителя и партнёрских предложений.",
      "Подходит для старта торговли, смены старой ККТ и открытия второй точки.",
      "В комплекте поможем с ФН, ОФД, регистрацией в ФНС и обучением кассиров.",
    ],
    conditions: [
      "Условия и сроки акции зависят от наличия и актуальных предложений Эвотор.",
      "Точную стоимость и состав комплекта подтверждает менеджер Эвобокс.",
      "Предложение ограничено и может завершиться досрочно.",
    ],
    relatedOfferSlug: "easy-start",
  },
  {
    slug: "fn-skidka",
    title: "Фискальный накопитель на выгодных условиях",
    shortTitle: "ФН со скидкой",
    description:
      "ФН на 15 или 36 месяцев с документами и гарантией. Подскажем, какой срок нужен именно вашему режиму налогообложения.",
    badge: "Выгода",
    priceHint: "от 6 000 ₽",
    ctaLabel: "Заказать ФН",
    active: true,
    sortOrder: 2,
    body: [
      "Подберём фискальный накопитель под 54-ФЗ и ваш режим работы.",
      "Поставим с документами, поможем с активацией и регистрацией ККТ.",
    ],
    conditions: [
      "Цены ориентировочные и сверяются с прайсом Эвотор на день заказа.",
      "Срок ФН выбирается по законодательным требованиям к вашей деятельности.",
    ],
  },
  {
    slug: "market-bonus",
    title: "Бонусы на Маркет Эвотор",
    shortTitle: "Бонусы на Маркет",
    description:
      "При покупке оборудования через Эвобокс поможем оформить доступные бонусы и приложения Маркета Эвотор для вашей ниши.",
    badge: "Бонус",
    priceHint: "до 10 000 ₽",
    ctaLabel: "Получить бонус",
    active: true,
    sortOrder: 3,
    body: [
      "Маркет Эвотор — приложения для учёта, маркировки, лояльности и отраслевых сценариев.",
      "Подскажем, какие сервисы реально нужны на старте, а какие можно подключить позже.",
    ],
    conditions: [
      "Размер и доступность бонусов зависят от текущих программ Эвотор.",
      "Детали уточняйте у менеджера при оформлении заказа.",
    ],
  },
];

/** @deprecated Use async getters from `@/lib/promotions` (seed + runtime). */
export function getActivePromotions(): Promotion[] {
  return promotions.filter((p) => p.active).sort((a, b) => a.sortOrder - b.sortOrder);
}

/** @deprecated Use async getters from `@/lib/promotions` (seed + runtime). */
export function getPromotionBySlug(slug: string): Promotion | undefined {
  return promotions.find((p) => p.slug === slug);
}
