import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

export type SceneVariant = 'building' | 'wellness' | 'experience' | 'reviews' | 'contact' | 'events';

function VariantSculpture({ variant }: { variant: SceneVariant }) {
  const groupRef = useRef<THREE.Group>(null);
  const floatRef = useRef<THREE.Group>(null);
  const primaryRef = useRef<THREE.Mesh>(null);
  const secondaryRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.28 + t * 0.12,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.2,
        0.04
      );
    }
    if (floatRef.current) {
      floatRef.current.position.y = Math.sin(t * 1.4) * 0.16;
    }
    if (primaryRef.current) {
      primaryRef.current.rotation.x = t * 0.18;
      primaryRef.current.rotation.z = t * 0.14;
    }
    if (secondaryRef.current) {
      secondaryRef.current.rotation.y = -t * 0.22;
      secondaryRef.current.rotation.x = Math.sin(t * 0.4) * 0.25;
    }
  });

  const particles = useMemo(() => {
    const count = 110;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 9;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    return pos;
  }, []);

  return (
    <group ref={groupRef}>
      <group ref={floatRef}>
        {variant === 'building' && (
          <>
            <mesh ref={primaryRef}>
              <boxGeometry args={[2.1, 2.8, 2.1]} />
              <meshStandardMaterial color="#C9A24B" wireframe transparent opacity={0.45} />
            </mesh>
            <mesh ref={secondaryRef}>
              <octahedronGeometry args={[1.35, 0]} />
              <meshStandardMaterial color="#C9A24B" metalness={0.9} roughness={0.2} transparent opacity={0.35} />
            </mesh>
          </>
        )}

        {variant === 'wellness' && (
          <>
            <mesh ref={primaryRef}>
              <torusKnotGeometry args={[1.25, 0.34, 120, 20]} />
              <meshStandardMaterial color="#C9A24B" metalness={0.88} roughness={0.22} wireframe />
            </mesh>
            <mesh ref={secondaryRef}>
              <icosahedronGeometry args={[0.9, 1]} />
              <meshStandardMaterial color="#E2C174" metalness={0.9} roughness={0.18} transparent opacity={0.35} />
            </mesh>
          </>
        )}

        {variant === 'experience' && (
          <>
            <mesh ref={primaryRef}>
              <torusGeometry args={[1.9, 0.04, 16, 100]} />
              <meshStandardMaterial color="#C9A24B" metalness={0.95} roughness={0.15} />
            </mesh>
            <mesh ref={secondaryRef} rotation={[Math.PI / 3, 0, 0]}>
              <dodecahedronGeometry args={[1.15, 0]} />
              <meshStandardMaterial color="#E2C174" wireframe transparent opacity={0.5} />
            </mesh>
          </>
        )}

        {variant === 'reviews' && (
          <>
            <mesh ref={primaryRef}>
              <icosahedronGeometry args={[1.65, 0]} />
              <meshStandardMaterial color="#C9A24B" wireframe transparent opacity={0.5} />
            </mesh>
            <mesh ref={secondaryRef}>
              <octahedronGeometry args={[0.95, 0]} />
              <meshStandardMaterial color="#E2C174" metalness={0.92} roughness={0.15} />
            </mesh>
          </>
        )}

        {variant === 'contact' && (
          <>
            <mesh ref={primaryRef}>
              <torusGeometry args={[1.75, 0.035, 16, 90]} />
              <meshStandardMaterial color="#C9A24B" metalness={0.9} roughness={0.2} />
            </mesh>
            <mesh ref={secondaryRef}>
              <sphereGeometry args={[1.1, 24, 24]} />
              <meshStandardMaterial color="#C9A24B" wireframe transparent opacity={0.4} />
            </mesh>
          </>
        )}

        {variant === 'events' && (
          <>
            <mesh ref={primaryRef}>
              <octahedronGeometry args={[1.55, 1]} />
              <meshStandardMaterial color="#FFE18D" wireframe transparent opacity={0.5} />
            </mesh>
            <mesh ref={secondaryRef} rotation={[Math.PI / 4, 0, 0]}>
              <torusGeometry args={[2.0, 0.04, 16, 100]} />
              <meshStandardMaterial color="#C9A24B" metalness={0.85} roughness={0.2} />
            </mesh>
          </>
        )}
      </group>

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.055} color="#E2C174" transparent opacity={0.6} blending={THREE.AdditiveBlending} depthWrite={false} />
      </points>
    </group>
  );
}

export const PageThreeScene: React.FC<{ variant: SceneVariant }> = ({ variant }) => {
  return (
    <div className="w-full h-full min-h-[220px] sm:min-h-[260px] lg:min-h-[320px] relative">
      <WebGLErrorBoundary>
        <Canvas
          camera={{ position: [0, 0, 6], fov: 45 }}
          dpr={[1, 1.5]}
          style={{ background: 'transparent' }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
        >
          <ambientLight intensity={1.4} />
          <directionalLight position={[4, 5, 5]} intensity={2.5} color="#fff7e2" />
          <pointLight position={[-4, -3, -2]} intensity={1.6} color="#C9A24B" />
          <VariantSculpture variant={variant} />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
};
