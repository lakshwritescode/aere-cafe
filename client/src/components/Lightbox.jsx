import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export function Lightbox({ item, items, onClose, onSelect }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item]);

  if (!item) return null;

  const currentIndex = items.findIndex((i) => i.id === item.id);

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % items.length;
    onSelect(items[nextIndex]);
  };

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + items.length) % items.length;
    onSelect(items[prevIndex]);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-8 animate-fadeIn"
      onClick={onClose}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-2.5 rounded-full bg-black/60 hover:bg-black text-aere-cream border border-white/15 transition-colors z-10"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Prev button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          handlePrev();
        }}
        className="absolute left-4 sm:left-8 p-3 rounded-full bg-black/60 hover:bg-black text-aere-cream border border-white/15 transition-colors z-10"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Next button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          handleNext();
        }}
        className="absolute right-4 sm:right-8 p-3 rounded-full bg-black/60 hover:bg-black text-aere-cream border border-white/15 transition-colors z-10"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Image and Caption */}
      <div
        className="relative max-w-4xl max-h-[85vh] flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={item.image}
          alt={item.title}
          className="max-h-[70vh] w-auto max-w-full object-contain rounded-xl shadow-2xl border border-aere-border"
        />
        <div className="mt-4 text-center max-w-xl">
          <span className="text-xs font-mono uppercase tracking-widest text-aere-caramel">
            {item.category}
          </span>
          <h3 className="font-serif-title text-xl font-bold text-aere-cream mt-1">{item.title}</h3>
          <p className="text-xs text-aere-muted mt-1 leading-relaxed">{item.caption}</p>
        </div>
      </div>
    </div>
  );
}

