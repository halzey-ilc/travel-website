import Link from "next/link";
import { type AppLocale } from "@/lib/i18n";
import { imageFallbacks } from "@/lib/content-assets";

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
    imageFallbacks.about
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
    about?.aboutText ||
    about?.aboutDescription ||
    about?.description ||
    (locale === "ru"
      ? "Маршрут строится как цельное путешествие: комфортная логистика, понятная программа, проживание по пути и поддержка на каждом этапе."
      : "Each route is planned as one coherent journey with comfortable logistics, clear pacing, reliable stays, and support throughout the trip.")
  );
}

export default function HomeAbout({ locale, about }: HomeAboutProps) {
  const image = getImage(about);
  const title = getTitle(about, locale);
  const text = getText(about, locale);

  const items = [
    {
      title: locale === "ru" ? "Продуманный маршрут" : "Thoughtful routing",
      text:
        locale === "ru"
          ? "В программе уже собраны ключевые локации: Иссык-Куль, Каракол, Кель-Суу, Сон-Куль и Сары-Челек."
          : "The routes already combine the core locations: Issyk-Kul, Karakol, Kel-Suu, Son-Kul, and Sary-Chelek.",
    },
    {
      title: locale === "ru" ? "Комфортная логистика" : "Comfortable logistics",
      text:
        locale === "ru"
          ? "Трансферы, размещение, завтраки и организация по маршруту уже включены в структуру поездки."
          : "Transfers, accommodation, breakfasts, and route coordination are built into the trip structure.",
    },
    {
      title: locale === "ru" ? "Гибкая программа" : "Flexible program",
      text:
        locale === "ru"
          ? "Маршрут можно адаптировать по дням, добавить локации или изменить темп под формат вашей поездки."
          : "The itinerary can be adjusted by day count, expanded with extra stops, or tuned to your travel rhythm.",
    },
  ];

  return (
    <section className="section-premium homepage-section-block">
      <div className="container-premium">
        <div className="home-split">
          <div
            className="premium-card min-h-[520px] rounded-[30px] bg-cover bg-center"
            style={{ backgroundImage: `url(${image})` }}
          />

          <div className="space-y-8">
            <div>
              <div className="kicker">{locale === "ru" ? "О нас" : "About us"}</div>

              <h2 className="section-title mt-4">{title}</h2>

              <p className="section-copy mt-5 max-w-[640px]">
                {text}
              </p>
            </div>

            <div className="about-card">
              <div className="grid gap-6">
                {items.map((item) => (
                  <div key={item.title}>
                    <h3 className="text-[22px] font-semibold leading-[1.12] tracking-[-0.02em] text-[rgb(var(--navy))]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-8 text-[rgb(var(--text-soft))]">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link href={`/${locale}#contact`} className="premium-button">
                {locale === "ru" ? "Оставить заявку" : "Send request"}
              </Link>
              <Link
                href={`/${locale}/tours`}
                className="premium-button-secondary border-[rgb(var(--line))] bg-[rgb(var(--surface))] text-[rgb(var(--navy))]"
              >
                {locale === "ru" ? "Посмотреть туры" : "View tours"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
