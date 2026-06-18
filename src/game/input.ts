import type { InputState } from './types';

export function createInputState(): InputState {
  return {
    keys: {},
    mouseDown: false,
    mouseX: 0,
    mouseY: 0,
    aimX: 0,
    aimZ: 0,
  };
}

export function setupInputListeners(inputState: InputState): () => void {
  const handleKeyDown = (e: KeyboardEvent): void => {
    const key = e.key.toLowerCase();
    inputState.keys[key] = true;

    // Also track by e.code for arrow keys
    const code = e.code.toLowerCase();
    if (
      code === 'arrowup' ||
      code === 'arrowdown' ||
      code === 'arrowleft' ||
      code === 'arrowright'
    ) {
      inputState.keys[code] = true;
    }
  };

  const handleKeyUp = (e: KeyboardEvent): void => {
    const key = e.key.toLowerCase();
    inputState.keys[key] = false;

    const code = e.code.toLowerCase();
    if (
      code === 'arrowup' ||
      code === 'arrowdown' ||
      code === 'arrowleft' ||
      code === 'arrowright'
    ) {
      inputState.keys[code] = false;
    }
  };

  const handleMouseMove = (e: MouseEvent): void => {
    inputState.mouseX = e.clientX;
    inputState.mouseY = e.clientY;
  };

  const handleMouseDown = (e: MouseEvent): void => {
    if (e.button === 0) {
      inputState.mouseDown = true;
    }
  };

  const handleMouseUp = (e: MouseEvent): void => {
    if (e.button === 0) {
      inputState.mouseDown = false;
    }
  };

  window.addEventListener('keydown', handleKeyDown);
  window.addEventListener('keyup', handleKeyUp);
  window.addEventListener('mousemove', handleMouseMove);
  window.addEventListener('mousedown', handleMouseDown);
  window.addEventListener('mouseup', handleMouseUp);

  return () => {
    window.removeEventListener('keydown', handleKeyDown);
    window.removeEventListener('keyup', handleKeyUp);
    window.removeEventListener('mousemove', handleMouseMove);
    window.removeEventListener('mousedown', handleMouseDown);
    window.removeEventListener('mouseup', handleMouseUp);
  };
}
