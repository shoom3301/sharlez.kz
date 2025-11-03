import { i18n } from '@/app/i18n';

export default function ConsultationCTA() {
  return (
    <section id="consultation" className="py-12 sm:py-16 bg-gradient-to-br from-primary-700 to-primary-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6">
          {i18n.consultationCTA.title}
        </h2>
        <p className="text-base sm:text-lg lg:text-xl text-primary-100 mb-6 sm:mb-8">
          {i18n.consultationCTA.subtitle}
        </p>
        <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 mb-6 sm:mb-8">
          <div className="text-4xl sm:text-5xl lg:text-6xl mb-3 sm:mb-4">💼</div>
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
            {i18n.consultationCTA.price}
          </h3>
          <ul className="text-left text-gray-700 space-y-2 sm:space-y-3 mb-6 sm:mb-8 max-w-md mx-auto">
            <li className="flex items-start">
              <span className="text-green-500 mr-2 sm:mr-3 text-lg sm:text-xl flex-shrink-0">✓</span>
              <span className="text-sm sm:text-base">{i18n.consultationCTA.benefits.analysis}</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2 sm:mr-3 text-lg sm:text-xl flex-shrink-0">✓</span>
              <span className="text-sm sm:text-base">{i18n.consultationCTA.benefits.assessment}</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2 sm:mr-3 text-lg sm:text-xl flex-shrink-0">✓</span>
              <span className="text-sm sm:text-base">{i18n.consultationCTA.benefits.plan}</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2 sm:mr-3 text-lg sm:text-xl flex-shrink-0">✓</span>
              <span className="text-sm sm:text-base">{i18n.consultationCTA.benefits.answers}</span>
            </li>
          </ul>
          <a
            href="#contacts"
            className="inline-block bg-gold-500 text-white px-8 sm:px-12 py-3 sm:py-4 rounded-lg text-lg sm:text-xl font-bold hover:bg-gold-600 transition shadow-lg"
          >
            {i18n.consultationCTA.signUp}
          </a>
        </div>
        <p className="text-sm sm:text-base text-primary-100">
          {i18n.consultationCTA.note}
        </p>
      </div>
    </section>
  );
}
