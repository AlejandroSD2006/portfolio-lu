import { useI18n } from './lib/i18n';
import { useMotion } from './lib/motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Brands } from './components/Brands';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { Videos } from './components/Videos';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const { t } = useI18n();
  useMotion();
  return (
    <>
      <a href="#about" className="sr-only-focusable btn btn-primary fixed left-3 top-3 z-[60]">{t('meta.skip')}</a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Brands />
        <Services />
        <Gallery />
        <Videos />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
