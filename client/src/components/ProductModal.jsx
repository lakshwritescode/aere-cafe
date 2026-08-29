import React, { useState, useEffect } from 'react';
import { X, Plus, Minus, Check, Sparkles, Flame, Droplets, Clock, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function ProductModal({ product, isOpen, onClose }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedMilk, setSelectedMilk] = useState('');
  const [selectedSweetness, setSelectedSweetness] = useState('');
  const [selectedRoast, setSelectedRoast] = useState('');
  const [selectedTemp, setSelectedTemp] = useState('');
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setQuantity(1);
      setIsAdded(false);
      setSpecialInstructions('');
      setSelectedExtras([]);

      if (product.customizationOptions?.milks?.length) {
        setSelectedMilk(product.customizationOptions.milks[0]);
      } else {
        setSelectedMilk('');
      }

      if (product.customizationOptions?.sweetness?.length) {
        setSelectedSweetness(product.customizationOptions.sweetness[0]);
      } else {
        setSelectedSweetness('');
      }

      if (product.customizationOptions?.roasts?.length) {
        setSelectedRoast(product.customizationOptions.roasts[0]);
      } else {
        setSelectedRoast('');
      }

      setSelectedTemp(product.temperature === 'Both' ? 'Hot' : product.temperature || 'Hot');
    }
  }, [product]);

  if (!isOpen || !product) return null;

  // Calculate live unit price
  let extraCost = 0;
  if (selectedMilk && selectedMilk.includes('+₹')) {
    const m = selectedMilk.match(/\+₹(\d+)/);
    if (m) extraCost += Number(m[1]);
  }
  if (selectedSweetness && selectedSweetness.includes('+₹')) {
    const m = selectedSweetness.match(/\+₹(\d+)/);
    if (m) extraCost += Number(m[1]);
  }
  selectedExtras.forEach((ext) => {
    if (ext.price) extraCost += Number(ext.price);
  });

  const unitPrice = Number(product.price) + extraCost;
  const totalPrice = unitPrice * quantity;

  const handleToggleExtra = (extra) => {
    setSelectedExtras((prev) =>
      prev.some((e) => e.name === extra.name)
        ? prev.filter((e) => e.name !== extra.name)
        : [...prev, extra]
    );
  };

  const handleAddToCart = () => {
    const customizations = {
      milk: selectedMilk,
      sweetness: selectedSweetness,
      roast: selectedRoast,
      temperature: selectedTemp,
      extras: selectedExtras,
      notes: specialInstructions,
    };

    addToCart(product, quantity, customizations);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-2xl bg-aere-surface border border-aere-border rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with image */}
        <div className="relative h-48 sm:h-56 w-full overflow-hidden shrink-0">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover brightness-90 hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-aere-surface via-aere-surface/40 to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/60 hover:bg-black text-aere-cream border border-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Tag & Category badge */}
          <div className="absolute bottom-4 left-6 flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-aere-caramel text-aere-bg font-bold">
              {product.category}
            </span>
            {product.origin && (
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-black/60 text-aere-cream/90 border border-white/10">
                📍 {product.origin}
              </span>
            )}
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          <div>
            <h2 className="font-serif-title text-2xl sm:text-3xl font-bold text-aere-cream">
              {product.name}
            </h2>
            {product.subtitle && (
              <p className="text-sm font-mono text-aere-caramel mt-1">{product.subtitle}</p>
            )}
            <p className="text-sm text-aere-cream/80 mt-3 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Tasting Notes / Ingredients */}
          {product.tastingNotes?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="text-xs text-aere-muted font-mono self-center mr-1">Flavors:</span>
              {product.tastingNotes.map((note, idx) => (
                <span
                  key={idx}
                  className="text-xs px-2.5 py-1 rounded-md bg-aere-card border border-aere-border text-aere-caramel font-mono"
                >
                  ✦ {note}
                </span>
              ))}
            </div>
          )}

          {/* Customization Options */}
          <div className="space-y-4 pt-2 border-t border-aere-border">
            {/* Temperature Choice if Both */}
            {product.temperature === 'Both' && (
              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-aere-muted block mb-2">
                  Serving Temperature
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['Hot', 'Iced'].map((temp) => (
                    <button
                      key={temp}
                      type="button"
                      onClick={() => setSelectedTemp(temp)}
                      className={`py-2 px-3 rounded-lg text-xs font-medium border transition-all ${
                        selectedTemp === temp
                          ? 'border-aere-caramel bg-aere-caramel/15 text-aere-caramel'
                          : 'border-aere-border bg-aere-card text-aere-cream/70 hover:border-aere-borderLight'
                      }`}
                    >
                      {temp === 'Hot' ? '☕ Steamed Hot' : '🧊 Over Ice'}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Milk Options */}
            {product.customizationOptions?.milks?.length > 0 && (
              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-aere-muted block mb-2">
                  Choice of Milk / Base
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {product.customizationOptions.milks.map((milk) => (
                    <button
                      key={milk}
                      type="button"
                      onClick={() => setSelectedMilk(milk)}
                      className={`py-2 px-3 rounded-lg text-xs font-medium border text-left transition-all ${
                        selectedMilk === milk
                          ? 'border-aere-caramel bg-aere-caramel/15 text-aere-caramel'
                          : 'border-aere-border bg-aere-card text-aere-cream/70 hover:border-aere-borderLight'
                      }`}
                    >
                      {milk}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sweetness */}
            {product.customizationOptions?.sweetness?.length > 0 && (
              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-aere-muted block mb-2">
                  Sweetness Level
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {product.customizationOptions.sweetness.map((sweet) => (
                    <button
                      key={sweet}
                      type="button"
                      onClick={() => setSelectedSweetness(sweet)}
                      className={`py-2 px-3 rounded-lg text-xs font-medium border text-left transition-all ${
                        selectedSweetness === sweet
                          ? 'border-aere-caramel bg-aere-caramel/15 text-aere-caramel'
                          : 'border-aere-border bg-aere-card text-aere-cream/70 hover:border-aere-borderLight'
                      }`}
                    >
                      {sweet}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Add-ons / Extras */}
            {product.customizationOptions?.extras?.length > 0 && (
              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-aere-muted block mb-2">
                  Artisan Add-ons
                </label>
                <div className="space-y-2">
                  {product.customizationOptions.extras.map((extra) => {
                    const isChecked = selectedExtras.some((e) => e.name === extra.name);
                    return (
                      <button
                        key={extra.name}
                        type="button"
                        onClick={() => handleToggleExtra(extra)}
                        className={`w-full py-2 px-3 rounded-lg text-xs flex items-center justify-between border transition-all ${
                          isChecked
                            ? 'border-aere-caramel bg-aere-caramel/15 text-aere-caramel'
                            : 'border-aere-border bg-aere-card text-aere-cream/70 hover:border-aere-borderLight'
                        }`}
                      >
                        <span>{extra.name}</span>
                        <span className="font-mono text-aere-caramel">
                          {extra.price > 0 ? `+₹${extra.price}` : 'Free'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Barista Notes */}
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-aere-muted block mb-1.5">
                Special Barista Requests
              </label>
              <input
                type="text"
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="e.g. Extra hot, cinnamon dusted, separate cup..."
                className="w-full px-3.5 py-2 rounded-lg bg-aere-card border border-aere-border text-xs text-aere-cream placeholder:text-aere-muted/50 focus:outline-none focus:border-aere-caramel"
              />
            </div>
          </div>
        </div>

        {/* Modal Footer Bar */}
        <div className="p-4 sm:p-6 bg-aere-bg border-t border-aere-border flex items-center justify-between gap-4">
          {/* Quantity selector */}
          <div className="flex items-center border border-aere-border rounded-lg bg-aere-card">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="p-2.5 text-aere-cream/70 hover:text-aere-caramel transition-colors"
              disabled={quantity <= 1}
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="px-3 font-mono text-sm font-bold text-aere-cream">{quantity}</span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="p-2.5 text-aere-cream/70 hover:text-aere-caramel transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Add to Cart button */}
          <button
            onClick={handleAddToCart}
            disabled={isAdded}
            className={`flex-1 py-3 px-6 rounded-xl font-semibold text-sm tracking-wider uppercase flex items-center justify-center gap-2 transition-all shadow-lg ${
              isAdded
                ? 'bg-emerald-600 text-white'
                : 'bg-gradient-to-r from-aere-caramel to-aere-terracotta text-aere-bg hover:brightness-110 shadow-aere-caramel/20 hover:scale-[1.01]'
            }`}
          >
            {isAdded ? (
              <>
                <Check className="w-4 h-4" />
                Added to Order!
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Add to Cart • ₹{totalPrice}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

