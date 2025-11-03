export default function HeroSection() {
  return (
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
                <img src="main-photo.png" alt="Шарлез Ринат" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
