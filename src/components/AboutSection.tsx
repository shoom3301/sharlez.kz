export default function AboutSection() {
  return (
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
  );
}
