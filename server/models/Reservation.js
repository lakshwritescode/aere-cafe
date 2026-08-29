import mongoose from 'mongoose';

const reservationSchema = new mongoose.Schema(
  {
    bookingReference: {
      type: String,
      unique: true,
      index: true,
    },
    name: {
      type: String,
      required: [true, 'Guest name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    date: {
      type: String,
      required: [true, 'Reservation date is required'],
    },
    time: {
      type: String,
      required: [true, 'Reservation time is required'],
    },
    guests: {
      type: Number,
      required: [true, 'Number of guests is required'],
      min: [1, 'At least 1 guest required'],
      max: [20, 'Maximum 20 guests for online booking'],
    },
    seatingPreference: {
      type: String,
      enum: [
        'Garden Terrace & Plants',
        'Sunlit Window Alcove',
        'Quiet Study & Work Corner',
        'Barista Brew Bar',
        'Main Botanical Lounge',
      ],
      default: 'Main Botanical Lounge',
    },
    specialRequests: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['confirmed', 'seated', 'completed', 'cancelled'],
      default: 'confirmed',
    },
  },
  {
    timestamps: true,
  }
);

export const Reservation = mongoose.models.Reservation || mongoose.model('Reservation', reservationSchema);

