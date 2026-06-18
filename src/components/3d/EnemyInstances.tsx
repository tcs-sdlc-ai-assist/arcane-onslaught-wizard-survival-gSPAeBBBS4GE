import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { Enemy } from '../../game/types';
import { MAX_ENEMIES, ENEMY_RADIUS } from '../../game/constants';

const tempObject = new THREE.Object3D();

export const EnemyInstances: React.FC<{ enemies: Enemy[] }> = ({ enemies }) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  useFrame(() => {
    if (!meshRef.current) return;

    for (let i = 0; i < enemies.length; i++) {
      const enemy = enemies[i];

      if (enemy.alive) {
        tempObject.position.set(enemy.x, ENEMY_RADIUS, enemy.z);
        tempObject.scale.setScalar(1);
      } else {
        tempObject.scale.setScalar(0);
      }

      tempObject.updateMatrix();
      meshRef.current.setMatrixAt(i, tempObject.matrix);
    }

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, MAX_ENEMIES]}>
      <sphereGeometry args={[ENEMY_RADIUS, 12, 8]} />
      <meshStandardMaterial
        color="#ff0066"
        emissive="#ff0066"
        emissiveIntensity={1.5}
      />
    </instancedMesh>
  );
};
