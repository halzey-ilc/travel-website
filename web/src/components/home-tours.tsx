import Link from "next/link";
import { type AppLocale } from "@/lib/i18n";
import { imageFallbacks } from "@/lib/content-assets";
import type { Homepage, Tour } from "@/types/cms";

type HomeToursProps = {
  locale: AppLocale;
  tours?: Tour[];
  homepage?: Homepage | null;
};

function getImage(tour: Tour, index: number): string {
  return (
    tour.coverImage?.url ||
    tour.coverImage?.formats?.large?.url ||
    tour.coverImage?.formats?.medium?.url ||
    imageFallbacks.tours[index % imageFallbacks.tours.length]
  );
}

function getDuration(tour: Tour, locale: AppLocale): string {
  return locale === "ru" ? `${tour.durationDays} дней` : `${tour.durationDays} days`;
}

function getPrice(tour: Tour, locale: AppLocale): string {
  if (!tour.priceFrom || Number(tour.priceFrom) <= 0) {
    return locale === "ru" ? "По запросу" : "On request";
  }

  return `$${tour.priceFrom}`;
}

export default function HomeTours({ locale, tours = [], homepage }: HomeToursProps) {
  if (tours.length === 0) {
    return null;
  }

  return (
    <section className="section-premium homepage-section-block">
      <div className="container-premium">
        <div className="section-heading">
          <div className="kicker">{locale === "ru" ? "Туры" : "Tours"}</div>
          <h2 className="section-title">
            {homepage?.featuredToursTitle ||
              (locale === "ru" ? "Лучшие маршруты" : "Featured journeys")}
          </h2>
          <p className="section-copy">
            {homepage?.featuredToursSubtitle ||
              (locale === "ru"
                ? "Актуальные маршруты из CMS, которые можно открыть, изучить и сразу отправить заявку."
                : "Current routes from the CMS that a traveler can open, review, and request immediately.")}
          </p>
        </div>

        <div className="editorial-grid grid grid-cols-1 lg:grid-cols-3">
          {tours.map((tour, index) => {
            const image = getImage(tour, index);
            const duration = getDuration(tour, locale);
            const price = getPrice(tour, locale);

            return (
              <article
                key={tour.documentId || tour.slug}
                className="hover-lift premium-card group relative min-h-[520px] overflow-hidden rounded-[26px]"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-[1.04]"
                  style={{ backgroundImage: `url(${image})` }}
                />
                <div className="image-overlay-bottom absolute inset-0" />

                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                  <div className="mb-3 flex flex-wrap gap-2">
                    <span className="number-badge">{duration}</span>
                    <span
                      className={`number-badge ${
                        price === "По запросу" || price === "On request"
                          ? "text-[12px] font-semibold"
                          : ""
                      }`}
                    >
                      {price === "По запросу" || price === "On request"
                        ? price
                        : `${locale === "ru" ? "от" : "from"} ${price}`}
                    </span>
                  </div>

                  <h3 className="max-w-[300px] text-[34px] font-semibold leading-[0.98] tracking-[-0.05em] text-white">
                    {tour.title}
                  </h3>

                  <p className="mt-3 max-w-[420px] text-[15px] leading-7 text-white/85">
                    {tour.shortDescription}
                  </p>

                  <div className="mt-5">
                    <Link href={`/${locale}/tours/${tour.slug}`} className="premium-button premium-button--small">
                      {locale === "ru" ? "Смотреть тур" : "View tour"}
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
