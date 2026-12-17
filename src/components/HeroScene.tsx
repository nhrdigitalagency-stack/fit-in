import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

function LightningBoltMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const floatRef = useRef<THREE.Group>(null);
  const boltRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);

  const boltGeometry = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 4);
    s.lineTo(-1.5, 1);
    s.lineTo(0.5, 0.5);
    s.lineTo(-1, -4);
    s.lineTo(3, -0.5);
    s.lineTo(1, 0);
    s.lineTo(2, 4);
    s.closePath();

    const geo = new THREE.ExtrudeGeometry(s, {
      steps: 1,
      depth: 0.65,
      bevelEnabled: true,
      bevelThickness: 0.16,
      bevelSize: 0.12,
      bevelSegments: 5,
    });
    geo.center();
    return geo;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      const targetRotY = state.pointer.x * 0.35;
      const targetRotX = -state.pointer.y * 0.25;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.06);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.06);
    }
    if (floatRef.current) {
      floatRef.current.position.y = Math.sin(t * 1.6) * 0.22;
    }
    if (boltRef.current) {
      boltRef.current.rotation.y = t * 0.45;
      boltRef.current.rotation.z = Math.sin(t * 0.6) * 0.08;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.18;
      outerRingRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.3) * 0.15;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -t * 0.28;
      innerRingRef.current.rotation.y = Math.cos(t * 0.35) * 0.25;
    }
  });

  return (
    <group ref={groupRef}>
      <group ref={floatRef}>
        <mesh ref={boltRef} geometry={boltGeometry} scale={[0.52, 0.52, 0.52]}>
          <meshStandardMaterial
            color="#D9B254"
            metalness={0.62}
            roughness={0.26}
            emissive="#8a661a"
            emissiveIntensity={0.38}
          />
        </mesh>
      </group>

      {/* Orbital Luxury Gold Rings */}
      <mesh ref={outerRingRef} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[3.1, 0.025, 16, 100]} />
        <meshStandardMaterial color="#E2C174" metalness={0.9} roughness={0.2} transparent opacity={0.65} />
      </mesh>

      <mesh ref={innerRingRef} rotation={[-Math.PI / 4, -0.3, 0]}>
        <torusGeometry args={[2.5, 0.018, 16, 90]} />
        <meshStandardMaterial color="#C9A24B" metalness={0.9} roughness={0.25} transparent opacity={0.45} />
      </mesh>
    </group>
  );
}

function GoldenParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 220;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.06;
    pointsRef.current.rotation.x = Math.sin(t * 0.15) * 0.06;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#E2C174"
        transparent
        opacity={0.75}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

export const HeroScene: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[320px] sm:min-h-[380px] lg:min-h-[520px] relative pointer-events-auto">
      <WebGLErrorBoundary>
        <Canvas
          camera={{ position: [0, 0, 7.6], fov: 48 }}
          dpr={[1, 1.5]}
          style={{ background: 'transparent' }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
        >
          <ambientLight intensity={1.6} />
          <directionalLight position={[5, 6, 6]} intensity={3.0} color="#fff7e2" />
          <directionalLight position={[-4, 2, 5]} intensity={1.8} color="#C9A24B" />
          <pointLight position={[-5, -4, -3]} intensity={1.9} color="#C9A24B" />
          <pointLight position={[3, -3, 4]} intensity={1.4} color="#2874c9" />
          <LightningBoltMesh />
          <GoldenParticles />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
};
