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
    title: isRu ? 'UNK Travel' : 'UNK Travel',
    description: isRu
      ? 'Премиальные путешествия по Кыргызстану'
      : 'Premium travel experiences across Kyrgyzstan',
    openGraph: {
      title: isRu ? 'UNK Travel' : 'UNK Travel',
      description: isRu
        ? 'Премиальные путешествия по Кыргызстану'
        : 'Premium travel experiences across Kyrgyzstan',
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