import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { Projectile } from '../../game/types';
import { MAX_BOLTS, BOLT_RADIUS } from '../../game/constants';

const tempObject = new THREE.Object3D();

export const ProjectileInstances: React.FC<{ bolts: Projectile[] }> = ({ bolts }) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  useFrame(() => {
    if (!meshRef.current) return;

    for (let i = 0; i < bolts.length; i++) {
      const bolt = bolts[i];
      if (bolt.alive) {
        tempObject.position.set(bolt.x, 0.3, bolt.z);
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
    <instancedMesh ref={meshRef} args={[undefined, undefined, MAX_BOLTS]}>
      <sphereGeometry args={[BOLT_RADIUS, 8, 6]} />
      <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={3} />
    </instancedMesh>
  );
};
