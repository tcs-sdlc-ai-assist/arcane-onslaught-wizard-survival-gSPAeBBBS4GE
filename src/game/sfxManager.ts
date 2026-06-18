let audioContext: AudioContext | null = null;
let muted = false;

function getContext(): AudioContext | null {
  try {
    if (!audioContext) {
      audioContext = new AudioContext();
    }
    return audioContext;
  } catch (err) {
    console.warn('sfxManager: failed to create AudioContext', err);
    return null;
  }
}

export function playSFX(type: 'shot' | 'hit' | 'death'): void {
  try {
    if (muted) return;

    const ctx = getContext();
    if (!ctx) return;

    // Resume context if suspended (browser autoplay policy)
    if (ctx.state === 'suspended') {
      ctx.resume().catch((err) => {
        console.warn('sfxManager: failed to resume AudioContext', err);
      });
    }

    const now = ctx.currentTime;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.connect(gain);
    gain.connect(ctx.destination);

    switch (type) {
      case 'shot': {
        oscillator.type = 'square';
        oscillator.frequency.setValueAtTime(800, now);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.linearRampToValueAtTime(0, now + 0.05);
        oscillator.start(now);
        oscillator.stop(now + 0.05);
        break;
      }
      case 'hit': {
        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(400, now);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.linearRampToValueAtTime(0, now + 0.1);
        oscillator.start(now);
        oscillator.stop(now + 0.1);
        break;
      }
      case 'death': {
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(300, now);
        oscillator.frequency.linearRampToValueAtTime(100, now + 0.3);
        gain.gain.setValueAtTime(0.4, now);
        gain.gain.linearRampToValueAtTime(0, now + 0.3);
        oscillator.start(now);
        oscillator.stop(now + 0.3);
        break;
      }
    }
  } catch (err) {
    console.warn('sfxManager: playSFX error', err);
  }
}

export function toggleMute(): void {
  muted = !muted;
}

export function isMuted(): boolean {
  return muted;
}
