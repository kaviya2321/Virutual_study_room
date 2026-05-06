import HeroSection from '../components/landing/HeroSection';
import FeaturesSection from '../components/landing/FeaturesSection';
import TestimonialsSection from '../components/landing/TestimonialsSection';
import StatsSection from '../components/landing/StatsSection';
import Footer from '../components/landing/Footer';

export default function LandingPage() {
  return (
    <div className="bg-dark-900">
      <HeroSection />
      <FeaturesSection />
      <TestimonialsSection />
      <StatsSection />
      <Footer />
    </div>
  );
}
