import type { Core } from '@strapi/strapi';

type LocaleCode = 'en' | 'ru';
type CategoryKey = 'short' | 'classic' | 'expedition';

type CategorySeed = {
  title: string;
  description: string;
  sortOrder: number;
  isFeatured: boolean;
};

type TourSeed = {
  categoryKey: CategoryKey;
  title: string;
  shortDescription: string;
  description: string;
  priceFrom: number;
  durationDays: number;
  groupSize?: string;
  season?: string;
  location?: string;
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
    siteName: 'UNK Nomads',
    siteUrl: 'http://localhost:3000',
    address: 'Bishkek, Kyrgyzstan',
    socialLinks: [
      {
        platform: 'instagram',
        label: '@unk_nomads',
        url: 'https://instagram.com/unk_nomads'
      }
    ],
    defaultSeo: {
      metaTitle: 'UNK Nomads - Tours Across Kyrgyzstan',
      metaDescription:
        'Comfortable and carefully planned tours across Kyrgyzstan, from short getaways to multi-day expeditions.',
      keywords: 'Kyrgyzstan tours, UNK Nomads, Issyk-Kul, Kel-Suu, Son-Kul',
      canonicalUrl: 'http://localhost:3000/en',
      robots: 'index,follow'
    }
  },
  ru: {
    siteName: 'UNK Nomads',
    siteUrl: 'http://localhost:3000',
    address: 'Бишкек, Кыргызстан',
    socialLinks: [
      {
        platform: 'instagram',
        label: '@unk_nomads',
        url: 'https://instagram.com/unk_nomads'
      }
    ],
    defaultSeo: {
      metaTitle: 'UNK Nomads - туры по Кыргызстану',
      metaDescription:
        'Комфортные и продуманные туры по Кыргызстану: от коротких выездов до больших экспедиций.',
      keywords: 'туры Кыргызстан, UNK Nomads, Иссык-Куль, Кель-Суу, Сон-Куль',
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
    heroTitle: 'Discover the beauty of Kyrgyzstan in comfort and with complete peace of mind.',
    heroSubtitle:
      'We plan each journey so it feels memorable end to end: airport pickup, scenic routes, comfortable overnight stays, and a flexible pace across Kyrgyzstan.',
    heroPrimaryButtonText: 'Explore tours',
    heroPrimaryButtonUrl: '/en/tours',
    heroSecondaryButtonText: 'Send request',
    heroSecondaryButtonUrl: '/en#contact',
    heroStats: [
      { value: '5', label: 'ready itineraries' },
      { value: '3-14', label: 'days on the road' },
      { value: '100%', label: 'airport pickup included' }
    ],
    aboutTitle: 'Travel with comfort, structure, and local knowledge',
    aboutText:
      'The UNK Nomads program is built around real routes from the presentation: Ala-Archa, Chon-Kemin, Issyk-Kul, Karakol, Kel-Suu, Son-Kul, Tash-Rabat, and Sary-Chelek. Trips include route planning, accommodation, breakfasts, transfers, and support at every stage.',
    featuredToursTitle: 'Tours across Kyrgyzstan',
    featuredToursSubtitle:
      'From a short Bishkek getaway to a two-week expedition through mountain lakes, yurt camps, and remote valleys.',
    ctaTitle: 'Tell us your dates and travel pace',
    ctaText:
      'The itinerary can be adjusted: add locations, reorder the route, or shorten and extend the journey depending on season, comfort level, and travel goals.',
    ctaButtonText: 'View tours',
    ctaButtonUrl: '/en/tours',
    seo: {
      metaTitle: 'UNK Nomads - Home',
      metaDescription:
        'Professional tours across Kyrgyzstan with flexible itineraries, comfortable logistics, and memorable mountain routes.',
      keywords: 'Kyrgyzstan travel, tours in Kyrgyzstan, UNK Nomads',
      canonicalUrl: 'http://localhost:3000/en',
      robots: 'index,follow'
    }
  },
  ru: {
    heroTitle: 'Откройте красоту Кыргызстана, путешествуя в комфорте и полной безопасности.',
    heroSubtitle:
      'Мы позаботимся, чтобы ваше путешествие стало по-настоящему незабываемым: встреча в аэропорту, продуманный маршрут, комфортные размещения и гибкая программа по Кыргызстану.',
    heroPrimaryButtonText: 'Смотреть туры',
    heroPrimaryButtonUrl: '/ru/tours',
    heroSecondaryButtonText: 'Оставить заявку',
    heroSecondaryButtonUrl: '/ru#contact',
    heroStats: [
      { value: '5', label: 'готовых маршрутов' },
      { value: '3-14', label: 'дней в пути' },
      { value: '100%', label: 'встреча в аэропорту' }
    ],
    aboutTitle: 'Путешествия с комфортом, структурой и локальной экспертизой',
    aboutText:
      'Программа UNK Nomads собрана на основе реальных маршрутов из презентации: Ала-Арча, Чон-Кемин, Иссык-Куль, Каракол, Кель-Суу, Сон-Куль, Таш-Рабат и Сары-Челек. В поездки включены организация маршрута, размещение, завтраки, трансферы и сопровождение на всех этапах.',
    featuredToursTitle: 'Маршруты по Кыргызстану',
    featuredToursSubtitle:
      'От короткого выезда из Бишкека до двухнедельной экспедиции через горные озёра, юрточные лагеря и удалённые долины.',
    ctaTitle: 'Подберем маршрут под ваши даты и темп поездки',
    ctaText:
      'Программу можно менять: добавить локации, переставить дни местами, сократить или расширить маршрут в зависимости от сезона, уровня комфорта и формата отдыха.',
    ctaButtonText: 'Смотреть туры',
    ctaButtonUrl: '/ru/tours',
    seo: {
      metaTitle: 'UNK Nomads - главная',
      metaDescription:
        'Профессионально организованные туры по Кыргызстану с гибкой программой, комфортной логистикой и сильными маршрутами.',
      keywords: 'туры по Кыргызстану, путешествия по Кыргызстану, UNK Nomads',
      canonicalUrl: 'http://localhost:3000/ru',
      robots: 'index,follow'
    }
  }
};

