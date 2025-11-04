'use client';

import { useState, useEffect } from 'react';
import { services } from '@/app/data';
import { i18n } from '@/app/i18n';
import './styles.css';

export default function ServicesList() {
  const [selectedService, setSelectedService] = useState<number | null>(null);

  const openModal = (index: number) => {
    setSelectedService(index);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedService(null);
    document.body.style.overflow = 'unset';
  };

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedService !== null) {
        closeModal();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [selectedService]);

  return (
    <section id="services" className="services-list">
      <div className="services-list__container">
        <h2 className="services-list__title">
          {i18n.servicesList.title}
        </h2>
        <div className="services-list__grid">
          {services.map((service, index) => (
            <div key={index} className="services-list__card">
              <div className="services-list__icon">{service.icon}</div>
              <h3 className="services-list__card-title">{service.title}</h3>
              <p className="services-list__description">{service.description}</p>
              <button
                onClick={() => openModal(index)}
                className="services-list__link"
              >
                {i18n.servicesList.learnMore}
              </button>
            </div>
          ))}
          <div className="services-list__card services-list__card--special">
            <div className="services-list__icon">📞</div>
            <h3 className="services-list__card-title">{i18n.servicesList.profConsultation}</h3>
            <p className="services-list__description">
              {i18n.servicesList.profConsultationDesc}
            </p>
            <a href="#consultation" className="services-list__button">
              {i18n.servicesList.signUp}
            </a>
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedService !== null && (
        <div className="services-list__modal-overlay" onClick={closeModal}>
          <div className="services-list__modal" onClick={(e) => e.stopPropagation()}>
            <button className="services-list__modal-close" onClick={closeModal} aria-label="Закрыть">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="services-list__modal-icon">{services[selectedService].icon}</div>
            <h3 className="services-list__modal-title">{services[selectedService].title}</h3>
            <div className="services-list__modal-content">
              {services[selectedService].fullDescription.split('\n').map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
            <a href="#consultation" className="services-list__modal-button" onClick={closeModal}>
              Записаться на консультацию
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
