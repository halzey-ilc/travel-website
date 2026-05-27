import { getTourBySlug } from "@/lib/strapi";
import { notFound } from "next/navigation";
import TourDetailPage from "@/components/tour-detail-page";
import { isSupportedLocale, type AppLocale } from "@/lib/i18n";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  const currentLocale = locale as AppLocale;
  const tour = await getTourBySlug(currentLocale, slug);

  if (!tour) {
    notFound();
  }

  return <TourDetailPage tour={tour} locale={currentLocale} />;
}
