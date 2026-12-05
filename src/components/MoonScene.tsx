"use client";

import { Suspense, useEffect, useRef } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import * as THREE from "three";

function Moon({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const map = useLoader(THREE.TextureLoader, "/moon/moon.jpg");

  useEffect(() => {
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    map.needsUpdate = true;
  }, [map]);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;

    // The real Moon always shows the same face, so it only rocks slightly
    const sway = reduced ? 0 : Math.sin(t * 0.25) * 0.12;
    const targetY = -Math.PI / 2 + sway + state.pointer.x * 0.18;
    const targetX = 0.1 - state.pointer.y * 0.12;

    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, targetY, Math.min(1, dt * 3));
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, targetX, Math.min(1, dt * 3));
  });

  return (
    <group ref={group} rotation={[0.1, -Math.PI / 2, 0]}>
      <mesh>
        <sphereGeometry args={[1, 128, 128]} />
        <meshStandardMaterial
          map={map}
          bumpMap={map}
          bumpScale={0.04}
          roughness={1}
          metalness={0}
        />
      </mesh>
    </group>
  );
}

export default function MoonScene() {
  const reduced = useReducedMotion() ?? false;

  return (
    <Canvas
      camera={{ position: [0, 0, 3.8], fov: 35 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.12} />
      {/* sunlight from the left, so the right side falls into shadow */}
      <directionalLight position={[-4, 1.2, 3]} intensity={3.4} />
      <Suspense fallback={null}>
        <Moon reduced={reduced} />
      </Suspense>
    </Canvas>
  );
}