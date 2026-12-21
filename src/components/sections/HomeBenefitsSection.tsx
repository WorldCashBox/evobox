import { Headphones, ShieldCheck, Truck, Wallet } from "lucide-react";
import { homeAnchors } from "@/data/navigation";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

const benefits = [
  {
    icon: Wallet,
    title: "Цены как у Эвотор",
    text: "Цены «от» и акции подтверждаем на день заявки. Без сюрпризов в счёте.",
  },
  {
    icon: Truck,
    title: "Под ключ во Владивостоке",
    text: "Доставка, ФН, ОФД, регистрация ККТ и обучение — без сборной солянки подрядчиков.",
  },
  {
    icon: Headphones,
    title: "Поддержка после запуска",
    text: "Эва отвечает быстро, менеджер и сервис — когда нужна живая помощь.",
  },
  {
    icon: ShieldCheck,
    title: "Официальный партнёр",
    text: "Работаем от лица Эвобокс / WorldCashBox с понятными договорами и документами.",
  },
];

export function HomeBenefitsSection() {
  return (
    <Section id={homeAnchors.benefits} className="bg-[var(--brand-dark)] text-white">
      <Container>
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Почему покупают у Эвобокс</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <div key={b.title}>
              <b.icon className="size-7 text-[var(--brand-accent-bright)]" aria-hidden />
              <h3 className="mt-4 text-lg font-semibold">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{b.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
