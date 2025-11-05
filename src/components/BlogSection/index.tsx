'use client';

import { useState } from 'react';
import { getBlogArticles } from '@/app/data';
import { useLanguage } from '@/contexts/LanguageContext';
import Modal from '@/components/Modal';
import CTAButton from '@/components/CTAButton';
import './styles.css';

export default function BlogSection() {
  const { t, language } = useLanguage();
  const blogArticles = getBlogArticles(language);
  const [selectedArticle, setSelectedArticle] = useState<number | null>(null);

  const openModal = (index: number) => {
    setSelectedArticle(index);
  };

  const closeModal = () => {
    setSelectedArticle(null);
  };

  return (
    <section id="blog" className="blog-section">
      <div className="blog-section__container">
        <h2 className="blog-section__title">
          {t.blog.title}
        </h2>
        <p className="blog-section__subtitle">
          {t.blog.subtitle}
        </p>
        <div className="blog-section__grid">
          {blogArticles.map((article, index) => (
            <div key={index} className="blog-section__card">
              <div className="blog-section__image">
                <img src={article.image} alt={article.title} />
              </div>
              <div className="blog-section__content">
                <div className="blog-section__date">{article.date}</div>
                <h3 className="blog-section__article-title">{article.title}</h3>
                <p className="blog-section__excerpt">{article.excerpt}</p>
                <button onClick={() => openModal(index)} className="blog-section__read-more">
                  {t.blog.readMore}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <Modal isOpen={selectedArticle !== null} onClose={closeModal}>
        {selectedArticle !== null && (
          <div className="blog-section__modal-body">
            <div className="blog-section__modal-icon">
              <img src={blogArticles[selectedArticle].image} alt={blogArticles[selectedArticle].title} />
            </div>
            <div className="blog-section__modal-date">{blogArticles[selectedArticle].date}</div>
            <h3 className="blog-section__modal-title">{blogArticles[selectedArticle].title}</h3>
            <div className="blog-section__modal-content">
              {blogArticles[selectedArticle].fullContent.split('\n').map((line, i) => {
                if (line.startsWith('**') && line.endsWith('**')) {
                  return <h4 key={i} className="blog-section__modal-heading">{line.slice(2, -2)}</h4>;
                }
                return <p key={i}>{line}</p>;
              })}
            </div>
            <CTAButton
              message={t.whatsapp.blogModal(blogArticles[selectedArticle].title)}
              className="blog-section__modal-button"
            >
              Записаться на консультацию
            </CTAButton>
          </div>
        )}
      </Modal>
    </section>
  );
}
