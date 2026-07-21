import { Hero } from "@/components/sections/Hero";
import { HomeSupportSection } from "@/components/sections/HomeSupportSection";
import { HomePathsSection } from "@/components/sections/HomePathsSection";
import { HomeSpotlightSection } from "@/components/sections/HomeSpotlightSection";
import { EquipmentSection } from "@/components/sections/EquipmentSection";
import { HomeTrustSection } from "@/components/sections/HomeTrustSection";
import { CTASection } from "@/components/sections/CTASection";
import { ContactSection } from "@/components/sections/ContactSection";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "EVOBOX — техподдержка и ТС ПИоТ для касс Эвотор",
  description:
    "Техподдержка Эвотор и настройка ТС ПИоТ: удалённая помощь, разрешительный режим «Честный знак» и сервисы партнёра. Звоните из любого города.",
  path: "/",
  keywords: [
    "техподдержка Эвотор",
    "ТС ПИоТ",
    "настройка ТС ПИоТ Эвотор",
    "EVOBOX",
    "партнёр Эвотор",
    "сервис касс Эвотор",
  ],
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeSupportSection />
      <HomePathsSection />
      <HomeSpotlightSection />
      <EquipmentSection />
      <HomeTrustSection />
      <CTASection />
      <ContactSection />
    </>
  );
}
