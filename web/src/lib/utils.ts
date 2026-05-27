export function absoluteStrapiUrl(url?: string | null): string {
  if (!url) {
    return '';
  }

  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }

  const baseUrl = process.env.NEXT_PUBLIC_STRAPI_URL ?? 'http://localhost:1337';
  return `${baseUrl}${url}`;
}

export function safeImage(url?: string | null): string {
  if (!url) {
    return '/fallback.jpg';
  }

  return absoluteStrapiUrl(url);
}

export function formatPrice(value?: number | null, locale: 'en' | 'ru' = 'en'): string {
  if (typeof value !== 'number') {
    return '';
  }

  return new Intl.NumberFormat(locale === 'ru' ? 'ru-RU' : 'en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(value);
}