import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { ThemeProvider } from './context/ThemeContext';
import { AudioProvider } from './context/AudioContext';
import { CartProvider } from './context/CartContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ProductModal } from './components/ProductModal';
import { LoadingScreen } from './components/LoadingScreen';
import { CustomCursor } from './components/CustomCursor';
import { HeroSection } from './sections/HeroSection';
import { BrandIntro } from './sections/BrandIntro';
import { SignatureDrinks } from './sections/SignatureDrinks';
import { FreshAirSection } from './sections/FreshAirSection';
import { MenuSection } from './sections/MenuSection';
import { AtmosphereSection } from './sections/AtmosphereSection';
import { BrewingCraft } from './sections/BrewingCraft';
import { StorySection } from './sections/StorySection';
import { ReservationSection } from './sections/ReservationSection';
import { GallerySection } from './sections/GallerySection';
import { LocationSection } from './sections/LocationSection';

export function AppContent() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const reserveRef = useRef(null);

  // Initialize Lenis smooth scroll safely
  useEffect(() => {
    let lenisInstance = null;
    let rafId = null;

    try {
      if (typeof window !== 'undefined') {
        lenisInstance = new Lenis({
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: 'vertical',
          smoothWheel: true,
          wheelMultiplier: 0.9,
        });

        function raf(time) {
          if (lenisInstance) {
            lenisInstance.raf(time);
            rafId = requestAnimationFrame(raf);
          }
        }
        rafId = requestAnimationFrame(raf);
      }
    } catch (e) {
      console.warn('Smooth scroll fallback mode:', e);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (lenisInstance) {
        try {
          lenisInstance.destroy();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const scrollToReserve = () => {
    const el = document.getElementById('reserve');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-aere-bg text-aere-cream selection:bg-aere-caramel selection:text-aere-bg font-sans">
      {/* Subtle Noise Texture Overlay */}
      <div className="noise-overlay" />

      {/* Luxury Custom Cursor (Disabled on mobile/touch) */}
      <CustomCursor />

      {/* Loading Screen */}
      {!isLoaded && <LoadingScreen onLoaded={() => setIsLoaded(true)} />}

      {/* Top Navbar */}
      <Navbar onOpenReserve={scrollToReserve} />

      {/* Main Page Flow */}
      <main>
        <HeroSection onOpenReserve={scrollToReserve} />
        <BrandIntro />
        <SignatureDrinks onSelectProduct={(p) => setSelectedProduct(p)} />
        <FreshAirSection />
        <MenuSection onSelectProduct={(p) => setSelectedProduct(p)} />
        <AtmosphereSection />
        <BrewingCraft />
        <StorySection />
        <ReservationSection sectionRef={reserveRef} />
        <GallerySection />
        <LocationSection onOpenReserve={scrollToReserve} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Slide-out Order Cart Drawer */}
      <CartDrawer />

      {/* Product Customization Modal */}
      <ProductModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AudioProvider>
          <CartProvider>
            <AppContent />
          </CartProvider>
        </AudioProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
