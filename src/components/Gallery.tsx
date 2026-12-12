"use client";

import { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Room from "./Room";
import ArtFrame from "./ArtFrame";
import type { ArtPiece } from "@/lib/types";
import { ROOM_HEIGHT, computeSlots } from "@/lib/layout";

interface GalleryProps {
  pieces: ArtPiece[];
}

function Scene({ pieces }: GalleryProps) {
  const slots = useMemo(() => computeSlots(pieces.length), [pieces.length]);

  return (
    <>
      <fog attach="fog" args={["#0a0606", 1, 22]} />
      <color attach="background" args={["#0a0606"]} />

      <ambientLight intensity={1.4} color="#9999bb" />
      <pointLight position={[0, ROOM_HEIGHT - 0.5, 0]} intensity={90} color="#ff9944" distance={20} decay={2} />

      <Room />

      {pieces.map((piece, i) => {
        const slot = slots[i];
        if (!slot) return null;
        return (
          <ArtFrame
            key={piece.id}
            piece={piece}
            position={slot.position}
            rotation={slot.rotation}
            maxWidth={slot.maxWidth}
          />
        );
      })}

      <OrbitControls
        target={[0, ROOM_HEIGHT / 2, 0]}
        maxDistance={10}
        minDistance={2}
        maxPolarAngle={Math.PI * 0.85}
        minPolarAngle={Math.PI * 0.1}
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.5}
      />
    </>
  );
}

export default function Gallery({ pieces }: GalleryProps) {
  return (
    <Canvas
      shadows
      camera={{ position: [0, ROOM_HEIGHT / 2, 6], fov: 60 }}
      gl={{ antialias: true, toneMapping: 3 }}
      className="!fixed inset-0"
    >
      <Suspense fallback={null}>
        <Scene pieces={pieces} />
      </Suspense>
    </Canvas>
  );
}
