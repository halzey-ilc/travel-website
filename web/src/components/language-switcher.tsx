import Link from 'next/link';
import { type AppLocale } from '@/lib/i18n';

type LanguageSwitcherProps = {
  locale: AppLocale;
};

export function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  return (
    <div className="flex items-center rounded-full border border-white/15 bg-white/10 p-1 text-sm font-semibold text-white">
      <Link
        href="/en"
        className={`rounded-full px-3 py-1.5 transition ${
          locale === 'en' ? 'bg-white text-slate-900' : 'text-white/80 hover:text-white'
        }`}
      >
        EN
      </Link>
      <Link
        href="/ru"
        className={`rounded-full px-3 py-1.5 transition ${
          locale === 'ru' ? 'bg-white text-slate-900' : 'text-white/80 hover:text-white'
        }`}
      >
        RU
      </Link>
    </div>
  );
}