import type { Core } from '@strapi/strapi';

type LocaleCode = 'en' | 'ru';

type CategorySeed = {
  title: string;
  description: string;
  sortOrder: number;
  isFeatured: boolean;
};

type TourSeed = {
  title: string;
  shortDescription: string;
  description: string;
  priceFrom: number;
  durationDays: number;
  groupSize: string;
  season: string;
  location: string;
  isFeatured: boolean;
  isRecommended: boolean;
  included: string[];
  excluded: string[];
  dayPlan: Array<{
    dayNumber: number;
    title: string;
    description: string;
  }>;
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string;
    canonicalUrl: string;
    robots: 'index,follow' | 'noindex,follow' | 'noindex,nofollow';
  };
};

const siteSettingSeed: Record<
  LocaleCode,
  {
    siteName: string;
    siteUrl: string;
    defaultPhone: string;
    secondaryPhone: string;
    whatsapp: string;
    email: string;
    address: string;
    socialLinks: Array<{
      platform:
        | 'instagram'
        | 'facebook'
        | 'telegram'
        | 'tiktok'
        | 'youtube'
        | 'whatsapp'
        | 'linkedin'
        | 'other';
      label: string;
      url: string;
    }>;
    defaultSeo: {
      metaTitle: string;
      metaDescription: string;
      keywords: string;
      canonicalUrl: string;
      robots: 'index,follow' | 'noindex,follow' | 'noindex,nofollow';
    };
  }
> = {
  en: {
    siteName: 'UNK Travel',
    siteUrl: 'http://localhost:3000',
    defaultPhone: '+996 700 00 00 00',
    secondaryPhone: '+996 555 00 00 00',
    whatsapp: '+996 700 00 00 00',
    email: 'info@unktravel.com',
    address: 'Bishkek, Kyrgyzstan',
    socialLinks: [
      {
        platform: 'instagram',
        label: 'Instagram',
        url: 'https://instagram.com/unktravel'
      },
      {
        platform: 'whatsapp',
        label: 'WhatsApp',
        url: 'https://wa.me/996700000000'
      }
    ],
    defaultSeo: {
      metaTitle: 'UNK Travel — tours across Kyrgyzstan',
      metaDescription:
        'Authentic tours across Kyrgyzstan: mountains, lakes, culture and curated travel experiences.',
      keywords: 'Kyrgyzstan tours, travel Kyrgyzstan, Issyk Kul, nomad travel',
      canonicalUrl: 'http://localhost:3000/en',
      robots: 'index,follow'
    }
  },
  ru: {
    siteName: 'UNK Travel',
    siteUrl: 'http://localhost:3000',
    defaultPhone: '+996 700 00 00 00',
    secondaryPhone: '+996 555 00 00 00',
    whatsapp: '+996 700 00 00 00',
    email: 'info@unktravel.com',
    address: 'Bishkek, Kyrgyzstan',
    socialLinks: [
      {
        platform: 'instagram',
        label: 'Instagram',
        url: 'https://instagram.com/unktravel'
      },
      {
        platform: 'whatsapp',
        label: 'WhatsApp',
        url: 'https://wa.me/996700000000'
      }
    ],
    defaultSeo: {
      metaTitle: 'UNK Travel — туры по Кыргызстану',
      metaDescription:
        'Авторские туры по Кыргызстану: природа, горы, озёра, культура и комфортные путешествия.',
      keywords: 'туры Кыргызстан, путешествия Кыргызстан, Issyk Kul, nomad travel',
      canonicalUrl: 'http://localhost:3000/ru',
      robots: 'index,follow'
    }
  }
};

