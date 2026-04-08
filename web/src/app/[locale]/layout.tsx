import { notFound } from 'next/navigation';
import { isSupportedLocale, type AppLocale } from '@/lib/i18n';
import { SiteShell } from '@/components/site-shell';

type LocaleLayoutProps = Readonly<{
  children: React.ReactNode;
  params: Promise<{
    locale: string;
  }>;
}>;

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  return <SiteShell locale={locale as AppLocale}>{children}</SiteShell>;
}