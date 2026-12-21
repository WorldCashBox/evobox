import { Hero } from "@/components/sections/Hero";
import { HomeSupportSection } from "@/components/sections/HomeSupportSection";
import { HomeSpotlightSection } from "@/components/sections/HomeSpotlightSection";
import { EquipmentSection } from "@/components/sections/EquipmentSection";
import { HomeTrustSection } from "@/components/sections/HomeTrustSection";
import { CTASection } from "@/components/sections/CTASection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HomeReviews } from "@/components/maps/HomeReviews";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Эвобокс — техподдержка Эвотор, ТС ПИоТ и кассы во Владивостоке",
  description:
    "Партнёр Эвотор: удалённая техподдержка, настройка ТС ПИоТ и разрешительного режима, замена ФН, регистрация ККТ. Кассы и сервис — Владивосток и любой город.",
  path: "/",
  keywords: [
    "техподдержка Эвотор",
    "ТС ПИоТ",
    "настройка ТС ПИоТ Эвотор",
    "купить Эвотор Владивосток",
    "замена ФН Эвотор",
    "Эвобокс",
    "партнёр Эвотор",
  ],
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeSupportSection />
      <HomeSpotlightSection />
      <EquipmentSection />
      <HomeTrustSection />
      <HomeReviews />
      <CTASection />
      <ContactSection />
    </>
  );
}

export const dynamic = 'force-dynamic';
