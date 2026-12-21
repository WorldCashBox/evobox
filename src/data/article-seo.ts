/**
 * CTR overrides for Search Console winners / near-top URLs.
 * Hub remains source of truth for body copy; these only tune title/description (and optional H1).
 */
export type ArticleSeoOverride = {
  title: string;
  description: string;
  /** If set, replaces the visible H1 on the article page */
  h1?: string;
  keywords?: string[];
};

export const articleSeoOverrides: Record<string, ArticleSeoOverride> = {
  "registratsiya-kassy-evotor-v-fns": {
    title: "Регистрация Эвотор в ФНС за 5 шагов — Владивосток и удалённо",
    description:
      "Поставим кассу Эвотор на учёт в ФНС: заявление, ФН, ОФД и РНМ. Помогаем во Владивостоке и удалённо — срок и стоимость уточним по заявке. Эвобокс.",
    h1: "Регистрация кассы Эвотор в ФНС: 5 шагов",
    keywords: [
      "регистрация Эвотор в ФНС",
      "регистрация ККТ",
      "РНМ Эвотор",
      "Эвобокс Владивосток",
    ],
  },
  "markirovka-na-evotor-nastroyka": {
    title: "Маркировка на Эвотор: разрешительный режим и Честный знак",
    description:
      "Настроим маркировку на Эвотор: Честный знак, ФФД 1.2, разрешительный режим и ТС ПИоТ. Чек-лист для продавца + помощь Эвобокс во Владивостоке.",
    h1: "Маркировка на Эвотор: разрешительный режим",
    keywords: [
      "маркировка Эвотор",
      "разрешительный режим",
      "Честный знак Эвотор",
      "ТС ПИоТ",
    ],
  },
  "zamena-fiskalnogo-nakopitelya-evotor": {
    title: "Замена ФН Эвотор: инструкция, модели 5 / 5i / 7.2 и услуга",
    description:
      "Когда менять фискальный накопитель Эвотор, как закрыть архив и перерегистрировать ККТ. Самостоятельно или с выездом Эвобокс во Владивостоке — сроки и ФН 15/36 мес.",
    h1: "Замена фискального накопителя Эвотор",
    keywords: [
      "замена ФН Эвотор",
      "замена фискального накопителя эвотор",
      "замена ФН эвотор 5i",
      "замена ФН эвотор 5",
    ],
  },
  "evotor-vladivostok-dostavka-servis-evobox": {
    title: "Эвотор во Владивостоке: купить, доставить и запустить с Эвобокс",
    description:
      "Кассы Эвотор во Владивостоке под ключ: подбор, доставка, регистрация ККТ, ОФД и сервис. Партнёр Эвобокс — Толстого 32а, звоните +7 (423) 2-799-759.",
    h1: "Эвотор во Владивостоке: доставка и сервис",
  },
  "smart-terminal-evotor-dlya-kafe-nastrojka-i-oplata": {
    title: "Эвотор для кафе во Владивостоке: настройка, карты и СБП",
    description:
      "Смарт-терминал Эвотор для кафе и HoReCa: чеки, эквайринг, СБП и регистрация в ФНС. Подберём и настроим под ключ — Эвобокс Владивосток.",
    h1: "Эвотор для кафе: настройка и оплата",
  },
  "evotor-smart-terminal-vladivostok": {
    title: "Купить смарт-терминал Эвотор во Владивостоке — Эвобокс",
    description:
      "Смарт-терминалы Эвотор для магазина и кафе во Владивостоке: подбор модели, регистрация ККТ, маркировка и сервис на месте. Заявка в Эвобокс за 1 день.",
    h1: "Смарт-терминалы Эвотор во Владивостоке",
  },
};

export function getArticleSeoOverride(slug: string): ArticleSeoOverride | undefined {
  return articleSeoOverrides[slug];
}
