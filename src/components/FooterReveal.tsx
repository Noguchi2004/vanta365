'use client';

import { ArrowUpRight } from 'lucide-react';
import { useUI } from '@/context/UIContext';
import { MagneticButton } from './MagneticButton';

export function FooterReveal() {
  const { openBriefing, scrollToTarget } = useUI();

  return (
    <footer
      aria-label="VANTA 365 Footer"
      className="relative bg-[#07070A] md:h-[82vh] md:min-h-[640px] md:[clip-path:polygon(0%_0,100%_0%,100%_100%,0_100%)]"
    >
      <div className="relative flex w-full flex-col justify-between bg-[#07070A] px-5 pb-6 pt-16 sm:px-8 md:fixed md:bottom-0 md:left-0 md:h-[82vh] md:min-h-[640px] md:pt-14">
        <div className="bg-hud-grid pointer-events-none absolute inset-0 opacity-35" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(204,255,0,0.08),transparent_56%)]" />

        {/* Top Operational Directory */}
        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-8 border-b border-white/[0.08] pb-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#CCFF00]">
              {'// GLOBAL HEADQUARTERS'}
            </div>
            <div className="text-sm text-[#F5F5F7]">
              NEW YORK • 450 W 14TH ST
              <br />
              MIAMI • WYNWOOD DESIGN DISTRICT
              <br />
              LONDON • SHOREDITCH E1
            </div>
          </div>

          <div className="space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A8A93]">
              {'// DIRECT COMMAND'}
            </div>
            <div className="space-y-1 font-mono text-xs text-[#F5F5F7]">
              <div>OPS@VANTA365.COM</div>
              <div className="text-[#8A8A93]">+1 (212) 555-0365</div>
              <div className="pt-1 text-[10px] text-[#CCFF00]">● RESPONSE &lt; 12 HRS</div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A8A93]">
              {'// SYSTEM INDEX'}
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs uppercase text-[#F5F5F7]">
              {[
                { label: 'Services', target: '#services' },
                { label: 'Showreel', target: '#showreel' },
                { label: 'Work', target: '#work' },
                { label: 'Engine 365', target: '#engine-365' },
              ].map((link) => (
                <button
                  key={link.target}
                  type="button"
                  onClick={() => scrollToTarget(link.target)}
                  className="transition-colors hover:text-[#CCFF00]"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2 sm:text-right">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8A8A93]">
              {'// CHANNELS'}
            </div>
            <div className="flex flex-wrap gap-4 font-mono text-xs uppercase text-[#8A8A93] sm:justify-end">
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  openBriefing();
                }}
                className="transition-colors hover:text-[#CCFF00]"
              >
                X / TWITTER
              </a>
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  openBriefing();
                }}
                className="transition-colors hover:text-[#CCFF00]"
              >
                INSTAGRAM
              </a>
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  openBriefing();
                }}
                className="transition-colors hover:text-[#CCFF00]"
              >
                LINKEDIN
              </a>
              <a
                href="#showreel"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget('#showreel');
                }}
                className="transition-colors hover:text-[#CCFF00]"
              >
                VIMEO
              </a>
            </div>
          </div>
        </div>

        {/* Center Giant Magnetic Liquid-Fill CTA */}
        <div className="relative z-10 mx-auto my-8 flex w-full max-w-[1440px] flex-col items-center justify-center text-center md:my-auto">
          <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.26em] text-[#8A8A93]">
            READY TO OUT-EXECUTE YOUR ENTIRE CATEGORY?
          </div>

          <MagneticButton
            onClick={() => openBriefing()}
            strength={0.22}
            cursorLabel="START"
            className="btn-liquid group border border-[#CCFF00]/75 bg-[#0C0C10] px-8 py-6 font-display text-xl font-extrabold uppercase tracking-[-0.02em] text-[#F5F5F7] transition-all duration-500 hover:border-[#CCFF00] hover:text-[#050507] hover:shadow-[0_0_50px_rgba(204,255,0,0.28)] sm:px-14 sm:py-8 sm:text-3xl lg:px-20 lg:py-9 lg:text-4xl"
          >
            <span>START A 365 PROJECT</span>
            <ArrowUpRight className="h-6 w-6 text-[#CCFF00] transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#050507] sm:h-9 sm:w-9" />
          </MagneticButton>
        </div>

        {/* Bottom Monumental Full-Width VANTA 365 Wordmark */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] pt-4">
          <div className="w-full select-none overflow-hidden leading-none">
            <svg
              viewBox="0 0 1200 185"
              className="h-auto w-full"
              role="img"
              aria-label="VANTA 365"
            >
              <text
                x="600"
                y="158"
                textAnchor="middle"
                className="font-display font-extrabold uppercase"
                fontSize="182"
                letterSpacing="-8"
                fill="#F5F5F7"
              >
                VANTA <tspan fill="#CCFF00">365</tspan>
              </text>
            </svg>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A8A93]">
            <span>© 2026 VANTA 365 INC. ALL RIGHTS RESERVED.</span>
            <span>BUILT FOR VELOCITY // ZERO COMPROMISE</span>
            <button
              type="button"
              onClick={() => scrollToTarget(0)}
              data-cursor="TOP"
              className="text-[#F5F5F7] transition-colors hover:text-[#CCFF00]"
            >
              BACK TO TOP ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
