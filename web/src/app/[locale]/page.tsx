import HomeHero from "@/components/home-hero";
import HomeCategories from "@/components/home-categories";
import HomeAbout from "@/components/home-about";
import HomeTours from "@/components/home-tours";
import HomeReviews from "@/components/home-reviews";
import HomeCta from "@/components/home-cta";
import {
  getHomepage,
  getReviews,
  getTourCategories,
  getTours,
} from "@/lib/strapi";
import { isSupportedLocale, type AppLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";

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

  const [homepage, categories, tours, reviews] = await Promise.all([
    getHomepage(currentLocale),
    getTourCategories(currentLocale),
    getTours(currentLocale),
    getReviews(currentLocale),
  ]);

  const featuredTours =
    homepage?.featuredTours && homepage.featuredTours.length > 0
      ? homepage.featuredTours
      : tours.filter((tour) => tour.isFeatured).slice(0, 3);

  return (
    <>
      <HomeHero locale={currentLocale} hero={homepage} />

      <HomeCategories locale={currentLocale} categories={categories} />

      <HomeAbout locale={currentLocale} about={homepage} />

      <HomeTours locale={currentLocale} tours={featuredTours} homepage={homepage} />

      <HomeReviews locale={currentLocale} reviews={reviews} />

      <HomeCta locale={currentLocale} cta={homepage} />
    </>
  );
}
