import { blogArticles } from '@/app/data';
import { i18n } from '@/app/i18n';

export default function BlogSection() {
  return (
    <section id="blog" className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-3 sm:mb-4">
          {i18n.blog.title}
        </h2>
        <p className="text-center text-gray-600 mb-8 sm:mb-12 text-base sm:text-lg">
          {i18n.blog.subtitle}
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
                  {i18n.blog.readMore}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
