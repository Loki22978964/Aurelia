import { AboutSection } from '@/components/AboutSection';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection'
import { MastersSection } from '@/components/MastersSection';
import { ServicesSection } from '@/components/ServicesSection';

export const HomePage = () => {
  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white flex flex-col selection:bg-gold selection:text-black">
      <Header />
        <HeroSection />
        <ServicesSection />
        <MastersSection />
        <AboutSection />
        <Footer />
    </div>
  );
};