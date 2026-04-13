import Link from "next/link";
import { type AppLocale } from "@/lib/i18n";
import TourGallery from "@/components/tour-gallery";

type TourDetailPageProps = {
  locale: AppLocale;
  tour: any;
};

function getTitle(tour: any, locale: AppLocale): string {
  return (
    tour?.title ||
    tour?.name ||
    tour?.attributes?.title ||
    tour?.attributes?.name ||
    (locale === "ru" ? "Премиальный тур" : "Premium tour")
  );
}

function getImage(tour: any): string {
  const image =
    tour?.heroImage ||
    tour?.coverImage ||
    tour?.image ||
    tour?.attributes?.heroImage ||
    tour?.attributes?.coverImage ||
    tour?.attributes?.image;

  return (
    image?.url ||
    image?.data?.attributes?.url ||
    image?.data?.url ||
    image?.formats?.large?.url ||
    image?.formats?.medium?.url ||
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=2200&auto=format&fit=crop"
  );
}

function getDescription(tour: any, locale: AppLocale): string {
  return (
    tour?.description ||
    tour?.overview ||
    tour?.shortDescription ||
    tour?.attributes?.description ||
    tour?.attributes?.overview ||
    tour?.attributes?.shortDescription ||
    (locale === "ru"
      ? "Красивый маршрут с сильной визуальной подачей, комфортной организацией и аккуратно собранным travel experience."
      : "A refined route with strong visuals, comfortable organization, and a carefully designed travel experience.")
  );
}

function getPrice(tour: any): string {
  const value =
    tour?.priceFrom ||
    tour?.price ||
    tour?.attributes?.priceFrom ||
    tour?.attributes?.price;

  if (!value) return "$1290";
  return typeof value === "number" ? `$${value}` : String(value);
}

function getDuration(tour: any, locale: AppLocale): string {
  const value =
    tour?.duration ||
    tour?.days ||
    tour?.attributes?.duration ||
    tour?.attributes?.days;

  if (!value) return locale === "ru" ? "7 дней" : "7 days";

  return typeof value === "number"
    ? locale === "ru"
      ? `${value} дней`
      : `${value} days`
    : String(value);
}

function getLocation(tour: any, locale: AppLocale): string {
  return (
    tour?.location ||
    tour?.destination ||
    tour?.attributes?.location ||
    tour?.attributes?.destination ||
    (locale === "ru" ? "Кыргызстан" : "Kyrgyzstan")
  );
}

function getGallery(tour: any): any[] {
  return (
    tour?.gallery ||
    tour?.images ||
    tour?.attributes?.gallery ||
    tour?.attributes?.images ||
    []
  );
}

function getHighlights(locale: AppLocale, tour: any): string[] {
  const raw =
    tour?.highlights ||
    tour?.included ||
    tour?.attributes?.highlights ||
    tour?.attributes?.included;

  if (Array.isArray(raw) && raw.length > 0) {
    return raw.map((item: any) =>
      typeof item === "string" ? item : item?.title || item?.text || ""
    );
  }

  return locale === "ru"
    ? [
        "Сильная визуальная подача и красивый маршрут",
        "Комфортная логистика и продуманная структура поездки",
        "Впечатляющие природные локации и точки обзора",
        "Подходит для premium travel experience",
      ]
    : [
        "Strong visual storytelling and a refined route",
        "Comfortable logistics and a well-planned structure",
        "Impressive natural locations and viewpoints",
        "Designed for a premium travel experience",
      ];
}

