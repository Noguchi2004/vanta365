'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUI } from '@/context/UIContext';

function getTelemetryStage(progress: number) {
  if (progress < 28) return 'INITIALIZING WEBGL ENGINE // VANTA 365';
  if (progress < 58) return 'COMPILING PROCEDURAL SHADERS & LIGHTFORMERS';
  if (progress < 88) return 'SYNCHRONIZING 365 GROWTH TELEMETRY MATRIX';
  return 'SYSTEM ONLINE // READY FOR DEPLOYMENT';
}

export function Preloader() {
  const { setPreloaderDone, lockScroll, unlockScroll } = useUI();
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'splitting' | 'done'>('loading');

  useEffect(() => {
    lockScroll();

    let rafId = 0;
    const duration = 1650;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Fast cinematic start, crisp lock near 100
      const eased = t < 0.85 ? 1 - Math.pow(1 - t / 0.85, 2.3) * 0.98 : 0.98 + ((t - 0.85) / 0.15) * 0.02;
      const nextVal = Math.min(100, Math.round(eased * 100));
      setProgress(nextVal);

      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setProgress(100);
        window.setTimeout(() => {
          setPhase('splitting');
          setPreloaderDone(true);
          unlockScroll();
        }, 180);
        window.setTimeout(() => {
          setPhase('done');
        }, 1150);
      }
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [lockScroll, unlockScroll, setPreloaderDone]);

  const paddedProgress = String(progress).padStart(2, '0');

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <div
          aria-label="Loading VANTA 365 experience"
          className="fixed inset-0 z-[110] overflow-hidden select-none"
        >
          {/* Top split curtain */}
          <motion.div
            initial={{ y: '0%' }}
            animate={phase === 'splitting' ? { y: '-100%' } : { y: '0%' }}
            transition={{ duration: 0.88, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-x-0 top-0 h-1/2 border-b border-white/[0.06] bg-[#050507]"
          >
            <div className="bg-hud-grid h-full w-full opacity-40" />
          </motion.div>

          {/* Bottom split curtain */}
          <motion.div
            initial={{ y: '0%' }}
            animate={phase === 'splitting' ? { y: '100%' } : { y: '0%' }}
            transition={{ duration: 0.88, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-x-0 bottom-0 h-1/2 border-t border-white/[0.06] bg-[#050507]"
          >
            <div className="bg-hud-grid h-full w-full opacity-40" />
          </motion.div>

          {/* Center razor-thin 1px Volt progress bar */}
          <motion.div
            animate={phase === 'splitting' ? { opacity: 0, scaleY: 0 } : { opacity: 1, scaleY: 1 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-x-0 top-1/2 z-20 -translate-y-1/2"
          >
            <div className="relative h-[1px] w-full bg-white/[0.08]">
              <div
                className="relative h-full bg-[#CCFF00] transition-[width] duration-75 ease-linear"
                style={{ width: `${progress}%` }}
              >
                <span className="absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 translate-x-1/2 rounded-full bg-[#CCFF00] shadow-[0_0_16px_#CCFF00]" />
              </div>
            </div>
          </motion.div>

          {/* HUD Foreground Content */}
          <motion.div
            animate={
              phase === 'splitting'
                ? { opacity: 0, scale: 0.96, filter: 'blur(6px)' }
                : { opacity: 1, scale: 1, filter: 'blur(0px)' }
            }
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-10"
          >
            {/* Top Telemetry Header */}
            <div className="flex items-start justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A8A93] sm:text-xs">
              <div className="flex items-center gap-3">
                <span className="inline-block h-2 w-2 animate-pulse bg-[#CCFF00]" />
                <span className="text-[#F5F5F7]">VANTA 365 // BOOT SEQUENCE</span>
              </div>
              <div className="hidden text-right sm:block">
                <div>NYC • MIA • LDN</div>
                <div className="text-[#8A8A93]/70">BUILD 365.26.4-PROD</div>
              </div>
            </div>

            {/* Oversized Center-Bottom Counter */}
            <div className="flex flex-col justify-end gap-4 pb-2 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#CCFF00] sm:text-xs">
                  {getTelemetryStage(progress)}
                </div>
                <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8A93]">
                  <span>FPS TARGET: 60</span>
                  <span>{'//'}</span>
                  <span>DPR: ADAPTIVE</span>
                  <span className="hidden sm:inline">{'//'}</span>
                  <span className="hidden sm:inline">SHADER: OBSIDIAN CHROME</span>
                </div>
              </div>

              <div className="flex items-baseline gap-1 font-mono font-semibold leading-none tracking-[-0.06em] text-[#F5F5F7]">
                <span className="text-[clamp(4.2rem,14vw,11rem)]">{paddedProgress}</span>
                <span className="text-xl text-[#CCFF00] sm:text-3xl">%</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
