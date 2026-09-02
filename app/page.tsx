import { ScrollMotion } from '@/components/site/scroll-motion';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { AboutSection } from '@/components/site/sections/about-section';
import { ApproachSection } from '@/components/site/sections/approach-section';
import { BookingSection } from '@/components/site/sections/booking-section';
import { ExperienceSection } from '@/components/site/sections/experience-section';
import { HeroSection } from '@/components/site/sections/hero-section';
import { ProcessSection } from '@/components/site/sections/process-section';
import { ServicesSection } from '@/components/site/sections/services-section';

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip bg-background text-foreground">
      <ScrollMotion />
      <SiteHeader />
      <HeroSection />
      <ApproachSection />
      <ServicesSection />
      <ProcessSection />
      <AboutSection />
      <ExperienceSection />
      <BookingSection />
      <SiteFooter />
    </main>
  );
}
