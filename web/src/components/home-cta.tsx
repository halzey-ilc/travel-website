import Link from 'next/link';
import type { AppLocale } from '@/lib/i18n';
import type { Homepage } from '@/types/cms';

type HomeCtaProps = {
  homepage: Homepage | null;
  locale: AppLocale;
};

export function HomeCta({ homepage, locale }: HomeCtaProps) {
  return (
    <section id="cta" className="section-space">
      <div className="container">
        <div className="shadow-strong relative overflow-hidden rounded-[40px] bg-[color:var(--primary)] px-8 py-14 text-white md:px-14 md:py-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,122,0,0.35),_transparent_24%),radial-gradient(circle_at_bottom_left,_rgba(255,255,255,0.08),_transparent_24%)]" />
          <div className="relative max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-white/60">
              {locale === 'ru' ? 'Планирование поездки' : 'Trip planning'}
            </p>

            <h2 className="text-balance text-4xl font-black md:text-6xl">
              {homepage?.ctaTitle ??
                (locale === 'ru' ? 'Готовы к путешествию?' : 'Ready for your adventure?')}
            </h2>

            <p className="mt-5 text-lg leading-8 text-white/80">
              {homepage?.ctaText ??
                (locale === 'ru'
                  ? 'Оставьте заявку, и мы поможем собрать маршрут под ваш стиль путешествия.'
                  : 'Send a request and we will help build a route around your travel style.')}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={homepage?.ctaButtonUrl ?? '#'}
                className="inline-flex rounded-full bg-[color:var(--accent)] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[color:var(--accent-strong)]"
              >
                {homepage?.ctaButtonText ?? (locale === 'ru' ? 'Оставить заявку' : 'Send request')}
              </Link>

              <Link
                href={`/${locale}/tours`}
                className="inline-flex rounded-full border border-white/15 bg-white/10 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                {locale === 'ru' ? 'Смотреть все туры' : 'View all tours'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}