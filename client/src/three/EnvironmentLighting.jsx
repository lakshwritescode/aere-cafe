import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { useThemeMood } from '../context/ThemeContext';

export function EnvironmentLighting() {
  const { currentPreset } = useThemeMood();
  const dirLightRef = useRef();
  const ambientRef = useRef();

  useFrame((state, delta) => {
    if (dirLightRef.current) {
      dirLightRef.current.color.lerp(new THREE.Color(currentPreset.mainLightColor), delta * 3);
      dirLightRef.current.intensity = THREE.MathUtils.lerp(
        dirLightRef.current.intensity,
        currentPreset.mainLightIntensity,
        delta * 3
      );
    }
    if (ambientRef.current) {
      ambientRef.current.color.lerp(new THREE.Color(currentPreset.ambientColor), delta * 3);
      ambientRef.current.intensity = THREE.MathUtils.lerp(
        ambientRef.current.intensity,
        currentPreset.ambientIntensity,
        delta * 3
      );
    }
  });

  return (
    <>
      {/* Ambient Fill */}
      <ambientLight ref={ambientRef} color={currentPreset.ambientColor} intensity={currentPreset.ambientIntensity} />

      {/* Main Directional Sun Ray */}
      <directionalLight
        ref={dirLightRef}
        position={[6, 9, 5]}
        color={currentPreset.mainLightColor}
        intensity={currentPreset.mainLightIntensity}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={0.5}
        shadow-camera-far={25}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-bias={-0.0005}
      />

      {/* Rim Light for Ceramic Lustre */}
      <directionalLight
        position={[-6, 4, -4]}
        color={currentPreset.rimLightColor}
        intensity={currentPreset.rimLightIntensity}
      />

      {/* Soft Botanical Green Fill */}
      <pointLight
        position={[0, 4, -2]}
        color={currentPreset.accentLightColor}
        intensity={currentPreset.accentLightIntensity}
        distance={10}
      />

      {/* Soft Ceramic Contact Shadow on Wooden Table */}
      <ContactShadows
        position={[0, -0.45, 0]}
        opacity={0.7}
        scale={6}
        blur={2}
        far={3}
        resolution={512}
        color="#0D0704"
      />
    </>
  );
}