const homepageSeed: Record<
  LocaleCode,
  {
    heroTitle: string;
    heroSubtitle: string;
    heroPrimaryButtonText: string;
    heroPrimaryButtonUrl: string;
    heroSecondaryButtonText: string;
    heroSecondaryButtonUrl: string;
    heroStats: Array<{ value: string; label: string }>;
    aboutTitle: string;
    aboutText: string;
    featuredToursTitle: string;
    featuredToursSubtitle: string;
    ctaTitle: string;
    ctaText: string;
    ctaButtonText: string;
    ctaButtonUrl: string;
    seo: {
      metaTitle: string;
      metaDescription: string;
      keywords: string;
      canonicalUrl: string;
      robots: 'index,follow' | 'noindex,follow' | 'noindex,nofollow';
    };
  }
> = {
  en: {
    heroTitle: 'Explore Kyrgyzstan with UNK Travel',
    heroSubtitle:
      'Authentic routes, nature, culture and curated travel experiences across Central Asia.',
    heroPrimaryButtonText: 'Explore tours',
    heroPrimaryButtonUrl: '/en/tours',
    heroSecondaryButtonText: 'Custom trip',
    heroSecondaryButtonUrl: '/en/contact',
    heroStats: [
      { value: '50+', label: 'routes' },
      { value: '24/7', label: 'support' },
      { value: '100%', label: 'local expertise' }
    ],
    aboutTitle: 'Travel with local expertise',
    aboutText:
      'We build journeys across Kyrgyzstan for travelers who want to experience nature, culture, people and the real rhythm of the road.',
    featuredToursTitle: 'Featured tours',
    featuredToursSubtitle: 'Choose a ready-made itinerary or request a custom travel experience.',
    ctaTitle: 'Ready for your adventure?',
    ctaText: 'Send a request and we will tailor a trip to your travel style.',
    ctaButtonText: 'Send request',
    ctaButtonUrl: '/en/contact',
    seo: {
      metaTitle: 'UNK Travel — Home',
      metaDescription:
        'Premium tours across Kyrgyzstan with modern service and beautiful travel experiences.',
      keywords: 'tours, Kyrgyzstan, travel, UNK Travel',
      canonicalUrl: 'http://localhost:3000/en',
      robots: 'index,follow'
    }
  },
  ru: {
    heroTitle: 'Откройте Кыргызстан вместе с UNK Travel',
    heroSubtitle:
      'Авторские маршруты, природа, культура и настоящее путешествие по Центральной Азии.',
    heroPrimaryButtonText: 'Смотреть туры',
    heroPrimaryButtonUrl: '/ru/tours',
    heroSecondaryButtonText: 'Индивидуальный тур',
    heroSecondaryButtonUrl: '/ru/contact',
    heroStats: [
      { value: '50+', label: 'маршрутов' },
      { value: '24/7', label: 'поддержка' },
      { value: '100%', label: 'локальная экспертиза' }
    ],
    aboutTitle: 'Путешествия с локальной экспертизой',
    aboutText:
      'Мы создаём маршруты по Кыргызстану для путешественников, которые хотят увидеть страну глубже: природу, культуру, людей и настоящее ощущение дороги.',
    featuredToursTitle: 'Популярные туры',
    featuredToursSubtitle: 'Выберите готовый маршрут или закажите индивидуальное путешествие.',
    ctaTitle: 'Готовы к путешествию?',
    ctaText: 'Оставьте заявку, и мы подберём маршрут под ваш стиль поездки.',
    ctaButtonText: 'Оставить заявку',
    ctaButtonUrl: '/ru/contact',
    seo: {
      metaTitle: 'UNK Travel — главная',
      metaDescription:
        'Премиальные туры по Кыргызстану с удобным сервисом и сильным визуальным опытом.',
      keywords: 'туры, Кыргызстан, путешествия, UNK Travel',
      canonicalUrl: 'http://localhost:3000/ru',
      robots: 'index,follow'
    }
  }
};

const categorySeed: Record<
  LocaleCode,
  {
    group: CategorySeed;
    custom: CategorySeed;
    vip: CategorySeed;
  }
