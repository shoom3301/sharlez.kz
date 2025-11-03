import { i18n } from '@/app/i18n';

export default function AboutSection() {
  return (
    <section id="about" className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">{i18n.about.title}</h2>
            <p className="text-base sm:text-lg text-gray-700 mb-3 sm:mb-4">
              {i18n.about.paragraph1}
            </p>
            <p className="text-base sm:text-lg text-gray-700 mb-3 sm:mb-4">
              {i18n.about.paragraph2}
            </p>
            <p className="text-base sm:text-lg text-gray-700 mb-6">
              {i18n.about.paragraph3}
            </p>
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
              {i18n.about.educationTitle}
            </h3>
            <div className="space-y-4 sm:space-y-6">
              <div className="border-l-4 border-primary-600 pl-4 sm:pl-6">
                <h4 className="text-lg sm:text-xl font-semibold text-gray-900">
                  {i18n.about.education.university}
                </h4>
                <p className="text-sm sm:text-base text-gray-600">
                  {i18n.about.education.universityDesc}
                </p>
                <p className="text-xs sm:text-sm text-gray-500">{i18n.about.education.universityYears}</p>
              </div>
              <div className="border-l-4 border-primary-600 pl-4 sm:pl-6">
                <h4 className="text-lg sm:text-xl font-semibold text-gray-900">{i18n.about.education.license}</h4>
                <p className="text-sm sm:text-base text-gray-600">{i18n.about.education.licenseDesc}</p>
                <p className="text-xs sm:text-sm text-gray-500">{i18n.about.education.licenseSince}</p>
              </div>
              <div className="border-l-4 border-primary-600 pl-4 sm:pl-6">
                <h4 className="text-lg sm:text-xl font-semibold text-gray-900">{i18n.about.education.advanced}</h4>
                <p className="text-sm sm:text-base text-gray-600">
                  {i18n.about.education.advancedDesc}
                </p>
                <p className="text-xs sm:text-sm text-gray-500">{i18n.about.education.advancedYear}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 text-center">
          <div className="bg-primary-50 rounded-xl p-4 sm:p-6">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-700 mb-1 sm:mb-2">
              {i18n.about.stats.experienceYears}
            </div>
            <div className="text-sm sm:text-base text-gray-600">{i18n.about.stats.experienceLabel}</div>
          </div>
          <div className="bg-primary-50 rounded-xl p-4 sm:p-6">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-700 mb-1 sm:mb-2">
              {i18n.about.stats.clients}
            </div>
            <div className="text-sm sm:text-base text-gray-600">{i18n.about.stats.clientsLabel}</div>
          </div>
          <div className="bg-primary-50 rounded-xl p-4 sm:p-6">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-700 mb-1 sm:mb-2">
              {i18n.about.stats.wonCases}
            </div>
            <div className="text-sm sm:text-base text-gray-600">{i18n.about.stats.wonCasesLabel}</div>
          </div>
          <div className="bg-primary-50 rounded-xl p-4 sm:p-6">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-700 mb-1 sm:mb-2">
              {i18n.about.stats.successRate}
            </div>
            <div className="text-sm sm:text-base text-gray-600">{i18n.about.stats.successRateLabel}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
