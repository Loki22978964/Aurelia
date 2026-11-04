import { AboutSection } from '@/components/AboutSection';
import { BookingWizard } from '@/components/BookingWizard/BookingWizard';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection'
import { MastersSection } from '@/components/MastersSection';
import { ServicesSection } from '@/components/ServicesSection';
import { useState } from 'react';

export const HomePage = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);

  const handleOpenBooking = (serviceId?: string) => {
    setSelectedServiceId(serviceId);
    setIsBookingOpen(true);
  }

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
    setSelectedServiceId(undefined);
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white flex flex-col selection:bg-gold selection:text-black">
      <Header onOpenBookingModal={() => handleOpenBooking()}/>
      {isBookingOpen && (
        <BookingWizard
        isOpen
        initialServiceId={selectedServiceId}
        onClose={handleCloseBooking}
      />
      )}
        <HeroSection onOpenBookingModal={() => handleOpenBooking()} />
        <ServicesSection onSelectService={(service) => handleOpenBooking(service.id)}/>
        <MastersSection />
        <AboutSection />
        <Footer />
    </div>
  );
};