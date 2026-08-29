import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function SteamParticles({ enabled = true, count = 35 }) {
  const pointsRef = useRef();

  // Create soft radial glow steam particle texture
  const particleTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255, 250, 240, 0.45)');
    grad.addColorStop(0.3, 'rgba(250, 240, 225, 0.25)');
    grad.addColorStop(0.7, 'rgba(230, 220, 205, 0.08)');
    grad.addColorStop(1, 'rgba(230, 220, 205, 0)');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);

    return new THREE.CanvasTexture(canvas);
  }, []);

  // Generate particle positions, velocities, and lifespan offsets
  const { positions, initialData } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const data = [];

    for (let i = 0; i < count; i++) {
      const radius = 0.1 + Math.random() * 0.45;
      const theta = Math.random() * Math.PI * 2;
      const x = Math.cos(theta) * radius;
      const z = Math.sin(theta) * radius;
      const y = 1.3 + Math.random() * 2.2;

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      data.push({
        baseRadius: radius,
        angle: theta,
        speedY: 0.008 + Math.random() * 0.012,
        swaySpeed: 0.8 + Math.random() * 1.2,
        swayAmp: 0.15 + Math.random() * 0.2,
        phase: Math.random() * Math.PI * 2,
        maxHeight: 3.6 + Math.random() * 1.2,
      });
    }

    return { positions: pos, initialData: data };
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current || !enabled) return;
    const t = state.clock.getElapsedTime();
    const posAttr = pointsRef.current.geometry.attributes.position;
    const arr = posAttr.array;

    for (let i = 0; i < count; i++) {
      const d = initialData[i];
      let y = arr[i * 3 + 1] + d.speedY;

      // Reset when particle reaches top
      if (y > d.maxHeight) {
        y = 1.35;
      }

      // Height ratio 0 to 1
      const progress = (y - 1.35) / (d.maxHeight - 1.35);

      // Expansion and gentle curling turbulence
      const curlX = Math.sin(t * d.swaySpeed + d.phase + y * 2.0) * (d.swayAmp * progress);
      const curlZ = Math.cos(t * d.swaySpeed * 0.8 + d.phase + y * 1.5) * (d.swayAmp * progress);

      arr[i * 3] = Math.cos(d.angle) * (d.baseRadius + progress * 0.6) + curlX;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = Math.sin(d.angle) * (d.baseRadius + progress * 0.6) + curlZ;
    }

    posAttr.needsUpdate = true;
  });

  if (!enabled) return null;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        map={particleTexture}
        size={0.65}
        transparent
        opacity={0.35}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

