import React from 'react';
import { Wind, Leaf, Sun, Activity, Droplets, CheckCircle, Sparkles } from 'lucide-react';

export function FreshAirSection() {
  const airMetrics = [
    {
      icon: Activity,
      label: "Indoor Air Quality",
      val: "AQI 18",
      sub: "Pristine Mountain Purity",
      color: "text-emerald-400",
    },
    {
      icon: Leaf,
      label: "Living Plants",
      val: "140+",
      sub: "Monstera, Ficus & Ferns",
      color: "text-aere-sage",
    },
    {
      icon: Sun,
      label: "Natural Daylight",
      val: "92%",
      sub: "Greenhouse Glass Canopy",
      color: "text-aere-caramel",
    },
    {
      icon: Wind,
      label: "Air Exchange Rate",
      val: "8x / hr",
      sub: "Continuous Fresh Air Breeze",
      color: "text-sky-300",
    },
  ];

  return (
    <section id="fresh-air" className="py-24 relative bg-aere-bg border-t border-aere-border/60 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-aere-sage/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Image Collage / Botanical Greenhouse */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border border-aere-border shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop"
                alt="AERÉ Botanical Greenhouse Café Seating"
                className="w-full h-[450px] sm:h-[520px] object-cover hover:scale-105 transition-transform duration-700 brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-aere-bg via-transparent to-transparent" />

              {/* Floating Botanical Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-aere-card/90 backdrop-blur-md border border-aere-border/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-aere-sage/20 text-aere-sage">
                    <Leaf className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif-title text-sm font-bold text-aere-cream">
                      The Botanical Sanctuary
                    </h4>
                    <p className="text-[11px] font-mono text-aere-muted">
                      Oxygen-rich greenhouse architecture
                    </p>
                  </div>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 font-bold">
                  ● Fresh Air Verified
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Philosophy & Metrics */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aere-surface border border-aere-border text-xs font-mono text-aere-sage uppercase tracking-wider">
                <Wind className="w-3.5 h-3.5" /> Good Coffee. Better Air.
              </div>

              <h2 className="font-serif-title text-3xl sm:text-5xl font-bold text-aere-cream leading-tight">
                Coffee tastes better with a little <br />
                <span className="italic font-normal text-aere-sage">
                  fresh air.
                </span>
              </h2>

              <p className="text-base text-aere-cream/80 leading-relaxed font-light">
                Most modern cafés are boxed in air conditioning and noise. At AERÉ, we engineered our space around high-ceiling glass canopies, cross-breeze airflow, and over one hundred tropical oxygenating plants.
              </p>
              <p className="text-sm text-aere-muted leading-relaxed">
                Whether you come to finish a creative project, read your favorite book, or meet a close friend, the calm atmosphere and revitalizing air let you breathe easily and slow down.
              </p>
            </div>

            {/* Live Metrics Grid */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              {airMetrics.map((m, idx) => {
                const Icon = m.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-aere-card border border-aere-border space-y-1.5 shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-aere-muted font-mono">{m.label}</span>
                      <Icon className={`w-4 h-4 ${m.color}`} />
                    </div>
                    <div className={`font-serif-title text-2xl font-bold ${m.color}`}>
                      {m.val}
                    </div>
                    <div className="text-[11px] text-aere-muted">{m.sub}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

