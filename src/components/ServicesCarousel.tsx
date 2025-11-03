'use client';

import { useState } from 'react';
import { services } from '@/app/data';
import { i18n } from '@/app/i18n';

export default function ServicesCarousel() {
  const [currentService, setCurrentService] = useState(0);

  const nextService = () => {
    setCurrentService((prev) => (prev + 1) % services.length);
  };

  const prevService = () => {
    setCurrentService((prev) => (prev - 1 + services.length) % services.length);
  };

  return (
    <section className="py-12 sm:py-16 bg-primary-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-white mb-8 sm:mb-12">
          {i18n.servicesCarousel.title}
        </h2>
        <div className="relative px-8 sm:px-12">
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-12 text-center">
            <div className="text-4xl sm:text-5xl lg:text-6xl mb-4 sm:mb-6">
              {services[currentService].icon}
            </div>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
              {services[currentService].title}
            </h3>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
              {services[currentService].description}
            </p>
          </div>
          <button
            onClick={prevService}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 sm:p-3 lg:p-4 shadow-lg hover:bg-gray-100 transition"
            aria-label={i18n.servicesCarousel.previousService}
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={nextService}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 sm:p-3 lg:p-4 shadow-lg hover:bg-gray-100 transition"
            aria-label={i18n.servicesCarousel.nextService}
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
        <div className="flex justify-center mt-6 sm:mt-8 gap-2">
          {services.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentService(index)}
              className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition ${
                index === currentService ? 'bg-white' : 'bg-white/40'
              }`}
              aria-label={`${i18n.servicesCarousel.goToService} ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
