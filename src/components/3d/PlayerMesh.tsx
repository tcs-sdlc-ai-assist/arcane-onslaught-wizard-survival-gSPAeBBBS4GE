import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { Player } from '../../game/types';
import { PLAYER_RADIUS } from '../../game/constants';

/** Invulnerability flash period in seconds (~100 ms). */
const FLASH_PERIOD = 0.1;

export const PlayerMesh: React.FC<{ player: Player }> = ({ player }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    // Sync position and rotation from engine state
    mesh.position.set(player.x, PLAYER_RADIUS * 1.5, player.z);
    mesh.rotation.y = player.angle;

    // Invulnerability flash: toggle visibility every ~100 ms
    if (player.invulnUntil > 0) {
      const elapsed = state.clock.getElapsedTime();
      mesh.visible = Math.floor(elapsed / FLASH_PERIOD) % 2 === 0;
    } else {
      mesh.visible = true;
    }
  });

  return (
    <mesh ref={meshRef}>
      <coneGeometry args={[PLAYER_RADIUS, PLAYER_RADIUS * 3, 8]} />
      <meshStandardMaterial
        color="#004466"
        emissive="#00ffff"
        emissiveIntensity={2}
      />
    </mesh>
  );
};
