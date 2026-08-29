import React, { useState, useEffect } from 'react';
import { ShoppingBag, Volume2, VolumeX, Menu, X, Calendar, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAudioMood } from '../context/AudioContext';

export function Navbar({ onOpenReserve }) {
  const { totalItemCount, setIsCartOpen } = useCart();
  const { isPlaying, toggleSound } = useAudioMood();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Our Story', href: '#story' },
    { name: 'Menu', href: '#menu' },
    { name: 'Fresh Air', href: '#fresh-air' },
    { name: 'Atmosphere', href: '#experience' },
    { name: 'Brewing Craft', href: '#craft' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Find Us', href: '#location' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-aere-bg/85 backdrop-blur-md border-b border-aere-border/60 py-3.5 shadow-2xl shadow-black/40'
            : 'bg-transparent py-5 lg:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo & Wordmark */}
            <a href="#" className="group flex items-center gap-3 transition-transform duration-300">
              <div className="w-10 h-10 rounded-full border border-aere-caramel/40 bg-aere-surface/80 flex items-center justify-center text-aere-caramel group-hover:border-aere-caramel group-hover:scale-105 transition-all">
                <span className="font-serif-title font-bold text-lg tracking-wider">A</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif-title text-xl sm:text-2xl font-bold tracking-[0.2em] text-aere-cream group-hover:text-aere-caramel transition-colors">
                  AERÉ
                </span>
                <span className="text-[9px] tracking-[0.25em] text-aere-caramel font-mono uppercase -mt-0.5">
                  Coffee & Fresh Air
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-7">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="relative text-sm font-medium text-aere-cream/80 hover:text-aere-caramel tracking-wide transition-colors py-1 group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-aere-caramel transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* Action CTAs: Sound, Cart, Reservation, Mobile Hamburger */}
            <div className="flex items-center gap-3 sm:gap-4">
              {/* Ambient Soundscape Player Button */}
              <button
                onClick={toggleSound}
                title={isPlaying ? 'Mute Café Ambience' : 'Play Café Ambience (Rain & Warmth)'}
                className={`p-2.5 rounded-full border transition-all duration-300 flex items-center gap-2 text-xs font-mono ${
                  isPlaying
                    ? 'border-aere-caramel/60 bg-aere-caramel/15 text-aere-caramel shadow-lg shadow-aere-caramel/10'
                    : 'border-aere-border bg-aere-surface/60 text-aere-muted hover:text-aere-cream hover:border-aere-borderLight'
                }`}
              >
                {isPlaying ? (
                  <>
                    <Volume2 className="w-4 h-4 animate-pulse text-aere-caramel" />
                    <span className="hidden md:inline text-[11px]">Rain & Air</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-4 h-4" />
                    <span className="hidden md:inline text-[11px]">Sound Off</span>
                  </>
                )}
              </button>

              {/* Cart Drawer Trigger */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2.5 rounded-full border border-aere-border bg-aere-surface/80 hover:border-aere-caramel hover:text-aere-caramel text-aere-cream transition-all duration-300"
                aria-label="Open Order Cart"
              >
                <ShoppingBag className="w-4 h-4" />
                {totalItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-aere-terracotta text-white text-[10px] font-bold flex items-center justify-center animate-bounce shadow-md">
                    {totalItemCount}
                  </span>
                )}
              </button>

              {/* Reserve Table Button (Desktop) */}
              <a
                href="#reserve"
                onClick={(e) => {
                  if (onOpenReserve) {
                    e.preventDefault();
                    onOpenReserve();
                  }
                }}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider bg-gradient-to-r from-aere-caramel to-aere-terracotta text-aere-bg hover:brightness-110 shadow-lg shadow-aere-caramel/20 transition-all duration-300 hover:scale-[1.02]"
              >
                <Calendar className="w-3.5 h-3.5" />
                Reserve Table
              </a>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2.5 rounded-full border border-aere-border bg-aere-surface/80 text-aere-cream hover:border-aere-caramel transition-colors"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 lg:hidden bg-aere-bg/95 backdrop-blur-xl pt-24 px-6 flex flex-col justify-between pb-8 animate-fadeIn">
          <nav className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-serif-title text-2xl text-aere-cream hover:text-aere-caramel transition-colors border-b border-aere-border/40 pb-3 flex items-center justify-between"
              >
                <span>{link.name}</span>
                <Sparkles className="w-4 h-4 text-aere-caramel/40" />
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3 pt-6 border-t border-aere-border">
            <a
              href="#reserve"
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenReserve) onOpenReserve();
              }}
              className="w-full text-center py-3.5 rounded-xl bg-gradient-to-r from-aere-caramel to-aere-terracotta text-aere-bg font-bold tracking-wider uppercase text-sm shadow-xl"
            >
              Reserve a Table
            </a>
            <p className="text-center text-xs text-aere-muted font-mono pt-2">
              Model Town, New Delhi • Open Daily 8 AM – 10:30 PM
            </p>
          </div>
        </div>
      )}
    </>
  );
}

