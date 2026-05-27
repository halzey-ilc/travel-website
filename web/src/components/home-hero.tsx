import Link from "next/link";
import { type AppLocale } from "@/lib/i18n";
import { imageFallbacks } from "@/lib/content-assets";

type HomeHeroProps = {
  locale: AppLocale;
  hero?: any;
};

type HeroStatItem = {
  value: string;
  label: string;
};

function getTitle(hero: any, locale: AppLocale): string {
  return (
    hero?.heroTitle ||
    hero?.title ||
    hero?.heading ||
    (locale === "ru"
      ? "Премиальные путешествия по Кыргызстану"
      : "Premium travel experiences across Kyrgyzstan")
  );
}

function getSubtitle(hero: any, locale: AppLocale): string {
  return (
    hero?.heroSubtitle ||
    hero?.subtitle ||
    hero?.description ||
    (locale === "ru"
      ? "Авторские маршруты, сильная визуальная подача и качественная организация без ощущения дешёвого турпродукта."
      : "Curated routes, strong visual storytelling, and reliable service without the feel of a budget tour product.")
  );
}

function getPrimaryButton(hero: any, locale: AppLocale) {
  return {
    text: hero?.heroPrimaryButtonText || (locale === "ru" ? "Смотреть туры" : "View tours"),
    href: hero?.heroPrimaryButtonUrl || `/${locale}/tours`,
  };
}

function getSecondaryButton(hero: any, locale: AppLocale) {
  return {
    text: hero?.heroSecondaryButtonText || (locale === "ru" ? "Оставить заявку" : "Send request"),
    href: hero?.heroSecondaryButtonUrl || `/${locale}#contact`,
  };
}

const WHATSAPP_URL = "https://wa.me/996755300901";

export default function HomeHero({ locale, hero }: HomeHeroProps) {
  const title = getTitle(hero, locale);
  const subtitle = getSubtitle(hero, locale);
  const primaryButton = getPrimaryButton(hero, locale);
  const secondaryButton = getSecondaryButton(hero, locale);
  const stats: HeroStatItem[] =
    Array.isArray(hero?.heroStats) && hero.heroStats.length > 0
      ? hero.heroStats.slice(0, 3)
      : [
          { value: "5", label: locale === "ru" ? "готовых маршрутов" : "ready itineraries" },
          { value: "3-14", label: locale === "ru" ? "дней в пути" : "days on the road" },
          { value: "100%", label: locale === "ru" ? "встреча в аэропорту" : "airport pickup" },
        ];

  const quickLinks = [
    {
      text: locale === "ru" ? "Категории" : "Browse categories",
      href: `#categories`,
    },
    {
      text: locale === "ru" ? "Все туры" : "All tours",
      href: `/${locale}/tours`,
    },
    {
      text: locale === "ru" ? "Написать в WhatsApp" : "Chat on WhatsApp",
      href: WHATSAPP_URL,
      external: true,
    },
  ];

  const heroVideoSrc = hero?.heroVideo?.url || "/videos/hero.mp4";

  return (
    <section className="site-shell">
      <div className="container-premium pt-5 md:pt-6">
        <div className="premium-card relative min-h-[620px] overflow-hidden rounded-[34px]">
          <div
            className="absolute inset-0 h-full w-full bg-cover bg-center"
            style={{ backgroundImage: `url(${imageFallbacks.hero})` }}
          />

          <video
            autoPlay
            muted
            loop
            playsInline
            poster={imageFallbacks.hero}
            className="absolute inset-0 h-full w-full object-cover"
            src={heroVideoSrc}
          />

          <div className="hero-overlay absolute inset-0" />

          <div className="absolute inset-0 flex items-end p-5 md:p-8 xl:p-12">
            <div className="max-w-[920px]">
              <div className="kicker !border-white/20 !bg-white/10 !text-white">
                UNK Nomads
              </div>

              <h1 className="mt-4 max-w-[720px] text-[clamp(2.2rem,5vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-white">
                {title}
              </h1>

              <p className="mt-5 max-w-[640px] text-[clamp(0.96rem,1.05vw,1rem)] leading-[1.85] text-white/90">
                {subtitle}
              </p>

              <div className="mt-7 flex flex-wrap gap-4">
                <Link href={primaryButton.href} className="premium-button">
                  {primaryButton.text}
                </Link>

                <Link
                  href={secondaryButton.href}
                  className="premium-button-secondary border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/15"
                >
                  {secondaryButton.text}
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                {stats.map((item, index) => (
                  <span key={`${item.value}-${index}`} className="stat-pill">
                    <strong className="mr-1 font-semibold">{item.value}</strong>
                    {item.label}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                {quickLinks.map((link) =>
                  link.external ? (
                    <a
                      key={link.text}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white/95 backdrop-blur-sm transition hover:bg-white/20"
                    >
                      {link.text}
                    </a>
                  ) : (
                    <Link
                      key={link.text}
                      href={link.href}
                      className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white/95 backdrop-blur-sm transition hover:bg-white/20"
                    >
                      {link.text}
                    </Link>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
