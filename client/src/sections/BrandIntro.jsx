import React from 'react';
import { Leaf, Coffee, Wind, Heart, Sparkles } from 'lucide-react';

export function BrandIntro() {
  const pillars = [
    {
      icon: Coffee,
      title: "Single-Origin Terroir",
      desc: "100% shade-grown Arabicas from high altitude estates in Chikmagalur and Biligiriranga Hills, roasted in micro-batches.",
    },
    {
      icon: Leaf,
      title: "Botanical Living Haven",
      desc: "Over 120 living tropical plants purifying the indoor air and creating secluded private sunlit reading alcoves.",
    },
    {
      icon: Wind,
      title: "Fresh Morning Air",
      desc: "Architectural cross-ventilation designed to bring crisp breezes and calm morning sunlight into every corner.",
    },
    {
      icon: Sparkles,
      title: "Unhurried Living",
      desc: "A sanctuary crafted for lingering. Read a book, write code, or savor deep conversation over slow manual extractions.",
    },
  ];

  return (
    <section id="story" className="py-24 relative bg-aere-bg border-t border-aere-border/40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Eyebrow & Headline */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aere-surface border border-aere-border text-xs font-mono tracking-widest text-aere-caramel uppercase">
            <Sparkles className="w-3 h-3" /> Coffee • Nature • Community
          </div>

          <h2 className="font-serif-title text-3xl sm:text-5xl font-bold text-aere-cream">
            Your daily pause.
          </h2>

          <p className="text-base sm:text-lg text-aere-cream/80 leading-relaxed font-light">
            In a fast-moving world, AERÉ was born from a simple desire: to create a space where coffee doesn’t have to be rushed. Where every cup is an intentional ritual surrounded by fresh oxygen and morning calm.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-aere-card border border-aere-border hover:border-aere-caramel/50 transition-all duration-300 group hover:-translate-y-1 shadow-lg"
              >
                <div className="w-12 h-12 rounded-xl bg-aere-surface border border-aere-border flex items-center justify-center text-aere-caramel group-hover:bg-aere-caramel group-hover:text-aere-bg transition-colors duration-300 mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif-title text-lg font-bold text-aere-cream mb-2 group-hover:text-aere-caramel transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-xs text-aere-muted leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Editorial Banner Quote */}
        <div className="mt-16 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-aere-card via-aere-surface to-aere-card border border-aere-border relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center md:text-left max-w-xl">
            <span className="text-xs font-mono uppercase tracking-widest text-aere-caramel">
              Our Promise
            </span>
            <h3 className="font-serif-title text-2xl sm:text-3xl font-bold text-aere-cream">
              "We measure time in cups of coffee and slow breaths."
            </h3>
            <p className="text-xs text-aere-muted">
              Roasted locally in Delhi with 100% fair trade direct relationships with Indian coffee estates.
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="text-center p-4 rounded-xl bg-aere-bg/60 border border-aere-border">
              <span className="font-serif-title text-2xl font-bold text-aere-caramel block">1400m</span>
              <span className="text-[10px] font-mono text-aere-muted uppercase">Elevation</span>
            </div>
            <div className="text-center p-4 rounded-xl bg-aere-bg/60 border border-aere-border">
              <span className="font-serif-title text-2xl font-bold text-aere-caramel block">88.5</span>
              <span className="text-[10px] font-mono text-aere-muted uppercase">SCA Score</span>
            </div>
            <div className="text-center p-4 rounded-xl bg-aere-bg/60 border border-aere-border">
              <span className="font-serif-title text-2xl font-bold text-aere-caramel block">100%</span>
              <span className="text-[10px] font-mono text-aere-muted uppercase">Organic</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

