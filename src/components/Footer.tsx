export default function Footer() {
  return (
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
  );
}
