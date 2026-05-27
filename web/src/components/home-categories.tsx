import Link from "next/link";
import { type AppLocale } from "@/lib/i18n";
import { imageFallbacks } from "@/lib/content-assets";
import type { TourCategory } from "@/types/cms";

type HomeCategoriesProps = {
  locale: AppLocale;
  categories?: TourCategory[];
};

export default function HomeCategories({
  locale,
  categories = [],
}: HomeCategoriesProps) {
  if (categories.length === 0) return null;

  return (
    <section id="categories" className="section-premium homepage-section-block">
      <div className="container-premium">
          <div className="section-heading">
            <div className="kicker">{locale === "ru" ? "Коллекции" : "Collections"}</div>
            <h2 className="section-title">
              {locale === "ru" ? "Выберите своё приключение" : "Choose your adventure"}
            </h2>
          </div>

        <div className="editorial-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5">
          {categories.slice(0, 5).map((item, index) => {
            const image =
              item.coverImage?.url ||
              item.coverImage?.formats?.medium?.url ||
              imageFallbacks.categories[index % imageFallbacks.categories.length];

            return (
              <Link
                key={item.documentId || item.slug}
                href={`/${locale}/tours?category=${item.slug}`}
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
                    {item.name}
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
