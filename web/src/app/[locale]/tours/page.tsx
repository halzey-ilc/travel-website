import { TourListPage } from '@/components/tour-list-page';
import { getTours } from '@/lib/strapi';
import { isSupportedLocale, type AppLocale } from '@/lib/i18n';
import { notFound } from 'next/navigation';

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function Page({ params }: Props) {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  const currentLocale = locale as AppLocale;
  const tours = await getTours(currentLocale);

  return <TourListPage tours={tours} locale={currentLocale} />;
}