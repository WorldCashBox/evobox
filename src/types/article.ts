export type ArticleSectionType = "p" | "h2" | "h3" | "ul";

export type ArticleSection = {
  type: ArticleSectionType;
  content: string | string[];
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
};

export type ArticleListItem = Pick<
  Article,
  "slug" | "title" | "description" | "publishedAt" | "keywords"
>;
