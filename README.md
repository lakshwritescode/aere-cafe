# AERÉ — Coffee & Fresh Air ☕🌿

> **A premium, artistic, immersive 3D specialty coffee café web application built on the MERN stack.**

---

## 🌟 Overview & Concept

**AERÉ** is a specialty micro-roastery and botanical café in Model Town, New Delhi. Designed around the philosophy of slow mornings, natural forest canopies, clean morning air, and unhurried living, AERÉ combines high-altitude Indian Arabicas with a serene greenhouse architectural experience.

---

## ☕ Core Features

### 1. 3D WebGL Coffee Experience (Three.js / React Three Fiber / Drei)
- **Procedural Glazed Ceramic Cup & Saucer**: Authentic stoneware texture with a golden rim, handle, and reflective depth.
- **Dynamic Coffee Liquid & Latte Art**: Multi-petal rosette/heart foam disk.
- **Realistic Rising Steam Simulation**: Soft ascending curl turbulence particles.
- **Floating 3D Roasted Beans & Botanical Leaves**: Swaying gracefully around the scene.
- **Atmosphere Mood Lighting Switcher**:
  - 🌅 **Morning Sun** (8:00 AM — Soft fresh rays & pale amber highlights)
  - 🌇 **Golden Hour** (4:30 PM — Warm caramel radiance & deep shadows)
  - 🌙 **Velvet Dusk** (8:00 PM — Candlelit warmth & espresso shadows)
- Interactive mouse parallax tilt and smooth orbit camera controls with mobile optimizations.

### 2. Full-Stack MERN Architecture
- **React 18 + Vite**: Fast, modular frontend with bespoke Tailwind CSS styling.
- **Node.js & Express.js API**: Secure REST API with Helmet, CORS, Morgan logging, and rate limiting.
- **MongoDB & Mongoose**: Full schema models for Products, Orders, Table Reservations, and Contacts/Newsletter.
- **Resilient Fallback Mode**: Gracefully handles offline MongoDB states with in-memory caching so the application and demo features remain 100% operational under all conditions.

### 3. Interactive Specialty Menu & Customizer
- **Categories**: Signatures, Espresso & Classics, Slow Cold Brew & Tonics, Ceremonial Matcha & Botanicals, Single-Origin Pour Overs, and Fresh French Bakery.
- **Live Search & Dietary Filter Tags**: Instant keyword search + filters for Single-Origin, Vegan, Gluten-Free, and Bestseller.
- **Drink Customizer Modal**: Choose milk alternatives (Oat, Almond, Whole, Coconut), sweetness levels, roast profiles, hot vs. iced, and extra artisan shots.
- **Slide-out Cart & Checkout Drawer**: Live calculation of subtotals, 5% GST, order types (Dine-in / Takeaway / Delivery), and order submission with confetti animations.

### 4. Table Reservation System
- Multi-step interactive booking form (Date, Time, Party size 1–12+ guests, Seating Area preference: Garden Terrace, Sunlit Window Alcove, Quiet Study, Barista Bar).
- Instant booking ticket with reference code generation.

### 5. Acoustic Soundscape & Micro-interactions
- **Web Audio Ambience Player**: Synthesized gentle café rain and warm acoustic tones.
- **Brewing Craft Extraction Guide**: Interactive parameters for Hario V60, 24-Hour Kyoto Cold Drip, Syphon Vacuum Pot, and Aeropress.
- **Curated Visual Gallery**: Masonry layout with category filtering and full-screen Lightbox view.
- **Interactive Location Guide**: Operating hours, directions, metro proximity (Model Town Yellow Line), and valet parking details.
- **Aesthetic Custom Cursor & Loading Screen**: Coffee filling animation transition.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18
- **Bundler**: Vite
- **3D Graphics**: Three.js, `@react-three/fiber`, `@react-three/drei`
- **Animation & Motion**: Framer Motion, Lenis Smooth Scroll
- **Icons**: Lucide React
- **Celebration**: Canvas-Confetti
- **Styling**: Tailwind CSS with custom café palettes and typography

### Backend
- **Runtime**: Node.js
- **Server Framework**: Express.js
- **Database**: MongoDB & Mongoose
- **Security & Utilities**: Helmet, CORS, Morgan, Dotenv, Express-Rate-Limit

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- Node.js (v18 or newer)
- MongoDB (optional for local persistence; in-memory fallback enabled automatically if offline)

### 2. Installation
Clone or navigate to the project directory and install dependencies:

```bash
# Install root dependencies
npm install

# Install both client and server dependencies
npm run install:all
```

### 3. Environment Variables
Create `.env` in the `server` directory (or use `.env.example`):

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/aere_cafe
CLIENT_URL=http://localhost:5173
```

### 4. Seed Menu Data (Optional)
To populate MongoDB with 20+ artisan menu items:

```bash
npm run seed
```

### 5. Start Development Servers
Run both backend API and frontend Vite server concurrently:

```bash
npm run dev
```

Or run them individually:
```bash
# Terminal 1: Backend (http://localhost:5000)
npm run server

# Terminal 2: Frontend (http://localhost:5173)
npm run client
```

---

## 📁 Project Structure

```text
web3/
├── client/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── src/
│       ├── context/            # Cart, Atmosphere Theme, Ambient Audio contexts
│       ├── three/              # 3D Cup, Steam, Beans, Leaves, Lighting, Canvas
│       ├── components/         # Navbar, Footer, CartDrawer, ProductModal, Lightbox, etc.
│       ├── sections/           # Hero, BrandIntro, Signatures, Menu, Craft, Reserve, etc.
│       ├── services/           # Resilient API service
│       ├── data/               # Static menu & curated gallery data
│       ├── App.jsx
│       └── main.jsx
│
├── server/
│   ├── package.json
│   ├── server.js               # Express server entrypoint
│   ├── config/db.js            # Resilient MongoDB connector
│   ├── models/                 # Product, Order, Reservation, Contact schemas
│   ├── controllers/            # CRUD and business logic controllers
│   ├── routes/                 # Express API routes
│   └── seed/                   # Database seed script & dataset
│
├── .env.example
├── .gitignore
└── README.md
```

---

## 📍 Visit AERÉ
- **Address**: Plot 14, Main Avenue, Phase II, Model Town, New Delhi, 110009
- **Hours**: Monday – Sunday, 8:00 AM – 10:30 PM
- **Contact**: +91 98110 54321 • hello@aerecoffee.in

