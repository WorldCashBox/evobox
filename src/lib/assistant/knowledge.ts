import { siteConfig } from "@/data/site";
import { formatProductPrice, getCurrentProducts } from "@/lib/catalog";

/** Краткая база знаний для промпта Эвы (сервер). */
export async function buildKnowledgeBase(): Promise<string> {
  const current = await getCurrentProducts();
  const terminalCats = new Set(["Смарт-терминалы", "Линейка Power", "КСО"]);
  const terminals = current
    .filter((p) => terminalCats.has(p.category))
    .slice(0, 14)
    .map((p) => `- ${p.name}: ${formatProductPrice(p)}. ${p.shortDescription}`)
    .join("\n");

  const accessories = current
    .filter((p) => ["fn-15", "fn-36", "scanner-2d", "ofd-evotor", "marking-app"].includes(p.slug))
    .map((p) => `- ${p.name}: ${formatProductPrice(p)}`)
    .join("\n");

  return [
    `Компания: ${siteConfig.siteName}. ${siteConfig.companyDescription}`,
    `Город: ${siteConfig.legal.city}. Адрес: ${siteConfig.address}.`,
    `Телефон: ${siteConfig.phone}. Email: ${siteConfig.email}.`,
    `Часы: ${siteConfig.workingHours}.`,
    `Юрлицо: ${siteConfig.legal.name}, ИНН ${siteConfig.legal.inn}.`,
    "",
    "Кассы и терминалы (цены «от», уточняются):",
    terminals || "- см. каталог /catalog",
    "",
    "ФН, ОФД, сканеры, маркировка:",
    accessories || "- ФН 15/36 мес., ОФД, 2D-сканер, приложения маркировки — в каталоге",
    "",
    "Страница КСО: /kso",
    "",
    "Услуги: подбор и продажа Эвотор, регистрация/перерегистрация ККТ в ФНС, подключение ОФД, маркировка Честный ЗНАК, техподдержка, ТС ПИоТ, замена ФН, обучение, рассрочка/аренда/трейд-ин.",
    "Заявка: кнопка «Оставить заявку» в чате Эвы или форма на сайте.",
  ].join("\n");
}
