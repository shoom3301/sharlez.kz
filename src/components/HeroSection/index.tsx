'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import CTAButton from '@/components/CTAButton';
import './styles.css';

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="hero-section">
      <div className="hero-section__container">
        <div className="hero-section__grid">
          <div className="hero-section__image-wrapper">
            <div className="hero-section__image-container">
              <div className="hero-section__image-gradient">
                <img src="main-photo.png" alt={t.hero.photoAlt} />
              </div>
            </div>
          </div>
          <div className="hero-section__content">
            <h1 className="hero-section__title">
              {t.hero.name}
            </h1>
            <p className="hero-section__subtitle">
              {t.hero.subtitle}
            </p>
            <p className="hero-section__description">
              {t.hero.experience}
            </p>
            <div className="hero-section__buttons">
              <CTAButton
                message={t.whatsapp.hero}
                className="hero-section__button hero-section__button--primary"
              >
                {t.hero.getConsultation}
              </CTAButton>
              <a
                href="#contacts"
                className="hero-section__button hero-section__button--secondary"
              >
                {t.hero.contacts}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
