import { Suspense, lazy, useEffect, useState } from 'react';
import Header from './sections/Header';
import Hero from './sections/Hero';
import Work from './sections/Work';
import About from './sections/About';
import Experience from './sections/Experience';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

// Loaded on demand so neither blocks the first paint.
const CityBackground = lazy(() => import('./ui/CityBackground'));
const Terminal = lazy(() => import('./ui/Terminal'));

// The 3D scene is decoration: skip it on small screens, reduced motion, and data saver.
const canAnimate = () =>
  window.matchMedia('(min-width: 900px) and (prefers-reduced-motion: no-preference)').matches &&
  !navigator.connection?.saveData;

export default function App() {
  const [showCity, setShowCity] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    setShowCity(canAnimate());
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="backdrop" aria-hidden="true" />
      {showCity && (
        <Suspense fallback={null}>
          <CityBackground />
        </Suspense>
      )}
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <About />
        <Experience />
        <Contact />
      </main>
      <Footer onOpenTerminal={() => setTerminalOpen(true)} />
      {terminalOpen && (
        <Suspense fallback={null}>
          <Terminal onClose={() => setTerminalOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
