'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function Home() {
  const [currentService, setCurrentService] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const services = [
    {
      title: 'Уголовное право',
      description: 'Защита на всех стадиях уголовного процесса. Опыт работы с делами любой сложности.',
      icon: '⚖️'
    },
    {
      title: 'Гражданское право',
      description: 'Сопровождение сделок, споры по договорам, защита прав собственности.',
      icon: '📋'
    },
    {
      title: 'Семейное право',
      description: 'Расторжение брака, раздел имущества, алименты, споры о детях.',
      icon: '👨‍👩‍👧‍👦'
    },
    {
      title: 'Корпоративное право',
      description: 'Юридическое сопровождение бизнеса, корпоративные споры, M&A сделки.',
      icon: '🏢'
    },
    {
      title: 'Трудовое право',
      description: 'Защита прав работников и работодателей, трудовые споры.',
      icon: '💼'
    }
  ];

  const blogArticles = [
    {
      title: 'Успешная защита в деле о мошенничестве',
      date: '15 октября 2024',
      excerpt: 'Добились полного оправдания клиента по обвинению в мошенничестве в особо крупном размере. Дело рассматривалось в течение 8 месяцев.',
      image: '/blog1.jpg'
    },
    {
      title: 'Раздел бизнеса после развода',
      date: '2 октября 2024',
      excerpt: 'Успешно представили интересы клиента при разделе бизнеса стоимостью 50 млн тенге. Удалось сохранить контрольный пакет.',
      image: '/blog2.jpg'
    },
    {
      title: 'Взыскание 15 млн тенге по договору поставки',
      date: '20 сентября 2024',
      excerpt: 'Выиграли дело о взыскании долга по договору поставки. Клиент получил полную компенсацию + проценты.',
      image: '/blog3.jpg'
    }
  ];

  const reviews = [
    {
      name: 'Алмас К.',
      rating: 5,
      text: 'Отличный специалист! Помог выиграть сложное дело о взыскании долга. Всегда на связи, объясняет все понятным языком.',
      date: '28 октября 2024'
    },
    {
      name: 'Динара С.',
      rating: 5,
      text: 'Обратилась по вопросу развода и раздела имущества. Все прошло максимально быстро и в мою пользу. Спасибо за профессионализм!',
      date: '15 октября 2024'
    },
    {
      name: 'Ерлан Б.',
      rating: 5,
      text: 'Рекомендую! Помог с корпоративным спором. Грамотный подход, внимание к деталям. Результатом очень доволен.',
      date: '5 октября 2024'
    },
    {
      name: 'Мадина А.',
      rating: 5,
      text: 'Замечательный адвокат! Вела мое дело по трудовому спору. Выиграли суд, получила все компенсации.',
      date: '22 сентября 2024'
    },
    {
      name: 'Нурлан Т.',
      rating: 5,
      text: 'Профессионал своего дела. Помог с уголовным делом, добились прекращения дела. Очень благодарен!',
      date: '10 сентября 2024'
    }
  ];

  const nextService = () => {
    setCurrentService((prev) => (prev + 1) % services.length);
  };

  const prevService = () => {
    setCurrentService((prev) => (prev - 1 + services.length) % services.length);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-xl sm:text-2xl font-bold text-primary-700">SHARLEZ.KZ</div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-gray-700 hover:text-primary-600 transition">О себе</a>
              <a href="#services" className="text-gray-700 hover:text-primary-600 transition">Услуги</a>
              <a href="#blog" className="text-gray-700 hover:text-primary-600 transition">Кейсы</a>
              <a href="#reviews" className="text-gray-700 hover:text-primary-600 transition">Отзывы</a>
              <a href="#contacts" className="text-gray-700 hover:text-primary-600 transition">Контакты</a>
            </div>

            {/* Desktop CTA Button */}
            <a
              href="#consultation"
              className="hidden md:inline-block bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition"
            >
              Консультация
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-100 transition"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-2 space-y-1">
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-50 transition"
              >
                О себе
              </a>
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-50 transition"
              >
                Услуги
              </a>
              <a
                href="#blog"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-50 transition"
              >
                Кейсы
              </a>
              <a
                href="#reviews"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-50 transition"
              >
                Отзывы
              </a>
              <a
                href="#contacts"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-50 transition"
              >
                Контакты
              </a>
              <a
                href="#consultation"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md bg-primary-600 text-white hover:bg-primary-700 transition text-center font-semibold mt-2"
              >
                Консультация
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-12 sm:pb-16 bg-gradient-to-br from-primary-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
                Шарлез Абдуллаев
              </h1>
              <p className="text-lg sm:text-xl lg:text-2xl text-primary-600 mb-3 sm:mb-4">
                Адвокат по уголовным и гражданским делам
              </p>
              <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8">
                15 лет опыта | 200+ выигранных дел | Индивидуальный подход к каждому клиенту
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <a
                  href="#consultation"
                  className="bg-gold-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold hover:bg-gold-600 transition shadow-lg text-center"
                >
                  Получить консультацию
                </a>
                <a
                  href="#contacts"
                  className="border-2 border-primary-600 text-primary-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold hover:bg-primary-50 transition text-center"
                >
                  Контакты
                </a>
              </div>
            </div>
            <div className="relative mt-8 md:mt-0">
              <div className="aspect-[3/4] relative rounded-2xl overflow-hidden shadow-2xl max-w-sm mx-auto md:max-w-none">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center text-white text-5xl sm:text-6xl">
                  👨‍⚖️
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Carousel */}
      <section className="py-12 sm:py-16 bg-primary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-white mb-8 sm:mb-12">
            Направления практики
          </h2>
          <div className="relative px-8 sm:px-12">
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-12 text-center">
              <div className="text-4xl sm:text-5xl lg:text-6xl mb-4 sm:mb-6">
                {services[currentService].icon}
              </div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
                {services[currentService].title}
              </h3>
              <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
                {services[currentService].description}
              </p>
            </div>
            <button
              onClick={prevService}
              className="absolute left-0 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 sm:p-3 lg:p-4 shadow-lg hover:bg-gray-100 transition"
              aria-label="Previous service"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextService}
              className="absolute right-0 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 sm:p-3 lg:p-4 shadow-lg hover:bg-gray-100 transition"
              aria-label="Next service"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          <div className="flex justify-center mt-6 sm:mt-8 gap-2">
            {services.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentService(index)}
                className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition ${
                  index === currentService ? 'bg-white' : 'bg-white/40'
                }`}
                aria-label={`Go to service ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">О себе</h2>
              <p className="text-base sm:text-lg text-gray-700 mb-3 sm:mb-4">
                Здравствуйте! Я Шарлез Абдуллаев, адвокат с 15-летним стажем. Специализируюсь на
                уголовных и гражданских делах, корпоративных спорах и семейном праве.
              </p>
              <p className="text-base sm:text-lg text-gray-700 mb-3 sm:mb-4">
                За годы практики успешно представил интересы более 500 клиентов в судах всех инстанций.
                Моя задача — защитить ваши права и добиться справедливости законными методами.
              </p>
              <p className="text-base sm:text-lg text-gray-700 mb-6">
                Работаю по принципу индивидуального подхода: каждое дело уникально и требует
                детального изучения всех обстоятельств.
              </p>
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
                Образование и квалификация
              </h3>
              <div className="space-y-4 sm:space-y-6">
                <div className="border-l-4 border-primary-600 pl-4 sm:pl-6">
                  <h4 className="text-lg sm:text-xl font-semibold text-gray-900">
                    Казахский Национальный Университет им. аль-Фараби
                  </h4>
                  <p className="text-sm sm:text-base text-gray-600">
                    Юридический факультет, специальность "Юриспруденция"
                  </p>
                  <p className="text-xs sm:text-sm text-gray-500">2005-2010</p>
                </div>
                <div className="border-l-4 border-primary-600 pl-4 sm:pl-6">
                  <h4 className="text-lg sm:text-xl font-semibold text-gray-900">Адвокатская лицензия</h4>
                  <p className="text-sm sm:text-base text-gray-600">Коллегия адвокатов города Алматы</p>
                  <p className="text-xs sm:text-sm text-gray-500">С 2010 года</p>
                </div>
                <div className="border-l-4 border-primary-600 pl-4 sm:pl-6">
                  <h4 className="text-lg sm:text-xl font-semibold text-gray-900">Повышение квалификации</h4>
                  <p className="text-sm sm:text-base text-gray-600">
                    Московская государственная юридическая академия
                  </p>
                  <p className="text-xs sm:text-sm text-gray-500">2018</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 text-center">
            <div className="bg-primary-50 rounded-xl p-4 sm:p-6">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-700 mb-1 sm:mb-2">15+</div>
              <div className="text-sm sm:text-base text-gray-600">лет опыта</div>
            </div>
            <div className="bg-primary-50 rounded-xl p-4 sm:p-6">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-700 mb-1 sm:mb-2">500+</div>
              <div className="text-sm sm:text-base text-gray-600">клиентов</div>
            </div>
            <div className="bg-primary-50 rounded-xl p-4 sm:p-6">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-700 mb-1 sm:mb-2">200+</div>
              <div className="text-sm sm:text-base text-gray-600">выигранных дел</div>
            </div>
            <div className="bg-primary-50 rounded-xl p-4 sm:p-6">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-700 mb-1 sm:mb-2">92%</div>
              <div className="text-sm sm:text-base text-gray-600">успешных кейсов</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section id="services" className="py-12 sm:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-8 sm:mb-12">
            Услуги
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 sm:p-8 hover:shadow-xl transition">
                <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">{service.icon}</div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">{service.title}</h3>
                <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">{service.description}</p>
                <a href="#consultation" className="text-primary-600 font-semibold hover:text-primary-700 transition text-sm sm:text-base">
                  Узнать подробнее →
                </a>
              </div>
            ))}
            <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-xl shadow-lg p-6 sm:p-8 text-white hover:shadow-xl transition">
              <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">📞</div>
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Бесплатная первичная консультация</h3>
              <p className="text-sm sm:text-base mb-4 sm:mb-6">
                Позвоните сейчас и получите профессиональную оценку вашей ситуации
              </p>
              <a href="#consultation" className="inline-block bg-white text-primary-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition text-sm sm:text-base">
                Записаться
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Blog/Cases */}
      <section id="blog" className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-3 sm:mb-4">
            Успешные кейсы
          </h2>
          <p className="text-center text-gray-600 mb-8 sm:mb-12 text-base sm:text-lg">
            Примеры моей работы и достигнутых результатов
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {blogArticles.map((article, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
                <div className="aspect-video bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center text-white text-3xl sm:text-4xl">
                  ⚖️
                </div>
                <div className="p-5 sm:p-6">
                  <div className="text-xs sm:text-sm text-gray-500 mb-2">{article.date}</div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">{article.title}</h3>
                  <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">{article.excerpt}</p>
                  <button className="text-primary-600 font-semibold hover:text-primary-700 transition text-sm sm:text-base">
                    Читать далее →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-12 sm:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-3 sm:mb-4">
            Отзывы клиентов
          </h2>
          <p className="text-center text-gray-600 mb-8 sm:mb-12 text-base sm:text-lg">
            Что говорят обо мне мои клиенты
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {reviews.map((review, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-5 sm:p-6 hover:shadow-xl transition">
                <div className="flex items-center mb-3 sm:mb-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-lg sm:text-xl">
                    {review.name.charAt(0)}
                  </div>
                  <div className="ml-3 sm:ml-4">
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base">{review.name}</h4>
                    <div className="flex text-yellow-400 text-sm sm:text-base">
                      {'★'.repeat(review.rating)}
                    </div>
                  </div>
                </div>
                <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">{review.text}</p>
                <div className="text-xs sm:text-sm text-gray-500">{review.date}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation CTA */}
      <section id="consultation" className="py-12 sm:py-16 bg-gradient-to-br from-primary-700 to-primary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6">
            Получите платную консультацию
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-primary-100 mb-6 sm:mb-8">
            Подробный разбор вашей ситуации с рекомендациями по дальнейшим действиям
          </p>
          <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 mb-6 sm:mb-8">
            <div className="text-4xl sm:text-5xl lg:text-6xl mb-3 sm:mb-4">💼</div>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
              Консультация — 15,000 ₸
            </h3>
            <ul className="text-left text-gray-700 space-y-2 sm:space-y-3 mb-6 sm:mb-8 max-w-md mx-auto">
              <li className="flex items-start">
                <span className="text-green-500 mr-2 sm:mr-3 text-lg sm:text-xl flex-shrink-0">✓</span>
                <span className="text-sm sm:text-base">Детальный анализ вашей ситуации</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2 sm:mr-3 text-lg sm:text-xl flex-shrink-0">✓</span>
                <span className="text-sm sm:text-base">Оценка перспектив дела</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2 sm:mr-3 text-lg sm:text-xl flex-shrink-0">✓</span>
                <span className="text-sm sm:text-base">Конкретный план действий</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2 sm:mr-3 text-lg sm:text-xl flex-shrink-0">✓</span>
                <span className="text-sm sm:text-base">Ответы на все вопросы</span>
              </li>
            </ul>
            <a
              href="#contacts"
              className="inline-block bg-gold-500 text-white px-8 sm:px-12 py-3 sm:py-4 rounded-lg text-lg sm:text-xl font-bold hover:bg-gold-600 transition shadow-lg"
            >
              Записаться на консультацию
            </a>
          </div>
          <p className="text-sm sm:text-base text-primary-100">
            При заключении договора на ведение дела — стоимость консультации входит в гонорар
          </p>
        </div>
      </section>

      {/* Contacts */}
      <section id="contacts" className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-8 sm:mb-12">
            Контакты
          </h2>
          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Свяжитесь со мной</h3>
              <div className="space-y-4 sm:space-y-6">
                <a href="tel:+77012345678" className="flex items-center text-base sm:text-lg text-gray-700 hover:text-primary-600 transition">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-100 rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                    <span className="text-xl sm:text-2xl">📞</span>
                  </div>
                  <div>
                    <div className="font-semibold text-sm sm:text-base">Телефон</div>
                    <div className="text-sm sm:text-base">+7 (701) 234-56-78</div>
                  </div>
                </a>
                <a href="mailto:sharlez@sharlez.kz" className="flex items-center text-base sm:text-lg text-gray-700 hover:text-primary-600 transition">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-100 rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                    <span className="text-xl sm:text-2xl">✉️</span>
                  </div>
                  <div>
                    <div className="font-semibold text-sm sm:text-base">Email</div>
                    <div className="text-sm sm:text-base break-all">sharlez@sharlez.kz</div>
                  </div>
                </a>
                <a href="https://t.me/sharlez" target="_blank" rel="noopener noreferrer" className="flex items-center text-base sm:text-lg text-gray-700 hover:text-primary-600 transition">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-100 rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                    <span className="text-xl sm:text-2xl">✈️</span>
                  </div>
                  <div>
                    <div className="font-semibold text-sm sm:text-base">Telegram</div>
                    <div className="text-sm sm:text-base">@sharlez</div>
                  </div>
                </a>
                <a href="https://wa.me/77012345678" target="_blank" rel="noopener noreferrer" className="flex items-center text-base sm:text-lg text-gray-700 hover:text-primary-600 transition">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-100 rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                    <span className="text-xl sm:text-2xl">💬</span>
                  </div>
                  <div>
                    <div className="font-semibold text-sm sm:text-base">WhatsApp</div>
                    <div className="text-sm sm:text-base">+7 (701) 234-56-78</div>
                  </div>
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Режим работы</h3>
              <div className="bg-gray-50 rounded-xl p-4 sm:p-6 mb-4 sm:mb-6">
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex justify-between text-sm sm:text-base">
                    <span className="text-gray-700">Понедельник - Пятница:</span>
                    <span className="font-semibold text-gray-900">9:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between text-sm sm:text-base">
                    <span className="text-gray-700">Суббота:</span>
                    <span className="font-semibold text-gray-900">10:00 - 15:00</span>
                  </div>
                  <div className="flex justify-between text-sm sm:text-base">
                    <span className="text-gray-700">Воскресенье:</span>
                    <span className="font-semibold text-gray-900">Выходной</span>
                  </div>
                </div>
              </div>
              <div className="bg-primary-50 rounded-xl p-4 sm:p-6">
                <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">
                  <strong>Адрес офиса:</strong><br />
                  г. Алматы, пр. Абая 150/230<br />
                  БЦ "Алатау", офис 501
                </p>
                <p className="text-xs sm:text-sm text-gray-600">
                  Прием ведется по предварительной записи
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">SHARLEZ.KZ</h3>
              <p className="text-sm sm:text-base text-gray-400">
                Профессиональные юридические услуги в Казахстане
              </p>
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Быстрые ссылки</h4>
              <div className="space-y-2">
                <a href="#about" className="block text-sm sm:text-base text-gray-400 hover:text-white transition">О себе</a>
                <a href="#services" className="block text-sm sm:text-base text-gray-400 hover:text-white transition">Услуги</a>
                <a href="#blog" className="block text-sm sm:text-base text-gray-400 hover:text-white transition">Кейсы</a>
                <a href="#reviews" className="block text-sm sm:text-base text-gray-400 hover:text-white transition">Отзывы</a>
              </div>
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Контакты</h4>
              <div className="space-y-2 text-sm sm:text-base text-gray-400">
                <p>+7 (701) 234-56-78</p>
                <p className="break-all">sharlez@sharlez.kz</p>
                <p>г. Алматы, пр. Абая 150/230</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 sm:pt-8 text-center text-sm sm:text-base text-gray-400">
            <p>&copy; 2024 Sharlez.kz. Все права защищены.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
