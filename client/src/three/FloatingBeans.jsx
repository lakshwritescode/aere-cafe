import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Single Coffee Bean geometry
function SingleBean() {
  return (
    <group scale={[0.18, 0.28, 0.14]}>
      {/* Main Bean Body Half 1 */}
      <mesh castShadow position={[-0.22, 0, 0]}>
        <sphereGeometry args={[0.55, 24, 24]} />
        <meshStandardMaterial
          color="#382216"
          roughness={0.4}
          metalness={0.15}
        />
      </mesh>
      {/* Main Bean Body Half 2 */}
      <mesh castShadow position={[0.22, 0, 0]}>
        <sphereGeometry args={[0.55, 24, 24]} />
        <meshStandardMaterial
          color="#341F14"
          roughness={0.4}
          metalness={0.15}
        />
      </mesh>
      {/* Center Roasted Groove */}
      <mesh position={[0, 0, 0.25]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.08, 0.95, 0.3]} />
        <meshStandardMaterial color="#190F0A" roughness={0.9} />
      </mesh>
    </group>
  );
}

export function FloatingBeans({ count = 8 }) {
  const groupRef = useRef();

  const beansData = useMemo(() => {
    const data = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
      const radius = 2.4 + Math.random() * 1.5;
      const height = -0.5 + Math.random() * 2.8;
      data.push({
        baseX: Math.cos(angle) * radius,
        baseY: height,
        baseZ: Math.sin(angle) * radius,
        rotSpeedX: (Math.random() - 0.5) * 1.2,
        rotSpeedY: (Math.random() - 0.5) * 1.5,
        rotSpeedZ: (Math.random() - 0.5) * 1.0,
        bobSpeed: 0.8 + Math.random() * 0.8,
        bobAmp: 0.15 + Math.random() * 0.15,
        phase: Math.random() * Math.PI * 2,
        scale: 0.85 + Math.random() * 0.35,
      });
    }
    return data;
  }, [count]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    groupRef.current.children.forEach((child, index) => {
      const d = beansData[index];
      if (!d) return;

      child.position.y = d.baseY + Math.sin(t * d.bobSpeed + d.phase) * d.bobAmp;
      child.position.x = d.baseX + Math.cos(t * d.bobSpeed * 0.5 + d.phase) * 0.1;
      child.position.z = d.baseZ + Math.sin(t * d.bobSpeed * 0.5 + d.phase) * 0.1;

      child.rotation.x += d.rotSpeedX * 0.01;
      child.rotation.y += d.rotSpeedY * 0.01;
      child.rotation.z += d.rotSpeedZ * 0.01;
    });
  });

  return (
    <group ref={groupRef}>
      {beansData.map((d, idx) => (
        <group
          key={idx}
          position={[d.baseX, d.baseY, d.baseZ]}
          scale={[d.scale, d.scale, d.scale]}
        >
          <SingleBean />
        </group>
      ))}
    </group>
  );
}

