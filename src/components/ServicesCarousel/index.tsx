'use client';

import { useState } from 'react';
import { services } from '@/app/data';
import { i18n } from '@/app/i18n';
import './styles.css';

export default function ServicesCarousel() {
  const [currentService, setCurrentService] = useState(0);

  const nextService = () => {
    setCurrentService((prev) => (prev + 1) % services.length);
  };

  const prevService = () => {
    setCurrentService((prev) => (prev - 1 + services.length) % services.length);
  };

  return (
    <section className="services-carousel">
      <div className="services-carousel__container">
        <h2 className="services-carousel__title">
          {i18n.servicesCarousel.title}
        </h2>
        <div className="services-carousel__wrapper">
          <div className="services-carousel__card">
            <div className="services-carousel__icon">
              {services[currentService].icon}
            </div>
            <h3 className="services-carousel__service-title">
              {services[currentService].title}
            </h3>
            <p className="services-carousel__description">
              {services[currentService].description}
            </p>
          </div>
          <button
            onClick={prevService}
            className="services-carousel__button services-carousel__button--prev"
            aria-label={i18n.servicesCarousel.previousService}
          >
            <svg className="services-carousel__button-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={nextService}
            className="services-carousel__button services-carousel__button--next"
            aria-label={i18n.servicesCarousel.nextService}
          >
            <svg className="services-carousel__button-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
        <div className="services-carousel__indicators">
          {services.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentService(index)}
              className={`services-carousel__indicator ${
                index === currentService ? 'services-carousel__indicator--active' : ''
              }`}
              aria-label={`${i18n.servicesCarousel.goToService} ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
