import { staticMenu } from '../data/menuData';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5002/api';

// Safe fetch wrapper with automatic timeout and fallback
async function fetchWithFallback(url, options = {}, fallbackData = null) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 4000);

  try {
    const res = await fetch(`${API_BASE}${url}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.message || `Request failed with status ${res.status}`);
    }

    return await res.json();
  } catch (err) {
    clearTimeout(timeoutId);
    console.warn(`[AERÉ API] Notice: ${url} (${err.message}). Using client-side state.`);
    if (fallbackData !== null) {
      return { success: true, data: fallbackData, isFallback: true };
    }
    throw err;
  }
}

export const api = {
  // Get Menu Items
  async getMenu(category = 'all', search = '') {
    try {
      let query = `?category=${encodeURIComponent(category)}`;
      if (search) query += `&search=${encodeURIComponent(search)}`;
      
      const response = await fetchWithFallback(`/menu${query}`, { method: 'GET' }, staticMenu);
      let items = response.data || staticMenu;

      // Ensure client-side filtering if fallback was triggered
      if (category && category !== 'all') {
        items = items.filter(item => item.category === category);
      }
      if (search) {
        const q = search.toLowerCase();
        items = items.filter(item =>
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          (item.subtitle && item.subtitle.toLowerCase().includes(q))
        );
      }

      return items;
    } catch {
      return staticMenu;
    }
  },

  // Get Single Menu Item
  async getMenuItem(id) {
    try {
      const found = staticMenu.find(item => item._id === id || item.slug === id);
      const response = await fetchWithFallback(`/menu/${id}`, { method: 'GET' }, found);
      return response.data || found;
    } catch {
      return staticMenu.find(item => item._id === id || item.slug === id) || staticMenu[0];
    }
  },

  // Place an Order
  async createOrder(orderPayload) {
    try {
      const response = await fetchWithFallback(
        '/orders',
        {
          method: 'POST',
          body: JSON.stringify(orderPayload),
        },
        {
          orderNumber: `AERE-OFFLINE-${Date.now().toString().slice(-6)}`,
          status: 'received',
          ...orderPayload,
        }
      );
      return response;
    } catch {
      // Return a simulated successful order object
      return {
        success: true,
        message: 'Order placed successfully! Brewing your coffee.',
        data: {
          orderNumber: `AERE-DEMO-${Date.now().toString().slice(-5)}`,
          ...orderPayload,
        },
      };
    }
  },

  // Make Table Reservation
  async createReservation(reservationPayload) {
    try {
      const response = await fetchWithFallback(
        '/reservations',
        {
          method: 'POST',
          body: JSON.stringify(reservationPayload),
        },
        {
          bookingReference: `AERETBL-${Date.now().toString().slice(-5)}`,
          status: 'confirmed',
          ...reservationPayload,
        }
      );
      return response;
    } catch {
      return {
        success: true,
        message: 'Your table is waiting. We look forward to hosting you at AERÉ!',
        data: {
          bookingReference: `AERETBL-${Date.now().toString().slice(-5)}`,
          ...reservationPayload,
        },
      };
    }
  },

  // Submit Contact Form / Newsletter
  async submitContact(contactPayload) {
    try {
      return await fetchWithFallback('/contact', {
        method: 'POST',
        body: JSON.stringify(contactPayload),
      }, { success: true });
    } catch {
      return {
        success: true,
        message: contactPayload.type === 'newsletter'
          ? 'Welcome to the AERÉ Journal.'
          : 'Thank you for your message.',
      };
    }
  },
};

