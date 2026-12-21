export type ServiceGroup = "launch" | "support" | "compliance" | "payments";

export type PartnerServiceRow = {
  slug: string;
  title: string;
  description: string;
  bullets: string[];
  group: ServiceGroup;
  /** Если нет — на UI показываем priceNote или «по запросу» */
  priceFromRub?: number;
  priceNote?: string;
};

export const serviceGroupLabels: Record<ServiceGroup, string> = {
  launch: "Запуск",
  support: "Сопровождение",
  compliance: "Закон и учёт",
  payments: "Платежи и ПО",
};

export const serviceGroupOrder: ServiceGroup[] = [
  "launch",
  "support",
  "compliance",
  "payments",
];

/** Единый каталог услуг Эвобокс (смысл с Evotorg, тексты под партнёра во Владивостоке) */
export const partnerServiceRows: PartnerServiceRow[] = [
  {
    slug: "selection",
    title: "Подбор оборудования",
    description:
      "Разберём нишу, поток покупателей и обязательные требования — предложим модель Эвотор без переплаты за лишнее.",
    bullets: ["Сравнение моделей", "Комплектация под задачу", "Смета «от» с пояснениями"],
    group: "launch",
    priceNote: "бесплатно при покупке",
  },
  {
    slug: "setup",
    title: "Подключение и настройка",
    description:
      "Установим ПО, подключим ОФД, эквайринг, сканеры и нужные приложения Маркета — точка готова к чекам.",
    bullets: ["Настройка ККТ", "Периферия", "Проверка чека и отчётов"],
    group: "launch",
    priceNote: "по запросу",
  },
  {
    slug: "kkt-registration",
    title: "Регистрация ККТ в ФНС",
    description:
      "Поставим кассу на учёт: ФН, ОФД, карточка ККТ и контроль статуса — без поездок «наугад».",
    bullets: ["Подготовка документов", "ФН и ОФД", "Контроль статуса в ФНС"],
    group: "launch",
    priceNote: "по запросу",
  },
  {
    slug: "training",
    title: "Обучение персонала",
    description:
      "Практическое обучение кассиров и администраторов: продажи, возвраты, маркировка, закрытие смены, личный кабинет.",
    bullets: ["Инструкции на месте", "Частые ошибки", "Контакты поддержки"],
    group: "launch",
    priceNote: "по запросу",
  },
  {
    slug: "nomenclature",
    title: "Ввод номенклатуры",
    description:
      "Загрузим товары и услуги на кассу: названия, цены, группы — чтобы кассир не вбивал всё вручную в день открытия.",
    bullets: ["Импорт из Excel / 1С", "Проверка цен и штрихкодов", "Инструктаж по обновлению"],
    group: "launch",
    priceNote: "по запросу",
  },
  {
    slug: "tech-support",
    title: "Техническая поддержка",
    description:
      "Удалённая диагностика, ошибки кассы, консультации и эскалация в сервис — часто без поездки с терминалом.",
    bullets: ["Удалённая помощь", "Быстрый разбор типовых сбоев", "Эскалация в сервис при необходимости"],
    group: "support",
    priceNote: "по запросу",
  },
  {
    slug: "repair",
    title: "Диагностика и ремонт",
    description:
      "Организуем диагностику и ремонт смарт-терминала в партнёрском сервисе — с понятным статусом работ.",
    bullets: ["Приём в ремонт", "Статус работ", "Временные решения при простое"],
    group: "support",
    priceNote: "по запросу",
  },
  {
    slug: "error-fix",
    title: "Решение ошибок",
    description:
      "Устраняем типовые ошибки Эвотор: связь, фискализация, обновления. Диагностика и понятные шаги.",
    bullets: ["Разбор кода ошибки", "Проверка связи и ОФД", "Рекомендации по профилактике"],
    group: "support",
    priceNote: "по запросу",
  },
  {
    slug: "personal-manager",
    title: "Персональный менеджер",
    description:
      "Выделенный контакт по вашим кассам: заявки, консультации и эскалации без «общей очереди».",
    bullets: ["Один ответственный", "Быстрая реакция", "Сопровождение парка ККТ"],
    group: "support",
    priceNote: "по запросу",
  },
  {
    slug: "marking-turnkey",
    title: "Настройка маркировки под ключ",
    description:
      "Регистрация в ЭДО и «Честный ЗНАК», настройка кассы и обучение — чтобы марки не тормозили очередь.",
    bullets: ["ЭДО и Честный ЗНАК", "Сценарий на кассе", "Обучение персонала"],
    group: "compliance",
    priceNote: "по запросу",
  },
  {
    slug: "utm-terminal",
    title: "Настройка УТМ / УТМ+",
    description:
      "Подключение и настройка УТМ для продажи алкоголя: обмен с ЕГАИС, проверка марок, стабильная работа на точке.",
    bullets: ["Установка и настройка", "Проверка обмена", "Сопровождение при сбоях"],
    group: "compliance",
    priceNote: "по запросу",
  },
  {
    slug: "ts-piot",
    title: "Подключение и настройка ТС ПИоТ",
    description:
      "Драйвер ЕСМ, регистрация ТС ПИоТ и проверка разрешительного режима «Честный знак» на Эвотор.",
    bullets: ["Регистрация ТС ПИоТ", "Разрешительный режим", "Проверка на кассе"],
    group: "compliance",
    priceNote: "по запросу",
  },
  {
    slug: "fn-replacement",
    title: "Замена фискального накопителя",
    description:
      "Закроем архив на старом ФН и зарегистрируем новый в налоговой — с документами и контролем статуса.",
    bullets: ["Закрытие архива", "Новый ФН", "Перерегистрация в ФНС"],
    group: "compliance",
    priceNote: "по запросу",
  },
  {
    slug: "kkt-reregistration",
    title: "Перерегистрация ККТ",
    description:
      "Смена юрлица, адреса точки, ОФД или других реквизитов — оформим перерегистрацию без простоя «вслепую».",
    bullets: ["Сбор реквизитов", "Подача в ФНС", "Проверка карточки ККТ"],
    group: "compliance",
    priceNote: "по запросу",
  },
  {
    slug: "kkt-deregistration",
    title: "Снятие кассы с учёта",
    description:
      "Закрываете точку или меняете оборудование — поможем корректно снять ККТ с учёта в ФНС.",
    bullets: ["Закрытие смены и архива", "Подача заявления", "Контроль статуса"],
    group: "compliance",
    priceNote: "по запросу",
  },
  {
    slug: "receipt-correction",
    title: "Чек-коррекции",
    description:
      "Ошиблись при формировании чека — поможем оформить коррекцию правильно и без лишних рисков.",
    bullets: ["Разбор ситуации", "Корректный чек", "Рекомендации на будущее"],
    group: "compliance",
    priceNote: "по запросу",
  },
  {
    slug: "evotor-pay",
    title: "Эквайринг Эвотор Pay",
    description:
      "Подключение и настройка приёма карт и безнала на кассе — условия и банки согласуем под ваш оборот.",
    bullets: ["Подбор условий", "Настройка на терминале", "Проверка платежей"],
    group: "payments",
    priceNote: "по запросу",
  },
  {
    slug: "marketplace-app",
    title: "Настройка приложений Маркета",
    description:
      "Подберём и настроим приложения из Маркета Эвотор под задачи точки: учёт, лояльность, общепит, маркировка.",
    bullets: ["Подбор под нишу", "Установка и настройка", "Краткий инструктаж"],
    group: "payments",
    priceNote: "по запросу",
  },
  {
    slug: "app-training",
    title: "Обучение приложениям",
    description:
      "Индивидуальное или групповое обучение работе с приложениями на кассе — чтобы команда не тормозила смену.",
    bullets: ["Сценарии под вашу точку", "Практика на кассе", "Памятка для сотрудников"],
    group: "payments",
    priceNote: "по запросу",
  },
];

const bySlug = new Map(partnerServiceRows.map((o) => [o.slug, o]));

export function getPartnerServiceBySlug(slug: string): PartnerServiceRow | undefined {
  return bySlug.get(slug);
}

export function getServicesByGroup(group: ServiceGroup): PartnerServiceRow[] {
  return partnerServiceRows.filter((s) => s.group === group);
}

/** Цена для UI. `null` — не показывать (в т.ч. «по запросу»). */
export function formatServicePrice(service: PartnerServiceRow): string | null {
  if (typeof service.priceFromRub === "number") {
    return `от ${service.priceFromRub.toLocaleString("ru-RU")} ₽`;
  }
  if (service.priceNote && service.priceNote !== "по запросу") {
    return service.priceNote;
  }
  return null;
}
