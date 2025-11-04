import { i18n } from '@/app/i18n';
import CTAButton from '@/components/CTAButton';
import './styles.css';

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-section__container">
        <div className="hero-section__grid">
          <div className="hero-section__image-wrapper">
            <div className="hero-section__image-container">
              <div className="hero-section__image-gradient">
                <img src="main-photo.png" alt={i18n.hero.photoAlt} />
              </div>
            </div>
          </div>
          <div className="hero-section__content">
            <h1 className="hero-section__title">
              {i18n.hero.name}
            </h1>
            <p className="hero-section__subtitle">
              {i18n.hero.subtitle}
            </p>
            <p className="hero-section__description">
              {i18n.hero.experience}
            </p>
            <div className="hero-section__buttons">
              <CTAButton
                message={i18n.whatsapp.hero}
                className="hero-section__button hero-section__button--primary"
              >
                {i18n.hero.getConsultation}
              </CTAButton>
              <a
                href="#contacts"
                className="hero-section__button hero-section__button--secondary"
              >
                {i18n.hero.contacts}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
