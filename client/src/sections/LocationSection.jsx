import React from 'react';
import { MapPin, Clock, Phone, Mail, Navigation, Car, Train, Sparkles } from 'lucide-react';

export function LocationSection({ onOpenReserve }) {
  return (
    <section id="location" className="py-24 relative bg-aere-surface/40 border-t border-aere-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aere-card border border-aere-border text-xs font-mono text-aere-caramel uppercase">
            <MapPin className="w-3.5 h-3.5" /> Physical Sanctuary
          </div>
          <h2 className="font-serif-title text-3xl sm:text-5xl font-bold text-aere-cream">
            Find the Café
          </h2>
          <p className="text-sm text-aere-cream/70 leading-relaxed font-light">
            Tucked beneath the tree-lined avenues of Model Town, designed as an oasis away from the city bustle.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Address, Hours, Amenities (5 cols) */}
          <div className="lg:col-span-5 bg-aere-card border border-aere-border rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-8 shadow-2xl">
            <div className="space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-aere-caramel block mb-1">
                  Location & Contact
                </span>
                <h3 className="font-serif-title text-2xl font-bold text-aere-cream">
                  AERÉ — Coffee & Fresh Air
                </h3>
                <p className="text-sm text-aere-muted mt-2 leading-relaxed">
                  Plot 14, Main Avenue, Phase II, Model Town,<br />
                  New Delhi, Delhi 110009, India
                </p>
              </div>

              {/* Operating Hours Box */}
              <div className="p-4 rounded-2xl bg-aere-surface border border-aere-border space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-aere-caramel">
                  <Clock className="w-4 h-4" /> Operating Hours
                </div>
                <div className="flex justify-between text-xs pt-1 border-t border-aere-border/60">
                  <span className="text-aere-cream font-medium">Monday – Sunday</span>
                  <span className="font-mono text-emerald-400 font-bold">8:00 AM – 10:30 PM</span>
                </div>
                <p className="text-[11px] text-aere-muted pt-0.5">
                  ✦ Breakfast & Fresh Croissants served from 8:00 AM
                </p>
              </div>

              {/* Contact Phone & Email */}
              <div className="space-y-2 text-xs font-mono">
                <div className="flex items-center gap-3 text-aere-cream/80">
                  <Phone className="w-4 h-4 text-aere-caramel" />
                  <a href="tel:+919811054321" className="hover:text-aere-caramel transition-colors">
                    +91 98110 54321
                  </a>
                </div>
                <div className="flex items-center gap-3 text-aere-cream/80">
                  <Mail className="w-4 h-4 text-aere-caramel" />
                  <a href="mailto:hello@aerecoffee.in" className="hover:text-aere-caramel transition-colors">
                    hello@aerecoffee.in
                  </a>
                </div>
              </div>

              {/* Transportation / Access Notes */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-aere-surface border border-aere-border text-xs">
                  <Train className="w-4 h-4 text-aere-sage mb-1.5" />
                  <div className="font-bold text-aere-cream">Metro Station</div>
                  <div className="text-[11px] text-aere-muted mt-0.5">Model Town (Yellow Line, Gate 2) • 400m walk</div>
                </div>

                <div className="p-3 rounded-xl bg-aere-surface border border-aere-border text-xs">
                  <Car className="w-4 h-4 text-aere-terracotta mb-1.5" />
                  <div className="font-bold text-aere-cream">Valet Parking</div>
                  <div className="text-[11px] text-aere-muted mt-0.5">Complimentary valet available on site</div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-3 pt-4 border-t border-aere-border">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-aere-caramel to-aere-terracotta text-aere-bg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-lg"
              >
                <Navigation className="w-3.5 h-3.5" /> Directions
              </a>
              <button
                onClick={onOpenReserve}
                className="flex-1 py-3 px-4 rounded-xl bg-aere-surface hover:bg-aere-border text-aere-cream text-xs font-bold uppercase tracking-wider transition-colors border border-aere-border"
              >
                Book Table
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Map Graphic (7 cols) */}
          <div className="lg:col-span-7 relative bg-aere-card border border-aere-border rounded-3xl overflow-hidden shadow-2xl min-h-[420px] flex flex-col justify-between">
            {/* Map Imagery Simulation */}
            <div className="absolute inset-0 bg-[#161210]">
              {/* Map stylized background graphic */}
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#D4A373_1px,transparent_1px)] [background-size:20px_20px]" />

              {/* Stylized geometric roads */}
              <svg className="w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
                <path d="M0,150 Q300,120 800,280" stroke="#D4A373" strokeWidth="4" fill="none" />
                <path d="M400,0 Q380,250 420,600" stroke="#FAF6EE" strokeWidth="3" fill="none" />
                <path d="M200,450 Q500,400 900,350" stroke="#C86D51" strokeWidth="2" fill="none" />
                <circle cx="410" cy="240" r="80" fill="rgba(125, 148, 113, 0.15)" />
              </svg>
            </div>

            {/* Interactive Pin Card overlay */}
            <div className="relative z-10 m-auto p-6 rounded-2xl bg-aere-surface/95 backdrop-blur-md border border-aere-caramel/40 shadow-2xl text-center max-w-xs animate-pulse-subtle">
              <div className="w-12 h-12 rounded-full bg-aere-caramel text-aere-bg mx-auto flex items-center justify-center shadow-lg shadow-aere-caramel/30 mb-3">
                <MapPin className="w-6 h-6" />
              </div>
              <h4 className="font-serif-title text-lg font-bold text-aere-cream">
                AERÉ Café & Garden
              </h4>
              <p className="text-xs text-aere-muted mt-1">
                Model Town, Phase II, New Delhi
              </p>
              <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 text-[10px] font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                Open Now • Welcoming Guests
              </div>
            </div>

            {/* Bottom bar overlay */}
            <div className="relative z-10 p-4 bg-aere-card/90 backdrop-blur-md border-t border-aere-border flex justify-between items-center text-xs font-mono text-aere-muted">
              <span>GPS: 28.7158° N, 77.1910° E</span>
              <span className="text-aere-caramel">Botanical Greenhouse Location</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

