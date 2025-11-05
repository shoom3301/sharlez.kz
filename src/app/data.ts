import { services as servicesRu, blogArticles as blogArticlesRu, reviews } from './data-ru';
import { services as servicesKz, blogArticles as blogArticlesKz } from './data-kz';
import type { Language } from './i18n';

export type Service = typeof servicesRu[0];
export type BlogArticle = typeof blogArticlesRu[0];
export type Review = typeof reviews[0];

export const dataByLanguage = {
  ru: {
    services: servicesRu,
    blogArticles: blogArticlesRu,
    reviews,
  },
  kk: {
    services: servicesKz,
    blogArticles: blogArticlesKz,
    reviews, // Reviews are kept in Russian as they are real customer testimonials
  },
};

export function getServices(language: Language): Service[] {
  return dataByLanguage[language].services;
}

export function getBlogArticles(language: Language): BlogArticle[] {
  return dataByLanguage[language].blogArticles;
}

export function getReviews(): Review[] {
  return reviews;
}

// Default exports for backward compatibility
export const services = servicesRu;
export const blogArticles = blogArticlesRu;
export { reviews };
