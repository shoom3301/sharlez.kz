'use client';

import { useState } from 'react';
import { services } from '@/app/data';
import { i18n } from '@/app/i18n';
import Modal from '@/components/Modal';
import CTAButton from '@/components/CTAButton';
import './styles.css';

export default function ServicesList() {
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
            <CTAButton
              message={i18n.whatsapp.freeConsultation}
              className="services-list__button"
            >
              {i18n.servicesList.signUp}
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
              message={i18n.whatsapp.serviceModal(services[selectedService].title)}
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
