import mongoose from 'mongoose';

let isConnected = false;

export const connectDB = async () => {
  if (isConnected) return;

  const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/aere_cafe';

  try {
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 3000,
    });
    isConnected = true;
    console.log(`🌿 MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`☕ Note: MongoDB not connected (${error.message}). Using resilient in-memory fallback store for demo.`);
    isConnected = false;
  }
};

export const getDbStatus = () => isConnected;

