export default function ContactsSection() {
  return (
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
  );
}
