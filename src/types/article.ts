export type ArticleSectionType = "p" | "h2" | "h3" | "ul" | "image";

export type ArticleCoverImage = {
  src: string;
  alt?: string;
};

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
