import { i18n } from '@/app/i18n';
import CTAButton from '@/components/CTAButton';
import './styles.css';

export default function ConsultationCTA() {
  return (
    <section id="consultation" className="consultation-cta">
      <div className="consultation-cta__container">
        <h2 className="consultation-cta__title">
          {i18n.consultationCTA.title}
        </h2>
        <p className="consultation-cta__subtitle">
          {i18n.consultationCTA.subtitle}
        </p>
        <div className="consultation-cta__card">
          <div className="consultation-cta__icon">💼</div>
          <h3 className="consultation-cta__price">
            {i18n.consultationCTA.price}
          </h3>
          <ul className="consultation-cta__benefits">
            <li className="consultation-cta__benefit">
              <span className="consultation-cta__checkmark">✓</span>
              <span>{i18n.consultationCTA.benefits.analysis}</span>
            </li>
            <li className="consultation-cta__benefit">
              <span className="consultation-cta__checkmark">✓</span>
              <span>{i18n.consultationCTA.benefits.assessment}</span>
            </li>
            <li className="consultation-cta__benefit">
              <span className="consultation-cta__checkmark">✓</span>
              <span>{i18n.consultationCTA.benefits.plan}</span>
            </li>
            <li className="consultation-cta__benefit">
              <span className="consultation-cta__checkmark">✓</span>
              <span>{i18n.consultationCTA.benefits.answers}</span>
            </li>
          </ul>
          <CTAButton
            message={i18n.whatsapp.consultation}
            className="consultation-cta__button"
          >
            {i18n.consultationCTA.signUp}
          </CTAButton>
        </div>
        <p className="consultation-cta__note">
          {i18n.consultationCTA.note}
        </p>
      </div>
    </section>
  );
}
