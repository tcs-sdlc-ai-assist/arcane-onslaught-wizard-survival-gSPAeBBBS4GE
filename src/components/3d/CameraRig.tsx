import React from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { CAMERA_POSITION } from '../../game/constants';
import type { Player } from '../../game/types';

/** Lerp factor per frame — kept small for subtle, smooth tracking. */
const FOLLOW_STRENGTH = 0.3;

/** Lerp speed multiplier (higher = snappier camera). */
const LERP_SPEED = 2;

export const CameraRig: React.FC<{ player: Player }> = ({ player }) => {
  const { camera } = useThree();

  useFrame((_state, delta) => {
    // Target X with gentle player follow; Y and Z stay fixed
    const targetX = CAMERA_POSITION[0] + player.x * FOLLOW_STRENGTH;
    const targetY = CAMERA_POSITION[1];
    const targetZ = CAMERA_POSITION[2] + player.z * FOLLOW_STRENGTH;

    // Smoothly lerp toward the target position (frame-rate independent)
    const t = 1 - Math.exp(-LERP_SPEED * delta);
    camera.position.x += (targetX - camera.position.x) * t;
    camera.position.y += (targetY - camera.position.y) * t;
    camera.position.z += (targetZ - camera.position.z) * t;

    // Always look at the arena center for a stable top-down tilt
    camera.lookAt(0, 0, 0);
  });

  // CameraRig is a logical component — it renders nothing into the scene graph
  return null;
};
