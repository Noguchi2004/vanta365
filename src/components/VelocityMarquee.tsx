'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MARQUEE_ITEMS } from '@/data/mockData';

gsap.registerPlugin(ScrollTrigger);

export function VelocityMarquee() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const secondaryTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    let positionA = 0;
    let positionB = 0;
    let currentVelocity = 0;
    let targetVelocity = 0;
    let direction = 1; // 1 = left, -1 = right
    let currentSkew = 0;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          const rawVel = self.getVelocity();
          if (Math.abs(rawVel) > 12) {
            direction = rawVel > 0 ? 1 : -1;
          }
          const clamped = gsap.utils.clamp(-2400, 2400, rawVel);
          targetVelocity = clamped / 240;
        },
      });
    }, sectionRef);

    const animate = () => {
      // Smoothly decay scroll velocity injection back to base speed
      targetVelocity *= 0.92;
      currentVelocity += (targetVelocity - currentVelocity) * 0.1;

      const baseSpeed = 0.048; // percentage per frame
      const velocityBoost = Math.abs(currentVelocity) * 0.024;
      const step = (baseSpeed + velocityBoost) * direction;

      positionA -= step;
      if (positionA <= -50) positionA += 50;
      if (positionA > 0) positionA -= 50;

      positionB += step * 0.65;
      if (positionB <= -50) positionB += 50;
      if (positionB > 0) positionB -= 50;

      const targetSkew = gsap.utils.clamp(-10, 10, currentVelocity * 1.15);
      currentSkew += (targetSkew - currentSkew) * 0.12;

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${positionA}%, 0, 0) skewX(${currentSkew.toFixed(2)}deg)`;
      }

      if (secondaryTrackRef.current) {
        secondaryTrackRef.current.style.transform = `translate3d(${positionB}%, 0, 0) skewX(${(-currentSkew * 0.5).toFixed(2)}deg)`;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, []);

  const repeatedItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      ref={sectionRef}
      aria-label="VANTA 365 core disciplines"
      className="relative z-10 overflow-hidden border-y border-white/[0.08] bg-[#08080C] py-5 sm:py-7"
    >
      {/* Primary Velocity-Reactive Kinetic Track */}
      <div className="overflow-hidden">
        <div
          ref={trackRef}
          className="flex w-max items-center will-change-transform"
        >
          {repeatedItems.map((item, idx) => {
            const isOutlined = idx % 2 === 1;
            return (
              <div
                key={`primary-${item}-${idx}`}
                className="flex shrink-0 items-center gap-6 px-4 sm:gap-10 sm:px-6"
              >
                <span
                  className={`font-display text-3xl font-extrabold uppercase tracking-[-0.03em] sm:text-5xl lg:text-6xl ${
                    isOutlined ? 'text-stroke-white' : 'text-[#F5F5F7]'
                  }`}
                >
                  {item}
                </span>
                <span className="inline-block h-2.5 w-2.5 rotate-45 bg-[#CCFF00] shadow-[0_0_12px_rgba(204,255,0,0.6)]" />
              </div>
            );
          })}
        </div>
      </div>

      {/* Counter-Flow Micro Telemetry Ribbon */}
      <div className="mt-4 overflow-hidden border-t border-white/[0.06] pt-3">
        <div
          ref={secondaryTrackRef}
          className="flex w-max items-center font-mono text-[10px] uppercase tracking-[0.26em] text-[#8A8A93] will-change-transform sm:text-[11px]"
        >
          {repeatedItems.map((item, idx) => (
            <div
              key={`telemetry-${item}-${idx}`}
              className="flex shrink-0 items-center gap-5 px-4"
            >
              <span className="text-[#CCFF00]/80">SYS.365</span>
              <span>{'//'}</span>
              <span>{item}</span>
              <span className="text-[#FF3B00]">•</span>
              <span>ZERO LATENCY EXECUTION</span>
              <span className="text-white/20">{'//'}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
