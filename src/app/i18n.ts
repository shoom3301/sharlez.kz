export const i18n = {
  // Common
  siteName: 'SHARLEZ.KZ',

  // Navigation
  nav: {
    about: 'О себе',
    services: 'Услуги',
    cases: 'Кейсы',
    reviews: 'Отзывы',
    contacts: 'Контакты',
    consultation: 'Консультация',
  },

  // Hero Section
  hero: {
    name: 'Шарлез Ринат',
    subtitle: 'Адвокат по уголовным и гражданским делам',
    experience: '15 лет опыта | 200+ выигранных дел | Индивидуальный подход к каждому клиенту',
    getConsultation: 'Получить консультацию',
    contacts: 'Контакты',
    photoAlt: 'Шарлез Ринат',
  },

  // Services Carousel
  servicesCarousel: {
    title: 'Направления практики',
    previousService: 'Previous service',
    nextService: 'Next service',
    goToService: 'Go to service',
  },

  // About Section
  about: {
    title: 'О себе',
    paragraph1: 'Здравствуйте! Я Шарлез Ринат, адвокат с 15-летним стажем. Специализируюсь на уголовных и гражданских делах, корпоративных спорах и семейном праве.',
    paragraph2: 'За годы практики успешно представил интересы более 500 клиентов в судах всех инстанций. Моя задача — защитить ваши права и добиться справедливости законными методами.',
    paragraph3: 'Работаю по принципу индивидуального подхода: каждое дело уникально и требует детального изучения всех обстоятельств.',
    educationTitle: 'Образование и квалификация',
    education: {
      university: 'Казахский Национальный Университет им. аль-Фараби',
      universityDesc: 'Юридический факультет, специальность "Юриспруденция"',
      universityYears: '2005-2010',
      license: 'Адвокатская лицензия',
      licenseDesc: 'Коллегия адвокатов города Алматы',
      licenseSince: 'С 2010 года',
      advanced: 'Повышение квалификации',
      advancedDesc: 'Московская государственная юридическая академия',
      advancedYear: '2018',
    },
    stats: {
      experienceYears: '15+',
      experienceLabel: 'лет опыта',
      clients: '500+',
      clientsLabel: 'клиентов',
      wonCases: '200+',
      wonCasesLabel: 'выигранных дел',
      successRate: '92%',
      successRateLabel: 'успешных кейсов',
    },
  },

  // Services List
  servicesList: {
    title: 'Услуги',
    learnMore: 'Узнать подробнее →',
    profConsultation: 'Профессиональная консультация юриста',
    profConsultationDesc: 'Позвоните сейчас и получите квалифицированную оценку вашей ситуации',
    signUp: 'Записаться',
  },

  // Blog Section
  blog: {
    title: 'Успешные кейсы',
    subtitle: 'Примеры моей работы и достигнутых результатов',
    readMore: 'Читать далее →',
  },

  // Reviews Section
  reviews: {
    title: 'Отзывы клиентов',
    subtitle: 'Что говорят обо мне мои клиенты',
    allReviews: 'Смотреть все отзывы на',
    readMore: 'Читать на',
    allReviewsCardTitle: 'Больше отзывов',
    allReviewsCardDescription: 'Реальные истории и отзывы от реальных людей читайте на',
    allReviewsButton: 'Смотреть все отзывы',
  },

  // Consultation CTA
  consultationCTA: {
    title: 'Получите платную консультацию',
    subtitle: 'Подробный разбор вашей ситуации с рекомендациями по дальнейшим действиям',
    price: 'Консультация — 20,000 ₸',
    benefits: {
      analysis: 'Детальный анализ вашей ситуации',
      assessment: 'Оценка перспектив дела',
      plan: 'Конкретный план действий',
      answers: 'Ответы на все вопросы',
    },
    signUp: 'Записаться на консультацию',
    note: 'При заключении договора на ведение дела — стоимость консультации входит в гонорар',
  },

  // Contacts Section
  contactsSection: {
    title: 'Контакты',
    contactMeTitle: 'Свяжитесь со мной',
    phone: 'Телефон',
    phoneNumber: '+7 (747) 740-00-00',
    email: 'Email',
    emailAddress: 'advokat.sharlez@gmail.com',
    telegram: 'Telegram',
    telegramHandle: '@advokat_sharlez',
    whatsapp: 'WhatsApp',
    workingHoursTitle: 'Режим работы',
    workingHours: {
      weekdays: 'Понедельник - Пятница:',
      weekdaysTime: '9:00 - 18:00',
      saturday: 'Суббота:',
      saturdayTime: '10:00 - 15:00',
      sunday: 'Воскресенье:',
      sundayTime: 'Выходной',
    },
    officeAddress: 'Адрес офиса:',
    address: 'г. Алматы, ул. Желтоксан 96, 104 офис; 1 этаж',
    appointmentNote: 'Прием ведется по предварительной записи',
  },

  // Footer
  footer: {
    siteName: 'SHARLEZ.KZ',
    description: 'Профессиональные юридические услуги в Казахстане',
    quickLinks: 'Быстрые ссылки',
    contactsTitle: 'Контакты',
    copyright: '© 2024 Sharlez.kz. Все права защищены.',
  },

  // WhatsApp Messages
  whatsapp: {
    base: 'Здравствуйте! Пишу с сайта sharlez.kz.',
    hero: 'Здравствуйте! Пишу с сайта sharlez.kz. Хочу получить консультацию.',
    consultation: 'Здравствуйте! Пишу с сайта sharlez.kz. Хочу записаться на консультацию.',
    freeConsultation: 'Здравствуйте! Пишу с сайта sharlez.kz. Хочу получить бесплатную консультацию.',
    serviceModal: (serviceTitle: string) =>
      `Здравствуйте! Пишу с сайта sharlez.kz. Интересует услуга: ${serviceTitle}`,
    blogModal: (articleTitle: string) =>
      `Здравствуйте! Пишу с сайта sharlez.kz. Прочитал статью "${articleTitle}". Хочу получить консультацию.`,
  },
} as const;

export type I18n = typeof i18n;
