import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { connectDB } from './config/db.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import reservationRoutes from './routes/reservationRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5002;

// Connect to Database (with fallback)
connectDB();

// Security and utility middleware
app.use(helmet({
  crossOriginResourcePolicy: false,
}));

app.use(cors({
  origin: true,
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// Rate limiter for API
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  message: { success: false, message: 'Too many requests, please try again later.' },
});
app.use('/api', limiter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    cafe: 'AERÉ — Coffee & Fresh Air',
    tagline: 'Brewed for slow mornings.',
  });
});

// API Routes
app.use('/api/menu', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/reservations', reservationRoutes);
app.use('/api/contact', contactRoutes);

// Root greeting
app.get('/', (req, res) => {
  res.send(`
    <div style="font-family: Georgia, serif; text-align: center; padding: 60px; background: #1A120B; color: #F9F6F0;">
      <h1 style="font-size: 2.5rem; letter-spacing: 2px;">AERÉ</h1>
      <p style="font-style: italic; color: #D4A373;">Coffee & Fresh Air — API Server is Running</p>
      <p style="margin-top: 20px; font-family: sans-serif; font-size: 0.9rem; color: #A8A29E;">
        Frontend client is available at the active Vite dev server.
      </p>
    </div>
  `);
});

// Error handling
app.use(notFound);
app.use(errorHandler);

const server = app.listen(PORT, () => {
  console.log(`☕ AERÉ Café Server running at http://localhost:${PORT}`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    const nextPort = Number(PORT) + 1;
    console.warn(`Port ${PORT} in use, trying port ${nextPort}...`);
    app.listen(nextPort, () => {
      console.log(`☕ AERÉ Café Server running at http://localhost:${nextPort}`);
    });
  } else {
    console.error('Server error:', err);
  }
});


