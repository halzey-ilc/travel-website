import type { AppLocale } from '@/lib/i18n';
import { uiDictionary } from '@/lib/i18n';
import type { TourCategory } from '@/types/cms';
import { SectionTitle } from '@/components/section-title';

type HomeCategoriesProps = {
  categories: TourCategory[];
  locale: AppLocale;
};

export function HomeCategories({ categories, locale }: HomeCategoriesProps) {
  const t = uiDictionary[locale];

  return (
    <section className="section-space">
      <div className="container">
        <SectionTitle
          eyebrow={t.labels.categories}
          title={t.labels.travelFormats}
          description={
            locale === 'ru'
              ? 'Групповые, индивидуальные и premium-маршруты, которые заказчик сможет менять прямо из админки.'
              : 'Group, custom and premium routes that the client will be able to manage directly from the admin panel.'
          }
        />

        <div className="category-grid mt-12">
          {categories.map((category, index) => (
            <article
              key={category.documentId}
              className="shadow-soft group relative overflow-hidden rounded-[32px] border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1"
            >
              <div className="absolute right-0 top-0 h-32 w-32 rounded-bl-[110px] bg-orange-100 transition duration-300 group-hover:bg-orange-200" />
              <div className="relative">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[color:var(--primary)] text-lg font-black text-white">
                  0{index + 1}
                </div>
                <h3 className="text-2xl font-black text-slate-950">{category.name}</h3>
                <p className="mt-4 text-base leading-8 text-slate-600">{category.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}