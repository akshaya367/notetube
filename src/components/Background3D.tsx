"use client";

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Sphere } from '@react-three/drei';
import * as THREE from 'three';

function FloatingShapes() {
  const meshRef1 = useRef<THREE.Mesh>(null);
  const meshRef2 = useRef<THREE.Mesh>(null);
  const meshRef3 = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef1.current) {
      meshRef1.current.rotation.x = time * 0.2;
      meshRef1.current.rotation.y = time * 0.3;
    }
    if (meshRef2.current) {
      meshRef2.current.rotation.x = time * -0.1;
      meshRef2.current.rotation.y = time * 0.2;
    }
    if (meshRef3.current) {
      meshRef3.current.rotation.y = time * 0.5;
    }
  });

  return (
    <>
      <Float speed={1.5} rotationIntensity={1.5} floatIntensity={2}>
        <mesh ref={meshRef1} position={[3, 2, -3]}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#6366f1" wireframe opacity={0.5} transparent />
        </mesh>
      </Float>

      <Float speed={2} rotationIntensity={2} floatIntensity={1.5}>
        <mesh ref={meshRef2} position={[-4, -1, -5]}>
          <torusGeometry args={[1.5, 0.4, 16, 50]} />
          <meshStandardMaterial color="#c026d3" wireframe opacity={0.3} transparent />
        </mesh>
      </Float>
      
      <Float speed={1} rotationIntensity={1} floatIntensity={3}>
        <mesh ref={meshRef3} position={[4, -3, -4]}>
           <octahedronGeometry args={[1.2, 0]} />
           <meshStandardMaterial color="#3b82f6" wireframe opacity={0.4} transparent />
        </mesh>
      </Float>

      {/* Floating dust particles */}
       {Array.from({ length: 15 }).map((_, i) => (
         <Float key={i} speed={1} rotationIntensity={1} floatIntensity={2}>
            <Sphere args={[0.05, 8, 8]} position={[
              (Math.random() - 0.5) * 15, 
              (Math.random() - 0.5) * 15, 
              (Math.random() - 0.5) * 5 - 2
            ]}>
              <meshBasicMaterial color="#ffffff" transparent opacity={Math.random() * 0.5 + 0.1} />
            </Sphere>
         </Float>
       ))}
    </>
  );
}

export default function Background3D() {
  return (
    <div className="fixed inset-0 z-[-1] bg-background bg-gradient-to-b from-[#0a0a0f] to-[#12121a]">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#8b5cf6" />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#ec4899" />
        <Stars radius={50} depth={50} count={3000} factor={3} saturation={0} fade speed={1} />
        <FloatingShapes />
      </Canvas>
    </div>
  );
}
