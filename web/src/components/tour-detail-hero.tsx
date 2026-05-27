import type { AppLocale } from '@/lib/i18n';
import { uiDictionary } from '@/lib/i18n';
import { formatPrice } from '@/lib/utils';
import type { Tour } from '@/types/cms';

type TourDetailHeroProps = {
  locale: AppLocale;
  tour: Tour;
};

export function TourDetailHero({ locale, tour }: TourDetailHeroProps) {
  const t = uiDictionary[locale];

  return (
    <section className="relative overflow-hidden bg-[color:var(--primary)] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,122,0,0.32),_transparent_26%),linear-gradient(180deg,#0B3A4A_0%,#082E3A_100%)]" />
      <div className="container relative py-20 md:py-24">
        <div className="max-w-4xl">
          <div className="mb-5 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/80">
            {tour.category?.name ?? (locale === 'ru' ? 'Тур' : 'Tour')}
          </div>

          <h1 className="text-balance text-5xl font-black leading-tight md:text-7xl">{tour.title}</h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/80">{tour.shortDescription}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full bg-white/10 px-4 py-2 text-sm">
              {tour.durationDays} {t.labels.days}
            </span>
            {tour.season ? (
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm">
                {t.labels.season}: {tour.season}
              </span>
            ) : null}
            {tour.location ? (
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm">
                {t.labels.location}: {tour.location}
              </span>
            ) : null}
            {tour.groupSize ? (
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm">
                {t.labels.groupSize}: {tour.groupSize}
              </span>
            ) : null}
          </div>

          <div className="mt-8 text-3xl font-black">
            {t.labels.from} {formatPrice(tour.priceFrom, locale)}
          </div>
        </div>
      </div>
    </section>
  );
}