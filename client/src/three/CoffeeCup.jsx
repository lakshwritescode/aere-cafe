import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function CoffeeCup({ mousePosition }) {
  const groupRef = useRef();
  const cupBodyRef = useRef();

  // Create procedural latte art texture
  const latteArtTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Base rich espresso crema gradient
    const grad = ctx.createRadialGradient(256, 256, 10, 256, 256, 256);
    grad.addColorStop(0, '#5C381E');
    grad.addColorStop(0.5, '#452611');
    grad.addColorStop(0.85, '#2D1609');
    grad.addColorStop(1, '#1A0B04');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    // Golden Crema Ring
    ctx.strokeStyle = 'rgba(212, 163, 115, 0.4)';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(256, 256, 210, 0, Math.PI * 2);
    ctx.stroke();

    // Foam heart / rosette petals
    ctx.save();
    ctx.translate(256, 256);

    // Multi-layer cream heart
    const drawHeart = (scale, alpha, yOffset) => {
      ctx.save();
      ctx.translate(0, yOffset);
      ctx.scale(scale, scale);
      ctx.beginPath();
      ctx.moveTo(0, -30);
      ctx.bezierCurveTo(40, -90, 110, -50, 110, 10);
      ctx.bezierCurveTo(110, 60, 40, 100, 0, 140);
      ctx.bezierCurveTo(-40, 100, -110, 60, -110, 10);
      ctx.bezierCurveTo(-110, -50, -40, -90, 0, -30);
      ctx.fillStyle = `rgba(250, 246, 238, ${alpha})`;
      ctx.fill();
      ctx.restore();
    };

    drawHeart(0.9, 0.85, -20);
    drawHeart(0.65, 0.95, -10);
    drawHeart(0.42, 0.98, 5);

    // Center espresso draw-through line
    ctx.strokeStyle = 'rgba(80, 42, 18, 0.75)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, -120);
    ctx.lineTo(0, 140);
    ctx.stroke();

    ctx.restore();

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.ClampToEdgeWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    return texture;
  }, []);

  // Frame animation: gentle floating & mouse tilt
  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    // Gentle hovering
    groupRef.current.position.y = Math.sin(t * 1.2) * 0.06;

    // Smooth subtle mouse tilt parallax
    if (mousePosition) {
      const targetRotX = (mousePosition.y * 0.15);
      const targetRotY = (mousePosition.x * 0.25) + Math.sin(t * 0.4) * 0.05;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, delta * 2.5);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, delta * 2.5);
    } else {
      groupRef.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]} dispose={null}>
      {/* --- CERAMIC CUP BODY --- */}
      <group position={[0, -0.4, 0]}>
        {/* Main Tapered Cup */}
        <mesh castShadow receiveShadow position={[0, 0.9, 0]}>
          <cylinderGeometry args={[1.25, 0.95, 1.8, 48, 1, true]} />
          <meshStandardMaterial
            color="#221814"
            roughness={0.25}
            metalness={0.1}
            envMapIntensity={1.2}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Cup Outer Base */}
        <mesh castShadow receiveShadow position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.95, 0.9, 0.1, 48]} />
          <meshStandardMaterial color="#1E1410" roughness={0.3} metalness={0.1} />
        </mesh>

        {/* Cup Inner Bottom */}
        <mesh position={[0, 0.1, 0]}>
          <circleGeometry args={[0.92, 48]} />
          <meshStandardMaterial color="#1A110E" roughness={0.3} />
        </mesh>

        {/* Cup Ceramic Golden Rim */}
        <mesh position={[0, 1.8, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.25, 0.05, 16, 48]} />
          <meshStandardMaterial
            color="#D4A373"
            metalness={0.7}
            roughness={0.2}
            envMapIntensity={2.0}
          />
        </mesh>

        {/* Cup Handle */}
        <mesh castShadow position={[1.4, 0.9, 0]} rotation={[0, 0, -Math.PI / 8]}>
          <torusGeometry args={[0.55, 0.11, 16, 32, Math.PI * 1.3]} />
          <meshStandardMaterial
            color="#221814"
            roughness={0.25}
            metalness={0.1}
          />
        </mesh>

        {/* --- COFFEE LIQUID SURFACE & LATTE ART --- */}
        <mesh position={[0, 1.62, 0]} rotation={[-Math.PI / 2, 0, -Math.PI / 4]}>
          <circleGeometry args={[1.2, 48]} />
          <meshStandardMaterial
            map={latteArtTexture}
            roughness={0.35}
            metalness={0.05}
          />
        </mesh>

        {/* --- CERAMIC SAUCER PLATE --- */}
        <group position={[0, -0.05, 0]}>
          {/* Flat Center of Saucer */}
          <mesh receiveShadow position={[0, 0, 0]}>
            <cylinderGeometry args={[1.4, 1.35, 0.08, 48]} />
            <meshStandardMaterial color="#221814" roughness={0.25} metalness={0.1} />
          </mesh>

          {/* Curved Outer Rim of Saucer */}
          <mesh receiveShadow position={[0, 0.08, 0]}>
            <cylinderGeometry args={[2.1, 1.4, 0.12, 48, 1, true]} />
            <meshStandardMaterial color="#221814" roughness={0.25} metalness={0.1} side={THREE.DoubleSide} />
          </mesh>

          {/* Gold Accent Rim on Saucer */}
          <mesh position={[0, 0.14, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[2.1, 0.035, 16, 48]} />
            <meshStandardMaterial color="#D4A373" metalness={0.7} roughness={0.2} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

