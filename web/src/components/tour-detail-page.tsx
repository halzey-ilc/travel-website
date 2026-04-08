import type { Tour } from '@/types/cms';
import type { AppLocale } from '@/lib/i18n';
import { uiDictionary } from '@/lib/i18n';
import { formatPrice } from '@/lib/utils';
import { LeadRequestForm } from '@/components/lead-request-form';

type Props = {
  tour: Tour;
  locale: AppLocale;
};

export function TourDetailPage({ tour, locale }: Props) {
  const t = uiDictionary[locale];

  return (
    <div>
      {/* HERO */}
      <section className="bg-[color:var(--primary)] py-24 text-white">
        <div className="container">
          <h1 className="text-5xl font-black">{tour.title}</h1>

          <p className="mt-6 text-xl text-white/80">
            {tour.shortDescription}
          </p>

          <div className="mt-6 text-2xl font-bold text-orange-400">
            {formatPrice(tour.priceFrom, locale)}
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="section-space">
        <div className="container grid gap-12 lg:grid-cols-[1fr_420px]">

          {/* LEFT */}
          <div>
            <h2 className="text-3xl font-black mb-6">
              {locale === 'ru' ? 'Описание' : 'Description'}
            </h2>

            <p className="text-lg leading-8 text-slate-600">
              {tour.description}
            </p>

            {/* ITINERARY */}
            {tour.dayPlan && (
              <div className="mt-12">
                <h3 className="text-2xl font-black mb-6">
                  {t.labels.itinerary}
                </h3>

                <div className="space-y-6">
                  {tour.dayPlan.map((day) => (
                    <div key={day.id} className="border-l-4 border-orange-500 pl-4">
                      <div className="font-bold">
                        {locale === 'ru' ? 'День' : 'Day'} {day.dayNumber}
                      </div>
                      <div className="font-semibold">{day.title}</div>
                      <p className="text-slate-600">{day.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* INCLUDED */}
            {tour.included && (
              <div className="mt-12">
                <h3 className="text-2xl font-black mb-4">
                  {locale === 'ru' ? 'Включено' : 'Included'}
                </h3>

                <ul className="list-disc pl-6 space-y-2">
                  {tour.included.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* EXCLUDED */}
            {tour.excluded && (
              <div className="mt-12">
                <h3 className="text-2xl font-black mb-4">
                  {locale === 'ru' ? 'Не включено' : 'Excluded'}
                </h3>

                <ul className="list-disc pl-6 space-y-2">
                  {tour.excluded.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* RIGHT */}
          <div>
            <LeadRequestForm locale={locale} tourTitle={tour.title} />
          </div>
        </div>
      </section>
    </div>
  );
}