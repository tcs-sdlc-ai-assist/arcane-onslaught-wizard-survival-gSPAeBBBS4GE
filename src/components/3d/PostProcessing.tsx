import React from 'react';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { useAccessibility } from '../../contexts/AccessibilityContext';
import { BLOOM_INTENSITY } from '../../game/constants';

export const PostProcessing: React.FC = () => {
  const { options } = useAccessibility();
  const intensity = options.prefersReducedMotion ? 0 : BLOOM_INTENSITY;

  return (
    <EffectComposer>
      <Bloom
        luminanceThreshold={0.2}
        luminanceSmoothing={0.9}
        intensity={intensity}
        mipmapBlur
      />
    </EffectComposer>
  );
};
