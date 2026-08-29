import React, { useState } from 'react';
import { ArrowRight, Instagram, Twitter, Music, Heart, Sparkles, Check } from 'lucide-react';
import { api } from '../services/api';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitting(true);
    try {
      await api.submitContact({
        email,
        type: 'newsletter',
        subject: 'Newsletter Subscription',
      });
      setSubscribed(true);
      setEmail('');
    } catch {
      setSubscribed(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-aere-bg border-t border-aere-border text-aere-cream/80 pt-16 pb-12 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-gradient-to-b from-aere-caramel/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-aere-border/60">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full border border-aere-caramel/40 bg-aere-surface flex items-center justify-center text-aere-caramel">
                <span className="font-serif-title font-bold text-base">A</span>
              </div>
              <span className="font-serif-title text-2xl font-bold tracking-[0.2em] text-aere-cream">
                AERÉ
              </span>
            </div>
            <p className="text-sm text-aere-muted leading-relaxed max-w-sm">
              A slower kind of coffee shop — surrounded by botanical greenery, natural morning light, and the kind of fresh air that makes you want to stay a little longer.
            </p>
            <p className="font-serif-title italic text-sm text-aere-caramel">
              "AERÉ — brewed slowly, lived fully."
            </p>
          </div>

          {/* Quick Nav */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-aere-cream font-bold">
              Explore
            </h4>
            <ul className="space-y-2 text-sm text-aere-muted">
              <li>
                <a href="#story" className="hover:text-aere-caramel transition-colors">Our Story</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-aere-caramel transition-colors">Artisan Menu</a>
              </li>
              <li>
                <a href="#fresh-air" className="hover:text-aere-caramel transition-colors">Fresh Air Concept</a>
              </li>
              <li>
                <a href="#craft" className="hover:text-aere-caramel transition-colors">Brewing Methods</a>
              </li>
              <li>
                <a href="#reserve" className="hover:text-aere-caramel transition-colors">Reserve a Table</a>
              </li>
            </ul>
          </div>

          {/* Visit & Hours */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-aere-cream font-bold">
              Visit & Hours
            </h4>
            <div className="space-y-2 text-sm text-aere-muted">
              <p>Model Town, Phase II</p>
              <p>New Delhi, 110009, India</p>
              <div className="pt-2">
                <p className="text-xs font-mono text-aere-caramel">Monday – Sunday</p>
                <p className="text-xs">8:00 AM – 10:30 PM</p>
              </div>
              <p className="text-xs text-aere-muted pt-1">+91 98110 54321</p>
            </div>
          </div>

          {/* Newsletter Box */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-aere-cream font-bold">
              The AERÉ Journal
            </h4>
            <p className="text-xs text-aere-muted">
              Receive monthly dispatches on single-origin harvest micro-lots, brewing recipes, and private tasting events.
            </p>

            {subscribed ? (
              <div className="p-3 rounded-lg bg-aere-card border border-emerald-500/30 text-emerald-400 text-xs font-mono flex items-center gap-2">
                <Check className="w-4 h-4" /> Subscribed! Welcome to the circle.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your.email@domain.com"
                    className="w-full px-3 py-2 text-xs rounded-lg bg-aere-card border border-aere-border text-aere-cream placeholder:text-aere-muted focus:outline-none focus:border-aere-caramel pr-9"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="absolute right-1.5 top-1.5 p-1 rounded bg-aere-caramel text-aere-bg hover:bg-aere-caramelHover transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-aere-muted">
          <p>© {new Date().getFullYear()} AERÉ Coffee & Fresh Air. All rights reserved.</p>

          <div className="flex items-center space-x-5">
            <a href="#" className="hover:text-aere-caramel transition-colors" title="Instagram">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="hover:text-aere-caramel transition-colors" title="Twitter / X">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="hover:text-aere-caramel transition-colors" title="Café Spotify Playlist">
              <Music className="w-4 h-4" />
            </a>
          </div>

          <p className="flex items-center gap-1">
            Crafted with <Heart className="w-3 h-3 text-aere-terracotta fill-aere-terracotta" /> & Specialty Arabica
          </p>
        </div>
      </div>
    </footer>
  );
}

