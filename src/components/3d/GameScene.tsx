import React from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Arena } from './Arena';
import { PlayerMesh } from './PlayerMesh';
import { EnemyInstances } from './EnemyInstances';
import { ProjectileInstances } from './ProjectileInstances';
import { SceneLighting } from './SceneLighting';
import { PostProcessing } from './PostProcessing';
import { CameraRig } from './CameraRig';
import type { GameEngine } from '../../game/GameEngine';
import type { InputState } from '../../game/types';
import { DPR_RANGE, CAMERA_POSITION, CAMERA_FOV } from '../../game/constants';

// ---------------------------------------------------------------------------
// Module-scope temporaries – hoisted outside all components so the frame loop
// never allocates. These are reused every tick.
// ---------------------------------------------------------------------------
const _raycaster = new THREE.Raycaster();
const _plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const _intersection = new THREE.Vector3();
const _pointer = new THREE.Vector2();

// ---------------------------------------------------------------------------
// GameLoop – inner component that lives *inside* <Canvas> so it can call
// useFrame. It drives the simulation each frame and renders the 3D children.
// ---------------------------------------------------------------------------

interface GameLoopProps {
  engineRef: React.MutableRefObject<GameEngine>;
  inputRef: React.MutableRefObject<InputState>;
  syncHUD: () => void;
}

const GameLoop: React.FC<GameLoopProps> = ({ engineRef, inputRef, syncHUD }) => {
  useFrame((state, delta) => {
    // (a) Raycast aim – project pointer onto the y=0 ground plane
    _pointer.set(
      (inputRef.current.mouseX / window.innerWidth) * 2 - 1,
      -(inputRef.current.mouseY / window.innerHeight) * 2 + 1,
    );
    _raycaster.setFromCamera(_pointer, state.camera);

    if (_raycaster.ray.intersectPlane(_plane, _intersection)) {
      engineRef.current.setAimPoint(_intersection.x, _intersection.z);
    }

    // (b) Advance the simulation
    engineRef.current.update(delta, inputRef.current);

    // (c) Sync HUD data (the callback is internally throttled)
    syncHUD();
  });

  // Read entity references – these are stable pool arrays, not copies
  const { player, enemies, bolts } = engineRef.current.getEntities();

  return (
    <>
      <CameraRig player={player} />
      <SceneLighting />
      <Arena />
      <PlayerMesh player={player} />
      <EnemyInstances enemies={enemies} />
      <ProjectileInstances bolts={bolts} />
      <PostProcessing />
    </>
  );
};

// ---------------------------------------------------------------------------
// GameScene – the top-level composition that mounts the single R3F Canvas.
// ---------------------------------------------------------------------------

interface GameSceneProps {
  engineRef: React.MutableRefObject<GameEngine>;
  inputRef: React.MutableRefObject<InputState>;
  syncHUD: () => void;
}

export const GameScene: React.FC<GameSceneProps> = ({ engineRef, inputRef, syncHUD }) => {
  return (
    <Canvas
      dpr={DPR_RANGE}
      camera={{ position: CAMERA_POSITION, fov: CAMERA_FOV }}
    >
      <GameLoop engineRef={engineRef} inputRef={inputRef} syncHUD={syncHUD} />
    </Canvas>
  );
};
