import type {
  Homepage,
  Review,
  SiteSetting,
  StrapiListResponse,
  StrapiSingleResponse,
  Tour,
  TourCategory,
} from "@/types/cms";
import {
  fallbackCategories,
  fallbackHomepages,
  fallbackSiteSettings,
  fallbackTours,
} from "@/lib/fallback-content";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? "http://localhost:1337";

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T | null> {
  try {
    const response = await fetch(`${STRAPI_URL}${path}`, {
      cache: "no-store",
      ...init,
    });

    if (!response.ok) {
      if (response.status === 404 || response.status === 403) {
        return null;
      }

      throw new Error(`Strapi error: ${response.status}`);
    }

    return (await response.json()) as T;
  } catch {
    return null;
  }
}

async function fetchList<T>(path: string): Promise<T[]> {
  const res = await fetchJson<StrapiListResponse<T>>(path);
  return res?.data ?? [];
}

async function fetchSingle<T>(path: string): Promise<T | null> {
  const res = await fetchJson<StrapiSingleResponse<T>>(path);
  return res?.data ?? null;
}

export async function getSiteSetting(locale: "en" | "ru"): Promise<SiteSetting | null> {
  return (
    (await fetchSingle<SiteSetting>(`/api/site-setting?locale=${locale}&populate=*`)) ??
    fallbackSiteSettings[locale]
  );
}

export async function getHomepage(locale: "en" | "ru"): Promise<Homepage | null> {
  return (
    (await fetchSingle<Homepage>(`/api/homepage?locale=${locale}&populate=*`)) ??
    fallbackHomepages[locale]
  );
}

export async function getTourCategories(locale: "en" | "ru"): Promise<TourCategory[]> {
  const items = await fetchList<TourCategory>(
    `/api/tour-categories?locale=${locale}&populate=*&sort[0]=sortOrder:asc&sort[1]=name:asc`
  );

  return items.length > 0 ? items : fallbackCategories[locale];
}

export async function getTours(
  locale: "en" | "ru",
  options?: { categorySlug?: string }
): Promise<Tour[]> {
  const categoryFilter = options?.categorySlug
    ? `&filters[category][slug][$eq]=${encodeURIComponent(options.categorySlug)}`
    : "";

  const items = await fetchList<Tour>(
    `/api/tours?locale=${locale}&populate=*&sort[0]=durationDays:asc&sort[1]=title:asc${categoryFilter}`
  );

  if (items.length > 0) {
    return items;
  }

  const fallback = fallbackTours[locale];
  return options?.categorySlug
    ? fallback.filter((tour) => tour.category?.slug === options.categorySlug)
    : fallback;
}

export async function getReviews(locale: "en" | "ru"): Promise<Review[]> {
  return fetchList<Review>(`/api/reviews?locale=${locale}&populate=*`);
}

export async function getTourBySlug(
  locale: "en" | "ru",
  slug: string
): Promise<Tour | null> {
  const safeSlug = encodeURIComponent(slug);

  const res = await fetchJson<StrapiListResponse<Tour>>(
    `/api/tours?filters[slug][$eq]=${safeSlug}&locale=${locale}&populate=*`
  );

  return res?.data?.[0] ?? fallbackTours[locale].find((tour) => tour.slug === slug) ?? null;
}
