'use client';

import { useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';

function Knot() {
  const ref = useRef<THREE.Mesh>(null!);
  const [hovered, setHovered] = useState(false);
  const [hue, setHue] = useState(0.62);

  useFrame((_, delta) => {
    ref.current.rotation.x += delta * 0.25;
    ref.current.rotation.y += delta * 0.35;
  });

  return (
    <mesh
      ref={ref}
      scale={hovered ? 1.15 : 1}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={() => setHue(Math.random())}
    >
      <torusKnotGeometry args={[1.2, 0.4, 220, 32]} />
      <meshStandardMaterial color={new THREE.Color().setHSL(hue, 0.75, 0.6)} metalness={0.6} roughness={0.25} />
    </mesh>
  );
}

function Orbiters() {
  const group = useRef<THREE.Group>(null!);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    group.current.children.forEach((child, i) => {
      const a = t * (0.4 + i * 0.07) + (i / 6) * Math.PI * 2;
      const r = 2.8 + (i % 2) * 0.5;
      child.position.set(Math.cos(a) * r, Math.sin(a * 1.3) * 1.2, Math.sin(a) * r);
    });
  });
  return (
    <group ref={group}>
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={i}>
          <sphereGeometry args={[0.18, 24, 24]} />
          <meshStandardMaterial
            color={new THREE.Color().setHSL(i / 6, 0.8, 0.6)}
            emissive={new THREE.Color().setHSL(i / 6, 0.8, 0.3)}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function Scene() {
  return (
    <Canvas camera={{ position: [0, 1.2, 7], fov: 60 }} dpr={[1, 2]}>
      <color attach="background" args={['#05060f']} />
      <fog attach="fog" args={['#05060f', 12, 40]} />
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={80} color="#7aa2ff" />
      <pointLight position={[-6, -2, -4]} intensity={60} color="#ff6ad5" />
      <Knot />
      <Orbiters />
      <gridHelper args={[40, 40, '#3a4a8a', '#1a2145']} position={[0, -3, 0]} />
      <Stars radius={60} depth={40} count={1500} factor={3} fade />
      <OrbitControls enableDamping minDistance={3} maxDistance={20} />
    </Canvas>
  );
}
