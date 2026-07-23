import {
  partnerServiceRows,
  getPartnerServiceBySlug,
  type PartnerServiceRow,
  type ServiceGroup,
} from "./partner-services-data";

/** @deprecated используйте PartnerServiceRow — оставлен для совместимости импортов */
export type ServiceItem = PartnerServiceRow;

/** Единый каталог = partnerServiceRows */
export const services: PartnerServiceRow[] = partnerServiceRows;

export type { ServiceGroup };
export { getPartnerServiceBySlug as getServiceBySlug };
export {
  serviceGroupLabels,
  serviceGroupOrder,
  getServicesByGroup,
  formatServicePrice,
} from "./partner-services-data";
