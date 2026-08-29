import React, { useState, useEffect } from 'react';
import { Search, Sparkles, Filter, Plus, Coffee, Flame, Snowflake, Leaf, Droplets, Croissant, Check } from 'lucide-react';
import { categories, staticMenu } from '../data/menuData';
import { api } from '../services/api';
import { useCart } from '../context/CartContext';

export function MenuSection({ onSelectProduct }) {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('all');
  const [menuItems, setMenuItems] = useState(staticMenu);
  const [loading, setLoading] = useState(false);
  const [addedItemMap, setAddedItemMap] = useState({});

  useEffect(() => {
    const fetchMenu = async () => {
      setLoading(true);
      try {
        const items = await api.getMenu(selectedCategory, searchQuery);
        setMenuItems(items);
      } catch (e) {
        console.error('Menu load error:', e);
        setMenuItems(staticMenu);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchMenu, 250);
    return () => clearTimeout(timer);
  }, [selectedCategory, searchQuery]);

  // Secondary tag filtering (Vegan, Gluten-Free, etc.)
  const filteredItems = menuItems.filter((item) => {
    if (selectedTag === 'all') return true;
    return item.tags?.some((t) => t.toLowerCase() === selectedTag.toLowerCase());
  });

  const categoryIcons = {
    all: Sparkles,
    signature: Flame,
    espresso: Coffee,
    'cold-brew': Snowflake,
    'matcha-tea': Leaf,
    'pour-over': Droplets,
    bakery: Croissant,
  };

  const dietaryTags = [
    { id: 'all', label: 'All Diets' },
    { id: 'vegan', label: '🌱 Vegan' },
    { id: 'gluten-free', label: '🌾 Gluten-Free' },
    { id: 'single-origin', label: '📍 Single-Origin' },
    { id: 'bestseller', label: '⭐ Bestseller' },
  ];

  const handleQuickAdd = (item) => {
    addToCart(item, 1);
    setAddedItemMap((prev) => ({ ...prev, [item._id || item.id]: true }));
    setTimeout(() => {
      setAddedItemMap((prev) => ({ ...prev, [item._id || item.id]: false }));
    }, 1200);
  };

  return (
    <section id="menu" className="py-24 relative bg-aere-surface/40 border-t border-aere-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aere-card border border-aere-border text-xs font-mono text-aere-caramel uppercase">
            <Coffee className="w-3.5 h-3.5" /> Handcrafted Offerings
          </div>
          <h2 className="font-serif-title text-3xl sm:text-5xl font-bold text-aere-cream">
            The Café Menu
          </h2>
          <p className="text-sm text-aere-cream/70 leading-relaxed font-light">
            Specialty espresso extractions, rare single-origin pour overs, botanical tonics, and freshly baked French croissants.
          </p>
        </div>

        {/* Search Bar & Dietary Filter Pills */}
        <div className="max-w-3xl mx-auto mb-10 space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-aere-muted absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by drink name, bean origin, or ingredient (e.g. Pistachio, V60, Oat)..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-aere-card border border-aere-border text-xs sm:text-sm text-aere-cream placeholder:text-aere-muted focus:outline-none focus:border-aere-caramel transition-colors shadow-inner"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono text-aere-muted hover:text-aere-cream"
              >
                Clear
              </button>
            )}
          </div>

          {/* Dietary Tags */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {dietaryTags.map((tag) => (
              <button
                key={tag.id}
                onClick={() => setSelectedTag(tag.id)}
                className={`px-3 py-1 rounded-full text-xs font-mono transition-all ${
                  selectedTag === tag.id
                    ? 'bg-aere-caramel text-aere-bg font-bold shadow-md'
                    : 'bg-aere-card border border-aere-border text-aere-muted hover:text-aere-cream'
                }`}
              >
                {tag.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none justify-start lg:justify-center">
          {categories.map((cat) => {
            const Icon = categoryIcons[cat.id] || Coffee;
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-medium whitespace-nowrap flex items-center gap-2 border transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-aere-caramel to-aere-terracotta text-aere-bg font-bold border-transparent shadow-lg shadow-aere-caramel/20 scale-105'
                    : 'bg-aere-card border-aere-border text-aere-cream/80 hover:border-aere-borderLight hover:text-aere-cream'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Cards Grid */}
        {loading ? (
          <div className="py-20 text-center text-aere-muted font-mono text-sm">
            ✦ Brewing menu items...
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="py-16 text-center space-y-3">
            <p className="font-serif-title text-xl text-aere-cream">No drinks or pastries matched your search.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedTag('all');
              }}
              className="text-xs font-mono text-aere-caramel underline underline-offset-4 hover:text-aere-cream"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const isJustAdded = addedItemMap[item._id || item.id];
              return (
                <div
                  key={item._id || item.id}
                  className="bg-aere-card border border-aere-border rounded-2xl overflow-hidden hover:border-aere-caramel/50 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 shadow-lg"
                >
                  {/* Top Image */}
                  <div className="relative h-48 w-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-aere-card via-transparent to-transparent" />

                    <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/75 backdrop-blur-sm text-xs font-mono font-bold text-aere-caramel border border-white/10">
                      ₹{item.price}
                    </span>

                    {item.origin && (
                      <span className="absolute bottom-2.5 left-3 text-[10px] font-mono text-aere-cream/80 bg-aere-surface/80 backdrop-blur-sm px-2 py-0.5 rounded border border-aere-border">
                        {item.origin}
                      </span>
                    )}
                  </div>

                  {/* Card Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="font-serif-title text-lg font-bold text-aere-cream group-hover:text-aere-caramel transition-colors">
                        {item.name}
                      </h3>
                      {item.subtitle && (
                        <p className="text-[11px] font-mono text-aere-caramel mt-0.5">{item.subtitle}</p>
                      )}
                      <p className="text-xs text-aere-muted mt-2 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Tasting Notes */}
                    {item.tastingNotes?.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {item.tastingNotes.map((note, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] px-2 py-0.5 rounded bg-aere-surface text-aere-cream/70 border border-aere-border font-mono"
                          >
                            {note}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Bottom Action Row */}
                    <div className="pt-3 border-t border-aere-border flex items-center gap-2">
                      <button
                        onClick={() => onSelectProduct(item)}
                        className="flex-1 py-2 px-3 rounded-xl bg-aere-surface hover:bg-aere-caramel hover:text-aere-bg border border-aere-border text-xs font-semibold uppercase tracking-wider text-aere-cream transition-all"
                      >
                        Customize
                      </button>

                      <button
                        onClick={() => handleQuickAdd(item)}
                        className={`p-2 rounded-xl border transition-all ${
                          isJustAdded
                            ? 'bg-emerald-600 border-emerald-500 text-white'
                            : 'bg-aere-caramel/15 hover:bg-aere-caramel text-aere-caramel hover:text-aere-bg border-aere-caramel/30'
                        }`}
                        title="Add to Order"
                      >
                        {isJustAdded ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

