import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  CreditCard,
  FileWarning,
  GraduationCap,
  HardDrive,
  Headset,
  LayoutGrid,
  ListOrdered,
  PackageSearch,
  RefreshCw,
  ScanLine,
  Settings2,
  Trash2,
  UserRound,
  Wine,
  Wrench,
} from "lucide-react";
import { partnerServiceRows, type PartnerServiceRow } from "./partner-services-data";

export type PartnerServiceOffer = PartnerServiceRow & { icon: LucideIcon };

const iconsBySlug: Record<string, LucideIcon> = {
  selection: PackageSearch,
  setup: Settings2,
  "kkt-registration": BadgeCheck,
  training: GraduationCap,
  nomenclature: ListOrdered,
  "tech-support": Headset,
  repair: Wrench,
  "error-fix": Wrench,
  "personal-manager": UserRound,
  "marking-turnkey": ScanLine,
  "utm-terminal": Wine,
  "ts-piot": BadgeCheck,
  "fn-replacement": HardDrive,
  "kkt-reregistration": RefreshCw,
  "kkt-deregistration": Trash2,
  "receipt-correction": FileWarning,
  "evotor-pay": CreditCard,
  "marketplace-app": LayoutGrid,
  "app-training": GraduationCap,
};

export const partnerServiceOffers: PartnerServiceOffer[] = partnerServiceRows.map((row) => {
  const icon = iconsBySlug[row.slug];
  if (!icon) throw new Error(`No icon for service slug: ${row.slug}`);
  return { ...row, icon };
});

export {
  getPartnerServiceBySlug,
  formatServicePrice,
  serviceGroupLabels,
  serviceGroupOrder,
  getServicesByGroup,
  type ServiceGroup,
} from "./partner-services-data";

/** Карточки для главной / кратких блоков — не весь каталог */
export const featuredPartnerServiceSlugs = [
  "tech-support",
  "marking-turnkey",
  "utm-terminal",
  "fn-replacement",
  "kkt-registration",
  "evotor-pay",
] as const;

export const featuredPartnerServiceOffers: PartnerServiceOffer[] =
  featuredPartnerServiceSlugs.map((slug) => {
    const offer = partnerServiceOffers.find((s) => s.slug === slug);
    if (!offer) throw new Error(`Missing featured service: ${slug}`);
    return offer;
  });
