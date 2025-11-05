'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import './styles.css';

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="about-section">
      <div className="about-section__container">
        <div className="about-section__grid">
          <div>
            <h2 className="about-section__title">{t.about.title}</h2>
            <p className="about-section__paragraph">
              {t.about.paragraph1}
            </p>
            <p className="about-section__paragraph">
              {t.about.paragraph2}
            </p>
            <p className="about-section__paragraph about-section__paragraph--last">
              {t.about.paragraph3}
            </p>
          </div>
          <div>
            <h3 className="about-section__subtitle">
              {t.about.educationTitle}
            </h3>
            <div className="about-section__education">
              <div className="about-section__education-item">
                <h4 className="about-section__education-title">
                  {t.about.education.university}
                </h4>
                <p className="about-section__education-desc">
                  {t.about.education.universityDesc}
                </p>
                <p className="about-section__education-years">{t.about.education.universityYears}</p>
              </div>
              <div className="about-section__education-item">
                <h4 className="about-section__education-title">{t.about.education.license}</h4>
                <p className="about-section__education-desc">{t.about.education.licenseDesc}</p>
                <p className="about-section__education-years">{t.about.education.licenseSince}</p>
              </div>
              <div className="about-section__education-item">
                <h4 className="about-section__education-title">{t.about.education.advanced}</h4>
                <p className="about-section__education-desc">
                  {t.about.education.advancedDesc}
                </p>
                <p className="about-section__education-years">{t.about.education.advancedYear}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="about-section__stats">
          <div className="about-section__stat-card">
            <div className="about-section__stat-value">
              {t.about.stats.experienceYears}
            </div>
            <div className="about-section__stat-label">{t.about.stats.experienceLabel}</div>
          </div>
          <div className="about-section__stat-card">
            <div className="about-section__stat-value">
              {t.about.stats.clients}
            </div>
            <div className="about-section__stat-label">{t.about.stats.clientsLabel}</div>
          </div>
          <div className="about-section__stat-card">
            <div className="about-section__stat-value">
              {t.about.stats.wonCases}
            </div>
            <div className="about-section__stat-label">{t.about.stats.wonCasesLabel}</div>
          </div>
          <div className="about-section__stat-card">
            <div className="about-section__stat-value">
              {t.about.stats.successRate}
            </div>
            <div className="about-section__stat-label">{t.about.stats.successRateLabel}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
