import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
      index: true,
    },
    subtitle: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Product description is required'],
    },
    category: {
      type: String,
      required: true,
      enum: ['espresso', 'signature', 'cold-brew', 'matcha-tea', 'bakery', 'pour-over'],
      index: true,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price must be positive'],
    },
    image: {
      type: String,
      required: true,
    },
    ingredients: [{
      type: String,
    }],
    tastingNotes: [{
      type: String,
    }],
    origin: {
      type: String,
      default: 'Chikmagalur, Karnataka',
    },
    roastLevel: {
      type: String,
      enum: ['Light', 'Medium-Light', 'Medium', 'Medium-Dark', 'Dark', 'N/A'],
      default: 'Medium',
    },
    calories: {
      type: Number,
      default: 0,
    },
    temperature: {
      type: String,
      enum: ['Hot', 'Iced', 'Both'],
      default: 'Both',
    },
    tags: [{
      type: String,
    }],
    customizationOptions: {
      milks: [{ type: String }],
      sweetness: [{ type: String }],
      roasts: [{ type: String }],
      extras: [{
        name: { type: String },
        price: { type: Number },
      }],
    },
    isFeatured: {
      type: Boolean,
      default: false,
      index: true,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    prepTime: {
      type: String,
      default: '3-5 min',
    },
  },
  {
    timestamps: true,
  }
);

export const Product = mongoose.models.Product || mongoose.model('Product', productSchema);

