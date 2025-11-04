import { i18n } from '@/app/i18n';
import './styles.css';

export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="about-section__container">
        <div className="about-section__grid">
          <div>
            <h2 className="about-section__title">{i18n.about.title}</h2>
            <p className="about-section__paragraph">
              {i18n.about.paragraph1}
            </p>
            <p className="about-section__paragraph">
              {i18n.about.paragraph2}
            </p>
            <p className="about-section__paragraph about-section__paragraph--last">
              {i18n.about.paragraph3}
            </p>
          </div>
          <div>
            <h3 className="about-section__subtitle">
              {i18n.about.educationTitle}
            </h3>
            <div className="about-section__education">
              <div className="about-section__education-item">
                <h4 className="about-section__education-title">
                  {i18n.about.education.university}
                </h4>
                <p className="about-section__education-desc">
                  {i18n.about.education.universityDesc}
                </p>
                <p className="about-section__education-years">{i18n.about.education.universityYears}</p>
              </div>
              <div className="about-section__education-item">
                <h4 className="about-section__education-title">{i18n.about.education.license}</h4>
                <p className="about-section__education-desc">{i18n.about.education.licenseDesc}</p>
                <p className="about-section__education-years">{i18n.about.education.licenseSince}</p>
              </div>
              <div className="about-section__education-item">
                <h4 className="about-section__education-title">{i18n.about.education.advanced}</h4>
                <p className="about-section__education-desc">
                  {i18n.about.education.advancedDesc}
                </p>
                <p className="about-section__education-years">{i18n.about.education.advancedYear}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="about-section__stats">
          <div className="about-section__stat-card">
            <div className="about-section__stat-value">
              {i18n.about.stats.experienceYears}
            </div>
            <div className="about-section__stat-label">{i18n.about.stats.experienceLabel}</div>
          </div>
          <div className="about-section__stat-card">
            <div className="about-section__stat-value">
              {i18n.about.stats.clients}
            </div>
            <div className="about-section__stat-label">{i18n.about.stats.clientsLabel}</div>
          </div>
          <div className="about-section__stat-card">
            <div className="about-section__stat-value">
              {i18n.about.stats.wonCases}
            </div>
            <div className="about-section__stat-label">{i18n.about.stats.wonCasesLabel}</div>
          </div>
          <div className="about-section__stat-card">
            <div className="about-section__stat-value">
              {i18n.about.stats.successRate}
            </div>
            <div className="about-section__stat-label">{i18n.about.stats.successRateLabel}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
