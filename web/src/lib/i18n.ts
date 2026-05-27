export const locales = ['en', 'ru'] as const;

export type AppLocale = (typeof locales)[number];

export function isSupportedLocale(value: string): value is AppLocale {
  return locales.includes(value as AppLocale);
}

type Dictionary = {
  navigation: {
    home: string;
    tours: string;
    contact: string;
  };
  buttons: {
    request: string;
    details: string;
    allTours: string;
    send: string;
    sending: string;
    viewTours: string;
    customTrip: string;
  };
  labels: {
    from: string;
    days: string;
    categories: string;
    season: string;
    location: string;
    groupSize: string;
    itinerary: string;
    included: string;
    excluded: string;
    reviews: string;
    about: string;
    premiumRoutes: string;
    quickContact: string;
    travelFormats: string;
    featuredTours: string;
    travelerVoices: string;
  };
  form: {
    title: string;
    fullName: string;
    phone: string;
    email: string;
    date: string;
    people: string;
    message: string;
    success: string;
    error: string;
  };
  footer: {
    rights: string;
  };
};

export const uiDictionary: Record<AppLocale, Dictionary> = {
  en: {
    navigation: {
      home: 'Home',
      tours: 'Tours',
      contact: 'Contact'
    },
    buttons: {
      request: 'Plan your trip',
      details: 'View details',
      allTours: 'All tours',
      send: 'Send request',
      sending: 'Sending...',
      viewTours: 'Explore tours',
      customTrip: 'Custom trip'
    },
    labels: {
      from: 'From',
      days: 'days',
      categories: 'Categories',
      season: 'Season',
      location: 'Location',
      groupSize: 'Group size',
      itinerary: 'Itinerary',
      included: 'Included',
      excluded: 'Not included',
      reviews: 'Reviews',
      about: 'About',
      premiumRoutes: 'Premium routes across Kyrgyzstan',
      quickContact: 'Quick contact',
      travelFormats: 'Travel formats',
      featuredTours: 'Featured tours',
      travelerVoices: 'What travelers say'
    },
    form: {
      title: 'Quick request',
      fullName: 'Full name',
      phone: 'Phone',
      email: 'Email',
      date: 'Travel date',
      people: 'People count',
      message: 'Message',
      success: 'Your request has been sent.',
      error: 'Could not send the request.'
    },
    footer: {
      rights: 'All rights reserved.'
    }
  },

  ru: {
    navigation: {
      home: 'Главная',
      tours: 'Туры',
      contact: 'Контакты'
    },
    buttons: {
      request: 'Подобрать тур',
      details: 'Подробнее',
      allTours: 'Все туры',
      send: 'Отправить заявку',
      sending: 'Отправка...',
      viewTours: 'Смотреть туры',
      customTrip: 'Индивидуальный тур'
    },
    labels: {
      from: 'От',
      days: 'дней',
      categories: 'Категории',
      season: 'Сезон',
      location: 'Локация',
      groupSize: 'Размер группы',
      itinerary: 'Программа тура',
      included: 'Включено',
      excluded: 'Не включено',
      reviews: 'Отзывы',
      about: 'О нас',
      premiumRoutes: 'Премиальные маршруты по Кыргызстану',
      quickContact: 'Быстрый контакт',
      travelFormats: 'Форматы путешествий',
      featuredTours: 'Популярные туры',
      travelerVoices: 'Что говорят путешественники'
    },
    form: {
      title: 'Быстрая заявка',
      fullName: 'Имя',
      phone: 'Телефон',
      email: 'Email',
      date: 'Дата поездки',
      people: 'Количество человек',
      message: 'Комментарий',
      success: 'Заявка отправлена.',
      error: 'Не удалось отправить заявку.'
    },
    footer: {
      rights: 'Все права защищены.'
    }
  }
};