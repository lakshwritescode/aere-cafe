import React from 'react';
import { Sparkles, Heart, Globe, Award } from 'lucide-react';

export function StorySection() {
  return (
    <section id="story-deep" className="py-24 relative bg-aere-bg border-t border-aere-border/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Story Text */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aere-surface border border-aere-border text-xs font-mono text-aere-caramel uppercase">
              <Sparkles className="w-3.5 h-3.5" /> The Origin Story
            </div>

            <h2 className="font-serif-title text-3xl sm:text-5xl font-bold text-aere-cream leading-tight">
              Coffee doesn’t have to <br />
              <span className="italic font-normal text-aere-caramel">
                be rushed.
              </span>
            </h2>

            <div className="space-y-4 text-sm text-aere-cream/80 leading-relaxed font-light">
              <p>
                AERÉ began during a trek through the misty shade-grown coffee estates of Chikmagalur in the Western Ghats. Sitting on a wooden porch surrounded by rain trees, silver oaks, and wild pepper vines, we realized that the greatest luxury wasn't speed — it was stillness.
              </p>
              <p>
                When coffee is grown under natural forest canopy, hand-picked cherry by cherry, and roasted slowly in small batches, it possesses sweetness and floral nuances that get lost in fast-paced commercial cafés.
              </p>
              <p className="text-aere-muted">
                We designed AERÉ in Delhi to recreate that morning mountain air. A space where you can pause, breathe deeply, and enjoy an honest cup of coffee prepared with care and love.
              </p>
            </div>

            {/* Direct Estate Relationships Highlight */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-aere-border">
              <div>
                <span className="font-serif-title text-2xl font-bold text-aere-caramel block">04</span>
                <span className="text-[11px] font-mono text-aere-muted">Direct Partner Estates</span>
              </div>
              <div>
                <span className="font-serif-title text-2xl font-bold text-aere-caramel block">100%</span>
                <span className="text-[11px] font-mono text-aere-muted">Fair Farmgate Price</span>
              </div>
              <div>
                <span className="font-serif-title text-2xl font-bold text-aere-caramel block">Zero</span>
                <span className="text-[11px] font-mono text-aere-muted">Artificial Flavorings</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Collage */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=600&auto=format&fit=crop"
                  alt="Coffee Extraction"
                  className="rounded-2xl object-cover h-64 w-full border border-aere-border shadow-xl hover:scale-[1.02] transition-transform duration-500"
                />
                <img
                  src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=600&auto=format&fit=crop"
                  alt="Fresh Bakery"
                  className="rounded-2xl object-cover h-48 w-full border border-aere-border shadow-xl hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img
                  src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=600&auto=format&fit=crop"
                  alt="Café Atmosphere"
                  className="rounded-2xl object-cover h-48 w-full border border-aere-border shadow-xl hover:scale-[1.02] transition-transform duration-500"
                />
                <img
                  src="https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=600&auto=format&fit=crop"
                  alt="Latte Art"
                  className="rounded-2xl object-cover h-64 w-full border border-aere-border shadow-xl hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

