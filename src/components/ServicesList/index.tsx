import { services } from '@/app/data';
import { i18n } from '@/app/i18n';
import './styles.css';

export default function ServicesList() {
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
              <a href="#consultation" className="services-list__link">
                {i18n.servicesList.learnMore}
              </a>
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
    </section>
  );
}
