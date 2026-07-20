export type EvaFaq = {
  question: string;
  answer: string;
  category: "general" | "equipment" | "pricing" | "support" | "marking";
  keywords: string[];
};

export const evaFaq: EvaFaq[] = [
  {
    question: "Какую кассу Эвотор выбрать?",
    answer:
      "Зависит от ниши: для магазина чаще берут Эвотор 7.3 или 6, для кафе — 10 или Power-POS, для курьеров — 5i / 5 ST. Давайте подберём за пару вопросов.",
    category: "equipment",
    keywords: ["какую", "выбрать", "касса", "терминал", "модель"],
  },
  {
    question: "Сколько стоит Эвотор?",
    answer:
      "Цены «от» как на официальном сайте: например, Эвотор 5 ST от 24 900 ₽, 5i от 26 900 ₽, 6 от 29 900 ₽, 7.3 от 35 900 ₽, 10 от 39 900 ₽. Итог зависит от ФН, ОФД и акций.",
    category: "pricing",
    keywords: ["стоит", "цена", "стоимость", "сколько"],
  },
  {
    question: "Нужен ли фискальный накопитель?",
    answer:
      "Да, для работы по 54-ФЗ нужен ФН. Обычно ставят на 15 или 36 месяцев — подскажу какой срок вам подходит и помогу оформить заявку.",
    category: "equipment",
    keywords: ["фн", "фискальный", "накопитель"],
  },
  {
    question: "Помогаете с регистрацией ККТ?",
    answer:
      "Да. EVOBOX помогает с регистрацией и перерегистрацией кассы в ФНС, подключением ОФД и проверкой карточки ККТ.",
    category: "support",
    keywords: ["регистрация", "фнс", "ккт", "офд"],
  },
  {
    question: "Работает ли маркировка?",
    answer:
      "Да. Подберём кассу и 2D-сканер, подключим приложения Маркета под Честный ЗНАК и обучим кассиров.",
    category: "marking",
    keywords: ["маркировка", "честный знак", "марки"],
  },
  {
    question: "Есть рассрочка или аренда?",
    answer:
      "Да: рассрочка на 3–6 месяцев, аренда и трейд-ин. Условия зависят от модели — оставьте заявку, менеджер подтвердит.",
    category: "pricing",
    keywords: ["рассрочка", "аренда", "трейд-ин", "лизинг"],
  },
  {
    question: "Где вы находитесь?",
    answer:
      "EVOBOX во Владивостоке: ул. Толстого 32а, офис 308. Работаем как официальный партнёр по решениям Эвотор.",
    category: "general",
    keywords: ["адрес", "владивосток", "где", "контакты"],
  },
];

export type BusinessType = {
  id: string;
  label: string;
  productSlugs: string[];
};

export const businessTypes: BusinessType[] = [
  { id: "retail", label: "Магазин / розница", productSlugs: ["evotor-7-3", "evotor-6", "evotor-power-st"] },
  { id: "horeca", label: "Кафе / ресторан", productSlugs: ["evotor-10", "evotor-power-pos-base", "evotor-7-3"] },
  { id: "services", label: "Услуги / салон", productSlugs: ["evotor-5i", "evotor-6", "evotor-5-st"] },
  { id: "delivery", label: "Доставка / выезд", productSlugs: ["evotor-5i", "evotor-5-st", "evotor-6"] },
  { id: "marking", label: "Маркировка / ЕГАИС", productSlugs: ["evotor-6", "evotor-7-3", "scanner-2d"] },
];

export function matchEvaFaq(text: string): EvaFaq | undefined {
  const q = text.toLowerCase();
  let best: { faq: EvaFaq; score: number } | undefined;
  for (const faq of evaFaq) {
    let score = 0;
    for (const kw of faq.keywords) {
      if (q.includes(kw)) score += kw.length;
    }
    if (!best || score > best.score) best = { faq, score };
  }
  return best && best.score > 0 ? best.faq : undefined;
}
