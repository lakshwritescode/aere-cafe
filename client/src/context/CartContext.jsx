import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem('aere_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [lastAddedItem, setLastAddedItem] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem('aere_cart', JSON.stringify(items));
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }
  }, [items]);

  // Generate a unique ID taking customizations into account
  const generateCartItemId = (product, customizations = {}) => {
    const custString = JSON.stringify(customizations || {});
    return `${product._id || product.id}_${custString}`;
  };

  const addToCart = (product, quantity = 1, customizations = {}) => {
    const cartId = generateCartItemId(product, customizations);

    // Calculate extra price if any
    let extraCost = 0;
    if (customizations.milk && customizations.milk.includes('+₹')) {
      const match = customizations.milk.match(/\+₹(\d+)/);
      if (match) extraCost += Number(match[1]);
    }
    if (customizations.sweetness && customizations.sweetness.includes('+₹')) {
      const match = customizations.sweetness.match(/\+₹(\d+)/);
      if (match) extraCost += Number(match[1]);
    }
    if (customizations.extras && Array.isArray(customizations.extras)) {
      customizations.extras.forEach(ext => {
        if (ext.price) extraCost += Number(ext.price);
      });
    }

    const finalUnitPrice = Number(product.price) + extraCost;

    setItems((prevItems) => {
      const existingIndex = prevItems.findIndex((item) => item.cartId === cartId);
      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [
        ...prevItems,
        {
          cartId,
          _id: product._id || product.id,
          name: product.name,
          subtitle: product.subtitle,
          price: finalUnitPrice,
          basePrice: product.price,
          image: product.image,
          category: product.category,
          quantity,
          customizations,
        },
      ];
    });

    setLastAddedItem(product.name);
    setTimeout(() => setLastAddedItem(null), 3000);
  };

  const removeFromCart = (cartId) => {
    setItems((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const updateQuantity = (cartId, delta) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.cartId === cartId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalItemCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const tax = Math.round(subtotal * 0.05); // 5% GST
  const total = subtotal + tax;

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        totalItemCount,
        subtotal,
        tax,
        total,
        lastAddedItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

