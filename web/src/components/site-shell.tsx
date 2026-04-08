import type { AppLocale } from '@/lib/i18n';
import { getSiteSetting } from '@/lib/strapi';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';

type SiteShellProps = Readonly<{
  children: React.ReactNode;
  locale: AppLocale;
}>;

export async function SiteShell({ children, locale }: SiteShellProps) {
  const siteSetting = await getSiteSetting(locale);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header locale={locale} siteSetting={siteSetting} />
      <main>{children}</main>
      <Footer locale={locale} siteSetting={siteSetting} />
    </div>
  );
}