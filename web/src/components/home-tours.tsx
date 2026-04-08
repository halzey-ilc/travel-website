import Link from 'next/link';
import { SectionTitle } from '@/components/section-title';
import { type AppLocale, uiDictionary } from '@/lib/i18n';
import { formatPrice } from '@/lib/utils';
import type { Tour } from '@/types/cms';

type HomeToursProps = {
  title: string;
  description: string;
  tours: Tour[];
  locale: AppLocale;
};

export function HomeTours({ title, description, tours, locale }: HomeToursProps) {
  const t = uiDictionary[locale];

  return (
    <section className="section-space bg-slate-50">
      <div className="container">
        <SectionTitle eyebrow={t.labels.featuredTours} title={title} description={description} />

        <div className="tour-grid mt-12">
          {tours.map((tour) => (
            <article
              key={tour.documentId}
              className="shadow-soft overflow-hidden rounded-[32px] border border-slate-200 bg-white transition duration-300 hover:-translate-y-1"
            >
              <div className="relative h-72 overflow-hidden bg-[linear-gradient(135deg,#0B3A4A_0%,#0E5166_55%,#113E4D_100%)]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,122,0,0.35),_transparent_24%)]" />
                <div className="absolute bottom-5 left-5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur">
                  {tour.season ?? (locale === 'ru' ? 'Сезон' : 'Season')}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-2xl font-black leading-tight text-slate-950">{tour.title}</h3>
                  <div className="rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-700">
                    {formatPrice(tour.priceFrom, locale)}
                  </div>
                </div>

                <p className="mt-4 min-h-[84px] text-base leading-7 text-slate-600">
                  {tour.shortDescription}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
                    {tour.durationDays} {t.labels.days}
                  </span>

                  {tour.location ? (
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
                      {tour.location}
                    </span>
                  ) : null}
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <Link
                    href={`/${locale}/tours/${tour.slug}`}
                    className="inline-flex rounded-full bg-[color:var(--primary)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                  >
                    {t.buttons.details}
                  </Link>

                  <div className="text-sm font-medium text-slate-500">
                    {t.labels.from} {formatPrice(tour.priceFrom, locale)}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href={`/${locale}/tours`}
            className="inline-flex rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
          >
            {t.buttons.allTours}
          </Link>
        </div>
      </div>
    </section>
  );
}