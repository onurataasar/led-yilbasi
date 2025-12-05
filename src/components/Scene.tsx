'use client';

import { Canvas } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import Snow from './Snow';
import ContestantNodes from './ContestantNodes';
import { Suspense } from 'react';

export default function Scene() {
  return (
    <div className="w-full h-screen bg-gradient-to-b from-[#0f172a] to-[#1e293b]">
      <Canvas camera={{ position: [0, 0, 12], fov: 50 }}>
        <Suspense fallback={null}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
            <Snow />
            <ContestantNodes />
        </Suspense>
      </Canvas>
    </div>
  );
}
