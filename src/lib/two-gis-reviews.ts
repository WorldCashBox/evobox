const BRANCH_ID = "70000001030029102";
/** Публичный ключ каталога 2ГИС — тот же, которым пользуется сайт 2gis.ru. */
const CATALOG_KEY = "6e7e1929-4ea9-4a5d-8c05-d601860389bd";

export const twoGisReviewsUrl =
  "https://2gis.ru/vladivostok/firm/70000001030029102/tab/reviews";

export type TwoGisReview = {
  id: string;
  name: string;
  rating: number;
  text: string;
  dateLabel: string;
};

function formatReviewDate(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    timeZone: "Asia/Vladivostok",
  }).format(date);
}

function readReview(item: unknown): TwoGisReview | null {
  if (!item || typeof item !== "object") return null;
  const review = item as Record<string, unknown>;
  const user = review.user;
  const name =
    user && typeof user === "object" && typeof (user as { name?: unknown }).name === "string"
      ? (user as { name: string }).name.trim()
      : "";
  const text = typeof review.text === "string" ? review.text.trim() : "";
  const rating = typeof review.rating === "number" ? Math.round(review.rating) : 0;
  const id = review.id == null ? "" : String(review.id);
  const created = typeof review.date_created === "string" ? review.date_created : "";
  if (!id || !name || !text || rating < 1 || rating > 5) return null;
  return { id, name, rating, text, dateLabel: formatReviewDate(created) };
}

/** Два последних отзыва филиала. Пустой список, если 2ГИС не ответил. */
export async function getTwoGisReviews(limit = 2): Promise<TwoGisReview[]> {
  const url = new URL(`https://public-api.reviews.2gis.com/2.0/branches/${BRANCH_ID}/reviews`);
  url.searchParams.set("limit", String(limit));
  url.searchParams.set("offset", "0");
  url.searchParams.set("rated", "true");
  url.searchParams.set("sort_by", "date_edited");
  url.searchParams.set("locale", "ru_RU");
  url.searchParams.set("key", CATALOG_KEY);

  try {
    const response = await fetch(url, {
      headers: { Referer: "https://2gis.ru/" },
      next: { revalidate: 60 * 60 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return [];
    const data = (await response.json()) as { reviews?: unknown };
    if (!Array.isArray(data.reviews)) return [];
    return data.reviews.flatMap((item) => {
      const review = readReview(item);
      return review ? [review] : [];
    });
  } catch {
    return [];
  }
}
