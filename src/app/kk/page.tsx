import type { Metadata } from "next";
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ServicesList from '@/components/ServicesList';
import BlogSection from '@/components/BlogSection';
import ReviewsSection from '@/components/ReviewsSection';
import ConsultationCTA from '@/components/ConsultationCTA';
import ContactsSection from '@/components/ContactsSection';
import Footer from '@/components/Footer';
import '../page.css';

export const metadata: Metadata = {
  title: "Шарлез Ринат | Алматыдағы адвокат | Қылмыстық және азаматтық құқық",
  description: "15 жылдық тәжірибесі бар кәсіби адвокат. Қылмыстық, азаматтық, отбасылық және корпоративтік құқық. 200+ жеңілген іс. Консультация 30,000 ₸",
};

export default function KazakhHome() {
  return (
    <div className="page">
      <Navigation />
      <HeroSection />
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
