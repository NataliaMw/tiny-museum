"use client";

import { useRef, useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import type { ArtPiece } from "@/lib/types";

interface ArtFrameProps {
  piece: ArtPiece;
  position: [number, number, number];
  rotation: [number, number, number];
  maxWidth: number;
}

function ArtFrameInner({ piece, position, rotation, maxWidth }: ArtFrameProps) {
  const groupRef = useRef<THREE.Group>(null);
  const spotRef = useRef<THREE.SpotLight>(null);
  const texture = useTexture(piece.dataUrl);

  const aspect = piece.width / piece.height;
  const border = 0.08;
  const frameHeight = Math.min(1.8, (maxWidth - border * 2) / aspect);
  const frameWidth = frameHeight * aspect;

  const spotTarget = useMemo(() => {
    const target = new THREE.Object3D();
    target.position.set(position[0], position[1], position[2]);
    return target;
  }, [position]);

  useFrame(() => {
    if (spotRef.current) {
      spotRef.current.target = spotTarget;
    }
  });

  const spotOffset: [number, number, number] = useMemo(() => {
    const dir = new THREE.Euler(...rotation);
    const forward = new THREE.Vector3(0, 0, -1).applyEuler(dir);
    return [
      position[0] + forward.x * 1.5,
      position[1] + 1.8,
      position[2] + forward.z * 1.5,
    ];
  }, [position, rotation]);

  return (
    <>
      <primitive object={spotTarget} />
      <spotLight
        ref={spotRef}
        position={spotOffset}
        intensity={160}
        angle={0.5}
        penumbra={0.7}
        distance={8}
        color="#fff5e0"
        castShadow
      />
      <group ref={groupRef} position={position} rotation={rotation}>
        <mesh position={[0, 0, -0.02]}>
          <boxGeometry args={[frameWidth + border * 2, frameHeight + border * 2, 0.05]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.3} metalness={0.8} />
        </mesh>

        <mesh position={[0, 0, 0.01]}>
          <planeGeometry args={[frameWidth, frameHeight]} />
          <meshStandardMaterial map={texture} toneMapped={false} />
        </mesh>

        <mesh position={[0, -frameHeight / 2 - border - 0.15, 0.02]}>
          <planeGeometry args={[frameWidth * 0.6, 0.12]} />
          <meshStandardMaterial color="#111111" transparent opacity={0.8} />
        </mesh>
      </group>
    </>
  );
}

export default function ArtFrame(props: ArtFrameProps) {
  return <ArtFrameInner {...props} />;
}
