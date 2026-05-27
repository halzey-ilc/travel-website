export type StrapiMediaFormat = {
  url: string;
};

export type StrapiMedia = {
  id: number;
  name: string;
  url: string;
  alternativeText?: string | null;
  formats?: Record<string, StrapiMediaFormat>;
};

export type SeoComponent = {
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string;
  canonicalUrl?: string;
  robots?: string;
};

export type SocialLink = {
  id: number;
  platform: string;
  label: string;
  url: string;
};

export type HeroStat = {
  id: number;
  value: string;
  label: string;
};

export type DayPlanItem = {
  id: number;
  dayNumber: number;
  title: string;
  description: string;
};

export type SiteSetting = {
  id: number;
  documentId: string;
  locale: string;
  siteName: string;
  siteUrl?: string;
  defaultPhone?: string;
  secondaryPhone?: string;
  whatsapp?: string;
  email?: string;
  address?: string;
  headerLogo?: StrapiMedia | null;
  footerLogo?: StrapiMedia | null;
  favicon?: StrapiMedia | null;
  socialLinks?: SocialLink[];
  defaultSeo?: SeoComponent | null;
};

export type Homepage = {
  id: number;
  documentId: string;
  locale: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryButtonText: string;
  heroPrimaryButtonUrl: string;
  heroSecondaryButtonText?: string;
  heroSecondaryButtonUrl?: string;
  heroVideo?: StrapiMedia | null;
  heroPoster?: StrapiMedia | null;
  heroStats?: HeroStat[];
  aboutTitle?: string;
  aboutText?: string;
  aboutImage?: StrapiMedia | null;
  featuredToursTitle?: string;
  featuredToursSubtitle?: string;
  featuredTours?: Tour[];
  ctaTitle?: string;
  ctaText?: string;
  ctaButtonText?: string;
  ctaButtonUrl?: string;
  seo?: SeoComponent | null;
};

export type TourCategory = {
  id: number;
  documentId: string;
  locale: string;
  name: string;
  slug: string;
  description?: string;
  sortOrder?: number;
  isFeatured?: boolean;
  coverImage?: StrapiMedia | null;
};

export type Tour = {
  id: number;
  documentId: string;
  locale: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  priceFrom: number;
  durationDays: number;
  groupSize?: string;
  season?: string;
  location?: string;
  isFeatured?: boolean;
  isRecommended?: boolean;
  coverImage?: StrapiMedia | null;
  gallery?: StrapiMedia[] | null;
  included?: string[] | null;
  excluded?: string[] | null;
  dayPlan?: DayPlanItem[] | null;
  category?: TourCategory | null;
};

export type Review = {
  id: number;
  documentId: string;
  locale: string;
  clientName: string;
  country?: string;
  rating: number;
  text: string;
  showOnHomepage?: boolean;
  sortOrder?: number;
};

export type StrapiListResponse<T> = {
  data: T[];
  meta: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
};

export type StrapiSingleResponse<T> = {
  data: T | null;
  meta: Record<string, never>;
};
