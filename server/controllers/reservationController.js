import { Reservation } from '../models/Reservation.js';
import { getDbStatus } from '../config/db.js';

let memoryReservations = [];

// @desc    Create new table reservation
// @route   POST /api/reservations
export const createReservation = async (req, res, next) => {
  try {
    const { name, email, phone, date, time, guests, seatingPreference, specialRequests } = req.body;

    if (!name || !email || !phone || !date || !time || !guests) {
      return res.status(400).json({
        success: false,
        message: 'Please fill all required reservation details (name, email, phone, date, time, guests).',
      });
    }

    const bookingReference = `AERETBL-${Date.now().toString().slice(-5)}-${Math.floor(10 + Math.random() * 90)}`;

    const reservationData = {
      bookingReference,
      name,
      email,
      phone,
      date,
      time,
      guests: Number(guests),
      seatingPreference: seatingPreference || 'Main Botanical Lounge',
      specialRequests: specialRequests || '',
      status: 'confirmed',
      createdAt: new Date(),
    };

    if (getDbStatus()) {
      const reservation = await Reservation.create(reservationData);
      return res.status(201).json({
        success: true,
        message: 'Your table is waiting. We look forward to hosting you at AERÉ!',
        data: reservation,
      });
    }

    // In-memory fallback
    const memRes = { ...reservationData, _id: `mem_res_${Date.now()}` };
    memoryReservations.unshift(memRes);

    return res.status(201).json({
      success: true,
      message: 'Your table is waiting. We look forward to hosting you at AERÉ!',
      data: memRes,
      note: 'Stored in memory (MongoDB offline)',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all reservations
// @route   GET /api/reservations
export const getReservations = async (req, res, next) => {
  try {
    if (getDbStatus()) {
      const reservations = await Reservation.find().sort({ createdAt: -1 }).limit(50);
      return res.json({ success: true, count: reservations.length, data: reservations });
    }
    return res.json({ success: true, count: memoryReservations.length, data: memoryReservations });
  } catch (error) {
    next(error);
  }
};

