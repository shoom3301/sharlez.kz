import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import ServicesCarousel from '@/components/ServicesCarousel';
import AboutSection from '@/components/AboutSection';
import ServicesList from '@/components/ServicesList';
import BlogSection from '@/components/BlogSection';
import ReviewsSection from '@/components/ReviewsSection';
import ConsultationCTA from '@/components/ConsultationCTA';
import ContactsSection from '@/components/ContactsSection';
import Footer from '@/components/Footer';
import './page.css';

export default function Home() {
  return (
    <div className="page">
      <Navigation />
      <HeroSection />
      <ServicesCarousel />
      <AboutSection />
      <ServicesList />
      <BlogSection />
      <ReviewsSection />
      <ConsultationCTA />
      <ContactsSection />
      <Footer />
    </div>
  );
}
