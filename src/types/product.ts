export type ProductStatus = "current" | "archive" | "discontinued";

export type ProductSpec = { label: string; value: string };

export type Product = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  /** Локальный путь или CDN URL превью */
  image: string;
  /** Доп. кадры для галереи на PDP / лендинге */
  gallery?: string[];
  /** Минимальная цена «от N ₽» на момент наполнения каталога */
  priceFromRub: number;
  stock?: number;
  inStock?: boolean;
  sales?: { backorder?: boolean; leadTime?: string; showQuantity?: boolean };
  priceNote?: string;
  specifications: ProductSpec[];
  status: ProductStatus;
  /** Для архивных моделей — пояснение (например, замена на 7.3) */
  statusNote?: string;
  /** Служебный URL карточки при импорте; не показывать на сайте как ссылку */
  sourceUrl: string;
  category: string;
  subcategory?: string;
  /** Ключевые особенности для карточки */
  highlights: string[];
  /** Связанные товары (slug) */
  relatedSlugs?: string[];
  /** Теги для поиска и Эвы */
  tags?: string[];
};
