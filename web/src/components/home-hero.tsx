import Link from 'next/link';
import { absoluteStrapiUrl } from '@/lib/utils';
import type { AppLocale } from '@/lib/i18n';
import { uiDictionary } from '@/lib/i18n';
import type { Homepage, SiteSetting } from '@/types/cms';
import { HomeRequestForm } from '@/components/home-request-form';

type HomeHeroProps = {
  homepage: Homepage | null;
  siteSetting: SiteSetting | null;
  locale: AppLocale;
};

export function HomeHero({ homepage, siteSetting, locale }: HomeHeroProps) {
  const t = uiDictionary[locale];
  const posterUrl = absoluteStrapiUrl(homepage?.heroPoster?.url);
  const videoUrl = absoluteStrapiUrl(homepage?.heroVideo?.url);

  return (
    <section className="hero-shell">
      <div className="absolute inset-0">
        {videoUrl ? (
          <video
            className="h-full w-full object-cover opacity-35"
            autoPlay
            muted
            loop
            playsInline
            poster={posterUrl || undefined}
          >
            <source src={videoUrl} />
          </video>
        ) : posterUrl ? (
          <div
            className="h-full w-full bg-cover bg-center opacity-30"
            style={{ backgroundImage: `url('${posterUrl}')` }}
          />
        ) : null}
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/65 via-slate-900/35 to-transparent" />

      <div className="container relative py-20 md:py-28">
        <div className="hero-grid">
          <div className="max-w-3xl self-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/80 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-[color:var(--accent)]" />
              {t.labels.premiumRoutes}
            </div>

            <h1 className="text-balance text-5xl font-black leading-[0.98] md:text-7xl">
              {homepage?.heroTitle ??
                (locale === 'ru' ? 'Откройте Кыргызстан вместе с UNK Travel' : 'Explore Kyrgyzstan with UNK Travel')}
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/82 md:text-xl">
              {homepage?.heroSubtitle ??
                (locale === 'ru'
                  ? 'Авторские маршруты, горы, озёра, культура и современный travel-сервис.'
                  : 'Signature routes, mountains, lakes, culture and premium travel service.')}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href={homepage?.heroPrimaryButtonUrl ?? `/${locale}/tours`}
                className="rounded-full bg-[color:var(--accent)] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[color:var(--accent-strong)]"
              >
                {homepage?.heroPrimaryButtonText ?? t.buttons.viewTours}
              </Link>

              <Link
                href={homepage?.heroSecondaryButtonUrl ?? `/${locale}#cta`}
                className="rounded-full border border-white/15 bg-white/10 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                {homepage?.heroSecondaryButtonText ?? t.buttons.customTrip}
              </Link>
            </div>

            <div className="metric-grid mt-10">
              {(homepage?.heroStats ?? []).map((item) => (
                <div key={item.id} className="glass-dark rounded-[24px] p-5">
                  <div className="text-3xl font-black text-white">{item.value}</div>
                  <div className="mt-2 text-sm text-white/70">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="self-end">
            <div className="glass-dark shadow-strong rounded-[32px] p-4">
              <div className="mb-4 rounded-[26px] bg-white px-5 py-5 text-slate-900">
                <div className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                  {t.labels.quickContact}
                </div>
                <div className="mt-4 text-2xl font-black">
                  {siteSetting?.defaultPhone ?? '+996 700 00 00 00'}
                </div>
                <div className="mt-2 text-sm text-slate-600">
                  {siteSetting?.email ?? 'info@unktravel.com'}
                </div>
              </div>

              <HomeRequestForm locale={locale} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}