const categorySeed: Record<LocaleCode, Record<CategoryKey, CategorySeed>> = {
  en: {
    short: {
      title: 'Short Getaways',
      description: 'Compact routes for a quick immersion into mountains, gorges, and Bishkek surroundings.',
      sortOrder: 1,
      isFeatured: true
    },
    classic: {
      title: 'Signature Journeys',
      description: 'Balanced multi-day routes around Issyk-Kul, Karakol, and the most iconic stops.',
      sortOrder: 2,
      isFeatured: true
    },
    expedition: {
      title: 'Expedition Routes',
      description: 'Longer journeys to remote mountain lakes, yurt camps, and high-altitude valleys.',
      sortOrder: 3,
      isFeatured: true
    }
  },
  ru: {
    short: {
      title: 'Короткие маршруты',
      description: 'Компактные поездки для быстрого погружения в горы, ущелья и окрестности Бишкека.',
      sortOrder: 1,
      isFeatured: true
    },
    classic: {
      title: 'Классические путешествия',
      description: 'Сбалансированные многодневные маршруты по Иссык-Кулю, Караколу и главным локациям страны.',
      sortOrder: 2,
      isFeatured: true
    },
    expedition: {
      title: 'Экспедиционные туры',
      description: 'Длинные маршруты к удалённым озёрам, юрточным лагерям и высокогорным долинам.',
      sortOrder: 3,
      isFeatured: true
    }
  }
};

const sharedIncluded: Record<LocaleCode, string[]> = {
  en: [
    'Transportation along the full route by car or SUV depending on the location',
    'Accommodation in hotels, guest houses, or yurt camps according to the itinerary',
    'Breakfasts throughout the route and selected lunches or dinners when included in the stay',
    'Driver-guide or route escort services',
    'Entrance tickets to national parks and protected areas when included in the program',
    'Horse riding activities in locations where the itinerary includes them',
    'Core excursions and visits to the main natural attractions',
    'Route planning, accommodation booking, and trip support at every stage'
  ],
  ru: [
    'Трансфер по всему маршруту на легковой машине или внедорожнике в зависимости от локации',
    'Проживание в гостиницах, гостевых домах или юрточных лагерях по программе',
    'Завтраки по всему маршруту и отдельные обеды или ужины там, где они входят в размещение',
    'Услуги водителя-гида или сопровождающего по маршруту',
    'Входные билеты в национальные парки и заповедники, если они предусмотрены программой',
    'Конные прогулки в тех локациях, где они входят в маршрут',
    'Основные экскурсии и посещение природных достопримечательностей',
    'Организация маршрута, бронирование размещения и помощь на всех этапах путешествия'
  ]
};

const sharedExcluded: Record<LocaleCode, string[]> = {
  en: [
    'Personal insurance',
    'Lunches and dinners not included in the accommodation',
    'Private activities such as boat rides or extra excursions',
    'Personal expenses and souvenirs',
    'Additional services in hotels or guest houses'
  ],
  ru: [
    'Личное страхование',
    'Обеды и ужины, если они не включены в размещение',
    'Индивидуальные развлечения: лодочные прогулки и дополнительные экскурсии',
    'Личные расходы и сувениры',
    'Дополнительные услуги в отелях и гостевых домах'
  ]
};

