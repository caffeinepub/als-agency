import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type * as THREE from "three";

function FloatingIcosahedron({
  position,
  scale,
  speed,
  rotAxis,
}: {
  position: [number, number, number];
  scale: number;
  speed: number;
  rotAxis: [number, number, number];
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const timeOffset = useRef(Math.random() * Math.PI * 2);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime * speed + timeOffset.current;
    meshRef.current.rotation.x = t * rotAxis[0];
    meshRef.current.rotation.y = t * rotAxis[1];
    meshRef.current.rotation.z = t * rotAxis[2];
    meshRef.current.position.y = position[1] + Math.sin(t * 0.5) * 0.3;
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <icosahedronGeometry args={[1, 1]} />
      <meshStandardMaterial
        color="#3b82f6"
        wireframe
        transparent
        opacity={0.35}
        emissive="#60a5fa"
        emissiveIntensity={0.4}
      />
    </mesh>
  );
}

function FloatingTorusKnot({
  position,
  scale,
  speed,
}: {
  position: [number, number, number];
  scale: number;
  speed: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const timeOffset = useRef(Math.random() * Math.PI * 2);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime * speed + timeOffset.current;
    meshRef.current.rotation.x = t * 0.3;
    meshRef.current.rotation.y = t * 0.5;
    meshRef.current.position.y = position[1] + Math.sin(t * 0.4) * 0.4;
    meshRef.current.position.x = position[0] + Math.cos(t * 0.3) * 0.2;
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <torusKnotGeometry args={[0.6, 0.18, 80, 16]} />
      <meshStandardMaterial
        color="#1d4ed8"
        wireframe
        transparent
        opacity={0.25}
        emissive="#3b82f6"
        emissiveIntensity={0.3}
      />
    </mesh>
  );
}

function FloatingOctahedron({
  position,
  scale,
  speed,
}: {
  position: [number, number, number];
  scale: number;
  speed: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const timeOffset = useRef(Math.random() * Math.PI * 2);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime * speed + timeOffset.current;
    meshRef.current.rotation.x = t * 0.4;
    meshRef.current.rotation.y = t * 0.6;
    meshRef.current.rotation.z = t * 0.2;
    meshRef.current.position.y = position[1] + Math.sin(t * 0.6) * 0.25;
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color="#60a5fa"
        wireframe
        transparent
        opacity={0.3}
        emissive="#93c5fd"
        emissiveIntensity={0.2}
      />
    </mesh>
  );
}

function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 120;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 4;
  }

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#60a5fa"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 60 }}
      style={{ background: "transparent" }}
      dpr={[1, 1.5]}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color="#3b82f6" />
      <pointLight position={[-5, -5, 3]} intensity={0.8} color="#1d4ed8" />

      {/* Icosahedrons */}
      <FloatingIcosahedron
        position={[-4, 1.5, -2]}
        scale={1.2}
        speed={0.18}
        rotAxis={[0.3, 0.5, 0.2]}
      />
      <FloatingIcosahedron
        position={[4.5, -1, -1]}
        scale={0.9}
        speed={0.22}
        rotAxis={[0.5, 0.3, 0.4]}
      />
      <FloatingIcosahedron
        position={[-2.5, -2.5, -3]}
        scale={0.7}
        speed={0.15}
        rotAxis={[0.2, 0.6, 0.3]}
      />
      <FloatingIcosahedron
        position={[3, 2.5, -3]}
        scale={1.5}
        speed={0.12}
        rotAxis={[0.4, 0.2, 0.5]}
      />

      {/* Torus knots */}
      <FloatingTorusKnot position={[-5, -0.5, -2]} scale={0.6} speed={0.15} />
      <FloatingTorusKnot position={[2, -2.5, -4]} scale={0.5} speed={0.2} />

      {/* Octahedrons */}
      <FloatingOctahedron position={[1.5, 2, -2]} scale={0.8} speed={0.25} />
      <FloatingOctahedron position={[-3.5, 2.5, -4]} scale={0.6} speed={0.18} />
      <FloatingOctahedron position={[5, 0.5, -3]} scale={1.0} speed={0.14} />

      {/* Particle field */}
      <ParticleField />
    </Canvas>
  );
}
