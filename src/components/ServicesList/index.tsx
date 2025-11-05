'use client';

import { useState } from 'react';
import { getServices } from '@/app/data';
import { useLanguage } from '@/contexts/LanguageContext';
import Modal from '@/components/Modal';
import CTAButton from '@/components/CTAButton';
import './styles.css';

export default function ServicesList() {
  const { t, language } = useLanguage();
  const services = getServices(language);
  const [selectedService, setSelectedService] = useState<number | null>(null);

  const openModal = (index: number) => {
    setSelectedService(index);
  };

  const closeModal = () => {
    setSelectedService(null);
  };

  return (
    <section id="services" className="services-list">
      <div className="services-list__container">
        <h2 className="services-list__title">
          {t.servicesList.title}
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
                {t.servicesList.learnMore}
              </button>
            </div>
          ))}
          <div className="services-list__card services-list__card--special">
            <div className="services-list__icon">📞</div>
            <h3 className="services-list__card-title">{t.servicesList.profConsultation}</h3>
            <p className="services-list__description">
              {t.servicesList.profConsultationDesc}
            </p>
            <CTAButton
              message={t.whatsapp.freeConsultation}
              className="services-list__button"
            >
              {t.servicesList.signUp}
            </CTAButton>
          </div>
        </div>
      </div>

      {/* Modal */}
      <Modal isOpen={selectedService !== null} onClose={closeModal}>
        {selectedService !== null && (
          <div className="services-list__modal-body">
            <div className="services-list__modal-icon">{services[selectedService].icon}</div>
            <h3 className="services-list__modal-title">{services[selectedService].title}</h3>
            <div className="services-list__modal-content">
              {services[selectedService].fullDescription.split('\n').map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
            <CTAButton
              message={t.whatsapp.serviceModal(services[selectedService].title)}
              className="services-list__modal-button"
            >
              Записаться на консультацию
            </CTAButton>
          </div>
        )}
      </Modal>
    </section>
  );
}
