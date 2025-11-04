import { i18n } from '@/app/i18n';
import './styles.css';

export default function ContactsSection() {
  return (
    <section id="contacts" className="contacts-section">
      <div className="contacts-section__container">
        <h2 className="contacts-section__title">
          {i18n.contactsSection.title}
        </h2>
        <div className="contacts-section__grid">
          <div>
            <h3 className="contacts-section__subtitle">
              {i18n.contactsSection.contactMeTitle}
            </h3>
            <div className="contacts-section__methods">
              <a href={`tel:${i18n.contactsSection.phoneNumber}`} className="contacts-section__method">
                <div className="contacts-section__icon-wrapper">
                  <span className="contacts-section__icon">📞</span>
                </div>
                <div>
                  <div className="contacts-section__method-label">{i18n.contactsSection.phone}</div>
                  <div className="contacts-section__method-value">{i18n.contactsSection.phoneNumber}</div>
                </div>
              </a>
              <a href={`mailto:${i18n.contactsSection.emailAddress}`} className="contacts-section__method">
                <div className="contacts-section__icon-wrapper">
                  <span className="contacts-section__icon">✉️</span>
                </div>
                <div>
                  <div className="contacts-section__method-label">{i18n.contactsSection.email}</div>
                  <div className="contacts-section__method-value contacts-section__method-value--break">{i18n.contactsSection.emailAddress}</div>
                </div>
              </a>
              <a href={`https://t.me/${i18n.contactsSection.telegramHandle.replace('@', '')}`} target="_blank" rel="noopener noreferrer" className="contacts-section__method">
                <div className="contacts-section__icon-wrapper">
                  <span className="contacts-section__icon">✈️</span>
                </div>
                <div>
                  <div className="contacts-section__method-label">{i18n.contactsSection.telegram}</div>
                  <div className="contacts-section__method-value">{i18n.contactsSection.telegramHandle}</div>
                </div>
              </a>
              <a href={`https://wa.me/${i18n.contactsSection.phoneNumber.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="contacts-section__method">
                <div className="contacts-section__icon-wrapper">
                  <span className="contacts-section__icon">💬</span>
                </div>
                <div>
                  <div className="contacts-section__method-label">{i18n.contactsSection.whatsapp}</div>
                  <div className="contacts-section__method-value">{i18n.contactsSection.phoneNumber}</div>
                </div>
              </a>
            </div>
          </div>
          <div>
            <h3 className="contacts-section__subtitle">
              {i18n.contactsSection.workingHoursTitle}
            </h3>
            <div className="contacts-section__hours-card">
              <div className="contacts-section__hours">
                <div className="contacts-section__hour-row">
                  <span className="contacts-section__day">{i18n.contactsSection.workingHours.weekdays}</span>
                  <span className="contacts-section__time">{i18n.contactsSection.workingHours.weekdaysTime}</span>
                </div>
                <div className="contacts-section__hour-row">
                  <span className="contacts-section__day">{i18n.contactsSection.workingHours.saturday}</span>
                  <span className="contacts-section__time">{i18n.contactsSection.workingHours.saturdayTime}</span>
                </div>
                <div className="contacts-section__hour-row">
                  <span className="contacts-section__day">{i18n.contactsSection.workingHours.sunday}</span>
                  <span className="contacts-section__time">{i18n.contactsSection.workingHours.sundayTime}</span>
                </div>
              </div>
            </div>
            <div className="contacts-section__address-card">
              <p className="contacts-section__address">
                <strong>{i18n.contactsSection.officeAddress}</strong><br />
                {i18n.contactsSection.address}
              </p>
              <p className="contacts-section__appointment-note">
                {i18n.contactsSection.appointmentNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
