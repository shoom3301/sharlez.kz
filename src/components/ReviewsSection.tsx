import { reviews } from '@/app/data';
import { i18n } from '@/app/i18n';

export default function ReviewsSection() {
  return (
    <section id="reviews" className="py-12 sm:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-3 sm:mb-4">
          {i18n.reviews.title}
        </h2>
        <p className="text-center text-gray-600 mb-8 sm:mb-12 text-base sm:text-lg">
          {i18n.reviews.subtitle}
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
  );
}
