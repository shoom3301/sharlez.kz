import { i18n } from '@/app/i18n';

export default function ContactsSection() {
  return (
    <section id="contacts" className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-8 sm:mb-12">
          {i18n.contactsSection.title}
        </h2>
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
              {i18n.contactsSection.contactMeTitle}
            </h3>
            <div className="space-y-4 sm:space-y-6">
              <a href={`tel:${i18n.contactsSection.phoneNumber}`} className="flex items-center text-base sm:text-lg text-gray-700 hover:text-primary-600 transition">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-100 rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                  <span className="text-xl sm:text-2xl">📞</span>
                </div>
                <div>
                  <div className="font-semibold text-sm sm:text-base">{i18n.contactsSection.phone}</div>
                  <div className="text-sm sm:text-base">{i18n.contactsSection.phoneNumber}</div>
                </div>
              </a>
              <a href={`mailto:${i18n.contactsSection.emailAddress}`} className="flex items-center text-base sm:text-lg text-gray-700 hover:text-primary-600 transition">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-100 rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                  <span className="text-xl sm:text-2xl">✉️</span>
                </div>
                <div>
                  <div className="font-semibold text-sm sm:text-base">{i18n.contactsSection.email}</div>
                  <div className="text-sm sm:text-base break-all">{i18n.contactsSection.emailAddress}</div>
                </div>
              </a>
              <a href={`https://t.me/${i18n.contactsSection.telegramHandle.replace('@', '')}`} target="_blank" rel="noopener noreferrer" className="flex items-center text-base sm:text-lg text-gray-700 hover:text-primary-600 transition">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-100 rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                  <span className="text-xl sm:text-2xl">✈️</span>
                </div>
                <div>
                  <div className="font-semibold text-sm sm:text-base">{i18n.contactsSection.telegram}</div>
                  <div className="text-sm sm:text-base">{i18n.contactsSection.telegramHandle}</div>
                </div>
              </a>
              <a href={`https://wa.me/${i18n.contactsSection.phoneNumber.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex items-center text-base sm:text-lg text-gray-700 hover:text-primary-600 transition">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-100 rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                  <span className="text-xl sm:text-2xl">💬</span>
                </div>
                <div>
                  <div className="font-semibold text-sm sm:text-base">{i18n.contactsSection.whatsapp}</div>
                  <div className="text-sm sm:text-base">{i18n.contactsSection.phoneNumber}</div>
                </div>
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
              {i18n.contactsSection.workingHoursTitle}
            </h3>
            <div className="bg-gray-50 rounded-xl p-4 sm:p-6 mb-4 sm:mb-6">
              <div className="space-y-2 sm:space-y-3">
                <div className="flex justify-between text-sm sm:text-base">
                  <span className="text-gray-700">{i18n.contactsSection.workingHours.weekdays}</span>
                  <span className="font-semibold text-gray-900">{i18n.contactsSection.workingHours.weekdaysTime}</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base">
                  <span className="text-gray-700">{i18n.contactsSection.workingHours.saturday}</span>
                  <span className="font-semibold text-gray-900">{i18n.contactsSection.workingHours.saturdayTime}</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base">
                  <span className="text-gray-700">{i18n.contactsSection.workingHours.sunday}</span>
                  <span className="font-semibold text-gray-900">{i18n.contactsSection.workingHours.sundayTime}</span>
                </div>
              </div>
            </div>
            <div className="bg-primary-50 rounded-xl p-4 sm:p-6">
              <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4 whitespace-pre-line">
                <strong>{i18n.contactsSection.officeAddress}</strong><br />
                {i18n.contactsSection.address}
              </p>
              <p className="text-xs sm:text-sm text-gray-600">
                {i18n.contactsSection.appointmentNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
