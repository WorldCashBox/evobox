import { Hero } from "@/components/sections/Hero";
import { HomePromosSection } from "@/components/sections/HomePromosSection";
import { HomeOffersSection } from "@/components/sections/HomeOffersSection";
import { HomeCategoriesSection } from "@/components/sections/HomeCategoriesSection";
import { HomeBenefitsSection } from "@/components/sections/HomeBenefitsSection";
import { EquipmentSection } from "@/components/sections/EquipmentSection";
import { HomeSolutionsSection } from "@/components/sections/HomeSolutionsSection";
import { PartnerServicesSection } from "@/components/sections/PartnerServicesSection";
import { CTASection } from "@/components/sections/CTASection";
import { ContactSection } from "@/components/sections/ContactSection";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "EVOBOX — купить кассу Эвотор во Владивостоке",
  description:
    "Полный каталог Эвотор: смарт-терминалы, ФН, периферия, акции, рассрочка и запуск под ключ. Цены как на официальном сайте. Ассистент Эва поможет подобрать модель.",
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
      <HomePromosSection />
      <HomeOffersSection />
      <HomeCategoriesSection />
      <HomeBenefitsSection />
      <EquipmentSection />
      <HomeSolutionsSection />
      <PartnerServicesSection />
      <CTASection />
      <ContactSection />
      <p className="sr-only">{siteConfig.companyDescription}</p>
    </>
  );
}
