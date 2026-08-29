import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

export function LoadingScreen({ onLoaded }) {
  const [progress, setProgress] = useState(15);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    // Fast simulated load
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsFading(true);
          setTimeout(() => {
            if (onLoaded) onLoaded();
          }, 400);
          return 100;
        }
        return prev + 25;
      });
    }, 70);

    // Hard fallback: never stay visible longer than 900ms
    const safetyTimeout = setTimeout(() => {
      clearInterval(interval);
      setIsFading(true);
      if (onLoaded) onLoaded();
    }, 900);

    return () => {
      clearInterval(interval);
      clearTimeout(safetyTimeout);
    };
  }, [onLoaded]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-aere-bg text-aere-cream transition-opacity duration-500 pointer-events-none ${
        isFading ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center space-y-6 max-w-xs text-center px-6 pointer-events-auto">
        {/* Animated Cup & Fill Graphic */}
        <div className="relative w-20 h-20 border-2 border-aere-caramel/40 rounded-b-2xl rounded-t-sm flex items-end justify-center overflow-hidden p-1 shadow-2xl shadow-aere-caramel/20">
          {/* Coffee steam line */}
          <div className="absolute top-1 left-1/2 -translate-x-1/2 flex gap-1.5 opacity-60">
            <span className="w-1 h-3 bg-aere-caramel/70 rounded-full animate-steam-slow" />
            <span className="w-1 h-4 bg-aere-cream/60 rounded-full animate-steam-slow delay-150" />
            <span className="w-1 h-2 bg-aere-caramel/70 rounded-full animate-steam-slow delay-300" />
          </div>

          {/* Liquid Fill */}
          <div
            className="w-full bg-gradient-to-t from-aere-espresso via-aere-terracotta to-aere-caramel rounded-b-xl transition-all duration-150"
            style={{ height: `${progress}%` }}
          />

          {/* Handle */}
          <div className="absolute right-[-14px] top-4 w-4 h-8 border-2 border-aere-caramel/40 rounded-r-full" />
        </div>

        {/* Brand Text & Status */}
        <div className="space-y-2">
          <h2 className="font-serif-title text-2xl tracking-[0.25em] font-bold text-aere-cream">
            AERÉ
          </h2>
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-aere-caramel">
            Coffee & Fresh Air
          </p>
        </div>

        {/* Progress Bar & percentage */}
        <div className="w-48 space-y-2">
          <div className="h-[2px] w-full bg-aere-border rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-aere-caramel to-aere-terracotta transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] font-mono text-aere-muted">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-aere-caramel" /> Brewing your experience...
            </span>
            <span>{Math.min(100, progress)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
