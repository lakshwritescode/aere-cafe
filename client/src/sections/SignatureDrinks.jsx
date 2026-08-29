import React from 'react';
import { Sparkles, ArrowRight, Flame, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function SignatureDrinks({ onSelectProduct }) {
  const { addToCart } = useCart();

  const signatureItems = [
    {
      _id: "prod_5",
      name: "Aeré Botanical Honey Latte",
      subtitle: "Raw Forest Honey • Lavender Steam",
      description: "Our signature cup. Wild multi-floral forest honey infused with fragrant French lavender essence, single-origin espresso, and silky oat milk.",
      category: "signature",
      price: 360,
      image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1000&auto=format&fit=crop",
      tastingNotes: ["Floral Lavender", "Golden Honeycomb", "Smooth Biscuit"],
      origin: "Chikmagalur High Hills",
      customizationOptions: {
        milks: ["Oat Milk (Included)", "Almond Milk", "Whole Milk"],
        sweetness: ["Standard Honey", "Light Honey", "Extra Honey (+₹20)"],
      },
    },
    {
      _id: "prod_6",
      name: "Pistachio Rose Velvet Cloud",
      subtitle: "Crushed Iranian Pistachio • Damascus Rose",
      description: "Rich house-made roasted pistachio cream swirled with cold drip coffee, topped with cold sweet rose-scented cream foam and crushed nuts.",
      category: "signature",
      price: 390,
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=1000&auto=format&fit=crop",
      tastingNotes: ["Pistachio Nougat", "Petal Rose", "Sweet Vanilla"],
      origin: "Estate Blend",
      customizationOptions: {
        milks: ["Almond-Pistachio Blend", "Oat Milk", "Whole Milk"],
        sweetness: ["Delicate Sweet", "Sweet", "Less Sweet"],
      },
    },
    {
      _id: "prod_8",
      name: "Valencia Orange Espresso Spritz",
      subtitle: "Cold-Pressed Orange • Sparkling Botanical Tonic",
      description: "Crisp sparkling artisanal tonic layered over fresh pressed Valencia orange juice, topped with a float of cold-extracted single origin espresso and fresh rosemary.",
      category: "signature",
      price: 330,
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1000&auto=format&fit=crop",
      tastingNotes: ["Zesty Citrus", "Bubbly Tonic", "Bittersweet Cocoa"],
      origin: "Ethiopian Yirgacheffe Wash",
      customizationOptions: {
        sweetness: ["Natural Citrus", "Touch of Agave (+₹20)"],
      },
    },
    {
      _id: "prod_9",
      name: "24-Hour Kyoto Slow Drip Cold Brew",
      subtitle: "Drop-by-Drop Gravity Extracted",
      description: "Extracted one drop every three seconds for 24 hours over ice-cold purified water. Exceptionally smooth with zero acidity and notes of dark chocolate wine.",
      category: "cold-brew",
      price: 310,
      image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=1000&auto=format&fit=crop",
      tastingNotes: ["Black Currant", "Port Wine", "Dutch Chocolate"],
      origin: "Attikan Estate, Biligiriranga Hills (1650m)",
      customizationOptions: {
        milks: ["Black (Recommended)", "Splash of Oat Milk (+₹30)", "Sweet Vanilla Cold Foam (+₹50)"],
      },
    },
  ];

  return (
    <section className="py-24 relative bg-aere-surface/50 border-t border-aere-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aere-card border border-aere-border text-xs font-mono text-aere-caramel uppercase">
              <Flame className="w-3.5 h-3.5" /> Barista Spotlight
            </div>
            <h2 className="font-serif-title text-3xl sm:text-5xl font-bold text-aere-cream">
              Signature Creations
            </h2>
            <p className="text-sm text-aere-cream/70 max-w-lg">
              Distinctive recipes crafted by our head roasters, balancing botanical essences with rare estate coffees.
            </p>
          </div>

          <a
            href="#menu"
            className="inline-flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-aere-caramel hover:text-aere-caramelHover group transition-colors self-start md:self-auto"
          >
            View Full 20+ Drink Menu
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {signatureItems.map((item) => (
            <div
              key={item._id}
              className="bg-aere-card border border-aere-border rounded-2xl overflow-hidden hover:border-aere-caramel/60 transition-all duration-500 group flex flex-col justify-between hover:-translate-y-1.5 shadow-xl"
            >
              {/* Card Image */}
              <div className="relative h-60 w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-aere-card via-transparent to-transparent" />

                <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-sm text-xs font-mono font-bold text-aere-caramel border border-white/10">
                  ₹{item.price}
                </div>

                <div className="absolute bottom-3 left-3 text-[10px] font-mono text-aere-cream/80 bg-aere-surface/80 backdrop-blur-sm px-2.5 py-0.5 rounded-full border border-aere-border">
                  📍 {item.origin}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-serif-title text-xl font-bold text-aere-cream group-hover:text-aere-caramel transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs font-mono text-aere-caramel/90 mt-0.5">{item.subtitle}</p>
                  <p className="text-xs text-aere-muted mt-2.5 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Tasting Notes */}
                <div className="flex flex-wrap gap-1">
                  {item.tastingNotes?.map((note, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] px-2 py-0.5 rounded bg-aere-surface text-aere-cream/70 border border-aere-border/60 font-mono"
                    >
                      {note}
                    </span>
                  ))}
                </div>

                {/* Actions: Customize Modal or Quick Add */}
                <div className="pt-2 border-t border-aere-border/60 flex items-center gap-2">
                  <button
                    onClick={() => onSelectProduct(item)}
                    className="flex-1 py-2 px-3 rounded-xl bg-aere-surface hover:bg-aere-caramel hover:text-aere-bg border border-aere-border text-xs font-semibold uppercase tracking-wider text-aere-cream transition-all"
                  >
                    Customize
                  </button>
                  <button
                    onClick={() => addToCart(item, 1)}
                    title="Quick Add to Order"
                    className="p-2 rounded-xl bg-aere-caramel/15 hover:bg-aere-caramel text-aere-caramel hover:text-aere-bg border border-aere-caramel/30 transition-all"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

