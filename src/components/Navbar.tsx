'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useUI } from '@/context/UIContext';
import { MagneticButton } from './MagneticButton';

const NAV_LINKS = [
  { index: '01', label: 'SERVICES', target: '#services' },
  { index: '02', label: 'SHOWREEL', target: '#showreel' },
  { index: '03', label: 'CASE WORK', target: '#work' },
  { index: '04', label: 'ENGINE 365', target: '#engine-365' },
];

const OVERLAY_LINKS = [
  { index: '01', label: 'HOME // 3D CORE', target: '#hero', tag: 'OVERVIEW' },
  { index: '02', label: '365 CAPABILITIES', target: '#services', tag: '05 DISCIPLINES' },
  { index: '03', label: 'AGENCY SHOWREEL', target: '#showreel', tag: '01:48 — 4K RAW' },
  { index: '04', label: 'SELECTED WORK', target: '#work', tag: 'VERIFIED ROI' },
  { index: '05', label: 'ENGINE 365', target: '#engine-365', tag: 'Q1–Q4 FLYWHEEL' },
];

export function Navbar() {
  const { openBriefing, scrollToTarget, lockScroll, unlockScroll, preloaderDone } = useUI();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        unlockScroll();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, unlockScroll]);

  const toggleMenu = () => {
    if (menuOpen) {
      setMenuOpen(false);
      unlockScroll();
    } else {
      setMenuOpen(true);
      lockScroll();
    }
  };

  const handleNavigate = (target: string) => {
    if (menuOpen) {
      setMenuOpen(false);
      unlockScroll();
    }
    window.setTimeout(() => {
      scrollToTarget(target);
    }, 60);
  };

  const handleOpenBriefing = () => {
    if (menuOpen) {
      setMenuOpen(false);
      unlockScroll();
    }
    openBriefing();
  };

  return (
    <>
      <motion.header
        initial={{ y: -28, opacity: 0 }}
        animate={preloaderDone ? { y: 0, opacity: 1 } : { y: -28, opacity: 0 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8"
      >
        <div
          className={`mx-auto flex max-w-[1440px] items-center justify-between border px-4 py-3 transition-all duration-500 sm:px-6 ${
            scrolled
              ? 'border-white/[0.1] bg-[#050507]/85 shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl'
              : 'border-white/[0.08] bg-[#050507]/55 backdrop-blur-md'
          }`}
        >
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => handleNavigate('#hero')}
            data-cursor="HOME"
            className="group flex items-center gap-3 text-left"
          >
            <div className="relative flex h-8 w-8 items-center justify-center border border-white/[0.14] bg-[#0C0C10] transition-colors duration-300 group-hover:border-[#CCFF00]">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:scale-110"
              >
                <path
                  d="M3 4L12 20L21 4H16.5L12 12.6L7.5 4H3Z"
                  fill="#F5F5F7"
                />
                <circle cx="12" cy="5.5" r="2" fill="#CCFF00" />
              </svg>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 font-display text-base font-extrabold leading-none tracking-[0.04em] text-[#F5F5F7] sm:text-lg">
                <span>VANTA</span>
                <span className="text-[#CCFF00]">365</span>
              </div>
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#8A8A93]">
                GROWTH ARCHITECTURE
              </span>
            </div>
          </button>

          {/* Desktop Center Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => handleNavigate(item.target)}
                data-cursor="EXPLORE"
                className="group relative flex items-center gap-2 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8A8A93] transition-colors duration-200 hover:text-[#F5F5F7]"
              >
                <span className="text-[#CCFF00]/75 transition-colors group-hover:text-[#CCFF00]">
                  {item.index}.
                </span>
                <span>{item.label}</span>
                <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-[#CCFF00] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 border-r border-white/[0.08] pr-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8A93] xl:flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#CCFF00]" />
              <span>Q1 SLOTS: 02 OPEN</span>
            </div>

            <MagneticButton
              onClick={handleOpenBriefing}
              cursorLabel="START"
              className="btn-liquid hidden border border-[#CCFF00]/70 bg-transparent px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#CCFF00] transition-colors duration-300 hover:text-[#050507] sm:inline-flex"
            >
              <span>START PROJECT</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>

            <button
              type="button"
              onClick={toggleMenu}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              data-cursor={menuOpen ? 'CLOSE' : 'MENU'}
              className="flex h-9 items-center gap-2 border border-white/[0.12] bg-[#0C0C10] px-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5F5F7] transition-colors duration-200 hover:border-[#CCFF00] hover:text-[#CCFF00]"
            >
              <span className="hidden sm:inline">{menuOpen ? 'CLOSE' : 'MENU'}</span>
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Fullscreen Staggered Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
            data-lenis-prevent
            className="fixed inset-0 z-[48] flex flex-col justify-between overflow-y-auto bg-[#050507]/98 px-6 pb-10 pt-28 backdrop-blur-2xl sm:px-10 lg:px-16"
          >
            <div className="bg-hud-grid pointer-events-none absolute inset-0 opacity-45" />

            <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
              {/* Giant Staggered Navigation Links */}
              <div className="lg:col-span-8">
                <div className="mb-6 font-mono text-[11px] uppercase tracking-[0.22em] text-[#8A8A93]">
                  {'// SYSTEM NAVIGATION DIRECTORY'}
                </div>
                <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                  {OVERLAY_LINKS.map((item, idx) => (
                    <motion.button
                      key={item.target}
                      type="button"
                      initial={{ y: 36, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 20, opacity: 0 }}
                      transition={{
                        duration: 0.5,
                        delay: 0.14 + idx * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onClick={() => handleNavigate(item.target)}
                      data-cursor="EXPLORE"
                      className="group flex w-full items-center justify-between py-5 text-left transition-colors sm:py-6"
                    >
                      <div className="flex items-baseline gap-4 sm:gap-7">
                        <span className="font-mono text-xs text-[#CCFF00] sm:text-sm">
                          {item.index}
                        </span>
                        <span className="font-display text-2xl font-bold tracking-[-0.03em] text-[#F5F5F7] transition-all duration-300 group-hover:translate-x-3 group-hover:text-[#CCFF00] sm:text-4xl lg:text-5xl">
                          {item.label}
                        </span>
                      </div>
                      <div className="hidden items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8A8A93] sm:flex">
                        <span>{item.tag}</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#CCFF00]" />
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Right Telemetry Panel */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.35 }}
                className="flex flex-col justify-between gap-8 border border-white/[0.08] bg-[#0C0C10] p-6 sm:p-8 lg:col-span-4"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#CCFF00]">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#CCFF00]" />
                    <span>OPERATIONAL COMMAND</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#8A8A93]">
                    High-velocity 365 marketing agency engineering commercial filmmaking,
                    algorithmic paid media, AI search dominance, WebGL flagships, and continuous
                    CRO.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 border-y border-white/[0.08] py-5 font-mono text-[11px]">
                  <div>
                    <div className="text-[#8A8A93]">GLOBAL HUBS</div>
                    <div className="mt-1 text-[#F5F5F7]">NYC // MIA // LDN</div>
                  </div>
                  <div>
                    <div className="text-[#8A8A93]">DIRECT DESK</div>
                    <div className="mt-1 text-[#F5F5F7]">OPS@VANTA365.COM</div>
                  </div>
                </div>

                <MagneticButton
                  onClick={handleOpenBriefing}
                  cursorLabel="START"
                  className="btn-liquid flex w-full items-center justify-center gap-2 border border-[#CCFF00] bg-[#CCFF00] px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#050507] transition-colors hover:text-[#050507]"
                >
                  <span>START A 365 PROJECT</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              </motion.div>
            </div>

            {/* Overlay Footer Strip */}
            <div className="relative z-10 mx-auto mt-8 flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A8A93]">
              <span>© 2026 VANTA 365 INC. // ALL SYSTEMS NOMINAL</span>
              <span>FILMMAKING • PAID MEDIA • GEO • WEBGL • CRO</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
