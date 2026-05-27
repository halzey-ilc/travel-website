import Link from "next/link";
import { type AppLocale } from "@/lib/i18n";
import type { Tour } from "@/types/cms";
import TourGallery from "@/components/tour-gallery";
import { LeadRequestForm } from "@/components/lead-request-form";
import { imageFallbacks } from "@/lib/content-assets";

type TourDetailPageProps = {
  locale: AppLocale;
  tour: Tour;
};

function getImage(tour: Tour): string {
  return (
    tour.coverImage?.url ||
    tour.coverImage?.formats?.large?.url ||
    tour.coverImage?.formats?.medium?.url ||
    imageFallbacks.tours[0]
  );
}

function getPriceLabel(tour: Tour, locale: AppLocale): string {
  if (!tour.priceFrom || Number(tour.priceFrom) <= 0) {
    return locale === "ru" ? "По запросу" : "On request";
  }

  return `$${tour.priceFrom}`;
}

function getDurationLabel(tour: Tour, locale: AppLocale): string {
  return locale === "ru" ? `${tour.durationDays} дней` : `${tour.durationDays} days`;
}

export default function TourDetailPage({
  locale,
  tour,
}: TourDetailPageProps) {
  const image = getImage(tour);
  const priceLabel = getPriceLabel(tour, locale);
  const durationLabel = getDurationLabel(tour, locale);
  const included = tour.included ?? [];
  const excluded = tour.excluded ?? [];
  const dayPlan = tour.dayPlan ?? [];

  return (
    <div className="site-shell">
      <section className="pt-5 md:pt-6">
        <div className="container-premium">
          <div className="premium-card relative min-h-[420px] overflow-hidden rounded-[34px] md:min-h-[520px]">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${image})` }}
            />
            <div className="hero-overlay absolute inset-0" />

            <div className="absolute inset-0 flex items-end p-6 md:p-8 xl:p-12">
              <div className="max-w-[920px]">
                <div className="kicker !border-white/20 !bg-white/10 !text-white">
                  {tour.category?.name || (locale === "ru" ? "Маршрут UNK Nomads" : "UNK Nomads route")}
                </div>

                <h1 className="mt-4 text-[clamp(2.6rem,5vw,5.5rem)] font-semibold leading-[0.96] tracking-[-0.06em] text-white">
                  {tour.title}
                </h1>

                <p className="mt-5 max-w-[720px] text-[16px] leading-8 text-white/90">
                  {tour.shortDescription}
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <span className="stat-pill">{durationLabel}</span>
                  {tour.location ? <span className="stat-pill">{tour.location}</span> : null}
                  <span className="stat-pill">{priceLabel}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-premium homepage-section-block">
        <div className="container-premium">
          <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
            <div className="premium-card rounded-[30px] p-6 md:p-8">
              <div className="section-heading">
                <div className="kicker">{locale === "ru" ? "Обзор" : "Overview"}</div>
                <h2 className="section-title">
                  {locale === "ru" ? "О путешествии" : "About the journey"}
                </h2>
              </div>

              <p className="section-copy max-w-none whitespace-pre-line">{tour.description}</p>

              {dayPlan.length > 0 ? (
                <div className="mt-10">
                  <div className="text-[12px] uppercase tracking-[0.22em] text-[rgb(var(--orange-dark))]">
                    {locale === "ru" ? "Программа тура" : "Tour itinerary"}
                  </div>

                  <div className="mt-5 grid gap-4">
                    {dayPlan.map((item) => (
                      <div key={item.id} className="premium-card-soft rounded-[22px] p-5">
                        <div className="text-[12px] uppercase tracking-[0.22em] text-[rgb(var(--orange-dark))]">
                          {locale === "ru" ? `День ${item.dayNumber}` : `Day ${item.dayNumber}`}
                        </div>
                        <h3 className="mt-3 text-[24px] font-semibold leading-[1.04] tracking-[-0.03em] text-[rgb(var(--navy))]">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-[15px] leading-8 text-[rgb(var(--text-soft))]">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="mt-10 grid gap-6 lg:grid-cols-2">
                <div className="premium-card-soft rounded-[24px] p-5">
                  <h3 className="text-[22px] font-semibold tracking-[-0.03em] text-[rgb(var(--navy))]">
                    {locale === "ru" ? "Включено" : "Included"}
                  </h3>
                  <ul className="mt-4 space-y-3 text-[15px] leading-7 text-[rgb(var(--text-soft))]">
                    {included.map((item, index) => (
                      <li key={`${item}-${index}`}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="premium-card-soft rounded-[24px] p-5">
                  <h3 className="text-[22px] font-semibold tracking-[-0.03em] text-[rgb(var(--navy))]">
                    {locale === "ru" ? "Не включено" : "Not included"}
                  </h3>
                  <ul className="mt-4 space-y-3 text-[15px] leading-7 text-[rgb(var(--text-soft))]">
                    {excluded.map((item, index) => (
                      <li key={`${item}-${index}`}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <aside className="space-y-6">
              <div className="premium-card rounded-[30px] p-6 md:p-8">
                <div className="text-[12px] uppercase tracking-[0.22em] text-[rgb(var(--orange-dark))]">
                  {locale === "ru" ? "Быстрая информация" : "Quick info"}
                </div>

                <div className="mt-6 space-y-5">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.22em] text-[rgb(var(--text-muted))]">
                      {locale === "ru" ? "Длительность" : "Duration"}
                    </div>
                    <div className="mt-2 text-[18px] font-semibold text-[rgb(var(--navy))]">
                      {durationLabel}
                    </div>
                  </div>

                  <div>
                    <div className="text-[11px] uppercase tracking-[0.22em] text-[rgb(var(--text-muted))]">
                      {locale === "ru" ? "Стоимость" : "Price"}
                    </div>
                    <div
                      className={`mt-2 font-semibold tracking-[-0.05em] text-[rgb(var(--navy))] ${
                        priceLabel === "По запросу" || priceLabel === "On request"
                          ? "text-[18px] leading-[1.2]"
                          : "text-[34px] leading-none"
                      }`}
                    >
                      {priceLabel}
                    </div>
                  </div>

                  {tour.location ? (
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.22em] text-[rgb(var(--text-muted))]">
                        {locale === "ru" ? "Локация" : "Location"}
                      </div>
                      <div className="mt-2 text-[18px] font-semibold text-[rgb(var(--navy))]">
                        {tour.location}
                      </div>
                    </div>
                  ) : null}

                  {tour.season ? (
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.22em] text-[rgb(var(--text-muted))]">
                        {locale === "ru" ? "Сезон" : "Season"}
                      </div>
                      <div className="mt-2 text-[18px] font-semibold text-[rgb(var(--navy))]">
                        {tour.season}
                      </div>
                    </div>
                  ) : null}

                  {tour.groupSize ? (
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.22em] text-[rgb(var(--text-muted))]">
                        {locale === "ru" ? "Размер группы" : "Group size"}
                      </div>
                      <div className="mt-2 text-[18px] font-semibold text-[rgb(var(--navy))]">
                        {tour.groupSize}
                      </div>
                    </div>
                  ) : null}

                  <div className="pt-2">
                    <Link href={`/${locale}#contact`} className="premium-button premium-button--small w-full">
                      {locale === "ru" ? "Оставить заявку" : "Send request"}
                    </Link>
                  </div>
                </div>
              </div>

              <div className="premium-card rounded-[30px] p-2">
                <LeadRequestForm locale={locale} tourTitle={tour.title} />
              </div>
            </aside>
          </div>
        </div>
      </section>

      <TourGallery locale={locale} images={tour.gallery ?? []} />
    </div>
  );
}
