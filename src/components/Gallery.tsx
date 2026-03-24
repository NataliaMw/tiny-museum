"use client";

import { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Room, { ROOM_WIDTH, ROOM_DEPTH, ROOM_HEIGHT } from "./Room";
import ArtFrame from "./ArtFrame";
import type { ArtPiece } from "@/lib/types";

interface GalleryProps {
  pieces: ArtPiece[];
}

interface WallSlot {
  position: [number, number, number];
  rotation: [number, number, number];
}

function computeSlots(count: number): WallSlot[] {
  const slots: WallSlot[] = [];
  const y = ROOM_HEIGHT / 2 + 0.2;
  const offset = 0.05;

  const walls: { maxSlots: number; getSlot: (i: number, total: number) => WallSlot }[] = [
    {
      maxSlots: 4,
      getSlot: (i, total) => {
        const spacing = (ROOM_WIDTH - 3) / (total + 1);
        const x = -ROOM_WIDTH / 2 + 1.5 + spacing * (i + 1);
        return { position: [x, y, -ROOM_DEPTH / 2 + offset], rotation: [0, 0, 0] };
      },
    },
    {
      maxSlots: 4,
      getSlot: (i, total) => {
        const spacing = (ROOM_WIDTH - 3) / (total + 1);
        const x = ROOM_WIDTH / 2 - 1.5 - spacing * (i + 1);
        return { position: [x, y, ROOM_DEPTH / 2 - offset], rotation: [0, Math.PI, 0] };
      },
    },
    {
      maxSlots: 3,
      getSlot: (i, total) => {
        const spacing = (ROOM_DEPTH - 3) / (total + 1);
        const z = -ROOM_DEPTH / 2 + 1.5 + spacing * (i + 1);
        return { position: [-ROOM_WIDTH / 2 + offset, y, z], rotation: [0, Math.PI / 2, 0] };
      },
    },
    {
      maxSlots: 3,
      getSlot: (i, total) => {
        const spacing = (ROOM_DEPTH - 3) / (total + 1);
        const z = ROOM_DEPTH / 2 - 1.5 - spacing * (i + 1);
        return { position: [ROOM_WIDTH / 2 - offset, y, z], rotation: [0, -Math.PI / 2, 0] };
      },
    },
  ];

  let remaining = count;
  for (const wall of walls) {
    if (remaining <= 0) break;
    const slotsOnWall = Math.min(wall.maxSlots, remaining);
    for (let i = 0; i < slotsOnWall; i++) {
      slots.push(wall.getSlot(i, slotsOnWall));
    }
    remaining -= slotsOnWall;
  }

  return slots;
}

function Scene({ pieces }: GalleryProps) {
  const slots = useMemo(() => computeSlots(pieces.length), [pieces.length]);

  return (
    <>
      <fog attach="fog" args={["#0a0606", 1, 22]} />
      <color attach="background" args={["#0a0606"]} />

      <ambientLight intensity={0.08} color="#8888aa" />
      <pointLight position={[0, ROOM_HEIGHT - 0.5, 0]} intensity={1.5} color="#ff9944" distance={15} decay={2} />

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