> = {
  en: {
    group: {
      title: 'Group Tours',
      description: 'Ready-made itineraries for small groups of travelers.',
      sortOrder: 1,
      isFeatured: true
    },
    custom: {
      title: 'Custom Tours',
      description: 'Private routes tailored to your dates, pace and interests.',
      sortOrder: 2,
      isFeatured: true
    },
    vip: {
      title: 'VIP Tours',
      description: 'Premium travel experiences with higher comfort and personal service.',
      sortOrder: 3,
      isFeatured: true
    }
  },
  ru: {
    group: {
      title: 'Групповые туры',
      description: 'Готовые маршруты для небольших групп путешественников.',
      sortOrder: 1,
      isFeatured: true
    },
    custom: {
      title: 'Индивидуальные туры',
      description: 'Персональные маршруты под ваш темп, даты и интересы.',
      sortOrder: 2,
      isFeatured: true
    },
    vip: {
      title: 'VIP туры',
      description: 'Комфортные премиальные поездки с индивидуальным сервисом.',
      sortOrder: 3,
      isFeatured: true
    }
  }
};

const tourSeed: Record<LocaleCode, TourSeed> = {
  en: {
    title: 'Issyk-Kul Journey',
    shortDescription: 'A multi-day route with the lake, canyons, valleys and cultural highlights.',
    description:
      'This tour is designed for travelers who want to see Kyrgyzstan’s iconic natural locations and enjoy a balanced road-trip rhythm with local culture and comfortable logistics.',
    priceFrom: 990,
    durationDays: 6,
    groupSize: '2-12',
    season: 'April — September',
    location: 'Issyk-Kul, canyons, valleys',
    isFeatured: true,
    isRecommended: true,
    included: [
      'Route transportation',
      'Guide service',
      'Accommodation according to itinerary',
      'Drinking water'
    ],
    excluded: ['Flights', 'Personal expenses', 'Insurance'],
    dayPlan: [
      {
        dayNumber: 1,
        title: 'Arrival and route start',
        description: 'Arrival, route briefing and departure to the first scenic locations.'
      },
      {
        dayNumber: 2,
        title: 'Canyon exploration',
        description: 'Visit dramatic canyons and scenic viewpoints.'
      },
      {
        dayNumber: 3,
        title: 'Issyk-Kul lakeshore',
        description: 'Drive to the lake, photo stops and free time by the shore.'
      }
    ],
    seo: {
      metaTitle: 'Issyk-Kul Journey',
      metaDescription:
        'Signature Issyk-Kul tour with lake views, canyons and curated travel across Kyrgyzstan.',
      keywords: 'Issyk-Kul tour, Kyrgyzstan tour, travel Kyrgyzstan',
      canonicalUrl: 'http://localhost:3000/en/tours/issyk-kul-journey',
      robots: 'index,follow'
    }
  },
  ru: {
    title: 'Путешествие к Иссык-Кулю',
    shortDescription:
      'Многодневный маршрут с озером, каньонами, ущельями и культурными точками.',
    description:
      'Этот тур подойдёт путешественникам, которые хотят увидеть ключевые природные локации Кыргызстана и почувствовать ритм дороги, сочетая природу, локальную культуру и комфортный маршрут.',
    priceFrom: 990,
    durationDays: 6,
    groupSize: '2-12',
    season: 'Апрель — Сентябрь',
    location: 'Иссык-Куль, каньоны, ущелья',
    isFeatured: true,
    isRecommended: true,
    included: ['Трансфер по маршруту', 'Услуги гида', 'Проживание по программе', 'Питьевая вода'],
    excluded: ['Авиабилеты', 'Личные расходы', 'Страховка'],
    dayPlan: [
      {
        dayNumber: 1,
        title: 'Прибытие и старт маршрута',
        description: 'Встреча, знакомство с маршрутом и выезд к первым природным локациям.'
      },
      {
        dayNumber: 2,
        title: 'Исследование каньонов',
        description: 'Посещение живописных каньонов и смотровых площадок.'
      },
      {
        dayNumber: 3,
        title: 'Побережье Иссык-Куля',
        description: 'Дорога к озеру, остановки в красивых местах и свободное время.'
      }
    ],
    seo: {
      metaTitle: 'Путешествие к Иссык-Кулю',
      metaDescription:
        'Авторский тур к Иссык-Кулю: озеро, природа, каньоны и комфортное путешествие по Кыргызстану.',
      keywords: 'Иссык-Куль тур, Кыргызстан тур, travel Kyrgyzstan',
      canonicalUrl: 'http://localhost:3000/ru/tours/puteshestvie-k-issyk-kulyu',
      robots: 'index,follow'
    }
  }
};

