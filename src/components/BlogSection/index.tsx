import { blogArticles } from '@/app/data';
import { i18n } from '@/app/i18n';
import './styles.css';

export default function BlogSection() {
  return (
    <section id="blog" className="blog-section">
      <div className="blog-section__container">
        <h2 className="blog-section__title">
          {i18n.blog.title}
        </h2>
        <p className="blog-section__subtitle">
          {i18n.blog.subtitle}
        </p>
        <div className="blog-section__grid">
          {blogArticles.map((article, index) => (
            <div key={index} className="blog-section__card">
              <div className="blog-section__image">
                ⚖️
              </div>
              <div className="blog-section__content">
                <div className="blog-section__date">{article.date}</div>
                <h3 className="blog-section__article-title">{article.title}</h3>
                <p className="blog-section__excerpt">{article.excerpt}</p>
                <button className="blog-section__read-more">
                  {i18n.blog.readMore}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
