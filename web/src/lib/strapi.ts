import type {
  Homepage,
  Review,
  SiteSetting,
  StrapiListResponse,
  StrapiSingleResponse,
  Tour,
  TourCategory
} from '@/types/cms';

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? 'http://localhost:1337';

async function fetchJson<T>(path: string): Promise<T | null> {
  try {
    const response = await fetch(`${STRAPI_URL}${path}`, {
      next: {
        revalidate: 30
      }
    });

    if (!response.ok) {
      if (response.status === 404 || response.status === 403) {
        return null;
      }

      throw new Error(`Strapi request failed: ${response.status} ${response.statusText}`);
    }

    return (await response.json()) as T;
  } catch {
    return null;
  }
}

async function fetchSingleWithFallback<T>(paths: string[]): Promise<T | null> {
  for (const path of paths) {
    const response = await fetchJson<StrapiSingleResponse<T>>(path);

    if (response?.data) {
      return response.data;
    }
  }

  return null;
}

async function fetchListWithFallback<T>(paths: string[]): Promise<T[]> {
  for (const path of paths) {
    const response = await fetchJson<StrapiListResponse<T>>(path);

    if (response?.data && Array.isArray(response.data)) {
      return response.data;
    }
  }

  return [];
}

export async function getSiteSetting(locale: 'en' | 'ru'): Promise<SiteSetting | null> {
  return fetchSingleWithFallback<SiteSetting>([
    `/api/site-setting?locale=${locale}&populate=*`,
    `/api/site-settings?locale=${locale}&populate=*`
  ]);
}

export async function getHomepage(locale: 'en' | 'ru'): Promise<Homepage | null> {
  return fetchSingleWithFallback<Homepage>([
    `/api/homepage?locale=${locale}&populate=*`,
    `/api/homepages?locale=${locale}&populate=*`
  ]);
}

export async function getTourCategories(locale: 'en' | 'ru'): Promise<TourCategory[]> {
  return fetchListWithFallback<TourCategory>([
    `/api/tour-categories?locale=${locale}&sort=sortOrder:asc&populate=*`
  ]);
}

export async function getTours(locale: 'en' | 'ru'): Promise<Tour[]> {
  return fetchListWithFallback<Tour>([
    `/api/tours?locale=${locale}&sort=createdAt:desc&populate=*`
  ]);
}

export async function getReviews(locale: 'en' | 'ru'): Promise<Review[]> {
  return fetchListWithFallback<Review>([
    `/api/reviews?locale=${locale}&sort=sortOrder:asc&populate=*`
  ]);
}