export default function TourDetailPage({
  locale,
  tour,
}: TourDetailPageProps) {
  const title = getTitle(tour, locale);
  const image = getImage(tour);
  const description = getDescription(tour, locale);
  const price = getPrice(tour);
  const duration = getDuration(tour, locale);
  const location = getLocation(tour, locale);
  const gallery = getGallery(tour);
  const highlights = getHighlights(locale, tour);

  const itinerary =
    locale === "ru"
      ? [
          {
            day: "День 1",
            title: "Прибытие и старт маршрута",
            text: "Встреча, выезд и начало путешествия с красивыми локациями и плавным погружением в маршрут.",
          },
          {
            day: "День 2",
            title: "Главные природные точки",
            text: "Смотровые площадки, горные дороги, сильный визуальный день и ключевые впечатления.",
          },
          {
            day: "День 3",
            title: "Культура и атмосфера",
            text: "Локальные элементы, спокойный ритм, еда, фото и более глубокое ощущение путешествия.",
          },
        ]
      : [
          {
            day: "Day 1",
            title: "Arrival and route start",
            text: "Meeting, transfer, and the beginning of the journey with beautiful locations and a smooth introduction.",
          },
          {
            day: "Day 2",
            title: "Main natural highlights",
            text: "Viewpoints, mountain roads, and a visually rich day built around the strongest impressions.",
          },
          {
            day: "Day 3",
            title: "Culture and atmosphere",
            text: "Local details, slower pace, food, photography, and a deeper feeling of the journey.",
          },
        ];

  return (
    <div className="site-shell">
      <section className="pt-5 md:pt-6">
        <div className="container-premium">
          <div className="premium-card relative min-h-[420px] overflow-hidden rounded-[34px] md:min-h-[520px]">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${image})` }}
            />
            <div className="hero-overlay absolute inset-0" />

            <div className="absolute inset-0 flex items-end p-6 md:p-8 xl:p-12">
              <div className="max-w-[920px]">
                <div className="kicker !border-white/20 !bg-white/10 !text-white">
                  {locale === "ru" ? "Премиальный маршрут" : "Premium route"}
                </div>

                <h1 className="mt-4 text-[clamp(2.6rem,5vw,5.5rem)] font-semibold leading-[0.96] tracking-[-0.06em] text-white">
                  {title}
                </h1>

                <div className="mt-5 flex flex-wrap gap-3">
                  <span className="stat-pill">{duration}</span>
                  <span className="stat-pill">{location}</span>
                  <span className="stat-pill">
                    {locale === "ru" ? "от" : "from"} {price}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-premium homepage-section-block">
        <div className="container-premium">
          <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
            <div className="premium-card rounded-[30px] p-6 md:p-8">
              <div className="section-heading">
                <div className="kicker">
                  {locale === "ru" ? "Обзор" : "Overview"}
                </div>
                <h2 className="section-title">
                  {locale === "ru" ? "О путешествии" : "About the journey"}
                </h2>
              </div>

              <p className="section-copy max-w-none">{description}</p>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {highlights.map((item, index) => (
                  <div
                    key={`${item}-${index}`}
                    className="premium-card-soft rounded-[22px] p-5"
                  >
                    <div className="text-[12px] uppercase tracking-[0.22em] text-[rgb(var(--orange-dark))]">
                      {locale === "ru" ? "Преимущество" : "Highlight"} {index + 1}
                    </div>
                    <div className="mt-3 text-[16px] leading-7 text-[rgb(var(--navy))]">
                      {item}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <aside className="premium-card rounded-[30px] p-6 md:p-8">
              <div className="text-[12px] uppercase tracking-[0.22em] text-[rgb(var(--orange-dark))]">
                {locale === "ru" ? "Быстрая информация" : "Quick info"}
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.22em] text-[rgb(var(--text-muted))]">
                    {locale === "ru" ? "Цена" : "Price"}
                  </div>
                  <div className="mt-2 text-[34px] font-semibold leading-none tracking-[-0.05em] text-[rgb(var(--navy))]">
                    {price}
                  </div>
                </div>

                <div className="subtle-rule" />

                <div>
                  <div className="text-[11px] uppercase tracking-[0.22em] text-[rgb(var(--text-muted))]">
                    {locale === "ru" ? "Длительность" : "Duration"}
                  </div>
                  <div className="mt-2 text-[18px] font-semibold text-[rgb(var(--navy))]">
                    {duration}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] uppercase tracking-[0.22em] text-[rgb(var(--text-muted))]">
                    {locale === "ru" ? "Локация" : "Location"}
                  </div>
                  <div className="mt-2 text-[18px] font-semibold text-[rgb(var(--navy))]">
                    {location}
                  </div>
                </div>

                <div className="pt-2">
                  <Link href={`/${locale}#contact`} className="premium-button w-full">
                    {locale === "ru" ? "Оставить заявку" : "Send request"}
                  </Link>
                </div>

                <div className="rounded-[22px] bg-[rgb(var(--bg-soft))] p-5">
                  <div className="text-[12px] uppercase tracking-[0.22em] text-[rgb(var(--text-muted))]">
                    {locale === "ru" ? "Контакты" : "Contacts"}
                  </div>
                  <div className="mt-3 space-y-2 text-[15px] text-[rgb(var(--navy))]">
                    <div>+996 555 00 00 00</div>
                    <div>hello@unktravel.com</div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <TourGallery images={gallery} />

      <section className="section-premium homepage-section-block">
        <div className="container-premium">
          <div className="section-heading">
            <div className="kicker">
              {locale === "ru" ? "Маршрут" : "Itinerary"}
            </div>
            <h2 className="section-title">
              {locale === "ru" ? "Примерная структура тура" : "Sample route structure"}
            </h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {itinerary.map((item) => (
              <div key={item.day} className="premium-card rounded-[26px] p-6">
                <div className="text-[12px] uppercase tracking-[0.22em] text-[rgb(var(--orange-dark))]">
                  {item.day}
                </div>

                <h3 className="mt-4 text-[24px] font-semibold leading-[1.02] tracking-[-0.04em] text-[rgb(var(--navy))]">
                  {item.title}
                </h3>

                <p className="mt-4 text-[15px] leading-8 text-[rgb(var(--text-soft))]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-premium homepage-section-block">
        <div className="container-premium">
          <div className="premium-card overflow-hidden rounded-[30px]">
            <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="bg-[rgb(var(--navy))] px-6 py-10 text-white md:px-10 md:py-12">
                <div className="kicker !border-white/20 !bg-white/10 !text-white">
                  UNK Travel
                </div>

                <h2 className="mt-4 text-[clamp(2rem,4vw,4rem)] font-semibold leading-[0.98] tracking-[-0.05em]">
                  {locale === "ru"
                    ? "Готовы забронировать этот маршрут?"
                    : "Ready to book this journey?"}
                </h2>

                <p className="mt-5 max-w-[560px] text-[16px] leading-8 text-white/85">
                  {locale === "ru"
                    ? "Пока здесь красивые фейковые блоки, дальше аккуратно подключим всё к админке и реальным данным."
                    : "For now this is elegant placeholder content, and next we will connect everything cleanly to real CMS data."}
                </p>

                <div className="mt-7">
                  <Link
                    href={`/${locale}#contact`}
                    className="premium-button-secondary border-white/20 bg-white/10 text-white hover:bg-white/15"
                  >
                    {locale === "ru" ? "Оставить заявку" : "Send request"}
                  </Link>
                </div>
              </div>

              <div
                className="min-h-[320px] bg-cover bg-center"
                style={{ backgroundImage: `url(${image})` }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}