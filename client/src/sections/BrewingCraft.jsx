import React, { useState } from 'react';
import { Droplets, Clock, Flame, Sparkles, Scale, Thermometer } from 'lucide-react';

export function BrewingCraft() {
  const [selectedMethod, setSelectedMethod] = useState(0);

  const methods = [
    {
      id: 'v60',
      name: 'Hario V60 Pour Over',
      tagline: 'Spiral Agitation • Crystalline Floral Clarity',
      time: '3:30 min',
      temp: '92°C',
      ratio: '1:16 (18g : 288g)',
      grind: 'Medium-Fine Sea Salt',
      desc: 'Extracted with a spiral pour using Japanese borosilicate glass cone. Produces sparkling clarity, high brightness, and reveals subtle floral jasmine and stone fruit aromatics.',
      flavorHighlights: ['High Clarity', 'Jasmine Floral', 'Delicate Acidity', 'Peach Sweetness'],
      image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=1000&auto=format&fit=crop",
    },
    {
      id: 'kyoto',
      name: '24-Hour Kyoto Slow Drip',
      tagline: 'Drop-by-Drop Gravity Extraction',
      time: '24 Hours',
      temp: '4°C Ice Water',
      ratio: '1:10 (60g : 600g)',
      grind: 'Medium Coarse',
      desc: 'Slow gravity water towers delivering one cold drop every 3 seconds over dark roasted single origin beans. Zero astringency, dense velvet body, and rich notes of black currant wine.',
      flavorHighlights: ['Zero Acidity', 'Port Wine Body', 'Dark Chocolate', 'Naturally Sweet'],
      image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=1000&auto=format&fit=crop",
    },
    {
      id: 'syphon',
      name: 'Syphon Vacuum Pot',
      tagline: 'Thermal Vapor Pressure & Clean Vacuum Filter',
      time: '2:15 min',
      temp: '94°C',
      ratio: '1:15 (20g : 300g)',
      grind: 'Medium Sand',
      desc: 'An 1830s theatrical extraction method combining full immersion with vacuum filtration through clean cloth. Produces the most aromatic, tea-like cup with complex sweet top notes.',
      flavorHighlights: ['Clean Cup', 'Aromatic Explosion', 'Bergamot Notes', 'Silk Finish'],
      image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1000&auto=format&fit=crop",
    },
    {
      id: 'aeropress',
      name: 'Aeropress Immersion & Pressure',
      tagline: 'Rapid Extraction • Rich Cocoa Punch',
      time: '1:45 min',
      temp: '88°C',
      ratio: '1:12 (17g : 200g)',
      grind: 'Fine Table Salt',
      desc: 'Gentle air pressure through micro-filtration eliminates sediment while extracting deep caramelized sweetness and round body in under two minutes.',
      flavorHighlights: ['Dense Body', 'Caramelized Sugar', 'Low Bitterness', 'Malty Finish'],
      image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?q=80&w=1000&auto=format&fit=crop",
    },
  ];

  const current = methods[selectedMethod];

  return (
    <section id="craft" className="py-24 relative bg-aere-surface/30 border-t border-aere-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aere-card border border-aere-border text-xs font-mono text-aere-caramel uppercase">
            <Droplets className="w-3.5 h-3.5" /> Slow Craftsmanship
          </div>
          <h2 className="font-serif-title text-3xl sm:text-5xl font-bold text-aere-cream">
            The Art of Extraction
          </h2>
          <p className="text-sm text-aere-cream/70 leading-relaxed font-light">
            Every brew method tells a different chapter of the coffee bean's terroir.
          </p>
        </div>

        {/* Method Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-12">
          {methods.map((method, idx) => (
            <button
              key={method.id}
              onClick={() => setSelectedMethod(idx)}
              className={`p-4 rounded-2xl border text-left transition-all ${
                selectedMethod === idx
                  ? 'bg-aere-card border-aere-caramel text-aere-cream shadow-xl scale-[1.02]'
                  : 'bg-aere-card/50 border-aere-border text-aere-muted hover:border-aere-borderLight hover:text-aere-cream'
              }`}
            >
              <span className="text-[10px] font-mono text-aere-caramel block mb-1 uppercase tracking-wider">
                Method 0{idx + 1}
              </span>
              <h4 className="font-serif-title text-base font-bold truncate">{method.name}</h4>
              <p className="text-[11px] font-mono text-aere-muted mt-1">{method.time}</p>
            </button>
          ))}
        </div>

        {/* Active Brewing Showcase Card */}
        <div className="bg-aere-card border border-aere-border rounded-3xl overflow-hidden p-6 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Image */}
            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden h-72 sm:h-96">
              <img
                src={current.image}
                alt={current.name}
                className="w-full h-full object-cover brightness-90 hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-xs font-mono text-aere-cream/90 flex justify-between items-center">
                <span>Method: {current.name}</span>
                <span className="text-aere-caramel font-bold">{current.time}</span>
              </div>
            </div>

            {/* Right Brewing Parameters */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-aere-caramel">
                  Extraction Science
                </span>
                <h3 className="font-serif-title text-2xl sm:text-4xl font-bold text-aere-cream mt-1">
                  {current.name}
                </h3>
                <p className="text-xs sm:text-sm font-mono text-aere-muted mt-1">{current.tagline}</p>
              </div>

              <p className="text-sm text-aere-cream/80 leading-relaxed font-light">
                {current.desc}
              </p>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-aere-surface border border-aere-border">
                  <div className="flex items-center gap-1.5 text-aere-muted text-xs font-mono mb-1">
                    <Clock className="w-3.5 h-3.5 text-aere-caramel" /> Time
                  </div>
                  <span className="font-mono text-sm font-bold text-aere-cream">{current.time}</span>
                </div>

                <div className="p-3 rounded-xl bg-aere-surface border border-aere-border">
                  <div className="flex items-center gap-1.5 text-aere-muted text-xs font-mono mb-1">
                    <Thermometer className="w-3.5 h-3.5 text-aere-terracotta" /> Water Temp
                  </div>
                  <span className="font-mono text-sm font-bold text-aere-cream">{current.temp}</span>
                </div>

                <div className="p-3 rounded-xl bg-aere-surface border border-aere-border">
                  <div className="flex items-center gap-1.5 text-aere-muted text-xs font-mono mb-1">
                    <Scale className="w-3.5 h-3.5 text-aere-sage" /> Brew Ratio
                  </div>
                  <span className="font-mono text-xs font-bold text-aere-cream">{current.ratio}</span>
                </div>

                <div className="p-3 rounded-xl bg-aere-surface border border-aere-border">
                  <div className="flex items-center gap-1.5 text-aere-muted text-xs font-mono mb-1">
                    <Droplets className="w-3.5 h-3.5 text-sky-400" /> Grind Size
                  </div>
                  <span className="font-mono text-xs font-bold text-aere-cream">{current.grind}</span>
                </div>
              </div>

              {/* Flavor Profile Tags */}
              <div className="space-y-2 pt-2 border-t border-aere-border">
                <span className="text-xs font-mono text-aere-muted">Cup Character:</span>
                <div className="flex flex-wrap gap-2">
                  {current.flavorHighlights.map((flavor, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full bg-aere-surface border border-aere-border text-xs font-mono text-aere-caramel"
                    >
                      ✦ {flavor}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

