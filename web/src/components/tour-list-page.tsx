import Link from 'next/link';
import type { AppLocale } from '@/lib/i18n';
import { uiDictionary } from '@/lib/i18n';
import { formatPrice } from '@/lib/utils';
import type { Tour } from '@/types/cms';

type Props = {
  tours: Tour[];
  locale: AppLocale;
};

export function TourListPage({ tours, locale }: Props) {
  const t = uiDictionary[locale];

  return (
    <section className="section-space">
      <div className="container">
        <h1 className="text-5xl font-black">
          {locale === 'ru' ? 'Все туры' : 'All tours'}
        </h1>

        <div className="tour-grid mt-12">
          {tours.map((tour) => (
            <article
              key={tour.documentId}
              className="shadow-soft rounded-[30px] bg-white p-6"
            >
              <h3 className="text-2xl font-black">{tour.title}</h3>

              <p className="mt-3 text-slate-600">
                {tour.shortDescription}
              </p>

              <div className="mt-4">
                {formatPrice(tour.priceFrom, locale)}
              </div>

              <Link
                href={`/${locale}/tours/${tour.slug}`}
                className="mt-5 inline-block text-orange-500"
              >
                {t.buttons.details}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}