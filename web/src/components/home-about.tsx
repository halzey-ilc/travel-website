import type { AppLocale } from '@/lib/i18n';
import { uiDictionary } from '@/lib/i18n';
import type { Homepage } from '@/types/cms';
import { SectionTitle } from '@/components/section-title';

type HomeAboutProps = {
  locale: AppLocale;
  homepage: Homepage | null;
};

export function HomeAbout({ locale, homepage }: HomeAboutProps) {
  const t = uiDictionary[locale];

  return (
    <section className="section-space">
      <div className="container">
        <div className="about-grid">
          <div className="shadow-strong rounded-[36px] bg-[linear-gradient(135deg,#0B3A4A_0%,#0E5166_100%)] p-10 text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/60">{t.labels.about}</p>
            <h3 className="mt-4 text-4xl font-black leading-tight">
              {locale === 'ru'
                ? 'Локальная экспертиза и сильный travel brand'
                : 'Local expertise and a strong travel brand'}
            </h3>
            <p className="mt-6 text-lg leading-8 text-white/80">
              {locale === 'ru'
                ? 'Сайт должен ощущаться не как обычное турагентство, а как premium travel experience company.'
                : 'The website should feel not like a typical agency, but like a premium travel experience company.'}
            </p>
          </div>

          <div className="shadow-soft rounded-[36px] border border-slate-200 bg-white p-8 md:p-10">
            <SectionTitle
              eyebrow={t.labels.about}
              title={
                homepage?.aboutTitle ??
                (locale === 'ru' ? 'Путешествия с локальной экспертизой' : 'Travel with local expertise')
              }
              description={
                homepage?.aboutText ??
                (locale === 'ru'
                  ? 'Мы создаём маршруты по Кыргызстану для путешественников, которые хотят увидеть страну глубже: природу, людей, культуру и настоящее ощущение дороги.'
                  : 'We create routes across Kyrgyzstan for travelers who want to explore the country deeper: nature, people, culture and the real rhythm of the road.')
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}