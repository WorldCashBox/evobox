import { Container } from "@/components/layout/Container";
import { RatingBadges } from "@/components/maps/RatingBadges";
import { getTwoGisReviews, twoGisReviewsUrl } from "@/lib/two-gis-reviews";

function Stars({ rating }: { rating: number }) {
  return (
    <span className="text-sm tracking-tight text-[#e0a106]" aria-label={`${rating} из 5`}>
      {"★".repeat(rating)}
      <span className="text-[#e0a106]/35">{"★".repeat(5 - rating)}</span>
    </span>
  );
}

export async function HomeReviews() {
  const reviews = await getTwoGisReviews(2);

  return (
    <section aria-label="Отзывы в 2ГИС и рейтинг" className="bg-[var(--paper)]">
      <Container className="flex flex-col items-center py-8 sm:py-10">
        <RatingBadges />
        {reviews.length > 0 ? (
          <>
            <ul className="mt-6 grid w-full max-w-4xl gap-4 sm:grid-cols-2">
              {reviews.map((review) => (
                <li
                  key={review.id}
                  className="flex flex-col rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--paper-muted)] p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-display text-base font-semibold text-[var(--ink)]">{review.name}</p>
                    <Stars rating={review.rating} />
                  </div>
                  <p className="mt-1 text-sm text-[var(--ink-soft)]">2ГИС · {review.dateLabel}</p>
                  <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[var(--ink)]">{review.text}</p>
                </li>
              ))}
            </ul>
            <a
              href={twoGisReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 text-sm text-[var(--ink-soft)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:underline"
            >
              Все отзывы в 2ГИС
            </a>
          </>
        ) : null}
      </Container>
    </section>
  );
}
