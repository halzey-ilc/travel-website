import Link from "next/link";
import { type AppLocale } from "@/lib/i18n";
import { imageFallbacks } from "@/lib/content-assets";
import type { Tour } from "@/types/cms";

type TourListPageProps = {
  locale: AppLocale;
  tours?: Tour[];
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

export default function TourListPage({ locale, tours = [] }: TourListPageProps) {
  return (
    <div className="site-shell">
      <section className="pt-5 md:pt-6">
        <div className="container-premium">
          <div className="premium-card relative min-h-[360px] overflow-hidden rounded-[34px] md:min-h-[440px]">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${imageFallbacks.hero})` }}
            />
            <div className="hero-overlay absolute inset-0" />

            <div className="absolute inset-0 flex items-end p-6 md:p-8 xl:p-12">
              <div className="max-w-[900px]">
                <div className="kicker !border-white/20 !bg-white/10 !text-white">
                  {locale === "ru" ? "Туры" : "Tours"}
                </div>

                <h1 className="mt-4 text-[clamp(2.5rem,5vw,5.2rem)] font-semibold leading-[0.96] tracking-[-0.06em] text-white">
                  {locale === "ru" ? "Все маршруты" : "All routes"}
                </h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-premium homepage-section-block">
        <div className="container-premium">
          {tours.length === 0 ? (
            <div className="premium-card rounded-[28px] p-8 text-[rgb(var(--text-soft))]">
              {locale === "ru" ? "Туры пока не опубликованы." : "No tours published yet."}
            </div>
          ) : (
            <div className="editorial-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
              {tours.map((tour, index) => {
                const image = getImage(tour, index);
                const duration = getDuration(tour, locale);
                const price = getPrice(tour, locale);

                return (
                  <article
                    key={tour.documentId || tour.slug}
                    className="hover-lift premium-card group overflow-hidden rounded-[28px]"
                  >
                    <div className="relative">
                      <div
                        className="h-[340px] bg-cover bg-center transition-transform duration-500 group-hover:scale-[1.04]"
                        style={{ backgroundImage: `url(${image})` }}
                      />
                      <div className="image-overlay-bottom absolute inset-0" />

                      <div className="absolute left-5 top-5 flex flex-wrap gap-2">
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

                      <div className="absolute inset-x-0 bottom-0 p-5">
                        <h3 className="max-w-[280px] text-[32px] font-semibold leading-[0.98] tracking-[-0.05em] text-white">
                          {tour.title}
                        </h3>
                      </div>
                    </div>

                    <div className="p-6">
                      <p className="text-[15px] leading-8 text-[rgb(var(--text-soft))]">
                        {tour.shortDescription}
                      </p>

                      <div className="mt-6">
                        <Link href={`/${locale}/tours/${tour.slug}`} className="premium-button premium-button--small">
                          {locale === "ru" ? "Смотреть тур" : "View tour"}
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
