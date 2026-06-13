import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Stats from '@/components/Stats';
import Technologies from '@/components/Technologies';
import ContactCTA from '@/components/ContactCTA';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Stats />
      <Technologies />
      <ContactCTA />
    </>
  );
}