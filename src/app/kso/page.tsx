import { buildMetadata } from "@/lib/seo";
import { CtaBand } from "@/components/layout/CtaBand";
import { KsoHero } from "@/components/kso/KsoHero";
import {
  KsoBenefits,
  KsoCapabilities,
  KsoConfigs,
  KsoFaqAndLead,
  KsoGallery,
  KsoSpecs,
} from "@/components/kso/KsoSections";
import { formatKsoPrice } from "@/data/kso";

export const metadata = buildMetadata({
  title: "КСО Киоск Эвотор — касса самообслуживания | Эвобокс Владивосток",
  description: `Касса самообслуживания Эвотор ${formatKsoPrice()}. Эвобокс во Владивостоке: подбор конфигурации, регистрация ККТ, эквайринг и запуск зоны без очереди.`,
  path: "/kso",
    image: "/images/kso/cropped/kiosk-front.jpg",
  keywords: [
    "КСО Эвотор",
    "касса самообслуживания",
    "киоск самообслуживания",
    "КСО Владивосток",
    "Эвобокс",
  ],
});

export default function KsoPage() {
  return (
    <>
      <KsoHero />
      <KsoBenefits />
      <KsoConfigs />
      <KsoCapabilities />
      <KsoGallery />
      <KsoSpecs />
      <KsoFaqAndLead />
      <CtaBand
        title="Готовы посчитать зону самообслуживания?"
        description="Опишите формат точки — предложим конфигурацию КСО и сроки запуска."
        primaryLabel="Получить расчёт"
      />
    </>
  );
}
