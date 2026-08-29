import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { Product } from '../models/Product.js';
import { seedProducts } from './seedData.js';

dotenv.config();

const seedDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/aere_cafe';
    console.log(`Connecting to ${mongoURI}...`);
    await mongoose.connect(mongoURI, { serverSelectionTimeoutMS: 5000 });
    console.log('MongoDB Connected.');

    await Product.deleteMany({});
    console.log('Cleared existing products.');

    const created = await Product.insertMany(seedProducts);
    console.log(`Successfully seeded ${created.length} specialty menu items for AERÉ.`);

    process.exit(0);
  } catch (error) {
    console.error('Seeding Error:', error.message);
    process.exit(1);
  }
};

seedDB();

