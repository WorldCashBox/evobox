export type ArticleSectionType = "p" | "h2" | "h3" | "ul" | "image";

export type ArticleCoverImage = {
  src: string;
  alt?: string;
  focus?: { x: number; y: number; zoom?: number };
};

type CoverFocusStyle = {
  objectPosition: string;
  transformOrigin: string;
  transform?: string;
};

function clampPct(value: unknown, fallback = 50): number {
  return typeof value === "number" && Number.isFinite(value)
    ? Math.min(100, Math.max(0, value))
    : fallback;
}

function clampCoverZoom(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value)
    ? Math.min(3, Math.max(1, value))
    : 1;
}

export function coverFocusStyle(cover?: ArticleCoverImage | null): CoverFocusStyle | undefined {
  const focus = cover?.focus;
  if (!focus) return undefined;
  const hasPoint = typeof focus.x === "number" || typeof focus.y === "number";
  const zoom = clampCoverZoom(focus.zoom);
  if (!hasPoint && zoom <= 1.001) return undefined;
  const origin = `${clampPct(focus.x)}% ${clampPct(focus.y)}%`;
  return {
    objectPosition: origin,
    transformOrigin: origin,
    ...(zoom > 1.001 ? { transform: `scale(${zoom})` } : {}),
  };
}

export function coverObjectPosition(cover?: ArticleCoverImage | null): string | undefined {
  return coverFocusStyle(cover)?.objectPosition;
}

export type ArticleSection = {
  type: ArticleSectionType;
  content?: string | string[];
  src?: string;
  alt?: string;
  caption?: string;
};

export type ArticleFaqItem = {
  question: string;
  answer: string;
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  keywords: string[];
  sections: ArticleSection[];
  faq: ArticleFaqItem[];
  coverImage?: ArticleCoverImage;
};

export type ArticleListItem = Pick<
  Article,
  "slug" | "title" | "description" | "publishedAt" | "keywords" | "coverImage"
>;
