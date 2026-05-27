import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteShell } from '@/components/site-shell';
import { isSupportedLocale, type AppLocale } from '@/lib/i18n';

type LocaleLayoutProps = Readonly<{
  children: React.ReactNode;
  params: Promise<{
    locale: string;
  }>;
}>;

export async function generateMetadata({
  params
}: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;
  const isRu = locale === 'ru';

  return {
    title: isRu ? 'UNK Nomads' : 'UNK Nomads',
    description: isRu
      ? 'Туры по Кыргызстану с гибкой программой и комфортной логистикой'
      : 'Tours across Kyrgyzstan with flexible itineraries and comfortable logistics',
    openGraph: {
      title: isRu ? 'UNK Nomads' : 'UNK Nomads',
      description: isRu
        ? 'Туры по Кыргызстану с гибкой программой и комфортной логистикой'
        : 'Tours across Kyrgyzstan with flexible itineraries and comfortable logistics',
      type: 'website'
    }
  };
}

export default async function LocaleLayout({
  children,
  params
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  return <SiteShell locale={locale as AppLocale}>{children}</SiteShell>;
}
