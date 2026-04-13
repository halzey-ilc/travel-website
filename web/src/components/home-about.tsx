import Link from "next/link";
import { type AppLocale } from "@/lib/i18n";

type HomeAboutProps = {
  locale: AppLocale;
  about?: any;
};

function getImage(about: any): string {
  return (
    about?.aboutImage?.url ||
    about?.aboutImage?.data?.attributes?.url ||
    about?.aboutImage?.data?.url ||
    about?.image?.url ||
    about?.image?.data?.attributes?.url ||
    about?.image?.data?.url ||
    "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1600&auto=format&fit=crop"
  );
}

function getTitle(about: any, locale: AppLocale): string {
  return (
    about?.aboutTitle ||
    about?.title ||
    (locale === "ru" ? "Почему выбирают нас" : "Why choose us")
  );
}

function getText(about: any, locale: AppLocale): string {
  return (
    about?.aboutDescription ||
    about?.description ||
    (locale === "ru"
      ? "Мы проектируем путешествие как цельный premium experience: маршрут, темп, визуальная подача, комфорт и сервис работают вместе."
      : "We shape each trip as one premium experience where route, pacing, aesthetics, comfort, and service work together.")
  );
}

export default function HomeAbout({ locale, about }: HomeAboutProps) {
  const image = getImage(about);
  const title = getTitle(about, locale);
  const text = getText(about, locale);

  const items = [
    {
      title: locale === "ru" ? "Локальная экспертиза" : "Local expertise",
      text:
        locale === "ru"
          ? "Хорошо знаем реальные направления, сезоны и логистику."
          : "We know the real destinations, seasons, and logistics.",
    },
    {
      title: locale === "ru" ? "Сильная эстетика" : "Strong aesthetics",
      text:
        locale === "ru"
          ? "Не пустой каталог, а сайт с ощущением дорогого travel бренда."
          : "Not an empty catalog, but a site with the feel of a refined travel brand.",
    },
    {
      title: locale === "ru" ? "Комфорт и сервис" : "Comfort and service",
      text:
        locale === "ru"
          ? "Продуманная организация без вайба массового туризма."
          : "Thoughtful organization without the feel of mass tourism.",
    },
  ];

  return (
    <section className="section-premium homepage-section-block">
      <div className="container-premium">
        <div className="home-split">
          <div
            className="premium-card min-h-[560px] rounded-[30px] bg-cover bg-center"
            style={{ backgroundImage: `url(${image})` }}
          />

          <div className="flex items-center">
            <div className="max-w-[660px]">
              <div className="kicker">{locale === "ru" ? "О нас" : "About us"}</div>

              <h2 className="section-title mt-4">{title}</h2>

              <p className="section-copy mt-5">{text}</p>

              <div className="subtle-rule my-8" />

              <div className="grid gap-6">
                {items.map((item) => (
                  <div key={item.title}>
                    <h3 className="text-[24px] font-semibold leading-[1.05] tracking-[-0.03em] text-[rgb(var(--navy))]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-8 text-[rgb(var(--text-soft))]">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link href={`/${locale}#contact`} className="premium-button">
                  {locale === "ru" ? "Оставить заявку" : "Send request"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}