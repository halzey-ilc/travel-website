import { HomeAbout } from '@/components/home-about';
import { HomeCategories } from '@/components/home-categories';
import { HomeCta } from '@/components/home-cta';
import { HomeHero } from '@/components/home-hero';
import { HomeReviews } from '@/components/home-reviews';
import { HomeTours } from '@/components/home-tours';
import { getHomepage, getReviews, getSiteSetting, getTourCategories, getTours } from '@/lib/strapi';
import { isSupportedLocale, type AppLocale } from '@/lib/i18n';
import { notFound } from 'next/navigation';

type LocalePageProps = Readonly<{
  params: Promise<{
    locale: string;
  }>;
}>;

export default async function LocaleHomePage({ params }: LocalePageProps) {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  const currentLocale = locale as AppLocale;

  const [siteSetting, homepage, categories, tours, reviews] = await Promise.all([
    getSiteSetting(currentLocale),
    getHomepage(currentLocale),
    getTourCategories(currentLocale),
    getTours(currentLocale),
    getReviews(currentLocale)
  ]);

  return (
    <>
      <HomeHero homepage={homepage} siteSetting={siteSetting} locale={currentLocale} />
      <HomeCategories categories={categories} locale={currentLocale} />
      <HomeAbout homepage={homepage} locale={currentLocale} />
      <HomeTours
        title={homepage?.featuredToursTitle ?? (currentLocale === 'ru' ? 'Популярные туры' : 'Featured tours')}
        description={
          homepage?.featuredToursSubtitle ??
          (currentLocale === 'ru'
            ? 'Выберите готовый маршрут или закажите индивидуальное путешествие.'
            : 'Choose a ready-made route or request a custom travel experience.')
        }
        tours={tours}
        locale={currentLocale}
      />
      <HomeReviews reviews={reviews} locale={currentLocale} />
      <HomeCta homepage={homepage} locale={currentLocale} />
    </>
  );
}