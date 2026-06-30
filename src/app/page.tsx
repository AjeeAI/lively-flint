import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Work from '@/components/Work';
import Contact from '@/components/Contact';
import ScrollToTop from '@/components/ScrollToTop';

export default function Home() {
  return (
    <main>
      <Hero />
      <About /> {/* You'll create this using a 2-column flex/grid */}
      <Services />
      <Work />  {/* You'll create this using CSS columns or Grid for the masonry layout */}
      <Contact />

      <ScrollToTop />
    </main>
  );
}