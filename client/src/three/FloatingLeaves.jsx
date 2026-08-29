import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Single Botanical Leaf mesh
function SingleLeaf() {
  const leafShape = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(0.25, 0.4, 0.35, 0.9, 0, 1.4);
    shape.bezierCurveTo(-0.35, 0.9, -0.25, 0.4, 0, 0);
    return shape;
  }, []);

  return (
    <group scale={[0.35, 0.35, 0.35]}>
      {/* Leaf surface */}
      <mesh castShadow receiveShadow>
        <shapeGeometry args={[leafShape]} />
        <meshStandardMaterial
          color="#5F6F52"
          roughness={0.4}
          metalness={0.05}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Center vein */}
      <mesh position={[0, 0.7, 0.01]}>
        <cylinderGeometry args={[0.015, 0.005, 1.3, 8]} />
        <meshStandardMaterial color="#3E4A35" roughness={0.6} />
      </mesh>
    </group>
  );
}

export function FloatingLeaves({ count = 6 }) {
  const groupRef = useRef();

  const leavesData = useMemo(() => {
    const data = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + 0.5;
      const radius = 2.8 + Math.random() * 1.8;
      const height = -0.2 + Math.random() * 3.2;

      data.push({
        baseX: Math.cos(angle) * radius,
        baseY: height,
        baseZ: Math.sin(angle) * radius,
        rotSpeedX: 0.4 + Math.random() * 0.4,
        rotSpeedY: 0.5 + Math.random() * 0.5,
        swaySpeed: 0.6 + Math.random() * 0.6,
        swayAmp: 0.2 + Math.random() * 0.2,
        phase: Math.random() * Math.PI * 2,
        scale: 0.7 + Math.random() * 0.4,
      });
    }
    return data;
  }, [count]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    groupRef.current.children.forEach((child, index) => {
      const d = leavesData[index];
      if (!d) return;

      child.position.y = d.baseY + Math.sin(t * d.swaySpeed + d.phase) * d.swayAmp;
      child.position.x = d.baseX + Math.cos(t * (d.swaySpeed * 0.7) + d.phase) * 0.2;
      child.position.z = d.baseZ + Math.sin(t * (d.swaySpeed * 0.7) + d.phase) * 0.2;

      child.rotation.x = Math.sin(t * d.rotSpeedX + d.phase) * 0.4;
      child.rotation.y += 0.005 * d.rotSpeedY;
      child.rotation.z = Math.cos(t * d.rotSpeedX * 0.8 + d.phase) * 0.3;
    });
  });

  return (
    <group ref={groupRef}>
      {leavesData.map((d, idx) => (
        <group
          key={idx}
          position={[d.baseX, d.baseY, d.baseZ]}
          scale={[d.scale, d.scale, d.scale]}
        >
          <SingleLeaf />
        </group>
      ))}
    </group>
  );
}

