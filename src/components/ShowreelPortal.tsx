'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import { SHOWREEL_CHAPTERS } from '@/data/mockData';
import { useUI } from '@/context/UIContext';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_REEL_SECONDS = 108; // 01:48

function formatTimecode(sec: number) {
  const clamped = Math.max(0, Math.min(TOTAL_REEL_SECONDS, sec));
  const mins = Math.floor(clamped / 60);
  const secs = Math.floor(clamped % 60);
  const frames = Math.floor((clamped % 1) * 24);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}:${String(frames).padStart(2, '0')}`;
}

function ProceduralReelCanvas({
  chapterIndex = 0,
  playing = true,
  subtle = false,
}: {
  chapterIndex?: number;
  playing?: boolean;
  subtle?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      if (playing) {
        t += subtle ? 0.016 : 0.028;
      }

      // Deep obsidian base
      ctx.fillStyle = '#060609';
      ctx.fillRect(0, 0, w, h);

      // Subtle perspective grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.lineWidth = 1;
      const gridGap = subtle ? 64 : 48;
      const offsetY = (t * 26) % gridGap;
      for (let x = 0; x < w; x += gridGap) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = offsetY; y < h; y += gridGap) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const accentPrimary = chapterIndex === 0 || chapterIndex === 3 ? '#FF3B00' : '#CCFF00';
      const accentSecondary = chapterIndex === 0 || chapterIndex === 3 ? '#CCFF00' : '#FF3B00';

      // Ambient atmospheric radial heat glow
      const glow = ctx.createRadialGradient(
        w * (0.5 + Math.sin(t * 0.4) * 0.14),
        h * (0.5 + Math.cos(t * 0.35) * 0.1),
        10,
        w * 0.5,
        h * 0.5,
        Math.max(w, h) * 0.55
      );
      glow.addColorStop(
        0,
        accentPrimary === '#FF3B00' ? 'rgba(255, 59, 0, 0.16)' : 'rgba(204, 255, 0, 0.14)'
      );
      glow.addColorStop(0.55, 'rgba(12, 12, 16, 0.04)');
      glow.addColorStop(1, 'rgba(5, 5, 7, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Kinetic Multi-Layer Audio / Signal Oscilloscope Waveforms
      const waveCount = subtle ? 4 : 6;
      for (let layer = 0; layer < waveCount; layer++) {
        ctx.beginPath();
        const amp = (subtle ? 26 : 44) + layer * 10;
        const freq = 0.0045 + layer * 0.0014 + chapterIndex * 0.0008;
        const speed = t * (1.2 + layer * 0.35);

        for (let x = 0; x <= w; x += 6) {
          const normX = x / w;
          const envelope = Math.sin(normX * Math.PI);
          const y =
            h * 0.5 +
            Math.sin(x * freq + speed) * amp * envelope +
            Math.cos(x * freq * 2.1 - speed * 0.8) * (amp * 0.38) * envelope;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        if (layer === 0) {
          ctx.strokeStyle = accentPrimary;
          ctx.lineWidth = subtle ? 1.8 : 2.2;
          ctx.globalAlpha = 0.85;
        } else if (layer === 1) {
          ctx.strokeStyle = accentSecondary;
          ctx.lineWidth = 1.2;
          ctx.globalAlpha = 0.45;
        } else {
          ctx.strokeStyle = '#F5F5F7';
          ctx.lineWidth = 0.8;
          ctx.globalAlpha = Math.max(0.08, 0.24 - layer * 0.03);
        }
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // Center Cinematic Reticle & Harmonic Rings
      const cx = w * 0.5;
      const cy = h * 0.5;
      const baseR = Math.min(w, h) * (subtle ? 0.2 : 0.26);

      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = accentPrimary;
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 1.22, t * 0.7, t * 0.7 + Math.PI * 0.65);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 1.22, t * 0.7 + Math.PI, t * 0.7 + Math.PI * 1.65);
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Bottom Equalizer Telemetry Bars
      const barCount = subtle ? 36 : 52;
      const barSpacing = w / barCount;
      for (let i = 0; i < barCount; i++) {
        const energy =
          Math.abs(Math.sin(t * 2.4 + i * 0.34 + chapterIndex)) *
          Math.abs(Math.cos(t * 1.1 - i * 0.17));
        const barH = 4 + energy * (subtle ? 28 : 48);
        ctx.fillStyle =
          i % 7 === 0 ? accentPrimary : i % 11 === 0 ? accentSecondary : 'rgba(245,245,247,0.22)';
        ctx.fillRect(i * barSpacing + 2, h - barH - 12, Math.max(2, barSpacing * 0.38), barH);
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [chapterIndex, playing, subtle]);

  return <canvas ref={canvasRef} className="h-full w-full" />;
}

export function ShowreelPortal() {
  const { isShowreelOpen, openShowreel, closeShowreel } = useUI();
  const sectionRef = useRef<HTMLElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);

  // Interactive Showreel Modal State
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentSec, setCurrentSec] = useState(0);

  // GSAP ScrollTrigger "Portal Expansion" Effect
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!portalRef.current || !sectionRef.current) return;

      gsap.fromTo(
        portalRef.current,
        {
          width: '72%',
          borderRadius: '28px',
        },
        {
          width: '100%',
          borderRadius: '0px',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            end: 'top 14%',
            scrub: 0.75,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Simulated Showreel Playback Clock
  useEffect(() => {
    if (!isShowreelOpen) return;
    setIsPlaying(true);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeShowreel();
      if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isShowreelOpen, closeShowreel]);

  useEffect(() => {
    if (!isShowreelOpen || !isPlaying) return;
    const interval = window.setInterval(() => {
      setCurrentSec((prev) => (prev + 0.1 >= TOTAL_REEL_SECONDS ? 0 : prev + 0.1));
    }, 100);
    return () => window.clearInterval(interval);
  }, [isShowreelOpen, isPlaying]);

  const activeChapterIdx = SHOWREEL_CHAPTERS.findIndex(
    (ch) => currentSec >= ch.startSec && currentSec < ch.endSec
  );
  const resolvedChapterIdx = activeChapterIdx === -1 ? 0 : activeChapterIdx;
  const activeChapter = SHOWREEL_CHAPTERS[resolvedChapterIdx];

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setCurrentSec(ratio * TOTAL_REEL_SECONDS);
  };

  return (
    <>
      <section
        id="showreel"
        ref={sectionRef}
        className="relative z-10 bg-[#050507] pt-24 pb-12 sm:pt-32"
      >
        {/* Editorial Intro Above Portal */}
        <div className="mx-auto mb-12 max-w-[1440px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF3B00]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF3B00]" />
                <span>SHOWREEL // 2026 MANIFESTO</span>
              </div>
              <h2 className="display-section mt-3 font-display font-extrabold uppercase text-[#F5F5F7]">
                CINEMA BUILT TO <span className="text-[#CCFF00]">CONVERT</span>.
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#8A8A93] sm:text-base lg:col-span-5 lg:text-right">
              108 seconds of 8K anamorphic shoots, FPV kinetic trajectories, WebGL flagships, and
              performance scale systems engineered for category leaders.
            </p>
          </div>
        </div>

        {/* Scroll-Driven Portal Expansion Frame */}
        <div className="flex w-full justify-center overflow-hidden">
          <div
            ref={portalRef}
            onClick={openShowreel}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openShowreel();
              }
            }}
            data-cursor="PLAY REEL"
            data-cursor-tone="signal"
            aria-label="Play VANTA 365 2026 Agency Showreel"
            className="group relative h-[58vh] min-h-[420px] w-full overflow-hidden border-y border-white/[0.1] bg-[#060609] sm:h-[74vh] sm:min-h-[540px]"
          >
            {/* Procedural Animated Waveform Canvas */}
            <div className="absolute inset-0">
              <ProceduralReelCanvas chapterIndex={0} playing subtle />
            </div>

            {/* Subtle Scanline & Dark Vignette */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(5,5,7,0.78)_100%)]" />

            {/* Top Cinema HUD Bar */}
            <div className="relative z-10 flex items-center justify-between p-5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A8A93] sm:p-8 sm:text-xs">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF3B00] shadow-[0_0_10px_#FF3B00]" />
                <span className="text-[#F5F5F7]">VANTA 365 // 2026 REEL</span>
              </div>
              <div className="hidden items-center gap-4 sm:flex">
                <span>4K RAW // 60FPS</span>
                <span className="text-white/20">|</span>
                <span className="text-[#CCFF00]">DURATION 01:48</span>
              </div>
            </div>

            {/* Centered Magnetic Play Trigger */}
            <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
              <div className="pointer-events-auto">
                <MagneticButton
                  onClick={openShowreel}
                  cursorLabel="PLAY REEL"
                  cursorTone="signal"
                  className="group/btn relative flex h-24 w-24 items-center justify-center rounded-full border border-[#CCFF00]/70 bg-[#050507]/80 text-[#CCFF00] backdrop-blur-md transition-all duration-500 hover:scale-110 hover:border-[#CCFF00] hover:bg-[#CCFF00] hover:text-[#050507] sm:h-32 sm:w-32"
                >
                  <Play className="ml-1 h-8 w-8 fill-current sm:h-10 sm:w-10" />
                </MagneticButton>
              </div>

              <div className="mt-6 space-y-1.5">
                <div className="font-display text-xl font-bold uppercase tracking-[0.06em] text-[#F5F5F7] sm:text-3xl">
                  PLAY AGENCY SHOWREEL
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#8A8A93] sm:text-xs">
                  04 CHAPTERS • INTERACTIVE TIMELINE • AUDIO VISUALIZER
                </div>
              </div>
            </div>

            {/* Bottom Chapters Preview Strip */}
            <div className="absolute inset-x-0 bottom-0 z-10 grid grid-cols-2 gap-3 border-t border-white/[0.08] bg-[#050507]/75 px-5 py-4 backdrop-blur-md sm:grid-cols-4 sm:px-8">
              {SHOWREEL_CHAPTERS.map((ch) => (
                <div key={ch.id} className="font-mono text-[10px] uppercase tracking-[0.16em]">
                  <span className="text-[#CCFF00]">{ch.index}</span>{' '}
                  <span className="text-[#F5F5F7]/80">{ch.title}</span>
                  <div className="mt-0.5 text-[9px] text-[#8A8A93]">{ch.timecode}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Simulated Showreel Modal */}
      <AnimatePresence>
        {isShowreelOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            role="dialog"
            aria-modal="true"
            aria-label="VANTA 365 Interactive Showreel Player"
            data-lenis-prevent
            className="fixed inset-0 z-[95] flex flex-col justify-between bg-[#050507]/98 p-4 backdrop-blur-2xl sm:p-8"
          >
            {/* Modal Header */}
            <div className="mx-auto flex w-full max-w-[1380px] items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF3B00]" />
                <span className="text-[#F5F5F7]">VANTA 365 // 2026 REEL PLAYER</span>
                <span className="hidden text-white/25 sm:inline">|</span>
                <span className="hidden text-[#CCFF00] sm:inline">{activeChapter.spec}</span>
              </div>

              <button
                type="button"
                onClick={closeShowreel}
                aria-label="Close showreel modal"
                data-cursor="CLOSE"
                className="flex h-10 items-center gap-2 border border-white/[0.14] bg-[#0C0C10] px-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5F5F7] transition-colors hover:border-[#CCFF00] hover:text-[#CCFF00]"
              >
                <span>EXIT REEL</span>
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Center 16:9 Cinema Stage */}
            <div className="mx-auto my-4 flex w-full max-w-[1380px] flex-1 flex-col justify-center">
              <div className="relative h-[46vh] min-h-[280px] w-full overflow-hidden border border-white/[0.1] bg-[#060609] sm:h-[56vh]">
                <ProceduralReelCanvas
                  chapterIndex={resolvedChapterIdx}
                  playing={isPlaying}
                />

                {/* Overlay Chapter Title Typography */}
                <div className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-[linear-gradient(180deg,rgba(5,5,7,0.45)_0%,transparent_35%,transparent_65%,rgba(5,5,7,0.8)_100%)] p-6 sm:p-10">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em]">
                    <span style={{ color: activeChapter.accent }}>
                      {`CH.${activeChapter.index} // ${activeChapter.discipline}`}
                    </span>
                    <span className="text-[#F5F5F7]">
                      {formatTimecode(currentSec)} / 01:48:00
                    </span>
                  </div>

                  <div className="space-y-2">
                    <motion.div
                      key={activeChapter.id}
                      initial={{ y: 18, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="font-display text-3xl font-extrabold uppercase tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl lg:text-6xl"
                    >
                      {activeChapter.title}
                    </motion.div>
                    <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#8A8A93]">
                      FEATURED PARTNERS: <span className="text-[#F5F5F7]">{activeChapter.clients}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Interactive Timeline & Chapter Controls */}
            <div className="mx-auto w-full max-w-[1380px] space-y-5 border-t border-white/[0.08] pt-5">
              {/* Scrubbable Progress Bar */}
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause showreel' : 'Play showreel'}
                  className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#CCFF00]/70 bg-[#CCFF00] text-[#050507] transition-transform hover:scale-105"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4 fill-current" />}
                </button>

                <div
                  onClick={handleScrub}
                  role="slider"
                  aria-label="Showreel timeline scrubber"
                  aria-valuemin={0}
                  aria-valuemax={TOTAL_REEL_SECONDS}
                  aria-valuenow={Math.round(currentSec)}
                  tabIndex={0}
                  className="group relative flex h-8 flex-1 cursor-pointer items-center"
                >
                  <div className="relative h-1.5 w-full bg-white/[0.1]">
                    {/* Chapter tick marks */}
                    {SHOWREEL_CHAPTERS.slice(1).map((ch) => (
                      <span
                        key={ch.id}
                        style={{ left: `${(ch.startSec / TOTAL_REEL_SECONDS) * 100}%` }}
                        className="absolute top-0 z-10 h-full w-[2px] bg-[#050507]"
                      />
                    ))}
                    <div
                      className="h-full bg-[#CCFF00] transition-[width] duration-100 ease-linear"
                      style={{ width: `${(currentSec / TOTAL_REEL_SECONDS) * 100}%` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  aria-label={isMuted ? 'Unmute audio visualization' : 'Mute audio visualization'}
                  className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/[0.12] bg-[#0C0C10] text-[#F5F5F7] transition-colors hover:border-[#CCFF00] hover:text-[#CCFF00]"
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
              </div>

              {/* Interactive Chapter Selector Strip */}
              <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
                {SHOWREEL_CHAPTERS.map((ch, idx) => {
                  const isActive = idx === resolvedChapterIdx;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => {
                        setCurrentSec(ch.startSec + 0.1);
                        setIsPlaying(true);
                      }}
                      className={`border p-3 text-left transition-all ${
                        isActive
                          ? 'border-[#CCFF00] bg-[#CCFF00]/[0.08]'
                          : 'border-white/[0.08] bg-[#0C0C10] hover:border-white/[0.22]'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                        <span className={isActive ? 'text-[#CCFF00]' : 'text-[#8A8A93]'}>
                          CH.{ch.index}
                        </span>
                        <span className="text-[#8A8A93]">{ch.timecode}</span>
                      </div>
                      <div className="mt-1 truncate font-display text-xs font-bold uppercase text-[#F5F5F7] sm:text-sm">
                        {ch.title}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
