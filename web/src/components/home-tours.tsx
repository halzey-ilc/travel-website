import Link from "next/link";
import { type AppLocale } from "@/lib/i18n";

type HomeToursProps = {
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
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1482192505345-5655af888cc4?q=80&w=1400&auto=format&fit=crop",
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
    tour?.attributes?.shortDescription ||
    tour?.attributes?.excerpt ||
    (locale === "ru"
      ? "Продуманный маршрут с сильной визуальной подачей и комфортной организацией."
      : "A carefully curated route with strong visuals and reliable comfort.")
  );
}

export default function HomeTours({ locale, tours = [] }: HomeToursProps) {
  const items =
    tours.length > 0
      ? tours.slice(0, 3)
      : [
          { title: locale === "ru" ? "Issyk-Kul Escape" : "Issyk-Kul Escape", slug: "issyk-kul-escape" },
          { title: locale === "ru" ? "Ala-Kul Adventure" : "Ala-Kul Adventure", slug: "ala-kul-adventure" },
          { title: locale === "ru" ? "Nomad Luxury Route" : "Nomad Luxury Route", slug: "nomad-luxury-route" },
        ];

  return (
    <section className="section-premium homepage-section-block">
      <div className="container-premium">
        <div className="section-heading">
          <div className="kicker">{locale === "ru" ? "Туры" : "Tours"}</div>
          <h2 className="section-title">
            {locale === "ru" ? "Лучшие маршруты" : "Featured journeys"}
          </h2>
          <p className="section-copy">
            {locale === "ru"
              ? "Секция с дорогой подачей: фото, цена, длительность и понятный CTA."
              : "A refined section with strong imagery, pricing, duration, and a clear CTA."}
          </p>
        </div>

        <div className="editorial-grid grid grid-cols-1 lg:grid-cols-3">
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
                className="hover-lift premium-card group relative min-h-[520px] overflow-hidden rounded-[26px]"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-[1.04]"
                  style={{ backgroundImage: `url(${image})` }}
                />
                <div className="image-overlay-bottom absolute inset-0" />

                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                  <div className="mb-3 flex flex-wrap gap-2">
                    <span className="number-badge">{duration}</span>
                    <span className="number-badge">
                      {locale === "ru" ? "от" : "from"} {price}
                    </span>
                  </div>

                  <h3 className="max-w-[300px] text-[34px] font-semibold leading-[0.98] tracking-[-0.05em] text-white">
                    {title}
                  </h3>

                  <p className="mt-3 max-w-[420px] text-[15px] leading-7 text-white/85">
                    {description}
                  </p>

                  <div className="mt-5">
                    <Link href={`/${locale}/tours/${slug}`} className="premium-button">
                      {locale === "ru" ? "Смотреть тур" : "View tour"}
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}