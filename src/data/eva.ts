/**
 * Данные мастера подбора кассы (Эва).
 * FAQ чата — в `src/data/assistant/faq.json` (сервер + suggestions API).
 */

export type BusinessType = {
  id: string;
  label: string;
  productSlugs: string[];
};

export const businessTypes: BusinessType[] = [
  { id: "retail", label: "Магазин / розница", productSlugs: ["evotor-7-3", "evotor-6", "evotor-kso-kiosk"] },
  { id: "horeca", label: "Кафе / ресторан", productSlugs: ["evotor-10", "evotor-power-pos-base", "evotor-7-3"] },
  { id: "services", label: "Услуги / салон", productSlugs: ["evotor-5i", "evotor-6", "evotor-5-st"] },
  { id: "delivery", label: "Доставка / выезд", productSlugs: ["evotor-5i", "evotor-5-st", "evotor-6"] },
  { id: "marking", label: "Маркировка / ЕГАИС", productSlugs: ["evotor-6", "evotor-7-3", "scanner-2d"] },
];