const reviewSeed: Record<
  LocaleCode,
  {
    clientName: string;
    country: string;
    rating: number;
    text: string;
    showOnHomepage: boolean;
    sortOrder: number;
  }
> = {
  en: {
    clientName: 'Anna Weber',
    country: 'Germany',
    rating: 5,
    text: 'Beautiful route, strong organization and a real sense of authentic travel.',
    showOnHomepage: true,
    sortOrder: 1
  },
  ru: {
    clientName: 'Anna Weber',
    country: 'Germany',
    rating: 5,
    text: 'Очень красивый маршрут, сильная организация и отличное ощущение настоящего путешествия.',
    showOnHomepage: true,
    sortOrder: 1
  }
};

function slugify(input: string): string {
  const translitMap: Record<string, string> = {
    а: 'a',
    б: 'b',
    в: 'v',
    г: 'g',
    д: 'd',
    е: 'e',
    ё: 'e',
    ж: 'zh',
    з: 'z',
    и: 'i',
    й: 'y',
    к: 'k',
    л: 'l',
    м: 'm',
    н: 'n',
    о: 'o',
    п: 'p',
    р: 'r',
    с: 's',
    т: 't',
    у: 'u',
    ф: 'f',
    х: 'h',
    ц: 'ts',
    ч: 'ch',
    ш: 'sh',
    щ: 'sch',
    ъ: '',
    ы: 'y',
    ь: '',
    э: 'e',
    ю: 'yu',
    я: 'ya'
  };

  const lower = input.toLowerCase();

  const transliterated = Array.from(lower)
    .map((char) => translitMap[char] ?? char)
    .join('');

  return transliterated
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+/g, '')
    .replace(/-+$/g, '')
    .replace(/-{2,}/g, '-');
}

async function getEnabledLocales(strapi: Core.Strapi): Promise<string[]> {
  try {
    const rows = await strapi.db.query('plugin::i18n.locale').findMany({
      select: ['code']
    });

    return Array.isArray(rows) ? rows.map((item: { code: string }) => item.code) : ['en'];
  } catch {
    return ['en'];
  }
}

async function upsertSingleTypeByLocale(
  strapi: Core.Strapi,
  uid: 'api::site-setting.site-setting' | 'api::homepage.homepage',
  locale: string,
  data: Record<string, unknown>
): Promise<void> {
  const existing = await strapi.documents(uid).findFirst({
    locale,
    status: 'published'
  });

  if (existing?.documentId) {
    await strapi.documents(uid).update({
      documentId: existing.documentId,
      locale,
      status: 'published',
      data
    });
    return;
  }

  await strapi.documents(uid).create({
    locale,
    status: 'published',
    data
  });
}

async function upsertCategory(
  strapi: Core.Strapi,
  locale: string,
  data: CategorySeed
): Promise<string> {
  const slug = slugify(data.title);

  const existing = await strapi.documents('api::tour-category.tour-category').findFirst({
    locale,
    filters: {
      slug: {
        $eq: slug
      }
    },
    status: 'published'
  });

  const payload = {
    name: data.title,
    slug,
    description: data.description,
    sortOrder: data.sortOrder,
    isFeatured: data.isFeatured
  };

  if (existing?.documentId) {
    await strapi.documents('api::tour-category.tour-category').update({
      documentId: existing.documentId,
      locale,
      status: 'published',
      data: payload
    });

    return existing.documentId;
  }

  const created = await strapi.documents('api::tour-category.tour-category').create({
    locale,
    status: 'published',
    data: payload
  });

  return created.documentId;
}

