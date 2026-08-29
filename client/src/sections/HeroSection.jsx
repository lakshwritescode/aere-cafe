import React from 'react';
import { ArrowDown, Calendar, Sparkles, MapPin, Clock, Sun, Sunset, Moon, Wind } from 'lucide-react';
import { CoffeeCanvas } from '../three/CoffeeCanvas';
import { useThemeMood, lightingPresets } from '../context/ThemeContext';

export function HeroSection({ onOpenReserve }) {
  const { atmosphere, setAtmosphere, steamEnabled, setSteamEnabled } = useThemeMood();

  return (
    <section className="relative min-h-screen pt-28 lg:pt-24 pb-16 flex items-center justify-center overflow-hidden bg-radial-gradient">
      {/* Background ambient lighting blur spots */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-aere-caramel/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-aere-terracotta/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/3 w-80 h-80 bg-aere-sage/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Editorial Headline & Actions (7 cols on lg) */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 z-10 text-center lg:text-left">
            {/* Live Café Status & Location Pill */}
            <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-aere-card/80 border border-aere-border text-xs font-mono text-aere-cream/90 shadow-sm">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Open Today • 8:00 AM – 10:30 PM</span>
              <span className="text-aere-border">|</span>
              <span className="flex items-center gap-1 text-aere-caramel">
                <MapPin className="w-3 h-3" /> Model Town, Delhi
              </span>
            </div>

            {/* Main Editorial Headline */}
            <div className="space-y-3">
              <h1 className="font-serif-title text-4xl sm:text-6xl xl:text-7xl font-bold text-aere-cream tracking-tight leading-[1.1]">
                Brewed for <br />
                <span className="italic font-normal bg-gradient-to-r from-aere-caramel via-aere-linen to-aere-terracotta bg-clip-text text-transparent">
                  slow mornings.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-aere-cream/80 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
                A botanical sanctuary where specialty Indian single-origin roasts meet clean morning air, sunlit greenery, and unhurried conversation.
              </p>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#menu"
                className="px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-aere-caramel to-aere-terracotta text-aere-bg hover:brightness-110 shadow-xl shadow-aere-caramel/20 hover:scale-[1.02] transition-all"
              >
                Explore the Menu
              </a>
              <a
                href="#reserve"
                onClick={(e) => {
                  if (onOpenReserve) {
                    e.preventDefault();
                    onOpenReserve();
                  }
                }}
                className="px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest bg-aere-surface border border-aere-border hover:border-aere-caramel text-aere-cream hover:text-aere-caramel shadow-lg hover:scale-[1.02] transition-all flex items-center gap-2"
              >
                <Calendar className="w-3.5 h-3.5" />
                Reserve a Table
              </a>
            </div>

            {/* Atmosphere Mood Selector (Morning / Golden / Dusk) */}
            <div className="pt-4 border-t border-aere-border/60 max-w-md mx-auto lg:mx-0">
              <div className="flex items-center justify-between text-xs font-mono text-aere-muted mb-2.5">
                <span className="flex items-center gap-1.5 text-aere-caramel">
                  <Sparkles className="w-3.5 h-3.5" /> 3D Atmosphere Lighting
                </span>
                <button
                  onClick={() => setSteamEnabled(!steamEnabled)}
                  className="hover:text-aere-cream text-[11px] underline underline-offset-4"
                >
                  Steam: {steamEnabled ? 'ON' : 'OFF'}
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'morning', label: 'Morning Sun', icon: Sun, time: '8:00 AM' },
                  { id: 'golden', label: 'Golden Hour', icon: Sunset, time: '4:30 PM' },
                  { id: 'evening', label: 'Velvet Dusk', icon: Moon, time: '8:00 PM' },
                ].map((mood) => {
                  const Icon = mood.icon;
                  const isActive = atmosphere === mood.id;
                  return (
                    <button
                      key={mood.id}
                      onClick={() => setAtmosphere(mood.id)}
                      className={`py-2 px-2.5 rounded-xl border text-left flex flex-col gap-1 transition-all ${
                        isActive
                          ? 'border-aere-caramel bg-aere-caramel/15 text-aere-caramel shadow-md'
                          : 'border-aere-border/80 bg-aere-card/60 text-aere-muted hover:border-aere-border hover:text-aere-cream'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <Icon className="w-3.5 h-3.5" />
                        <span className="text-[10px] font-mono opacity-70">{mood.time}</span>
                      </div>
                      <span className="text-xs font-medium truncate">{mood.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: 3D Coffee Scene (5 cols on lg) */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            {/* Decorative background circle */}
            <div className="absolute w-72 sm:w-96 h-72 sm:h-96 rounded-full border border-aere-border/40 -z-10 animate-spin-slow" />
            <div className="absolute w-60 sm:w-80 h-60 sm:h-80 rounded-full border border-dashed border-aere-caramel/20 -z-10" />

            {/* 3D Canvas Box */}
            <div className="w-full h-[400px] sm:h-[480px] lg:h-[540px]">
              <CoffeeCanvas />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#story"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-aere-muted hover:text-aere-caramel transition-colors flex flex-col items-center gap-1 group"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase text-aere-muted group-hover:text-aere-caramel">
          Scroll Down
        </span>
        <ArrowDown className="w-3.5 h-3.5 animate-bounce text-aere-caramel" />
      </a>
    </section>
  );
}

