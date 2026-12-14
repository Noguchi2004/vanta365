'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowUpRight, Play } from 'lucide-react';
import { useUI } from '@/context/UIContext';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

function HeroCanvasFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#050507]">
      <div className="h-64 w-64 rounded-full border border-[#CCFF00]/20 bg-[radial-gradient(circle_at_center,rgba(204,255,0,0.08),transparent_68%)] blur-xl" />
      <div className="absolute h-48 w-48 animate-spin rounded-full border border-white/[0.08] border-t-[#CCFF00]/60 [animation-duration:8s]" />
    </div>
  );
}

const HeroScene3D = dynamic(() => import('./HeroScene3D'), {
  ssr: false,
  loading: () => <HeroCanvasFallback />,
});

const HEADLINE_LINES = [
  { text: 'DIGITAL', accent: false },
  { text: 'DOMINANCE', accent: true },
  { text: '365 DAYS A YEAR', accent: false },
];

export function HeroSection() {
  const { preloaderDone, openBriefing, openShowreel, scrollToTarget } = useUI();
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);
  const [clockText, setClockText] = useState({ utc: '--:--:-- UTC', est: '--:--:-- EST' });
  const [scrollDepth, setScrollDepth] = useState(0);

  // Live UTC / EST HUD telemetry clock (client-only to prevent hydration mismatch)
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const utc = new Intl.DateTimeFormat('en-US', {
        timeZone: 'UTC',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(now);

      const est = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(now);

      setClockText({ utc: `${utc} UTC`, est: `${est} EST` });
    };

    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Sync page scroll progress into the 3D scene ref + subtle HUD parallax
  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          setScrollDepth(Math.round(self.progress * 100));
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#050507] pt-24 pb-8 sm:pt-28 sm:pb-10"
    >
      {/* Full-Viewport 3D WebGL Background Canvas */}
      <div
        data-cursor="DRAG"
        data-cursor-tone="neutral"
        className="absolute inset-0 z-0"
      >
        <HeroScene3D scrollProgressRef={scrollProgressRef} />
      </div>

      {/* Subtle Vignette & Architectural Grid Framing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_50%_46%,transparent_18%,rgba(5,5,7,0.68)_74%,#050507_100%)]"
      />
      <div
        aria-hidden="true"
        className="bg-hud-grid pointer-events-none absolute inset-0 z-[1] opacity-30"
      />

      {/* Top HUD Telemetry Row */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-start justify-between gap-4 px-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A8A93] sm:px-8">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#F5F5F7]">
            <span className="text-[#CCFF00]">+</span>
            <span>VANTA 365 // FLAGSHIP ENGINE</span>
          </div>
          <div>LAT 40.7128° N — LON 74.0060° W</div>
        </div>

        <div className="flex flex-col items-start gap-1 sm:items-end">
          <div className="flex items-center gap-2 text-[#F5F5F7]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#CCFF00] shadow-[0_0_10px_#CCFF00]" />
            <span>SYSTEM ONLINE // ACCEPTING Q1 PARTNERS</span>
          </div>
          <div className="flex items-center gap-3 text-[#8A8A93]">
            <span>{clockText.est}</span>
            <span className="text-white/20">|</span>
            <span>{clockText.utc}</span>
          </div>
        </div>
      </div>

      {/* Center Monumental Typography & Primary Controls */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-[1440px] flex-col justify-center px-5 py-10 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={preloaderDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-5 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em]"
        >
          <span className="border border-[#CCFF00]/40 bg-[#CCFF00]/[0.08] px-2.5 py-1 text-[#CCFF00]">
            365 PERFORMANCE AGENCY
          </span>
          <span className="text-[#8A8A93]">
            FILMMAKING // PAID TRAFFIC // SEO & GEO // WEBGL // CRO
          </span>
        </motion.div>

        {/* Line-by-line clip-path masked display reveal */}
        <h1 className="display-hero font-display font-extrabold uppercase text-[#F5F5F7]">
          {HEADLINE_LINES.map((line, index) => (
            <span key={line.text} className="block overflow-hidden py-[0.04em]">
              <motion.span
                initial={{ clipPath: 'inset(100% 0% 0% 0%)', y: '34%' }}
                animate={
                  preloaderDone
                    ? { clipPath: 'inset(0% 0% 0% 0%)', y: '0%' }
                    : { clipPath: 'inset(100% 0% 0% 0%)', y: '34%' }
                }
                transition={{
                  duration: 0.92,
                  delay: 0.16 + index * 0.11,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`block ${
                  line.accent
                    ? 'text-transparent [-webkit-text-stroke:1.5px_#CCFF00] sm:[-webkit-text-stroke:2px_#CCFF00]'
                    : 'text-[#F5F5F7]'
                }`}
              >
                {line.text}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Sub-copy & Dual Magnetic Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={preloaderDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.75, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-12"
        >
          <p className="max-w-xl text-base leading-relaxed text-[#F5F5F7]/75 sm:text-lg lg:col-span-6">
            We engineer unfair market advantage—uniting 8K commercial filmmaking, algorithmic paid
            acquisition, AI search dominance, spatial WebGL flagships, and continuous CRO under one
            relentless 365 revenue system.
          </p>

          <div className="flex flex-wrap items-center gap-4 lg:col-span-6 lg:justify-end">
            <MagneticButton
              onClick={() => openBriefing()}
              cursorLabel="START"
              className="btn-liquid border border-[#CCFF00] bg-[#CCFF00] px-7 py-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#050507] transition-all duration-300 hover:shadow-[0_0_32px_rgba(204,255,0,0.3)]"
            >
              <span>INITIATE 365 BRIEF</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              onClick={openShowreel}
              cursorLabel="PLAY REEL"
              cursorTone="signal"
              className="group border border-white/[0.16] bg-[#0C0C10]/85 px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F5F7] backdrop-blur-md transition-colors duration-300 hover:border-[#FF3B00] hover:text-[#FF3B00]"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>WATCH 2026 REEL</span>
            </MagneticButton>
          </div>
        </motion.div>
      </div>

      {/* Bottom HUD Telemetry Strip */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-end justify-between gap-6 border-t border-white/[0.08] px-5 pt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A8A93] sm:px-8">
        <div className="flex flex-wrap items-center gap-6">
          <div>
            <span className="text-[#8A8A93]">AD SPEND MANAGED: </span>
            <span className="text-[#F5F5F7]">$45M+</span>
          </div>
          <div>
            <span className="text-[#8A8A93]">CAMPAIGN VIEWS: </span>
            <span className="text-[#F5F5F7]">42M+</span>
          </div>
          <div className="hidden sm:block">
            <span className="text-[#8A8A93]">SCROLL MORPH: </span>
            <span className="text-[#CCFF00]">{String(scrollDepth).padStart(2, '0')}%</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => scrollToTarget('#services')}
          data-cursor="EXPLORE"
          className="group flex items-center gap-2 text-[#F5F5F7] transition-colors hover:text-[#CCFF00]"
        >
          <span>SCROLL TO ENGAGE</span>
          <ArrowDownRight className="h-4 w-4 text-[#CCFF00] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
        </button>
      </div>
    </section>
  );
}
