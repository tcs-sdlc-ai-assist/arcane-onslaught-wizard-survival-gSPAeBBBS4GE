import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { AccessibilityOptions } from '../game/types';
import { createDefaultAccessibilityOptions, detectReducedMotion } from '../game/accessibility';

interface AccessibilityContextType {
  options: AccessibilityOptions;
  setOptions: (opts: Partial<AccessibilityOptions>) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | null>(null);

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [options, setOptionsState] = useState<AccessibilityOptions>(
    createDefaultAccessibilityOptions,
  );

  useEffect(() => {
    try {
      const mql = window.matchMedia('(prefers-reduced-motion: reduce)');

      const handler = (e: MediaQueryListEvent) => {
        setOptionsState((prev) => ({ ...prev, prefersReducedMotion: e.matches }));
      };

      mql.addEventListener('change', handler);
      return () => {
        mql.removeEventListener('change', handler);
      };
    } catch {
      // matchMedia unavailable — keep the initial value
      return undefined;
    }
  }, []);

  const setOptions = (opts: Partial<AccessibilityOptions>) => {
    setOptionsState((prev) => ({ ...prev, ...opts }));
  };

  return (
    <AccessibilityContext.Provider value={{ options, setOptions }}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility(): AccessibilityContextType {
  const ctx = useContext(AccessibilityContext);
  if (ctx === null) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return ctx;
}
