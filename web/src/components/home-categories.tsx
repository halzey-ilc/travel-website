import Link from "next/link";
import { type AppLocale } from "@/lib/i18n";

type HomeCategoriesProps = {
  locale: AppLocale;
  categories?: any[];
};

function getTitle(item: any, index: number, locale: AppLocale): string {
  return (
    item?.name ||
    item?.title ||
    item?.attributes?.name ||
    item?.attributes?.title ||
    (locale === "ru" ? `Категория ${index + 1}` : `Category ${index + 1}`)
  );
}

function getSlug(item: any): string {
  return item?.slug || item?.attributes?.slug || "";
}

function getImage(item: any, index: number): string {
  const image =
    item?.image ||
    item?.coverImage ||
    item?.photo ||
    item?.attributes?.image ||
    item?.attributes?.coverImage;

  const fallback = [
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1482192505345-5655af888cc4?q=80&w=1200&auto=format&fit=crop",
  ];

  return (
    image?.url ||
    image?.data?.attributes?.url ||
    image?.data?.url ||
    image?.formats?.medium?.url ||
    fallback[index % fallback.length]
  );
}

export default function HomeCategories({
  locale,
  categories = [],
}: HomeCategoriesProps) {
  const items =
    categories.length > 0
      ? categories.slice(0, 5)
      : [
          { name: locale === "ru" ? "Горные туры" : "Mountain tours", slug: "mountains" },
          { name: locale === "ru" ? "Озёра" : "Lake escapes", slug: "lakes" },
          { name: locale === "ru" ? "Кочевая культура" : "Nomad culture", slug: "nomad-culture" },
          { name: locale === "ru" ? "Фототуры" : "Photo routes", slug: "photo-routes" },
          { name: locale === "ru" ? "Luxury trips" : "Luxury trips", slug: "luxury" },
        ];

  return (
    <section className="section-premium homepage-section-block">
      <div className="container-premium">
        <div className="section-heading">
          <div className="kicker">{locale === "ru" ? "Коллекции" : "Collections"}</div>
          <h2 className="section-title">
            {locale === "ru" ? "Выберите своё приключение" : "Choose your adventure"}
          </h2>
          <p className="section-copy">
            {locale === "ru"
              ? "Не просто список туров, а красиво собранные направления с ощущением premium travel brand."
              : "Not just a list of tours, but curated experience directions with a premium travel brand feel."}
          </p>
        </div>

        <div className="editorial-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5">
          {items.map((item, index) => {
            const title = getTitle(item, index, locale);
            const slug = getSlug(item);
            const image = getImage(item, index);

            return (
              <Link
                key={`${title}-${index}`}
                href={`/${locale}/tours${slug ? `?category=${slug}` : ""}`}
                className="hover-lift group premium-card relative block min-h-[380px] overflow-hidden rounded-[24px]"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-[1.04]"
                  style={{ backgroundImage: `url(${image})` }}
                />
                <div className="image-overlay-bottom absolute inset-0" />

                <div className="absolute left-5 top-5">
                  <span className="number-badge">{String(index + 1).padStart(2, "0")}</span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="max-w-[220px] text-[28px] font-semibold leading-[0.98] tracking-[-0.04em] text-white">
                    {title}
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}