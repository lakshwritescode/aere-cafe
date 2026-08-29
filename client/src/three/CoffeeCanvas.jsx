import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Coffee, Sparkles } from 'lucide-react';
import { CoffeeCup } from './CoffeeCup';
import { SteamParticles } from './SteamParticles';
import { FloatingBeans } from './FloatingBeans';
import { FloatingLeaves } from './FloatingLeaves';
import { EnvironmentLighting } from './EnvironmentLighting';
import { useThemeMood } from '../context/ThemeContext';
import { ErrorBoundary } from '../components/ErrorBoundary';

function CanvasFallback() {
  return (
    <div className="relative w-full h-full min-h-[380px] lg:min-h-[500px] flex flex-col items-center justify-center p-6 text-center">
      {/* 2D Fallback Decorative Coffee Illustration */}
      <div className="relative w-48 h-48 sm:w-60 sm:h-60 rounded-full border-2 border-aere-caramel/30 bg-gradient-to-b from-aere-card to-aere-surface flex items-center justify-center shadow-2xl overflow-hidden group">
        <div className="absolute inset-0 bg-radial-gradient opacity-40" />
        <img
          src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop"
          alt="AERÉ Signature Coffee"
          className="w-full h-full object-cover rounded-full p-3 brightness-95 group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-aere-surface/80 via-transparent to-transparent rounded-full" />
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-mono text-aere-caramel border border-white/10 whitespace-nowrap">
          ☕ AERÉ Single-Origin
        </div>
      </div>
      <p className="text-xs font-mono text-aere-muted mt-4">
        ✦ Single Estate • Chikmagalur AA ✦
      </p>
    </div>
  );
}

export function CoffeeCanvas() {
  const { steamEnabled, particlesEnabled } = useThemeMood();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    // Check WebGL support
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setWebglSupported(false);
      }
    } catch {
      setWebglSupported(false);
    }

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleMouseMove = (e) => {
    try {
      const { clientX, clientY, currentTarget } = e;
      if (!currentTarget) return;
      const { width, height, left, top } = currentTarget.getBoundingClientRect();
      const x = ((clientX - left) / width) * 2 - 1;
      const y = -(((clientY - top) / height) * 2 - 1);
      setMousePosition({ x, y });
    } catch {
      // Ignore mouse parallax calculation errors
    }
  };

  if (!webglSupported) {
    return <CanvasFallback />;
  }

  return (
    <ErrorBoundary fallback={<CanvasFallback />}>
      <div
        className="relative w-full h-full min-h-[420px] lg:min-h-[560px] cursor-grab active:cursor-grabbing select-none"
        onMouseMove={handleMouseMove}
      >
        <Canvas
          shadows
          camera={{
            position: isMobile ? [0, 2.4, 5.8] : [0, 2.6, 4.8],
            fov: isMobile ? 48 : 42,
          }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          onCreated={({ gl }) => {
            gl.setClearColor('#000000', 0);
          }}
        >
          <Suspense fallback={null}>
            <EnvironmentLighting />

            <group position={[0, -0.4, 0]}>
              <CoffeeCup mousePosition={mousePosition} />
              <SteamParticles enabled={steamEnabled} count={isMobile ? 20 : 35} />
              {particlesEnabled && <FloatingBeans count={isMobile ? 5 : 8} />}
              {particlesEnabled && <FloatingLeaves count={isMobile ? 4 : 7} />}
            </group>

            <OrbitControls
              enableZoom={false}
              enablePan={false}
              maxPolarAngle={Math.PI / 2 + 0.15}
              minPolarAngle={Math.PI / 4}
              maxAzimuthAngle={Math.PI / 4}
              minAzimuthAngle={-Math.PI / 4}
              dampingFactor={0.06}
            />
          </Suspense>
        </Canvas>

        {/* Subtle touch hint on mobile */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 pointer-events-none text-xs tracking-widest text-aere-caramel/60 uppercase font-mono">
          ✦ Drag to rotate coffee ✦
        </div>
      </div>
    </ErrorBoundary>
  );
}
