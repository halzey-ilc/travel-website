'use client';

import { useState } from "react";
import { imageFallbacks } from "@/lib/content-assets";
import { type AppLocale } from "@/lib/i18n";

type TourGalleryProps = {
  images?: any[];
  locale: AppLocale;
};

function getImage(item: any, index: number): string {
  return (
    item?.url ||
    item?.data?.attributes?.url ||
    item?.data?.url ||
    item?.formats?.large?.url ||
    item?.formats?.medium?.url ||
    imageFallbacks.gallery[index % imageFallbacks.gallery.length]
  );
}

export default function TourGallery({ images = [], locale }: TourGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const galleryItems = images.length > 0 ? images : new Array(5).fill(null);
  const items = galleryItems.slice(0, 5);
  const activeIndex = selectedIndex ?? 0;
  const activeImage = getImage(items[activeIndex], activeIndex);

  return (
    <section className="section-premium homepage-section-block">
      <div className="container-premium">
        <div className="section-heading">
          <div className="kicker">{locale === "ru" ? "Галерея" : "Gallery"}</div>
          <h2 className="section-title">
            {locale === "ru" ? "Фото маршрута" : "Visual highlights"}
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <button
            type="button"
            onClick={() => setSelectedIndex(0)}
            className="premium-card relative min-h-[480px] overflow-hidden rounded-[28px] bg-cover bg-center"
            style={{ backgroundImage: `url(${getImage(items[0], 0)})` }}
            aria-label={locale === "ru" ? "Открыть фото" : "Open photo"}
          >
            <div className="absolute inset-0 bg-slate-950/10 transition-opacity duration-300 hover:backdrop-brightness-90" />
            <span className="absolute bottom-5 left-5 inline-flex rounded-full bg-white/85 px-3 py-2 text-sm font-semibold text-slate-900 shadow-sm">
              {locale === "ru" ? "Посмотреть" : "View"}
            </span>
          </button>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-2">
            {items.slice(1, 5).map((item, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setSelectedIndex(index + 1)}
                className="premium-card relative min-h-[228px] overflow-hidden rounded-[24px] bg-cover bg-center"
                style={{ backgroundImage: `url(${getImage(item, index + 1)})` }}
                aria-label={locale === "ru" ? "Открыть фото" : "Open photo"}
              >
                <div className="absolute inset-0 bg-slate-950/10 transition-opacity duration-300 hover:backdrop-brightness-90" />
                <span className="absolute bottom-4 left-4 inline-flex rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-900 shadow-sm">
                  {locale === "ru" ? "Посмотреть" : "View"}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {selectedIndex !== null ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4">
          <div className="relative w-full max-w-[1200px] overflow-hidden rounded-[32px] bg-slate-950 shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/90 text-white transition hover:bg-slate-900"
              aria-label={locale === "ru" ? "Закрыть" : "Close"}
            >
              ×
            </button>

            <div className="bg-slate-950 p-4 sm:p-6">
              <img
                src={activeImage}
                alt={locale === "ru" ? `Фото маршрута ${activeIndex + 1}` : `Route photo ${activeIndex + 1}`}
                className="mx-auto max-h-[70vh] w-full max-w-full rounded-[24px] object-contain"
              />

              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-300">
                    {locale === "ru" ? "Детальный просмотр" : "Image preview"}
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    {locale === "ru"
                      ? `Фото ${activeIndex + 1} из ${items.length}`
                      : `Photo ${activeIndex + 1} of ${items.length}`}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((item, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setSelectedIndex(index)}
                      className={`h-12 w-12 overflow-hidden rounded-[16px] border-2 transition ${
                        index === activeIndex ? "border-amber-400" : "border-transparent"
                      }`}
                    >
                      <img
                        src={getImage(item, index)}
                        alt={locale === "ru" ? `Миниатюра ${index + 1}` : `Thumbnail ${index + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
