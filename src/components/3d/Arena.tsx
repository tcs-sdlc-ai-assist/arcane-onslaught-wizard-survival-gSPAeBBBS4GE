import React, { useMemo } from 'react';
import { ARENA_HALF_SIZE } from '../../game/constants';

const WALL_HEIGHT = 1.0;
const WALL_THICKNESS = 0.3;
const WALL_COLOR = '#1a1a2e';
const FLOOR_COLOR = '#111118';
const GRID_DIVISIONS = 20;

export const Arena: React.FC = () => {
  const arenaSize = ARENA_HALF_SIZE * 2;

  const walls = useMemo<
    { position: [number, number, number]; size: [number, number, number] }[]
  >(
    () => [
      // North wall (negative Z)
      {
        position: [0, WALL_HEIGHT / 2, -ARENA_HALF_SIZE],
        size: [arenaSize + WALL_THICKNESS * 2, WALL_HEIGHT, WALL_THICKNESS],
      },
      // South wall (positive Z)
      {
        position: [0, WALL_HEIGHT / 2, ARENA_HALF_SIZE],
        size: [arenaSize + WALL_THICKNESS * 2, WALL_HEIGHT, WALL_THICKNESS],
      },
      // East wall (positive X)
      {
        position: [ARENA_HALF_SIZE, WALL_HEIGHT / 2, 0],
        size: [WALL_THICKNESS, WALL_HEIGHT, arenaSize],
      },
      // West wall (negative X)
      {
        position: [-ARENA_HALF_SIZE, WALL_HEIGHT / 2, 0],
        size: [WALL_THICKNESS, WALL_HEIGHT, arenaSize],
      },
    ],
    [arenaSize],
  );

  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[arenaSize, arenaSize]} />
        <meshStandardMaterial color={FLOOR_COLOR} />
      </mesh>

      {/* Subtle grid overlay */}
      <gridHelper
        args={[arenaSize, GRID_DIVISIONS, '#222233', '#191925']}
        position={[0, 0.001, 0]}
      />

      {/* Boundary walls */}
      {walls.map((wall, index) => (
        <mesh key={index} position={wall.position} receiveShadow castShadow>
          <boxGeometry args={wall.size} />
          <meshStandardMaterial
            color={WALL_COLOR}
            emissive="#0d0d1a"
            emissiveIntensity={0.3}
          />
        </mesh>
      ))}
    </group>
  );
};
