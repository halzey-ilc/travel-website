import Link from "next/link";
import { type AppLocale } from "@/lib/i18n";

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
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2200&auto=format&fit=crop"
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
    cta?.ctaDescription ||
    cta?.description ||
    (locale === "ru"
      ? "Оставьте заявку или свяжитесь с нами, чтобы мы собрали маршрут с красивой визуальной подачей и комфортной логистикой."
      : "Send a request or contact us so we can shape a journey with refined visuals and comfortable logistics.")
  );
}

export default function HomeCta({ locale, cta }: HomeCtaProps) {
  const image = getImage(cta);
  const title = getTitle(cta, locale);
  const text = getText(cta, locale);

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
                UNK Travel
              </div>

              <h2 className="mt-4 text-[clamp(2.2rem,4vw,4.7rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-white">
                {title}
              </h2>

              <p className="mt-5 max-w-[620px] text-[16px] leading-8 text-white/88">
                {text}
              </p>

              <div className="mt-7 flex flex-wrap gap-4">
                <Link href={`/${locale}/tours`} className="premium-button">
                  {locale === "ru" ? "Смотреть туры" : "View tours"}
                </Link>

                <Link
                  href={`/${locale}#footer`}
                  className="premium-button-secondary border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/15"
                >
                  {locale === "ru" ? "Контакты ниже" : "See contacts below"}
                </Link>
              </div>

              <div className="mt-8 grid max-w-[560px] gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/16 bg-white/10 p-4 backdrop-blur-sm">
                  <div className="text-[11px] uppercase tracking-[0.22em] text-white/70">
                    {locale === "ru" ? "Телефон" : "Phone"}
                  </div>
                  <div className="mt-2 text-sm font-medium text-white">
                    +996 555 00 00 00
                  </div>
                </div>

                <div className="rounded-2xl border border-white/16 bg-white/10 p-4 backdrop-blur-sm">
                  <div className="text-[11px] uppercase tracking-[0.22em] text-white/70">
                    Email
                  </div>
                  <div className="mt-2 text-sm font-medium text-white">
                    hello@unktravel.com
                  </div>
                </div>

                <div className="rounded-2xl border border-white/16 bg-white/10 p-4 backdrop-blur-sm">
                  <div className="text-[11px] uppercase tracking-[0.22em] text-white/70">
                    {locale === "ru" ? "Локация" : "Location"}
                  </div>
                  <div className="mt-2 text-sm font-medium text-white">
                    {locale === "ru" ? "Бишкек" : "Bishkek"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}