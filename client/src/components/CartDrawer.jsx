import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ArrowRight, CheckCircle2, ShoppingBag, Utensils, Bike, Coffee, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCart } from '../context/CartContext';
import { api } from '../services/api';

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    tax,
    total,
  } = useCart();

  const [orderType, setOrderType] = useState('dine-in');
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [tableNumber, setTableNumber] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isCartOpen) return null;

  const deliveryFee = orderType === 'delivery' ? 50 : 0;
  const finalPayable = total + deliveryFee;

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !email.trim()) {
      setErrorMessage('Please fill in your name, phone, and email to proceed.');
      return;
    }

    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const payload = {
        customerName,
        email,
        phone,
        items,
        orderType,
        tableNumber: orderType === 'dine-in' ? tableNumber : '',
        notes: orderNotes,
      };

      const result = await api.createOrder(payload);

      // Trigger celebratory confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#D4A373', '#C86D51', '#7D9471', '#FAF6EE'],
      });

      setCompletedOrder(result.data || {
        orderNumber: `AERE-${Date.now().toString().slice(-6)}`,
        customerName,
        total: finalPayable,
        estimatedTime: '10-15 mins',
      });
      clearCart();
    } catch (err) {
      setErrorMessage(err.message || 'Could not place order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsCartOpen(false);
    if (completedOrder) {
      setCompletedOrder(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="absolute inset-0" onClick={handleClose} />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-aere-surface border-l border-aere-border flex flex-col shadow-2xl">
          {/* Header */}
          <div className="p-5 border-b border-aere-border flex items-center justify-between bg-aere-card">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-aere-caramel/15 text-aere-caramel">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif-title text-xl font-bold text-aere-cream">Your Coffee Order</h2>
                <p className="text-xs text-aere-muted font-mono">{items.length} unique selections</p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="p-2 rounded-full hover:bg-aere-border text-aere-cream transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            {completedOrder ? (
              /* Order Success Screen */
              <div className="py-8 text-center space-y-4 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-900/40 border border-emerald-500/40 text-emerald-400 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-aere-caramel block mb-1">
                    Order Received
                  </span>
                  <h3 className="font-serif-title text-2xl font-bold text-aere-cream">
                    Brewing for you, {completedOrder.customerName}
                  </h3>
                </div>

                <div className="p-4 rounded-xl bg-aere-card border border-aere-border text-left space-y-2 font-mono text-xs">
                  <div className="flex justify-between">
                    <span className="text-aere-muted">Order ID:</span>
                    <span className="text-aere-caramel font-bold">{completedOrder.orderNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-aere-muted">Status:</span>
                    <span className="text-emerald-400">Freshly Extracting</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-aere-muted">Estimated Prep:</span>
                    <span className="text-aere-cream">{completedOrder.estimatedTime || '10-15 mins'}</span>
                  </div>
                </div>

                <p className="text-xs text-aere-cream/70 leading-relaxed px-4">
                  Please relax and take in the atmosphere. Our baristas will bring your handcrafted order to your table or announce your order number.
                </p>

                <button
                  onClick={handleClose}
                  className="w-full py-3 rounded-xl bg-aere-card hover:bg-aere-border text-aere-cream font-medium text-sm transition-colors border border-aere-border"
                >
                  Return to Café
                </button>
              </div>
            ) : items.length === 0 ? (
              /* Empty Cart Screen */
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-aere-card border border-aere-border text-aere-muted mx-auto flex items-center justify-center">
                  <Coffee className="w-8 h-8 opacity-60" />
                </div>
                <h3 className="font-serif-title text-xl text-aere-cream">Your cup is empty</h3>
                <p className="text-xs text-aere-muted max-w-xs mx-auto">
                  Explore our single-origin roasts, signature botanical lattes, and warm laminated pastries.
                </p>
                <button
                  onClick={handleClose}
                  className="px-5 py-2.5 rounded-full bg-aere-caramel text-aere-bg text-xs font-bold uppercase tracking-wider hover:bg-aere-caramelHover transition-colors"
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              /* Item List & Checkout Form */
              <>
                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      key={item.cartId}
                      className="p-3 rounded-xl bg-aere-card border border-aere-border flex gap-3 group"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-lg object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <h4 className="font-serif-title text-sm font-semibold text-aere-cream truncate">
                            {item.name}
                          </h4>
                          <button
                            onClick={() => removeFromCart(item.cartId)}
                            className="text-aere-muted hover:text-red-400 p-1 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Customization pills */}
                        <div className="flex flex-wrap gap-1 mt-1 text-[10px] text-aere-caramel font-mono">
                          {item.customizations?.milk && <span>• {item.customizations.milk}</span>}
                          {item.customizations?.temperature && <span>• {item.customizations.temperature}</span>}
                          {item.customizations?.sweetness && <span>• {item.customizations.sweetness}</span>}
                        </div>

                        {/* Quantity and Price */}
                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-aere-border/60">
                          <div className="flex items-center border border-aere-border rounded bg-aere-bg">
                            <button
                              onClick={() => updateQuantity(item.cartId, -1)}
                              className="p-1 text-aere-muted hover:text-aere-cream"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 text-xs font-mono font-bold text-aere-cream">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.cartId, 1)}
                              className="p-1 text-aere-muted hover:text-aere-cream"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="font-mono text-sm font-bold text-aere-cream">
                            ₹{item.price * item.quantity}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Type Tabs */}
                <div className="space-y-2 pt-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-aere-muted block">
                    Order Type
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'dine-in', label: 'Dine-In', icon: Utensils },
                      { id: 'takeaway', label: 'Takeaway', icon: Coffee },
                      { id: 'delivery', label: 'Delivery', icon: Bike },
                    ].map((type) => {
                      const Icon = type.icon;
                      return (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setOrderType(type.id)}
                          className={`py-2 px-2 rounded-lg text-xs font-medium flex flex-col items-center gap-1 border transition-all ${
                            orderType === type.id
                              ? 'border-aere-caramel bg-aere-caramel/15 text-aere-caramel'
                              : 'border-aere-border bg-aere-card text-aere-cream/70 hover:border-aere-borderLight'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                          <span>{type.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Customer Details Form */}
                <form onSubmit={handleCheckout} className="space-y-3 pt-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-aere-muted block">
                    Guest Information
                  </label>

                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Your Name *"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-aere-card border border-aere-border text-xs text-aere-cream placeholder:text-aere-muted focus:outline-none focus:border-aere-caramel"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="tel"
                      required
                      placeholder="Phone Number *"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-aere-card border border-aere-border text-xs text-aere-cream placeholder:text-aere-muted focus:outline-none focus:border-aere-caramel"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address *"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-aere-card border border-aere-border text-xs text-aere-cream placeholder:text-aere-muted focus:outline-none focus:border-aere-caramel"
                    />
                  </div>

                  {orderType === 'dine-in' && (
                    <input
                      type="text"
                      placeholder="Table Number (Optional if seated)"
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-aere-card border border-aere-border text-xs text-aere-cream placeholder:text-aere-muted focus:outline-none focus:border-aere-caramel"
                    />
                  )}

                  <input
                    type="text"
                    placeholder="Order notes (e.g. deliver with glasses of ice)"
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-aere-card border border-aere-border text-xs text-aere-cream placeholder:text-aere-muted focus:outline-none focus:border-aere-caramel"
                  />

                  {errorMessage && (
                    <p className="text-xs text-red-400 font-mono">{errorMessage}</p>
                  )}
                </form>
              </>
            )}
          </div>

          {/* Footer Totals & Checkout Button */}
          {!completedOrder && items.length > 0 && (
            <div className="p-5 bg-aere-card border-t border-aere-border space-y-3">
              <div className="space-y-1.5 text-xs font-mono">
                <div className="flex justify-between text-aere-muted">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-aere-muted">
                  <span>GST (5%)</span>
                  <span>₹{tax}</span>
                </div>
                {orderType === 'delivery' && (
                  <div className="flex justify-between text-aere-muted">
                    <span>Delhi NCR Delivery Fee</span>
                    <span>₹{deliveryFee}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-bold text-aere-cream pt-2 border-t border-aere-border">
                  <span>Total Payable</span>
                  <span className="text-aere-caramel font-serif-title text-lg">₹{finalPayable}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-aere-caramel to-aere-terracotta text-aere-bg font-bold tracking-wider uppercase text-xs flex items-center justify-center gap-2 hover:brightness-110 shadow-xl shadow-aere-caramel/20 transition-all disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Sending to Roastery...</span>
                ) : (
                  <>
                    <span>Place Order • ₹{finalPayable}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

