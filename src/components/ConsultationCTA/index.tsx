'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import CTAButton from '@/components/CTAButton';
import './styles.css';

export default function ConsultationCTA() {
  const { t } = useLanguage();

  return (
    <section id="consultation" className="consultation-cta">
      <div className="consultation-cta__container">
        <h2 className="consultation-cta__title">
          {t.consultationCTA.title}
        </h2>
        <p className="consultation-cta__subtitle">
          {t.consultationCTA.subtitle}
        </p>
        <div className="consultation-cta__card">
          <div className="consultation-cta__icon">💼</div>
          <h3 className="consultation-cta__price">
            {t.consultationCTA.price}
          </h3>
          <ul className="consultation-cta__benefits">
            <li className="consultation-cta__benefit">
              <span className="consultation-cta__checkmark">✓</span>
              <span>{t.consultationCTA.benefits.analysis}</span>
            </li>
            <li className="consultation-cta__benefit">
              <span className="consultation-cta__checkmark">✓</span>
              <span>{t.consultationCTA.benefits.assessment}</span>
            </li>
            <li className="consultation-cta__benefit">
              <span className="consultation-cta__checkmark">✓</span>
              <span>{t.consultationCTA.benefits.plan}</span>
            </li>
            <li className="consultation-cta__benefit">
              <span className="consultation-cta__checkmark">✓</span>
              <span>{t.consultationCTA.benefits.answers}</span>
            </li>
          </ul>
          <CTAButton
            message={t.whatsapp.consultation}
            className="consultation-cta__button"
          >
            {t.consultationCTA.signUp}
          </CTAButton>
        </div>
        <p className="consultation-cta__note">
          {t.consultationCTA.note}
        </p>
      </div>
    </section>
  );
}
