import { Order } from '../models/Order.js';
import { getDbStatus } from '../config/db.js';

let memoryOrders = [];

// @desc    Create new coffee order
// @route   POST /api/orders
export const createOrder = async (req, res, next) => {
  try {
    const { customerName, email, phone, items, orderType, tableNumber, notes } = req.body;

    if (!customerName || !email || !phone || !items || !items.length) {
      return res.status(400).json({
        success: false,
        message: 'Please provide customer name, email, phone, and at least one item.',
      });
    }

    const subtotal = items.reduce((acc, item) => acc + (Number(item.price) * Number(item.quantity || 1)), 0);
    const tax = Math.round(subtotal * 0.05); // 5% GST
    const deliveryFee = orderType === 'delivery' ? 50 : 0;
    const total = subtotal + tax + deliveryFee;

    const orderNumber = `AERE-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;

    const orderData = {
      orderNumber,
      customerName,
      email,
      phone,
      items: items.map((item) => ({
        productId: item._id || item.id || 'item',
        name: item.name,
        price: item.price,
        quantity: item.quantity || 1,
        customizations: item.customizations || {},
        itemTotal: (Number(item.price) * Number(item.quantity || 1)),
      })),
      subtotal,
      tax,
      deliveryFee,
      total,
      orderType: orderType || 'dine-in',
      tableNumber: tableNumber || '',
      notes: notes || '',
      status: 'received',
      estimatedTime: '10-15 mins',
      createdAt: new Date(),
    };

    if (getDbStatus()) {
      const order = await Order.create(orderData);
      return res.status(201).json({
        success: true,
        message: 'Order placed successfully! The baristas have started brewing.',
        data: order,
      });
    }

    // In-memory fallback
    const memOrder = { ...orderData, _id: `mem_order_${Date.now()}` };
    memoryOrders.unshift(memOrder);

    return res.status(201).json({
      success: true,
      message: 'Order placed successfully! The baristas have started brewing.',
      data: memOrder,
      note: 'Stored in memory (MongoDB offline)',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all orders (admin/demo)
// @route   GET /api/orders
export const getOrders = async (req, res, next) => {
  try {
    if (getDbStatus()) {
      const orders = await Order.find().sort({ createdAt: -1 }).limit(50);
      return res.json({ success: true, count: orders.length, data: orders });
    }
    return res.json({ success: true, count: memoryOrders.length, data: memoryOrders });
  } catch (error) {
    next(error);
  }
};

// @desc    Get order by ID or orderNumber
// @route   GET /api/orders/:id
export const getOrderById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (getDbStatus()) {
      let order = null;
      if (id.match(/^[0-9a-fA-F]{24}$/)) {
        order = await Order.findById(id);
      }
      if (!order) {
        order = await Order.findOne({ orderNumber: id });
      }
      if (!order) {
        return res.status(404).json({ success: false, message: 'Order not found' });
      }
      return res.json({ success: true, data: order });
    }

    const order = memoryOrders.find((o) => o._id === id || o.orderNumber === id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    return res.json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

