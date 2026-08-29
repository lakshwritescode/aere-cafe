import React, { useState } from 'react';
import { Leaf, Sun, Wind, Laptop, BookOpen, Music, Sparkles } from 'lucide-react';

export function AtmosphereSection() {
  const [activeCard, setActiveCard] = useState(0);

  const spaces = [
    {
      icon: Leaf,
      title: "Botanical Greenhouse Seating",
      subtitle: "Surrounded by 140+ Oxygenating Plants",
      desc: "Sunken stone planters, creeping vines, and lush monstera leaves create natural acoustic insulation and private green alcoves.",
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1000&auto=format&fit=crop",
      badge: "Pure Oxygen",
    },
    {
      icon: Sun,
      title: "Natural Sunlit Skylights",
      subtitle: "Soft Morning Radiance",
      desc: "Vaulted architectural glass canopies let in filtered morning sunlight, perfect for morning rituals and slow pour-over extractions.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1000&auto=format&fit=crop",
      badge: "Golden Light",
    },
    {
      icon: Laptop,
      title: "Work-Friendly Oak Alcoves",
      subtitle: "Deep Focus & High-Speed Fiber",
      desc: "Solid Indian oak work tables equipped with discrete universal power sockets, ergonomic seating, and high-speed Wi-Fi.",
      image: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=1000&auto=format&fit=crop",
      badge: "Work Sanctuary",
    },
    {
      icon: BookOpen,
      title: "Quiet Reading & Study Lounge",
      subtitle: "Curated Art & Architecture Library",
      desc: "A designated low-noise sanctuary with comfortable armchairs, warm reading lamps, and borrowable journals.",
      image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1000&auto=format&fit=crop",
      badge: "Slow Moments",
    },
    {
      icon: Music,
      title: "Curated Acoustic Vinyl & Ambience",
      subtitle: "Gentle Jazz, Bossa & Rain",
      desc: "Warm analogue sound engineered through vintage wooden speakers at a gentle conversational volume.",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop",
      badge: "Analogue Warmth",
    },
    {
      icon: Wind,
      title: "Open-Air Garden Terrace",
      subtitle: "Outdoor Morning Breeze",
      desc: "Shaded outdoor seating under olive and terracotta canopies, catching the crisp early Delhi morning air.",
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1000&auto=format&fit=crop",
      badge: "Open Air",
    },
  ];

  return (
    <section id="experience" className="py-24 relative bg-aere-bg border-t border-aere-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aere-card border border-aere-border text-xs font-mono text-aere-sage uppercase">
            <Sparkles className="w-3.5 h-3.5" /> The Atmosphere
          </div>
          <h2 className="font-serif-title text-3xl sm:text-5xl font-bold text-aere-cream">
            Designed for Senses
          </h2>
          <p className="text-sm text-aere-cream/70 leading-relaxed font-light">
            Every architectural element has been thoughtfully curated to slow your pulse and stimulate your mind.
          </p>
        </div>

        {/* 6 Grid Sensory Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {spaces.map((space, idx) => {
            const Icon = space.icon;
            return (
              <div
                key={idx}
                className="bg-aere-card border border-aere-border rounded-2xl overflow-hidden hover:border-aere-caramel/60 transition-all duration-500 group flex flex-col justify-between shadow-xl hover:-translate-y-1"
              >
                {/* Image top */}
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={space.image}
                    alt={space.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-aere-card via-transparent to-transparent" />

                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-sm text-[10px] font-mono text-aere-caramel border border-white/10">
                    {space.badge}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-aere-surface border border-aere-border text-aere-caramel group-hover:bg-aere-caramel group-hover:text-aere-bg transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-serif-title text-base font-bold text-aere-cream group-hover:text-aere-caramel transition-colors">
                        {space.title}
                      </h3>
                      <p className="text-[11px] font-mono text-aere-muted">{space.subtitle}</p>
                    </div>
                  </div>

                  <p className="text-xs text-aere-muted leading-relaxed">
                    {space.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

