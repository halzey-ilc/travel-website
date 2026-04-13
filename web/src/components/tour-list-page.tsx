import Link from "next/link";
import { type AppLocale } from "@/lib/i18n";

type TourListPageProps = {
  locale: AppLocale;
  tours?: any[];
};

function getTitle(tour: any, index: number, locale: AppLocale): string {
  return (
    tour?.title ||
    tour?.name ||
    tour?.attributes?.title ||
    tour?.attributes?.name ||
    (locale === "ru" ? `Тур ${index + 1}` : `Tour ${index + 1}`)
  );
}

function getSlug(tour: any): string {
  return tour?.slug || tour?.attributes?.slug || "";
}

function getImage(tour: any, index: number): string {
  const image =
    tour?.coverImage ||
    tour?.heroImage ||
    tour?.image ||
    tour?.attributes?.coverImage ||
    tour?.attributes?.heroImage ||
    tour?.attributes?.image;

  const fallback = [
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1482192505345-5655af888cc4?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1600&auto=format&fit=crop",
  ];

  return (
    image?.url ||
    image?.data?.attributes?.url ||
    image?.data?.url ||
    image?.formats?.large?.url ||
    image?.formats?.medium?.url ||
    fallback[index % fallback.length]
  );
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

function getPrice(tour: any): string {
  const value =
    tour?.priceFrom ||
    tour?.price ||
    tour?.attributes?.priceFrom ||
    tour?.attributes?.price;

  if (!value) return "$990";

  return typeof value === "number" ? `$${value}` : String(value);
}

function getDescription(tour: any, locale: AppLocale): string {
  return (
    tour?.shortDescription ||
    tour?.excerpt ||
    tour?.description ||
    tour?.attributes?.shortDescription ||
    tour?.attributes?.excerpt ||
    tour?.attributes?.description ||
    (locale === "ru"
      ? "Красивый маршрут с сильной визуальной подачей и комфортной организацией."
      : "A refined route with strong visual storytelling and comfortable organization.")
  );
}

export default function TourListPage({
  locale,
  tours = [],
}: TourListPageProps) {
  const items =
    tours.length > 0
      ? tours
      : [
          {
            title: locale === "ru" ? "Issyk-Kul Escape" : "Issyk-Kul Escape",
            slug: "issyk-kul-escape",
            duration: locale === "ru" ? "5 дней" : "5 days",
            price: "$890",
          },
          {
            title: locale === "ru" ? "Ala-Kul Adventure" : "Ala-Kul Adventure",
            slug: "ala-kul-adventure",
            duration: locale === "ru" ? "7 дней" : "7 days",
            price: "$1290",
          },
          {
            title: locale === "ru" ? "Nomad Luxury Route" : "Nomad Luxury Route",
            slug: "nomad-luxury-route",
            duration: locale === "ru" ? "6 дней" : "6 days",
            price: "$1490",
          },
          {
            title: locale === "ru" ? "Song-Kol Journey" : "Song-Kol Journey",
            slug: "song-kol-journey",
            duration: locale === "ru" ? "4 дня" : "4 days",
            price: "$790",
          },
          {
            title: locale === "ru" ? "Canyon & Lake Tour" : "Canyon & Lake Tour",
            slug: "canyon-lake-tour",
            duration: locale === "ru" ? "3 дня" : "3 days",
            price: "$590",
          },
          {
            title: locale === "ru" ? "Photo Expedition" : "Photo Expedition",
            slug: "photo-expedition",
            duration: locale === "ru" ? "8 дней" : "8 days",
            price: "$1690",
          },
        ];

  return (
    <div className="site-shell">
      <section className="pt-5 md:pt-6">
        <div className="container-premium">
          <div className="premium-card relative min-h-[360px] overflow-hidden rounded-[34px] md:min-h-[440px]">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=2200&auto=format&fit=crop)",
              }}
            />
            <div className="hero-overlay absolute inset-0" />

            <div className="absolute inset-0 flex items-end p-6 md:p-8 xl:p-12">
              <div className="max-w-[900px]">
                <div className="kicker !border-white/20 !bg-white/10 !text-white">
                  {locale === "ru" ? "Коллекция туров" : "Tour collection"}
                </div>

                <h1 className="mt-4 text-[clamp(2.5rem,5vw,5.2rem)] font-semibold leading-[0.96] tracking-[-0.06em] text-white">
                  {locale === "ru" ? "Выберите своё путешествие" : "Choose your journey"}
                </h1>

                <p className="mt-5 max-w-[720px] text-[16px] leading-8 text-white/90">
                  {locale === "ru"
                    ? "Каталог маршрутов в premium подаче: сильные фото, понятная структура, цена, длительность и быстрый переход к деталям."
                    : "A premium tour catalog with strong imagery, clear structure, pricing, duration, and fast access to details."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-premium homepage-section-block">
        <div className="container-premium">
          <div className="section-heading">
            <div className="kicker">
              {locale === "ru" ? "Все туры" : "All tours"}
            </div>

            <h2 className="section-title">
              {locale === "ru" ? "Маршруты для разного стиля отдыха" : "Routes for different travel styles"}
            </h2>

            <p className="section-copy">
              {locale === "ru"
                ? "Собранные карточки без ощущения пустого каталога: всё видно, читаемо и выглядит как настоящий travel brand."
                : "Curated cards without the feeling of an empty catalog: everything is visible, readable, and feels like a real travel brand."}
            </p>
          </div>

          <div className="editorial-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
            {items.map((tour, index) => {
              const title = getTitle(tour, index, locale);
              const slug = getSlug(tour);
              const image = getImage(tour, index);
              const duration = getDuration(tour, locale);
              const price = getPrice(tour);
              const description = getDescription(tour, locale);

              return (
                <article
                  key={`${title}-${index}`}
                  className="hover-lift premium-card group overflow-hidden rounded-[28px]"
                >
                  <div className="relative">
                    <div
                      className="h-[340px] bg-cover bg-center transition-transform duration-500 group-hover:scale-[1.04]"
                      style={{ backgroundImage: `url(${image})` }}
                    />
                    <div className="image-overlay-bottom absolute inset-0" />

                    <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                      <span className="number-badge">{duration}</span>
                      <span className="number-badge">
                        {locale === "ru" ? "от" : "from"} {price}
                      </span>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <h3 className="max-w-[280px] text-[32px] font-semibold leading-[0.98] tracking-[-0.05em] text-white">
                        {title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-[15px] leading-8 text-[rgb(var(--text-soft))]">
                      {description}
                    </p>

                    <div className="mt-6 flex items-center justify-between gap-4">
                      <Link
                        href={`/${locale}/tours/${slug}`}
                        className="premium-button"
                      >
                        {locale === "ru" ? "Смотреть тур" : "View tour"}
                      </Link>

                      <div className="text-right">
                        <div className="text-[11px] uppercase tracking-[0.22em] text-[rgb(var(--text-muted))]">
                          {locale === "ru" ? "Стоимость" : "Price"}
                        </div>
                        <div className="mt-1 text-[20px] font-semibold tracking-[-0.03em] text-[rgb(var(--navy))]">
                          {price}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}