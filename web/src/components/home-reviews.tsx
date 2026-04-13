import { type AppLocale } from "@/lib/i18n";

type HomeReviewsProps = {
  locale: AppLocale;
  reviews?: any[];
};

function getAuthor(review: any, index: number, locale: AppLocale): string {
  return (
    review?.author ||
    review?.name ||
    review?.clientName ||
    review?.attributes?.author ||
    (locale === "ru" ? `Гость ${index + 1}` : `Guest ${index + 1}`)
  );
}

function getText(review: any, locale: AppLocale): string {
  return (
    review?.text ||
    review?.content ||
    review?.comment ||
    review?.attributes?.text ||
    (locale === "ru"
      ? "Очень сильная поездка: красиво организовано, хорошие локации и реально ощущается уровень premium travel."
      : "A beautifully organized trip with strong locations and a genuinely premium travel feeling.")
  );
}

export default function HomeReviews({
  locale,
  reviews = [],
}: HomeReviewsProps) {
  const items =
    reviews.length > 0
      ? reviews.slice(0, 3)
      : [
          { author: "Anna", text: locale === "ru" ? "Отличный маршрут и сильная подача." : "Excellent route and strong presentation." },
          { author: "Daniel", text: locale === "ru" ? "Сервис и организация на уровне." : "Service and organization felt very refined." },
          { author: "Mira", text: locale === "ru" ? "Очень красиво и без хаоса." : "Very beautiful and never chaotic." },
        ];

  return (
    <section className="section-premium homepage-section-block">
      <div className="container-premium">
        <div className="section-heading">
          <div className="kicker">{locale === "ru" ? "Отзывы" : "Reviews"}</div>
          <h2 className="section-title">
            {locale === "ru" ? "Что говорят гости" : "What guests say"}
          </h2>
        </div>

        <div className="editorial-grid grid grid-cols-1 lg:grid-cols-3">
          {items.map((review, index) => (
            <article
              key={`${getAuthor(review, index, locale)}-${index}`}
              className="premium-card min-h-[280px] p-7"
            >
              <div className="text-[68px] font-semibold leading-none text-[rgb(var(--orange))]">
                “
              </div>

              <p className="mt-2 text-[16px] leading-8 text-[rgb(var(--text-soft))]">
                {getText(review, locale)}
              </p>

              <div className="mt-6">
                <div className="text-[20px] font-semibold tracking-[-0.02em] text-[rgb(var(--navy))]">
                  {getAuthor(review, index, locale)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}