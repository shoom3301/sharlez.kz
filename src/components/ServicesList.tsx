import { services } from '@/app/data';
import { i18n } from '@/app/i18n';

export default function ServicesList() {
  return (
    <section id="services" className="py-12 sm:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-8 sm:mb-12">
          {i18n.servicesList.title}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 sm:p-8 hover:shadow-xl transition">
              <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">{service.icon}</div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">{service.title}</h3>
              <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">{service.description}</p>
              <a href="#consultation" className="text-primary-600 font-semibold hover:text-primary-700 transition text-sm sm:text-base">
                {i18n.servicesList.learnMore}
              </a>
            </div>
          ))}
          <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-xl shadow-lg p-6 sm:p-8 text-white hover:shadow-xl transition">
            <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">📞</div>
            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">{i18n.servicesList.freeConsultation}</h3>
            <p className="text-sm sm:text-base mb-4 sm:mb-6">
              {i18n.servicesList.freeConsultationDesc}
            </p>
            <a href="#consultation" className="inline-block bg-white text-primary-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition text-sm sm:text-base">
              {i18n.servicesList.signUp}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
