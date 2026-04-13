import Link from "next/link";
import { type AppLocale } from "@/lib/i18n";

type HomeHeroProps = {
  locale: AppLocale;
  hero?: any;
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

export default function HomeHero({ locale, hero }: HomeHeroProps) {
  const title = getTitle(hero, locale);
  const subtitle = getSubtitle(hero, locale);

  return (
    <section className="site-shell">
      <div className="container-premium pt-5 md:pt-6">
        <div className="premium-card relative min-h-[620px] overflow-hidden rounded-[34px]">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>

          <div className="hero-overlay absolute inset-0" />

          <div className="absolute inset-0 flex items-end p-5 md:p-8 xl:p-12">
            <div className="max-w-[920px]">
              <div className="kicker !border-white/20 !bg-white/10 !text-white">
                UNK Travel
              </div>

              <h1 className="mt-4 max-w-[860px] text-[clamp(2.7rem,6vw,6rem)] font-semibold leading-[0.96] tracking-[-0.06em] text-white">
                {title}
              </h1>

              <p className="mt-5 max-w-[760px] text-[clamp(1rem,1.5vw,1.1rem)] leading-8 text-white/90">
                {subtitle}
              </p>

              <div className="mt-7 flex flex-wrap gap-4">
                <Link href={`/${locale}/tours`} className="premium-button">
                  {locale === "ru" ? "Смотреть туры" : "View tours"}
                </Link>

                <Link
                  href={`/${locale}#contact`}
                  className="premium-button-secondary border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/15"
                >
                  {locale === "ru" ? "Оставить заявку" : "Send request"}
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <span className="stat-pill">
                  {locale === "ru" ? "Локальные эксперты" : "Local experts"}
                </span>
                <span className="stat-pill">
                  {locale === "ru" ? "Авторские маршруты" : "Curated journeys"}
                </span>
                <span className="stat-pill">
                  {locale === "ru" ? "Поддержка 24/7" : "24/7 support"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}