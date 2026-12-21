const twoGisSrc =
  "https://widget.2gis.ru/api/widget?branch_id=70000001030029102&size=medium&theme=light";
const yandexSrc = "https://yandex.ru/sprav/widget/rating-badge/236697346646?type=rating";

/** Компактные бейджи рейтинга: логотип, оценка и звёзды. */
export function RatingBadges() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <iframe
        title="Рейтинг Эвобокс в 2ГИС"
        src={twoGisSrc}
        width={150}
        height={50}
        loading="lazy"
        className="h-[50px] w-[150px] border-0"
      />
      <iframe
        title="Рейтинг Эвобокс в Яндексе"
        src={yandexSrc}
        width={150}
        height={50}
        loading="lazy"
        className="h-[50px] w-[150px] border-0"
      />
    </div>
  );
}
