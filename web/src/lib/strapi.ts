import type {
  Homepage,
  Review,
  SiteSetting,
  StrapiListResponse,
  StrapiSingleResponse,
  Tour,
  TourCategory,
} from "@/types/cms";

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
  return fetchSingle<SiteSetting>(`/api/site-setting?locale=${locale}&populate=*`);
}

export async function getHomepage(locale: "en" | "ru"): Promise<Homepage | null> {
  return fetchSingle<Homepage>(`/api/homepage?locale=${locale}&populate=*`);
}

export async function getTourCategories(locale: "en" | "ru"): Promise<TourCategory[]> {
  return fetchList<TourCategory>(`/api/tour-categories?locale=${locale}&populate=*`);
}

export async function getTours(locale: "en" | "ru"): Promise<Tour[]> {
  return fetchList<Tour>(`/api/tours?locale=${locale}&populate=*`);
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

  return res?.data?.[0] ?? null;
}