'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import './styles.css';

export default function ContactsSection() {
  const { t } = useLanguage();

  return (
    <section id="contacts" className="contacts-section">
      <div className="contacts-section__container">
        <h2 className="contacts-section__title">
          {t.contactsSection.title}
        </h2>
        <div className="contacts-section__grid">
          <div>
            <h3 className="contacts-section__subtitle">
              {t.contactsSection.contactMeTitle}
            </h3>
            <div className="contacts-section__methods">
              <a href={`tel:${t.contactsSection.phoneNumber}`} className="contacts-section__method">
                <div className="contacts-section__icon-wrapper">
                  <span className="contacts-section__icon">📞</span>
                </div>
                <div>
                  <div className="contacts-section__method-label">{t.contactsSection.phone}</div>
                  <div className="contacts-section__method-value">{t.contactsSection.phoneNumber}</div>
                </div>
              </a>
              <a href={`mailto:${t.contactsSection.emailAddress}`} className="contacts-section__method">
                <div className="contacts-section__icon-wrapper">
                  <span className="contacts-section__icon">✉️</span>
                </div>
                <div>
                  <div className="contacts-section__method-label">{t.contactsSection.email}</div>
                  <div className="contacts-section__method-value contacts-section__method-value--break">{t.contactsSection.emailAddress}</div>
                </div>
              </a>
              <a href={`https://t.me/${t.contactsSection.telegramHandle.replace('@', '')}`} target="_blank" rel="noopener noreferrer" className="contacts-section__method">
                <div className="contacts-section__icon-wrapper">
                  <span className="contacts-section__icon">✈️</span>
                </div>
                <div>
                  <div className="contacts-section__method-label">{t.contactsSection.telegram}</div>
                  <div className="contacts-section__method-value">{t.contactsSection.telegramHandle}</div>
                </div>
              </a>
              <a href={`https://wa.me/${t.contactsSection.phoneNumber.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="contacts-section__method">
                <div className="contacts-section__icon-wrapper">
                  <span className="contacts-section__icon">💬</span>
                </div>
                <div>
                  <div className="contacts-section__method-label">{t.contactsSection.whatsapp}</div>
                  <div className="contacts-section__method-value">{t.contactsSection.phoneNumber}</div>
                </div>
              </a>
            </div>
          </div>
          <div>
            <h3 className="contacts-section__subtitle">
              {t.contactsSection.workingHoursTitle}
            </h3>
            <div className="contacts-section__hours-card">
              <div className="contacts-section__hours">
                <div className="contacts-section__hour-row">
                  <span className="contacts-section__day">{t.contactsSection.workingHours.weekdays}</span>
                  <span className="contacts-section__time">{t.contactsSection.workingHours.weekdaysTime}</span>
                </div>
                <div className="contacts-section__hour-row">
                  <span className="contacts-section__day">{t.contactsSection.workingHours.saturday}</span>
                  <span className="contacts-section__time">{t.contactsSection.workingHours.saturdayTime}</span>
                </div>
                <div className="contacts-section__hour-row">
                  <span className="contacts-section__day">{t.contactsSection.workingHours.sunday}</span>
                  <span className="contacts-section__time">{t.contactsSection.workingHours.sundayTime}</span>
                </div>
              </div>
            </div>
            <div className="contacts-section__address-card">
              <p className="contacts-section__address">
                <strong>{t.contactsSection.officeAddress}</strong><br />
                {t.contactsSection.address}
              </p>
              <p className="contacts-section__appointment-note">
                {t.contactsSection.appointmentNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
