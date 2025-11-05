'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import './styles.css';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__grid">
          <div>
            <h3 className="footer__title">{t.footer.siteName}</h3>
            <p className="footer__description">
              {t.footer.description}
            </p>
          </div>
          <div>
            <h4 className="footer__section-title">{t.footer.quickLinks}</h4>
            <div className="footer__links">
              <a href="#about" className="footer__link">{t.nav.about}</a>
              <a href="#services" className="footer__link">{t.nav.services}</a>
              <a href="#blog" className="footer__link">{t.nav.cases}</a>
              <a href="#reviews" className="footer__link">{t.nav.reviews}</a>
            </div>
          </div>
          <div>
            <h4 className="footer__section-title">{t.footer.contactsTitle}</h4>
            <div className="footer__contacts">
              <p>{t.contactsSection.phoneNumber}</p>
              <p className="footer__email">{t.contactsSection.emailAddress}</p>
              <p className="footer__address">{t.contactsSection.address.split('\n')[0]}</p>
            </div>
          </div>
        </div>
        <div className="footer__copyright">
          <p>{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
