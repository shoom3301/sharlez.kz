'use client';

import { reviews } from '@/app/data';
import { useLanguage } from '@/contexts/LanguageContext';
import './styles.css';

const MAX_LENGTH = 220;
const getTrimmedText = (text: string) => {
    if (text.length <= MAX_LENGTH) {
        return text;
    }
    return text.slice(0, MAX_LENGTH) + '...';
};

export default function ReviewsSection() {
  const { t } = useLanguage();

  return (
    <section id="reviews" className="reviews-section">
      <div className="reviews-section__container">
        <h2 className="reviews-section__title">
          {t.reviews.title}
        </h2>
        <p className="reviews-section__subtitle">
          {t.reviews.subtitle}
        </p>
        <div className="reviews-section__grid">
          {reviews.map((review, index) => (
            <div key={index} className="reviews-section__card">
              <div className="reviews-section__header">
                <div className="reviews-section__avatar">
                  {review.name.charAt(0)}
                </div>
                <div className="reviews-section__user-info">
                  <h4 className="reviews-section__name">{review.name}</h4>
                  <div className="reviews-section__rating">
                    {'★'.repeat(review.rating)}
                  </div>
                </div>
              </div>
              <p className="reviews-section__text">
                {getTrimmedText(review.text)}
              </p>
              <div className="reviews-section__footer">
                <div className="reviews-section__date">{review.date}</div>
                {review.link && (
                  <a
                    href={review.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="reviews-section__link"
                  >
                      <span>{t.reviews.readMore}</span>
                    <img src="/2gis.png" alt="2GIS" className="reviews-section__link-logo" />
                  </a>
                )}
              </div>
            </div>
          ))}
          <a href="https://2gis.kz/almaty/firm/70000001034734854/tab/reviews"
               target="_blank"
               rel="noopener noreferrer"
               className="reviews-section__card reviews-section__card--special">
            <div className="reviews-section__special-icon">⭐</div>
            <h3 className="reviews-section__special-title">{t.reviews.allReviewsCardTitle}</h3>
            <p className="reviews-section__special-description">
              <span>{t.reviews.allReviewsCardDescription}</span>
              <span className="reviews-section__special-button">
                  <img src="/2gis.png" alt="2GIS" className="reviews-section__2gis-logo" />
              </span>
            </p>
          </a>
        </div>
      </div>
    </section>
  );
}
