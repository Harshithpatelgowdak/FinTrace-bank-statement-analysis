import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Points,
  PointMaterial,
} from "@react-three/drei";

import { useMemo, useRef } from "react";

import * as THREE from "three";

import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

function SpherePoints({
  positions,
}: {
  positions: Float32Array;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!ref.current) return;

    ref.current.rotation.y += delta * 0.05;
    ref.current.rotation.x += delta * 0.01;
  });

  return (
    <group ref={ref}>
              <Float
        speed={1}
        rotationIntensity={0}
        floatIntensity={0.2}
      >
        <Points
          positions={positions}
          stride={3}
        >
          <PointMaterial
            transparent
            color="#D4AF37"
            size={0.018}
            sizeAttenuation
            depthWrite={false}
          />
        </Points>
      </Float>
    </group>
  );
}

export default function AISphere() {
  const { scrollYProgress } = useScroll();

  const scale = useTransform(
    scrollYProgress,
    [0, 0.12, 0.28, 0.42],
    [1, 1.6, 3.8, 8]
  );

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.45],
    [1, 1]
  );

  const positions = useMemo(() => {
    const p = [];
        for (let i = 0; i < 12000; i++) {
      const r = 2.6;

      const theta =
        Math.random() * Math.PI * 2;

      const phi = Math.acos(
        2 * Math.random() - 1
      );

      p.push(
        r *
          Math.sin(phi) *
          Math.cos(theta),

        r *
          Math.sin(phi) *
          Math.sin(theta),

        r * Math.cos(phi)
      );
    }

    return new Float32Array(p);
  }, []);
    return (
    <motion.div
      style={{
        scale,
        opacity,
      }}
      className="
        absolute
        inset-0
        flex
        items-center
        justify-center
        pointer-events-none
        z-10
      "
    >
      <Canvas
        camera={{
          position: [0, 0, 6],
          fov: 38,
        }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.35} />

        <pointLight
          position={[0, 0, 6]}
          intensity={3}
          color="#D4AF37"
        />

        <pointLight
          position={[5, 5, 5]}
          intensity={1.2}
          color="#FFD54A"
        />

        {/* Sphere */}
        <SpherePoints
          positions={positions}
        />
              </Canvas>

      {/* Soft outer glow */}
      <div
        className="
          absolute
          left-1/2
          top-1/2
          h-[700px]
          w-[700px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#D4AF37]/10
          blur-[180px]
          -z-10
        "
      />
    </motion.div>
  );
}