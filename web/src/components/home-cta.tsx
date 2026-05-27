import Link from "next/link";
import { type AppLocale } from "@/lib/i18n";
import { imageFallbacks } from "@/lib/content-assets";

type HomeCtaProps = {
  locale: AppLocale;
  cta?: any;
};

function getImage(cta: any): string {
  return (
    cta?.ctaImage?.url ||
    cta?.ctaImage?.data?.attributes?.url ||
    cta?.ctaImage?.data?.url ||
    cta?.image?.url ||
    cta?.image?.data?.attributes?.url ||
    cta?.image?.data?.url ||
    cta?.backgroundImage?.url ||
    cta?.backgroundImage?.data?.attributes?.url ||
    cta?.backgroundImage?.data?.url ||
    imageFallbacks.cta
  );
}

function getTitle(cta: any, locale: AppLocale): string {
  return (
    cta?.ctaTitle ||
    cta?.title ||
    (locale === "ru"
      ? "Готовы к следующему приключению?"
      : "Ready for your next adventure?")
  );
}

function getText(cta: any, locale: AppLocale): string {
  return (
    cta?.ctaText ||
    cta?.ctaDescription ||
    cta?.description ||
    (locale === "ru"
      ? "Оставьте заявку или свяжитесь с нами, чтобы мы собрали маршрут с красивой визуальной подачей и комфортной логистикой."
      : "Send a request or contact us so we can shape a journey with refined visuals and comfortable logistics.")
  );
}

const WHATSAPP_URL = "https://wa.me/996755300901";
const WHATSAPP_LABEL = {
  en: "Chat in WhatsApp",
  ru: "Чат в WhatsApp",
};

export default function HomeCta({ locale, cta }: HomeCtaProps) {
  const image = getImage(cta);
  const title = getTitle(cta, locale);
  const text = getText(cta, locale);
  const primaryButtonText =
    cta?.ctaButtonText || (locale === "ru" ? "Смотреть туры" : "View tours");
  const primaryButtonHref = cta?.ctaButtonUrl || `/${locale}/tours`;
  const features = [
    {
      label: locale === "ru" ? "Старт маршрута" : "Route start",
      value: locale === "ru" ? "Встреча в аэропорту" : "Airport pickup",
    },
    {
      label: locale === "ru" ? "Формат" : "Format",
      value: locale === "ru" ? "Гибкая программа" : "Flexible itinerary",
    },
    {
      label: locale === "ru" ? "Питание" : "Meals",
      value: locale === "ru" ? "Завтраки включены" : "Breakfasts included",
    },
  ];

  return (
    <section id="contact" className="section-premium homepage-section-block">
      <div className="container-premium">
        <div className="premium-card relative min-h-[500px] overflow-hidden rounded-[30px]">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${image})` }}
          />

          <div className="hero-overlay absolute inset-0" />

          <div className="absolute inset-0 flex items-center p-6 md:p-10 xl:p-14">
            <div className="max-w-[760px]">
              <div className="kicker !border-white/20 !bg-white/10 !text-white">
                UNK Nomads
              </div>

              <h2 className="mt-4 text-[clamp(2.2rem,4vw,4.7rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-white">
                {title}
              </h2>

              <p className="mt-5 max-w-[620px] text-[16px] leading-8 text-white/88">
                {text}
              </p>

              <div className="mt-7 flex flex-wrap gap-4">
                <Link href={primaryButtonHref} className="premium-button">
                  {primaryButtonText}
                </Link>

                <Link
                  href={`/${locale}#footer`}
                  className="premium-button-secondary border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/15"
                >
                  {locale === "ru" ? "Контакты ниже" : "See contacts below"}
                </Link>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-100"
                >
                  {WHATSAPP_LABEL[locale]}
                </a>
              </div>

              <div className="mt-8 grid max-w-[560px] gap-4 sm:grid-cols-3">
                {features.map((feature) => (
                  <div
                    key={feature.label}
                    className="rounded-2xl border border-white/16 bg-white/10 p-4 backdrop-blur-sm"
                  >
                    <div className="text-[11px] uppercase tracking-[0.22em] text-white/70">
                      {feature.label}
                    </div>
                    <div className="mt-2 text-sm font-medium text-white">
                      {feature.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
