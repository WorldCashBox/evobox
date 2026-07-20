import { Hero } from "@/components/sections/Hero";
import { HomePathsSection } from "@/components/sections/HomePathsSection";
import { EquipmentSection } from "@/components/sections/EquipmentSection";
import { HomeTrustSection } from "@/components/sections/HomeTrustSection";
import { CTASection } from "@/components/sections/CTASection";
import { ContactSection } from "@/components/sections/ContactSection";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "EVOBOX — купить кассу Эвотор во Владивостоке",
  description:
    "Кассы Эвотор с ценами как на официальном сайте. Каталог, акции, рассрочка и запуск под ключ. Ассистент Эва поможет подобрать модель.",
  path: "/",
  keywords: [
    "купить Эвотор Владивосток",
    "онлайн-кассы Эвотор",
    "EVOBOX",
    "касса для магазина",
    "партнёр Эвотор",
  ],
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <HomePathsSection />
      <EquipmentSection />
      <HomeTrustSection />
      <CTASection />
      <ContactSection />
    </>
  );
}
