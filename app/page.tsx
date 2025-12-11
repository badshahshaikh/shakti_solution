import Hero from '@/components/Hero';
import About from '@/components/About';
import ParallaxSection from '@/components/ParallaxSection';
import Services from '@/components/Services';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <main>
        <Hero />
        <About />
        {/* <ParallaxSection /> */}
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
