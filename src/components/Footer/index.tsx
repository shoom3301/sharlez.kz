import { i18n } from '@/app/i18n';
import './styles.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__grid">
          <div>
            <h3 className="footer__title">{i18n.footer.siteName}</h3>
            <p className="footer__description">
              {i18n.footer.description}
            </p>
          </div>
          <div>
            <h4 className="footer__section-title">{i18n.footer.quickLinks}</h4>
            <div className="footer__links">
              <a href="#about" className="footer__link">{i18n.nav.about}</a>
              <a href="#services" className="footer__link">{i18n.nav.services}</a>
              <a href="#blog" className="footer__link">{i18n.nav.cases}</a>
              <a href="#reviews" className="footer__link">{i18n.nav.reviews}</a>
            </div>
          </div>
          <div>
            <h4 className="footer__section-title">{i18n.footer.contactsTitle}</h4>
            <div className="footer__contacts">
              <p>{i18n.contactsSection.phoneNumber}</p>
              <p className="footer__email">{i18n.contactsSection.emailAddress}</p>
              <p className="footer__address">{i18n.contactsSection.address.split('\n')[0]}</p>
            </div>
          </div>
        </div>
        <div className="footer__copyright">
          <p>{i18n.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
