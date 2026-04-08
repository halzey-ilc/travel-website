import Link from 'next/link';
import { type AppLocale, uiDictionary } from '@/lib/i18n';
import { LanguageSwitcher } from '@/components/language-switcher';
import type { SiteSetting } from '@/types/cms';

type HeaderProps = {
  locale: AppLocale;
  siteSetting: SiteSetting | null;
};

export function Header({ locale, siteSetting }: HeaderProps) {
  const t = uiDictionary[locale];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[color:var(--primary)]/88 backdrop-blur-xl">
      <div className="container flex items-center justify-between gap-6 py-4">
        <Link href={`/${locale}`} className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[color:var(--accent)] text-lg font-black text-white">
            U
          </div>
          <div>
            <div className="text-lg font-black tracking-wide text-white">
              {siteSetting?.siteName ?? 'UNK Travel'}
            </div>
            <div className="text-xs uppercase tracking-[0.24em] text-white/55">
              Nomad experience
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          <Link href={`/${locale}`} className="text-sm font-medium text-white/80 transition hover:text-white">
            {t.navigation.home}
          </Link>
          <Link
            href={`/${locale}/tours`}
            className="text-sm font-medium text-white/80 transition hover:text-white"
          >
            {t.navigation.tours}
          </Link>
          <Link
            href={`/${locale}#footer`}
            className="text-sm font-medium text-white/80 transition hover:text-white"
          >
            {t.navigation.contact}
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher locale={locale} />
          <Link
            href={`/${locale}#cta`}
            className="hidden rounded-full bg-[color:var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[color:var(--accent-strong)] md:inline-flex"
          >
            {t.buttons.request}
          </Link>
        </div>
      </div>
    </header>
  );
}