const tourSeed: Record<LocaleCode, TourSeed[]> = {
  en: [
    {
      categoryKey: 'short',
      title: 'Bishkek and Mountain Gorges in 3 Days',
      shortDescription:
        'A compact route from Bishkek to Ala-Archa, Chunkurchak, and Chon-Kemin with city comfort and mountain scenery.',
      description:
        'This three-day itinerary is a comfortable first introduction to Kyrgyzstan. It combines airport pickup, hotel stays in Bishkek, scenic mountain outings, a light hiking rhythm, and a horse-riding experience in one of the nearest gorges.',
      priceFrom: 0,
      durationDays: 3,
      location: 'Bishkek, Ala-Archa, Chunkurchak, Chon-Kemin',
      isFeatured: true,
      isRecommended: true,
      included: sharedIncluded.en,
      excluded: sharedExcluded.en,
      dayPlan: [
        {
          dayNumber: 1,
          title: 'Arrival, Bishkek, and Ala-Archa',
          description:
            'Airport pickup at Manas, transfer to Bishkek, hotel check-in and breakfast. Continue to Ala-Archa for a cable-car ascent toward the waterfall, lunch break, and an optional light trek. Return to the city for dinner at the Nakta chaikhana with live komuz music.'
        },
        {
          dayNumber: 2,
          title: 'Chunkurchak Valley',
          description:
            'Breakfast at the hotel, drive to Chunkurchak Gorge, a walk through the surroundings, lunch and rest in nature, and an optional stop at Supara. Continue with a scenic hike and a crossing over the sky bridge, then dinner at Royal Fish with fried trout by the river.'
        },
        {
          dayNumber: 3,
          title: 'Chon-Kemin or Alamedin',
          description:
            'Breakfast at the hotel and departure to Chon-Kemin Gorge or Alamedin Gorge. Horse riding along scenic trails, lunch outdoors, and return to Bishkek for dinner at Nakta before the overnight stay.'
        }
      ],
      seo: {
        metaTitle: 'Bishkek and Mountain Gorges in 3 Days',
        metaDescription:
          'A 3-day Kyrgyzstan itinerary with Bishkek, Ala-Archa, Chunkurchak, and a horse ride in the mountain gorges.',
        keywords: '3 day Kyrgyzstan tour, Bishkek, Ala-Archa, Chunkurchak',
        canonicalUrl: 'http://localhost:3000/en/tours/bishkek-and-mountain-gorges-in-3-days',
        robots: 'index,follow'
      }
    },
    {
      categoryKey: 'short',
      title: 'Issyk-Kul and Karakol in 5 Days',
      shortDescription:
        'A five-day route from Bishkek to Issyk-Kul, Bokonbaevo, Barskoon, Karakol, and the northern lake shore.',
      description:
        'This route is built for travelers who want a concise but full-featured Issyk-Kul trip: cultural stops, yurt accommodation, eagle hunting demonstrations, dramatic canyons, Karakol viewpoints, and the hot springs of the north shore.',
      priceFrom: 0,
      durationDays: 5,
      location: 'Bishkek, Bokonbaevo, Barskoon, Karakol, Issyk-Kul',
      isFeatured: true,
      isRecommended: true,
      included: sharedIncluded.en,
      excluded: sharedExcluded.en,
      dayPlan: [
        {
          dayNumber: 1,
          title: 'Arrival and Ala-Archa',
          description:
            'Airport pickup, transfer to Bishkek, hotel check-in and breakfast. Continue to Ala-Archa for a cable-car ascent, lunch break, and an optional light hike. Return to the city for dinner at Nakta with live national music.'
        },
        {
          dayNumber: 2,
          title: 'Burana and Bokonbaevo',
          description:
            'Departure to Issyk-Kul with a stop at Burana Tower and a lunch break on the way. Continue to the yurt camp in Bokonbaevo village and settle in for dinner in an ethnic style.'
        },
        {
          dayNumber: 3,
          title: 'Barskoon and Skazka Canyon',
          description:
            'Drive to Barskoon Gorge and Skazka Canyon. Visit an eagle-hunting show with a demonstration of golden eagle hunting and archery. Lunch and dinner at the yurt camp.'
        },
        {
          dayNumber: 4,
          title: 'Karakol and Jeti-Oguz',
          description:
            'Departure to Karakol and a scenic visit to Jeti-Oguz. Walk among the red cliffs, stop at the Seven Bulls and Broken Heart formations, and continue to viewpoints and the ski base for conifer forest walks and mountain views.'
        },
        {
          dayNumber: 5,
          title: 'North Shore and Return to Bishkek',
          description:
            'Leave for Bishkek with stops in Grigorievskoe and Semenovskoe gorges, a visit to the Oruktu hot springs, and an excursion to the Rukh Ordo cultural center before arrival back in the capital.'
        }
      ],
      seo: {
        metaTitle: 'Issyk-Kul and Karakol in 5 Days',
        metaDescription:
          'A 5-day Kyrgyzstan route with Issyk-Kul, Karakol, Jeti-Oguz, Barskoon, eagle hunting, and yurt camp stays.',
        keywords: '5 day Kyrgyzstan tour, Issyk-Kul, Karakol, Jeti-Oguz',
        canonicalUrl: 'http://localhost:3000/en/tours/issyk-kul-and-karakol-in-5-days',
        robots: 'index,follow'
      }
    },
    {
      categoryKey: 'classic',
      title: 'One-Week Issyk-Kul Circuit',
      shortDescription:
        'A seven-day route combining Bishkek, Chunkurchak, southern and northern Issyk-Kul, Karakol, and hot springs.',
      description:
        'This one-week itinerary moves from Bishkek and nearby gorges into a full Issyk-Kul circuit with yurt camps, canyons, Karakol, mountain viewpoints, and a comfortable pace around both shores of the lake.',
      priceFrom: 0,
      durationDays: 7,
      location: 'Bishkek, Chunkurchak, Bokonbaevo, Barskoon, Karakol, Issyk-Kul',
      isFeatured: true,
      isRecommended: true,
      included: sharedIncluded.en,
      excluded: sharedExcluded.en,
      dayPlan: [
        {
          dayNumber: 1,
          title: 'Arrival and Ala-Archa',
          description:
            'Airport pickup, transfer to Bishkek, hotel check-in and breakfast. Continue to Ala-Archa for a cable-car ascent, lunch break, optional light trekking, and dinner at Nakta with live komuz music.'
        },
        {
          dayNumber: 2,
          title: 'Chunkurchak Valley',
          description:
            'Breakfast at the hotel, drive to Chunkurchak Gorge, a walk through the area, rest in nature, an optional visit to Supara, and a hike with a sky bridge crossing before dinner at Royal Fish.'
        },
        {
          dayNumber: 3,
          title: 'Burana and Bokonbaevo',
          description:
            'Departure to Issyk-Kul with a stop at Burana Tower and lunch on the route. Continue to Bokonbaevo for accommodation in a yurt camp and dinner in an ethnic style.'
        },
        {
          dayNumber: 4,
          title: 'Barskoon and Skazka Canyon',
          description:
            'Drive to Barskoon Gorge and Skazka Canyon, then attend an eagle-hunting show with archery. Lunch and dinner are served at the yurt camp.'
        },
        {
          dayNumber: 5,
          title: 'Karakol and the South Shore',
          description:
            'Departure to Karakol, a visit to Jeti-Oguz, and an inspection of the ski base. Continue toward the northern shore of Issyk-Kul and settle into the hotel.'
        },
        {
          dayNumber: 6,
          title: 'Northern Issyk-Kul',
          description:
            'Travel along the northern shore with stops in Grigorievskoe and Semenovskoe gorges, a visit to the Oruktu hot springs, lunch on the way, and an evening rest by the lake.'
        },
        {
          dayNumber: 7,
          title: 'Rukh Ordo and Return to Bishkek',
          description:
            'Departure to Bishkek with scenic stops, another chance to enjoy the mountain valleys, a visit to the Rukh Ordo cultural center, and return to the capital.'
        }
      ],
      seo: {
        metaTitle: 'One-Week Issyk-Kul Circuit',
        metaDescription:
          'A 7-day Kyrgyzstan tour around Issyk-Kul with gorges, yurt camps, Karakol, hot springs, and cultural stops.',
        keywords: '7 day Kyrgyzstan tour, Issyk-Kul circuit, Karakol',
        canonicalUrl: 'http://localhost:3000/en/tours/one-week-issyk-kul-circuit',
        robots: 'index,follow'
      }
    },
    {
      categoryKey: 'expedition',
      title: 'Kel-Suu and Son-Kul 10-Day Expedition',
      shortDescription:
        'A ten-day route across Issyk-Kul, Naryn, Kel-Suu, Son-Kul, and Kyzyl-Oi with remote high-altitude overnight stays.',
      description:
        'This itinerary is built for travelers who want to go deeper into Kyrgyzstan: remote mountain roads, yurt camps, horse access to Kel-Suu, the stillness of Son-Kul, and a long expedition rhythm across several regions.',
      priceFrom: 0,
      durationDays: 10,
      location: 'Issyk-Kul, Karakol, Naryn, Kel-Suu, Son-Kul, Kyzyl-Oi',
      isFeatured: true,
      isRecommended: true,
      included: sharedIncluded.en,
      excluded: sharedExcluded.en,
      dayPlan: [
        {
          dayNumber: 1,
          title: 'Arrival and Ala-Archa',
          description:
            'Airport pickup, transfer to Bishkek, breakfast, a trip to Ala-Archa, and dinner at Nakta with live national music before returning to the hotel.'
        },
        {
          dayNumber: 2,
          title: 'Chon-Kemin and the North Shore',
          description:
            'Departure to Issyk-Kul with a stop in the Chon-Kemin valley. Continue along the northern shore with visits to Grigorievskoe and Semenovskoe gorges, lunch by the river, and a stop at the Oruktu hot springs.'
        },
        {
          dayNumber: 3,
          title: 'Karakol and the South Shore',
          description:
            'Departure to Karakol, a stop in Jeti-Oguz, an inspection of the ski base, and then a drive along the southern shore of Issyk-Kul to the yurt camp in Tosor.'
        },
        {
          dayNumber: 4,
          title: 'Barskoon and Skazka Canyon',
          description:
            'Drive to Barskoon Gorge and Skazka Canyon, followed by an eagle-hunting performance with archery. Lunch and dinner at the yurt camp.'
        },
        {
          dayNumber: 5,
          title: 'Kochkor and Naryn',
          description:
            'Departure to Naryn with a stop in Kochkor to get acquainted with local crafts, felt workshops, and souvenir centers. Hotel check-in in Naryn.'
        },
        {
          dayNumber: 6,
          title: 'Road to Kel-Suu',
          description:
            'Transfer from Naryn to Kel-Suu, around four to five hours by SUV through high-mountain valleys, followed by another couple of hours to the upper yurt camp by horse or on foot.'
        },
        {
          dayNumber: 7,
          title: 'Kel-Suu Lake',
          description:
            'Morning hike to the turquoise Kel-Suu Lake. Walk along the shore, reach panoramic viewpoints, or take a boat deeper into the lake and gorge. Return to the yurt camp in the evening.'
        },
        {
          dayNumber: 8,
          title: 'Return from Kel-Suu',
          description:
            'Departure from the yurt camp, back by horse or on foot to the vehicles, and then four to five hours on mountain roads with sweeping views of valleys and summer pastures.'
        },
        {
          dayNumber: 9,
          title: 'Son-Kul',
          description:
            'Drive to Son-Kul, the country’s largest high-altitude freshwater lake. Check in at the yurt camp, enjoy mountain views, and taste traditional dishes.'
        },
        {
          dayNumber: 10,
          title: 'Kyzyl-Oi and Return to Bishkek',
          description:
            'Travel to the scenic village of Kyzyl-Oi with its red canyons, river views, and clear air, then continue back to Bishkek.'
        }
      ],
      seo: {
        metaTitle: 'Kel-Suu and Son-Kul 10-Day Expedition',
        metaDescription:
          'A 10-day expedition across Kel-Suu, Son-Kul, Issyk-Kul, and Naryn with yurt camps, mountain roads, and remote lake views.',
        keywords: 'Kel-Suu tour, Son-Kul tour, 10 day Kyrgyzstan expedition',
        canonicalUrl: 'http://localhost:3000/en/tours/kel-suu-and-son-kul-10-day-expedition',
        robots: 'index,follow'
      }
    },
    {
      categoryKey: 'expedition',
      title: 'Grand Kyrgyzstan Journey in 14 Days',
      shortDescription:
        'A two-week journey from Bishkek to Issyk-Kul, Kel-Suu, Tash-Rabat, and Sary-Chelek with mountain lakes and protected landscapes.',
      description:
        'This is the most complete route in the presentation: a broad journey through northern and southern Issyk-Kul, remote Naryn landscapes, Kel-Suu, Tash-Rabat, and the Sary-Chelek biosphere reserve with time for hikes, viewpoints, and flexible route pacing.',
      priceFrom: 0,
      durationDays: 14,
      location: 'Bishkek, Issyk-Kul, Naryn, Kel-Suu, Tash-Rabat, Sary-Chelek',
      isFeatured: true,
      isRecommended: true,
      included: sharedIncluded.en,
      excluded: sharedExcluded.en,
      dayPlan: [
        {
          dayNumber: 1,
          title: 'Arrival and Ala-Archa',
          description:
            'Airport pickup, transfer to Bishkek, breakfast, a trip to Ala-Archa, optional light trekking, and dinner at Nakta with live komuz music.'
        },
        {
          dayNumber: 2,
          title: 'Chunkurchak Valley',
          description:
            'Breakfast at the hotel, drive to Chunkurchak Gorge, a walk through the surroundings, a lunch break in nature, and a scenic hike with a sky bridge crossing before dinner.'
        },
        {
          dayNumber: 3,
          title: 'North Shore of Issyk-Kul',
          description:
            'Travel along the northern shore of Issyk-Kul with stops in Grigorievskoe and Semenovskoe gorges, lunch by the river, and a visit to the Oruktu hot springs.'
        },
        {
          dayNumber: 4,
          title: 'Karakol and the South Shore',
          description:
            'Departure to Karakol, a stop in Jeti-Oguz, a visit to the ski base, and transfer to the yurt camp in Tosor on the southern shore.'
        },
        {
          dayNumber: 5,
          title: 'Barskoon and Skazka Canyon',
          description:
            'Drive to Barskoon Gorge and Skazka Canyon. Watch an eagle-hunting demonstration and archery performance, then continue with lunch and dinner at the yurt camp.'
        },
        {
          dayNumber: 6,
          title: 'Kochkor and Naryn',
          description:
            'Head toward Naryn with a stop in Kochkor to see felt workshops and local craft centers. Hotel check-in in Naryn.'
        },
        {
          dayNumber: 7,
          title: 'Road to Kel-Suu',
          description:
            'SUV transfer from Naryn to Kel-Suu through high-mountain valleys, followed by a final approach to the yurt camp by horse or on foot.'
        },
        {
          dayNumber: 8,
          title: 'Kel-Suu Lake',
          description:
            'Morning hike to Kel-Suu, time by the turquoise lake, optional boat access deeper into the gorge, and return to the yurt camp in the evening.'
        },
        {
          dayNumber: 9,
          title: 'Back to Naryn',
          description:
            'Return from the yurt camp by horse or on foot to the vehicles, then continue on mountain roads back to Naryn with open valley views.'
        },
        {
          dayNumber: 10,
          title: 'Tash-Rabat',
          description:
            'Day trip to the ancient Tash-Rabat caravanserai with time to walk around the complex and explore the surrounding mountain valley before returning to Naryn.'
        },
        {
          dayNumber: 11,
          title: 'Road to Sary-Chelek',
          description:
            'Travel toward Sary-Chelek through mountain districts, villages, and valleys. Check in at a guest house near the biosphere reserve entrance.'
        },
        {
          dayNumber: 12,
          title: 'Main Lake of Sary-Chelek',
          description:
            'Hike to the main lake with deep blue water surrounded by forest and mountain ridges. Walk reserve trails, stop for photos, and rest by the water.'
        },
        {
          dayNumber: 13,
          title: 'Small Lakes Route',
          description:
            'Optional route to the small lakes such as Iri-Kol and Kyla-Kol, or a quieter day in the reserve with panoramas, nature, and short treks.'
        },
        {
          dayNumber: 14,
          title: 'Return to Bishkek',
          description:
            'Morning departure from Sary-Chelek, drive back through passes and valleys with scenic stops, and arrive in Bishkek by evening.'
        }
      ],
      seo: {
        metaTitle: 'Grand Kyrgyzstan Journey in 14 Days',
        metaDescription:
          'A 14-day Kyrgyzstan itinerary with Issyk-Kul, Kel-Suu, Tash-Rabat, and Sary-Chelek for travelers who want the country in full scale.',
        keywords: '14 day Kyrgyzstan tour, Sary-Chelek, Tash-Rabat, Kel-Suu',
        canonicalUrl: 'http://localhost:3000/en/tours/grand-kyrgyzstan-journey-in-14-days',
        robots: 'index,follow'
      }
    }
  ],
  ru: [
    {
      categoryKey: 'short',
      title: 'Бишкек и горные ущелья за 3 дня',
      shortDescription:
        'Короткий маршрут из Бишкека в Ала-Арчу, Чункурчак и Чон-Кемин с комфортным городским размещением и выездами в горы.',
      description:
        'Этот трёхдневный маршрут подходит для первого знакомства с Кыргызстаном. В программе встреча в аэропорту, проживание в Бишкеке, выезды в живописные ущелья, лёгкий трекинг и конная прогулка в одной из ближайших горных локаций.',
      priceFrom: 0,
      durationDays: 3,
      location: 'Бишкек, Ала-Арча, Чункурчак, Чон-Кемин',
      isFeatured: true,
      isRecommended: true,
      included: sharedIncluded.ru,
      excluded: sharedExcluded.ru,
      dayPlan: [
        {
          dayNumber: 1,
          title: 'Прилёт, Бишкек и Ала-Арча',
          description:
            'Встреча в аэропорту Манас, трансфер в Бишкек, размещение и завтрак в отеле. Поездка в Ала-Арчу, подъём на фуникулёре к водопаду, обеденный перерыв и лёгкий трекинг по желанию. Возвращение в город и ужин в чайхане Nakta с живой музыкой на комузе.'
        },
        {
          dayNumber: 2,
          title: 'Чункурчак',
          description:
            'Завтрак в отеле, выезд в ущелье Чункурчак и прогулка по окрестностям. Обед и отдых на природе, по желанию посещение ресторана Supara. Затем хайкинг по живописному маршруту и проход по небесному мосту, после чего ужин в ресторане Royal Fish.'
        },
        {
          dayNumber: 3,
          title: 'Чон-Кемин или Аламедин',
          description:
            'Завтрак в отеле и поездка в ущелье Чон-Кемин или Аламединское ущелье. Конная прогулка по живописным тропам, обед на природе и возвращение в Бишкек с ужином в чайхане Nakta.'
        }
      ],
      seo: {
        metaTitle: 'Бишкек и горные ущелья за 3 дня',
        metaDescription:
          'Трёхдневный тур по Кыргызстану: Бишкек, Ала-Арча, Чункурчак и конная прогулка в горах.',
        keywords: '3 дня Кыргызстан, Бишкек, Ала-Арча, Чункурчак',
        canonicalUrl: 'http://localhost:3000/ru/tours/bishkek-i-gornye-uschelya-za-3-dnya',
        robots: 'index,follow'
      }
    },
    {
      categoryKey: 'short',
      title: 'Иссык-Куль и Каракол за 5 дней',
      shortDescription:
        'Пятидневный маршрут из Бишкека к Иссык-Кулю, в Боконбаево, Барскоон, Каракол и на северный берег озера.',
      description:
        'Этот тур рассчитан на тех, кто хочет увидеть Иссык-Куль в компактном, но насыщенном формате: культурные остановки, юрточное размещение, шоу с беркутами, каньоны, Каракол и горячие источники северного берега.',
      priceFrom: 0,
      durationDays: 5,
      location: 'Бишкек, Боконбаево, Барскоон, Каракол, Иссык-Куль',
      isFeatured: true,
      isRecommended: true,
      included: sharedIncluded.ru,
      excluded: sharedExcluded.ru,
      dayPlan: [
        {
          dayNumber: 1,
          title: 'Прилёт и Ала-Арча',
          description:
            'Встреча в аэропорту, трансфер в Бишкек, размещение и завтрак в отеле. Поездка в Ала-Арчу, подъём к водопаду, перерыв на обед и лёгкий трекинг по желанию. Вечером ужин в чайхане Nakta с живой национальной музыкой.'
        },
        {
          dayNumber: 2,
          title: 'Бурана и Боконбаево',
          description:
            'Выезд на Иссык-Куль с посещением башни Бурана и остановкой на обед. Размещение в юрточном кемпе в селе Боконбаево и ужин в этно-стиле.'
        },
        {
          dayNumber: 3,
          title: 'Барскоон и каньон Сказка',
          description:
            'Поездка в Барскоонское ущелье и каньон Сказка. Посещение шоу с беркутами: демонстрация охоты на лёгкую дичь и стрельба из лука. Обед и ужин в юрточном кемпе.'
        },
        {
          dayNumber: 4,
          title: 'Каракол и Джети-Огуз',
          description:
            'Выезд в Каракол и поездка в ущелье Джети-Огуз: прогулка вдоль красных скал, остановки у Семи Быков и Разбитого Сердца, подъём к смотровым точкам. Далее осмотр горнолыжной базы и прогулка по хвойному лесу.'
        },
        {
          dayNumber: 5,
          title: 'Северный берег и возвращение в Бишкек',
          description:
            'Выезд в Бишкек с остановками в Григорьевском и Семёновском ущельях, посещением горячих источников Оруктуу и экскурсией в культурный центр Рух Ордо.'
        }
      ],
      seo: {
        metaTitle: 'Иссык-Куль и Каракол за 5 дней',
        metaDescription:
          'Пятидневный тур по Кыргызстану: Иссык-Куль, Каракол, Джети-Огуз, Барскоон и юрточные лагеря.',
        keywords: '5 дней Кыргызстан, Иссык-Куль, Каракол, Джети-Огуз',
        canonicalUrl: 'http://localhost:3000/ru/tours/issyk-kul-i-karakol-za-5-dney',
        robots: 'index,follow'
      }
    },
    {
      categoryKey: 'classic',
      title: 'Недельный тур вокруг Иссык-Куля',
      shortDescription:
        'Семидневный маршрут через Бишкек, Чункурчак, южный и северный берега Иссык-Куля, Каракол и горячие источники.',
      description:
        'Недельная программа сочетает Бишкек и ближайшие ущелья с полноценным круговым маршрутом по Иссык-Кулю: юрточные лагеря, каньоны, Каракол, горные виды и спокойный ритм путешествия вокруг озера.',
      priceFrom: 0,
      durationDays: 7,
      location: 'Бишкек, Чункурчак, Боконбаево, Барскоон, Каракол, Иссык-Куль',
      isFeatured: true,
      isRecommended: true,
      included: sharedIncluded.ru,
      excluded: sharedExcluded.ru,
      dayPlan: [
        {
          dayNumber: 1,
          title: 'Прилёт и Ала-Арча',
          description:
            'Встреча в аэропорту, трансфер в Бишкек, размещение и завтрак в отеле. Поездка в Ала-Арчу, подъём к водопаду, лёгкий трекинг по желанию и ужин в чайхане Nakta.'
        },
        {
          dayNumber: 2,
          title: 'Чункурчак',
          description:
            'Завтрак в отеле, поездка в ущелье Чункурчак, прогулка по окрестностям, отдых на природе, опциональное посещение Supara и хайкинг с проходом по небесному мосту. Ужин в Royal Fish.'
        },
        {
          dayNumber: 3,
          title: 'Бурана и Боконбаево',
          description:
            'Выезд на Иссык-Куль с посещением башни Бурана и остановкой на обед. Размещение в юрточном кемпе в Боконбаево и ужин в этно-стиле.'
        },
        {
          dayNumber: 4,
          title: 'Барскоон и Сказка',
          description:
            'Поездка в Барскоонское ущелье и каньон Сказка. Посещение шоу с беркутами и стрельбой из лука. Обед и ужин в юрточном кемпе.'
        },
        {
          dayNumber: 5,
          title: 'Каракол и южный берег',
          description:
            'Выезд в Каракол, поездка в Джети-Огуз и осмотр горнолыжной базы. Далее движение по Иссык-Кулю и размещение в отеле.'
        },
        {
          dayNumber: 6,
          title: 'Северный берег Иссык-Куля',
          description:
            'Поездка по северному берегу Иссык-Куля с остановками в Григорьевском и Семёновском ущельях, посещением горячих источников Оруктуу и вечерним отдыхом.'
        },
        {
          dayNumber: 7,
          title: 'Рух Ордо и возвращение в Бишкек',
          description:
            'Выезд в Бишкек с живописными остановками по пути, повторным проездом через горные локации и экскурсией в культурный центр Рух Ордо.'
        }
      ],
      seo: {
        metaTitle: 'Недельный тур вокруг Иссык-Куля',
        metaDescription:
          'Семидневный маршрут по Кыргызстану вокруг Иссык-Куля с Караколом, каньонами, горячими источниками и юрточными лагерями.',
        keywords: '7 дней Кыргызстан, Иссык-Куль, Каракол',
        canonicalUrl: 'http://localhost:3000/ru/tours/nedelnyy-tur-vokrug-issyk-kulya',
        robots: 'index,follow'
      }
    },
    {
      categoryKey: 'expedition',
      title: 'Кель-Суу и Сон-Куль: тур на 10 дней',
      shortDescription:
        'Десятидневный маршрут через Иссык-Куль, Нарын, Кель-Суу, Сон-Куль и Кызыл-Ой с ночёвками в удалённых высокогорных локациях.',
      description:
        'Этот маршрут рассчитан на путешественников, которые хотят увидеть более удалённый Кыргызстан: длинные переезды по горным дорогам, юрточные лагеря, доступ к Кель-Суу верхом на лошади и спокойный экспедиционный ритм.',
      priceFrom: 0,
      durationDays: 10,
      location: 'Иссык-Куль, Каракол, Нарын, Кель-Суу, Сон-Куль, Кызыл-Ой',
      isFeatured: true,
      isRecommended: true,
      included: sharedIncluded.ru,
      excluded: sharedExcluded.ru,
      dayPlan: [
        {
          dayNumber: 1,
          title: 'Прилёт и Ала-Арча',
          description:
            'Встреча в аэропорту, трансфер в Бишкек, завтрак, поездка в Ала-Арчу и ужин в чайхане Nakta с живой музыкой.'
        },
        {
          dayNumber: 2,
          title: 'Чон-Кемин и северный берег',
          description:
            'Выезд на Иссык-Куль с остановкой в долине Чон-Кемин. Далее поездка по северному берегу с посещением Григорьевского и Семёновского ущелий, обедом у реки и горячими источниками Оруктуу.'
        },
        {
          dayNumber: 3,
          title: 'Каракол и южный берег',
          description:
            'Выезд в Каракол, остановка в Джети-Огузе и осмотр горнолыжной базы. Затем движение по южному берегу Иссык-Куля и размещение в юрточном городке в Тосоре.'
        },
        {
          dayNumber: 4,
          title: 'Барскоон и Сказка',
          description:
            'Поездка в Барскоонское ущелье и каньон Сказка, посещение шоу с беркутами и стрельбой из лука. Обед и ужин в юрточном кемпе.'
        },
        {
          dayNumber: 5,
          title: 'Кочкор и Нарын',
          description:
            'Выезд в Нарын с остановкой в Кочкоре, знакомством с ремёслами, войлочными мастерскими и сувенирными центрами. Заселение в отель в Нарыне.'
        },
        {
          dayNumber: 6,
          title: 'Путь к Кель-Суу',
          description:
            'Переезд из Нарына к Кель-Суу: около 4-5 часов на внедорожниках через высокогорные долины, затем ещё несколько часов верхом или пешком к верхнему юрточному лагерю.'
        },
        {
          dayNumber: 7,
          title: 'Озеро Кель-Суу',
          description:
            'Утренний поход к бирюзовому озеру Кель-Суу. Прогулка вдоль берега, подъём на обзорные точки или лодочная прогулка вглубь озера и ущелья. Вечером возвращение в юрточный лагерь.'
        },
        {
          dayNumber: 8,
          title: 'Возвращение с Кель-Суу',
          description:
            'Выезд из юрточного лагеря у озера Кель-Суу, обратный путь верхом или пешком до машин и затем 4-5 часов по горным дорогам с видами на долины и пастбища.'
        },
        {
          dayNumber: 9,
          title: 'Сон-Куль',
          description:
            'Поездка на Сон-Куль, крупнейшее высокогорное пресное озеро Кыргызстана. Размещение в юрточном лагере, виды на горы и традиционные блюда.'
        },
        {
          dayNumber: 10,
          title: 'Кызыл-Ой и возвращение в Бишкек',
          description:
            'Поездка в живописное село Кызыл-Ой с красными каньонами, рекой и чистым воздухом, затем возвращение в Бишкек.'
        }
      ],
      seo: {
        metaTitle: 'Кель-Суу и Сон-Куль: тур на 10 дней',
        metaDescription:
          'Десятидневная экспедиция по Кыргызстану: Кель-Суу, Сон-Куль, Иссык-Куль и Нарын с юрточными лагерями и горными дорогами.',
        keywords: 'Кель-Суу, Сон-Куль, 10 дней Кыргызстан',
        canonicalUrl: 'http://localhost:3000/ru/tours/kel-suu-i-son-kul-tur-na-10-dney',
        robots: 'index,follow'
      }
    },
    {
      categoryKey: 'expedition',
      title: 'Большой тур по Кыргызстану на 14 дней',
      shortDescription:
        'Двухнедельное путешествие из Бишкека к Иссык-Кулю, Кель-Суу, Таш-Рабату и Сары-Челеку с горными озёрами и заповедными ландшафтами.',
      description:
        'Это самый полный маршрут из презентации: большое путешествие через северный и южный берега Иссык-Куля, удалённые ландшафты Нарына, Кель-Суу, Таш-Рабат и биосферный заповедник Сары-Челек с временем на прогулки, смотровые точки и гибкий темп.',
      priceFrom: 0,
      durationDays: 14,
      location: 'Бишкек, Иссык-Куль, Нарын, Кель-Суу, Таш-Рабат, Сары-Челек',
      isFeatured: true,
      isRecommended: true,
      included: sharedIncluded.ru,
      excluded: sharedExcluded.ru,
      dayPlan: [
        {
          dayNumber: 1,
          title: 'Прилёт и Ала-Арча',
          description:
            'Встреча в аэропорту, трансфер в Бишкек, завтрак, поездка в Ала-Арчу, лёгкий трекинг по желанию и ужин в чайхане Nakta.'
        },
        {
          dayNumber: 2,
          title: 'Чункурчак',
          description:
            'Завтрак в отеле, поездка в ущелье Чункурчак, прогулка по окрестностям, отдых на природе и хайкинг с проходом по небесному мосту.'
        },
        {
          dayNumber: 3,
          title: 'Северный берег Иссык-Куля',
          description:
            'Поездка по северному берегу Иссык-Куля с остановками в Григорьевском и Семёновском ущельях, обедом у реки и посещением горячих источников Оруктуу.'
        },
        {
          dayNumber: 4,
          title: 'Каракол и южный берег',
          description:
            'Выезд в Каракол, остановка в Джети-Огузе, осмотр горнолыжной базы и переезд в юрточный городок в Тосоре.'
        },
        {
          dayNumber: 5,
          title: 'Барскоон и Сказка',
          description:
            'Поездка в Барскоонское ущелье и каньон Сказка, затем шоу с беркутами и стрельбой из лука. Обед и ужин в юрточном кемпе.'
        },
        {
          dayNumber: 6,
          title: 'Кочкор и Нарын',
          description:
            'Выезд в Нарын с остановкой в Кочкоре для знакомства с ремесленными мастерскими и местными сувенирными центрами.'
        },
        {
          dayNumber: 7,
          title: 'Дорога к Кель-Суу',
          description:
            'Переезд из Нарына к Кель-Суу на внедорожниках через высокогорные долины и финальный подъём к юрточному лагерю верхом на лошади или пешком.'
        },
        {
          dayNumber: 8,
          title: 'Озеро Кель-Суу',
          description:
            'Утренний поход к Кель-Суу, прогулки вдоль берега, обзорные точки и возможность лодочной прогулки вглубь озера и ущелья.'
        },
        {
          dayNumber: 9,
          title: 'Возвращение в Нарын',
          description:
            'Обратный путь из юрточного лагеря верхом или пешком до машин, затем дорога назад в Нарын с красивыми видами на долины и пастбища.'
        },
        {
          dayNumber: 10,
          title: 'Таш-Рабат',
          description:
            'Поездка к древнему караван-сараю Таш-Рабат, прогулка по комплексу и осмотр горной долины, после чего возвращение в Нарын.'
        },
        {
          dayNumber: 11,
          title: 'Дорога к Сары-Челеку',
          description:
            'Переезд в сторону озера Сары-Челек через живописные горные районы, небольшие поселки и долины. Заселение в гестхаус у входа в биосферный заповедник.'
        },
        {
          dayNumber: 12,
          title: 'Основное озеро Сары-Челек',
          description:
            'Поход к главному озеру с густыми лесами и горными хребтами вокруг, прогулки по тропам заповедника и отдых у воды.'
        },
        {
          dayNumber: 13,
          title: 'Маршрут к малым озёрам',
          description:
            'По желанию маршрут к малым озёрам Ири-Кёль и Кыла-Коль или спокойный день в тишине заповедника с панорамами, природой и короткими треками.'
        },
        {
          dayNumber: 14,
          title: 'Возвращение в Бишкек',
          description:
            'Утренний выезд из района Сары-Челека, переезд через перевалы и долины с остановками на видовых точках и прибытие в Бишкек к вечеру.'
        }
      ],
      seo: {
        metaTitle: 'Большой тур по Кыргызстану на 14 дней',
        metaDescription:
          'Двухнедельный маршрут по Кыргызстану: Иссык-Куль, Кель-Суу, Таш-Рабат и Сары-Челек для тех, кто хочет увидеть страну широко.',
        keywords: '14 дней Кыргызстан, Сары-Челек, Таш-Рабат, Кель-Суу',
        canonicalUrl: 'http://localhost:3000/ru/tours/bolshoy-tur-po-kyrgyzstanu-na-14-dney',
        robots: 'index,follow'
      }
    }
  ]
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

async function ensureLocale(strapi: Core.Strapi, code: LocaleCode): Promise<void> {
  const existing = await strapi.db.query('plugin::i18n.locale').findOne({
    where: { code }
  });

  if (existing) {
    return;
  }

  const localeName = code === 'ru' ? 'Russian (ru)' : 'English (en)';

  await strapi.db.query('plugin::i18n.locale').create({
    data: {
      code,
      name: localeName
    }
  });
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

async function linkFeaturedTours(
  strapi: Core.Strapi,
  locale: string,
  tourDocumentIds: string[]
): Promise<void> {
  const homepage = await strapi.documents('api::homepage.homepage').findFirst({
    locale,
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
      featuredTours: tourDocumentIds
    }
  });
}

export async function runBootstrapSeed(strapi: Core.Strapi): Promise<void> {
  await ensureLocale(strapi, 'en');
  await ensureLocale(strapi, 'ru');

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

    const categoryIds: Record<CategoryKey, string> = {
      short: await upsertCategory(strapi, locale, categorySeed[locale].short),
      classic: await upsertCategory(strapi, locale, categorySeed[locale].classic),
      expedition: await upsertCategory(strapi, locale, categorySeed[locale].expedition)
    };

    const featuredTourIds: string[] = [];

    for (const tour of tourSeed[locale]) {
      const categoryDocumentId = categoryIds[tour.categoryKey];
      const tourDocumentId = await upsertTour(strapi, locale, categoryDocumentId, tour);

      if (tour.isFeatured) {
        featuredTourIds.push(tourDocumentId);
      }
    }

    await linkFeaturedTours(strapi, locale, featuredTourIds);
  }

  strapi.log.info(`Bootstrap seed completed for locales: ${locales.join(', ')}`);
}
