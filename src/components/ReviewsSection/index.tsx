import { reviews } from '@/app/data';
import { i18n } from '@/app/i18n';
import './styles.css';

export default function ReviewsSection() {
  return (
    <section id="reviews" className="reviews-section">
      <div className="reviews-section__container">
        <h2 className="reviews-section__title">
          {i18n.reviews.title}
        </h2>
        <p className="reviews-section__subtitle">
          {i18n.reviews.subtitle}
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
              <p className="reviews-section__text">{review.text}</p>
              <div className="reviews-section__date">{review.date}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
