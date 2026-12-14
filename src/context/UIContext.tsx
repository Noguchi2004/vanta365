'use client';

import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import type Lenis from 'lenis';

export interface CursorState {
  label: string;
  active: boolean;
  tone: 'volt' | 'signal' | 'neutral';
}

interface UIContextValue {
  preloaderDone: boolean;
  setPreloaderDone: (done: boolean) => void;
  cursor: CursorState;
  setCursor: (label: string, tone?: 'volt' | 'signal' | 'neutral') => void;
  resetCursor: () => void;
  isBriefingOpen: boolean;
  preselectedService: string | null;
  openBriefing: (service?: string) => void;
  closeBriefing: () => void;
  isShowreelOpen: boolean;
  openShowreel: () => void;
  closeShowreel: () => void;
  lenisRef: React.MutableRefObject<Lenis | null>;
  scrollToTarget: (target: string | number) => void;
  lockScroll: () => void;
  unlockScroll: () => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [cursor, setCursorState] = useState<CursorState>({
    label: '',
    active: false,
    tone: 'volt',
  });
  const [isBriefingOpen, setIsBriefingOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | null>(null);
  const [isShowreelOpen, setIsShowreelOpen] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);
  const lockCountRef = useRef(0);

  const lockScroll = useCallback(() => {
    lockCountRef.current += 1;
    lenisRef.current?.stop();
    if (typeof document !== 'undefined') {
      document.documentElement.classList.add('overflow-hidden');
    }
  }, []);

  const unlockScroll = useCallback(() => {
    lockCountRef.current = Math.max(0, lockCountRef.current - 1);
    if (lockCountRef.current === 0) {
      lenisRef.current?.start();
      if (typeof document !== 'undefined') {
        document.documentElement.classList.remove('overflow-hidden');
      }
    }
  }, []);

  const setCursor = useCallback(
    (label: string, tone: 'volt' | 'signal' | 'neutral' = 'volt') => {
      setCursorState({ label, active: true, tone });
    },
    []
  );

  const resetCursor = useCallback(() => {
    setCursorState({ label: '', active: false, tone: 'volt' });
  }, []);

  const openBriefing = useCallback(
    (service?: string) => {
      setPreselectedService(service ?? null);
      setIsBriefingOpen(true);
      lockScroll();
    },
    [lockScroll]
  );

  const closeBriefing = useCallback(() => {
    setIsBriefingOpen(false);
    unlockScroll();
  }, [unlockScroll]);

  const openShowreel = useCallback(() => {
    setIsShowreelOpen(true);
    lockScroll();
  }, [lockScroll]);

  const closeShowreel = useCallback(() => {
    setIsShowreelOpen(false);
    unlockScroll();
  }, [unlockScroll]);

  const scrollToTarget = useCallback((target: string | number) => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(target, {
        duration: 1.35,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else if (typeof target === 'string' && typeof document !== 'undefined') {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: 'smooth' });
    } else if (typeof target === 'number' && typeof window !== 'undefined') {
      window.scrollTo({ top: target, behavior: 'smooth' });
    }
  }, []);

  return (
    <UIContext.Provider
      value={{
        preloaderDone,
        setPreloaderDone,
        cursor,
        setCursor,
        resetCursor,
        isBriefingOpen,
        preselectedService,
        openBriefing,
        closeBriefing,
        isShowreelOpen,
        openShowreel,
        closeShowreel,
        lenisRef,
        scrollToTarget,
        lockScroll,
        unlockScroll,
      }}
    >
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) {
    throw new Error('useUI must be used inside UIProvider');
  }
  return ctx;
}
