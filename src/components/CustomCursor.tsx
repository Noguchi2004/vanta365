'use client';

import { useEffect, useRef, useState } from 'react';
import { useUI } from '@/context/UIContext';

export function CustomCursor() {
  const { cursor } = useUI();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoverLabel, setHoverLabel] = useState('');
  const [hoverTone, setHoverTone] = useState<'volt' | 'signal' | 'neutral'>('volt');
  const [isPointerInteractive, setIsPointerInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: -100, y: -100 });
  const ringPosRef = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)');
    const coarsePointer = window.matchMedia('(pointer: coarse)');

    const updateEnabled = () => {
      const canEnable = finePointer.matches && !coarsePointer.matches && window.innerWidth >= 1024;
      setEnabled(canEnable);
      if (canEnable) {
        document.body.classList.add('custom-cursor-active');
      } else {
        document.body.classList.remove('custom-cursor-active');
      }
    };

    updateEnabled();
    finePointer.addEventListener('change', updateEnabled);
    window.addEventListener('resize', updateEnabled);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      finePointer.removeEventListener('change', updateEnabled);
      window.removeEventListener('resize', updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      if (!visible) setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest<HTMLElement>('[data-cursor]');
      if (cursorTarget) {
        const label = cursorTarget.getAttribute('data-cursor') || '';
        const tone =
          (cursorTarget.getAttribute('data-cursor-tone') as 'volt' | 'signal' | 'neutral') ||
          'volt';
        setHoverLabel(label);
        setHoverTone(tone);
        setIsPointerInteractive(true);
        return;
      }

      const interactiveTarget = target.closest('a, button, [role="button"], input, textarea, select');
      setHoverLabel('');
      setHoverTone('volt');
      setIsPointerInteractive(Boolean(interactiveTarget));
    };

    const handleMouseLeaveWindow = () => setVisible(false);
    const handleMouseEnterWindow = () => setVisible(true);
    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);

    const animate = () => {
      const lerpFactor = 0.14;
      ringPosRef.current.x += (mouseRef.current.x - ringPosRef.current.x) * lerpFactor;
      ringPosRef.current.y += (mouseRef.current.y - ringPosRef.current.y) * lerpFactor;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPosRef.current.x}px, ${ringPosRef.current.y}px, 0)`;
      }

      rafRef.current = window.requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.addEventListener('mouseenter', handleMouseEnterWindow);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    rafRef.current = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [enabled, visible]);

  if (!enabled) return null;

  const activeLabel = cursor.active && cursor.label ? cursor.label : hoverLabel;
  const activeTone = cursor.active && cursor.label ? cursor.tone : hoverTone;
  const hasLabel = Boolean(activeLabel);

  const badgeToneClasses =
    activeTone === 'signal'
      ? 'bg-[#FF3B00] text-[#050507] border-[#FF3B00]'
      : activeTone === 'neutral'
        ? 'bg-[#0C0C10]/95 text-[#F5F5F7] border-[#CCFF00]/70'
        : 'bg-[#CCFF00] text-[#050507] border-[#CCFF00]';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[120] transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Precision center dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 -ml-[3px] -mt-[3px] will-change-transform"
      >
        <div
          className={`h-[6px] w-[6px] rounded-full transition-all duration-200 ${
            hasLabel
              ? 'scale-0 opacity-0'
              : isPointerInteractive
                ? 'scale-125 bg-[#CCFF00]'
                : 'scale-100 bg-[#CCFF00]'
          }`}
        />
      </div>

      {/* Smoothly interpolated outer ring / contextual label pill */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 will-change-transform"
      >
        <div
          className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center border transition-all duration-300 ease-out ${
            hasLabel
              ? `h-9 min-w-[96px] rounded-full px-3.5 shadow-[0_0_24px_rgba(204,255,0,0.22)] ${badgeToneClasses}`
              : isPointerInteractive
                ? 'h-12 w-12 rounded-full border-[#CCFF00]/80 bg-[#CCFF00]/[0.06]'
                : 'h-9 w-9 rounded-full border-white/30 bg-transparent'
          } ${isPressed ? 'scale-90' : 'scale-100'}`}
        >
          {hasLabel && (
            <span className="whitespace-nowrap font-mono text-[10px] font-bold uppercase tracking-[0.18em]">
              {activeLabel}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
