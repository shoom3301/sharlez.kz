import { i18n } from '@/app/i18n';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">{i18n.footer.siteName}</h3>
            <p className="text-sm sm:text-base text-gray-400">
              {i18n.footer.description}
            </p>
          </div>
          <div>
            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">{i18n.footer.quickLinks}</h4>
            <div className="space-y-2">
              <a href="#about" className="block text-sm sm:text-base text-gray-400 hover:text-white transition">{i18n.nav.about}</a>
              <a href="#services" className="block text-sm sm:text-base text-gray-400 hover:text-white transition">{i18n.nav.services}</a>
              <a href="#blog" className="block text-sm sm:text-base text-gray-400 hover:text-white transition">{i18n.nav.cases}</a>
              <a href="#reviews" className="block text-sm sm:text-base text-gray-400 hover:text-white transition">{i18n.nav.reviews}</a>
            </div>
          </div>
          <div>
            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">{i18n.footer.contactsTitle}</h4>
            <div className="space-y-2 text-sm sm:text-base text-gray-400">
              <p>{i18n.contactsSection.phoneNumber}</p>
              <p className="break-all">{i18n.contactsSection.emailAddress}</p>
              <p className="whitespace-pre-line">{i18n.contactsSection.address.split('\n')[0]}</p>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 sm:pt-8 text-center text-sm sm:text-base text-gray-400">
          <p>{i18n.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
