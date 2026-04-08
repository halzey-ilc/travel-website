import type { AppLocale } from '@/lib/i18n';
import { uiDictionary } from '@/lib/i18n';
import type { Review } from '@/types/cms';
import { SectionTitle } from '@/components/section-title';

type HomeReviewsProps = {
  locale: AppLocale;
  reviews: Review[];
};

export function HomeReviews({ locale, reviews }: HomeReviewsProps) {
  const t = uiDictionary[locale];

  return (
    <section className="section-space">
      <div className="container">
        <SectionTitle
          eyebrow={t.labels.reviews}
          title={t.labels.travelerVoices}
          description={
            locale === 'ru'
              ? 'Отзывы тоже приходят из CMS и легко управляются через админку.'
              : 'Reviews also come from the CMS and can be managed easily through the admin panel.'
          }
          align="center"
        />

        <div className="review-grid mt-12">
          {reviews.map((review) => (
            <article
              key={review.documentId}
              className="shadow-soft rounded-[30px] border border-slate-200 bg-white p-6"
            >
              <div className="text-lg text-orange-500">{'★'.repeat(review.rating)}</div>
              <p className="mt-4 text-base leading-8 text-slate-600">{review.text}</p>
              <div className="mt-6">
                <div className="text-lg font-black text-slate-950">{review.clientName}</div>
                <div className="text-sm text-slate-500">{review.country}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}