import React, { useState } from 'react';
import { Sparkles, Eye, Camera } from 'lucide-react';
import { galleryItems } from '../data/galleryData';
import { Lightbox } from '../components/Lightbox';

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeLightboxItem, setActiveLightboxItem] = useState(null);

  const categories = ['All', 'Coffee', 'Atmosphere', 'Bakery', 'Rituals'];

  const filtered = galleryItems.filter(
    (item) => selectedCategory === 'All' || item.category === selectedCategory
  );

  return (
    <section id="gallery" className="py-24 relative bg-aere-bg border-t border-aere-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aere-card border border-aere-border text-xs font-mono text-aere-caramel uppercase">
              <Camera className="w-3.5 h-3.5" /> Visual Journal
            </div>
            <h2 className="font-serif-title text-3xl sm:text-5xl font-bold text-aere-cream">
              Life at AERÉ
            </h2>
            <p className="text-sm text-aere-cream/70 max-w-lg font-light">
              Mornings filtered through leaves, warm roasted ceramic cups, and the geometry of slow living.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
                  selectedCategory === cat
                    ? 'bg-aere-caramel text-aere-bg font-bold shadow-md'
                    : 'bg-aere-card border border-aere-border text-aere-muted hover:text-aere-cream'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveLightboxItem(item)}
              className="relative group rounded-2xl overflow-hidden cursor-pointer border border-aere-border bg-aere-card shadow-lg aspect-square"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-90 group-hover:brightness-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5" />

              {/* Hover Caption */}
              <div className="absolute bottom-4 left-4 right-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-[10px] font-mono uppercase tracking-widest text-aere-caramel block mb-1">
                  {item.category}
                </span>
                <h4 className="font-serif-title text-sm font-bold text-aere-cream leading-snug">
                  {item.title}
                </h4>
              </div>

              {/* Zoom badge */}
              <div className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-aere-cream opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Eye className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox
        item={activeLightboxItem}
        items={filtered}
        onClose={() => setActiveLightboxItem(null)}
        onSelect={setActiveLightboxItem}
      />
    </section>
  );
}