async function upsertTour(
  strapi: Core.Strapi,
  locale: string,
  categoryDocumentId: string,
  data: TourSeed
): Promise<string> {
  const slug = slugify(data.title);

  const existing = await strapi.documents('api::tour.tour').findFirst({
    locale,
    filters: {
      slug: {
        $eq: slug
      }
    },
    status: 'published'
  });

  const payload = {
    title: data.title,
    slug,
    shortDescription: data.shortDescription,
    description: data.description,
    priceFrom: data.priceFrom,
    durationDays: data.durationDays,
    groupSize: data.groupSize,
    season: data.season,
    location: data.location,
    isFeatured: data.isFeatured,
    isRecommended: data.isRecommended,
    included: data.included,
    excluded: data.excluded,
    dayPlan: data.dayPlan,
    seo: data.seo,
    category: categoryDocumentId
  };

  if (existing?.documentId) {
    await strapi.documents('api::tour.tour').update({
      documentId: existing.documentId,
      locale,
      status: 'published',
      data: payload
    });

    return existing.documentId;
  }

  const created = await strapi.documents('api::tour.tour').create({
    locale,
    status: 'published',
    data: payload
  });

  return created.documentId;
}

async function upsertReview(
  strapi: Core.Strapi,
  locale: string,
  data: {
    clientName: string;
    country: string;
    rating: number;
    text: string;
    showOnHomepage: boolean;
    sortOrder: number;
  }
): Promise<void> {
  const existing = await strapi.documents('api::review.review').findFirst({
    locale,
    filters: {
      clientName: {
        $eq: data.clientName
      }
    },
    status: 'published'
  });

  if (existing?.documentId) {
    await strapi.documents('api::review.review').update({
      documentId: existing.documentId,
      locale,
      status: 'published',
      data
    });
    return;
  }

  await strapi.documents('api::review.review').create({
    locale,
    status: 'published',
    data
  });
}

async function linkFeaturedTours(
  strapi: Core.Strapi,
  locale: string,
  homepageTitle: string,
  tourDocumentId: string
): Promise<void> {
  const homepage = await strapi.documents('api::homepage.homepage').findFirst({
    locale,
    filters: {
      heroTitle: {
        $eq: homepageTitle
      }
    },
    status: 'published'
  });

  if (!homepage?.documentId) {
    return;
  }

  await strapi.documents('api::homepage.homepage').update({
    documentId: homepage.documentId,
    locale,
    status: 'published',
    data: {
      featuredTours: [tourDocumentId]
    }
  });
}

export async function runBootstrapSeed(strapi: Core.Strapi): Promise<void> {
  const enabledLocales = await getEnabledLocales(strapi);
  const locales = enabledLocales.includes('ru') ? (['en', 'ru'] as LocaleCode[]) : (['en'] as LocaleCode[]);

  for (const locale of locales) {
    await upsertSingleTypeByLocale(
      strapi,
      'api::site-setting.site-setting',
      locale,
      siteSettingSeed[locale]
    );

    await upsertSingleTypeByLocale(strapi, 'api::homepage.homepage', locale, homepageSeed[locale]);

    const groupCategoryDocumentId = await upsertCategory(strapi, locale, categorySeed[locale].group);
    await upsertCategory(strapi, locale, categorySeed[locale].custom);
    await upsertCategory(strapi, locale, categorySeed[locale].vip);

    const tourDocumentId = await upsertTour(strapi, locale, groupCategoryDocumentId, tourSeed[locale]);

    await upsertReview(strapi, locale, reviewSeed[locale]);

    await linkFeaturedTours(strapi, locale, homepageSeed[locale].heroTitle, tourDocumentId);
  }

  strapi.log.info(`Bootstrap seed completed for locales: ${locales.join(', ')}`);
}