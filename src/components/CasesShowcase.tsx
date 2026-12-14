'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES_DATA, type CaseStudyItem } from '@/data/mockData';
import { CaseVisual } from './CaseVisual';
import { CaseModal } from './CaseModal';

const FILTERS = ['ALL', 'FILMMAKING', 'PAID MEDIA', 'SEO & GEO', 'WEBGL', 'CRO'];

export function CasesShowcase() {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [hoveredCase, setHoveredCase] = useState<CaseStudyItem | null>(null);
  const [selectedCase, setSelectedCase] = useState<CaseStudyItem | null>(null);

  const previewRef = useRef<HTMLDivElement>(null);
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  const currentTilt = useRef({ rotZ: 0, rotY: 0, rotX: 0 });
  const rafRef = useRef<number | null>(null);

  const filteredCases =
    activeFilter === 'ALL'
      ? CASE_STUDIES_DATA
      : CASE_STUDIES_DATA.filter((item) => item.filterTags.includes(activeFilter));

  // Floating preview mouse tracking with velocity-based 3D tilt (Desktop)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const tick = () => {
      const dx = targetPos.current.x - currentPos.current.x;
      const dy = targetPos.current.y - currentPos.current.y;

      currentPos.current.x += dx * 0.13;
      currentPos.current.y += dy * 0.13;

      const targetRotZ = Math.max(-10, Math.min(10, dx * 0.14));
      const targetRotY = Math.max(-14, Math.min(14, dx * 0.18));
      const targetRotX = Math.max(-10, Math.min(10, -dy * 0.14));

      currentTilt.current.rotZ += (targetRotZ - currentTilt.current.rotZ) * 0.15;
      currentTilt.current.rotY += (targetRotY - currentTilt.current.rotY) * 0.15;
      currentTilt.current.rotX += (targetRotX - currentTilt.current.rotX) * 0.15;

      if (previewRef.current) {
        const offsetX = currentPos.current.x + 28;
        const offsetY = currentPos.current.y - 130;
        previewRef.current.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0) perspective(900px) rotateZ(${currentTilt.current.rotZ.toFixed(2)}deg) rotateY(${currentTilt.current.rotY.toFixed(2)}deg) rotateX(${currentTilt.current.rotX.toFixed(2)}deg)`;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <>
      <section
        id="work"
        className="relative z-10 bg-[#050507] px-5 py-24 sm:px-8 sm:py-32"
      >
        <div className="mx-auto max-w-[1440px]">
          {/* Section Header + Filter Pills */}
          <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#CCFF00]">
                <span className="h-1.5 w-1.5 bg-[#CCFF00]" />
                <span>SELECTED WORK // VERIFIED ATTRIBUTION</span>
              </div>
              <h2 className="display-section mt-3 font-display font-extrabold uppercase text-[#F5F5F7]">
                CASE STUDIES INDEX.
              </h2>
            </div>

            {/* Discipline Filters */}
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    data-cursor="FILTER"
                    className={`relative border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                      isActive
                        ? 'border-[#CCFF00] bg-[#CCFF00] font-bold text-[#050507]'
                        : 'border-white/[0.1] bg-[#0C0C10] text-[#8A8A93] hover:border-white/30 hover:text-[#F5F5F7]'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editorial Full-Width Case Rows */}
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {filteredCases.map((item) => (
              <motion.article
                key={item.id}
                layout
                onMouseEnter={() => setHoveredCase(item)}
                onMouseLeave={() => setHoveredCase((curr) => (curr?.id === item.id ? null : curr))}
                onClick={() => setSelectedCase(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedCase(item);
                  }
                }}
                data-cursor="VIEW CASE"
                className="group relative grid cursor-pointer grid-cols-1 items-center gap-6 py-8 transition-colors duration-300 hover:bg-white/[0.02] sm:py-10 lg:grid-cols-12"
              >
                {/* Hover Left Accent Bar */}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-[2px] origin-top scale-y-0 bg-[#CCFF00] transition-transform duration-300 group-hover:scale-y-100"
                />

                {/* Index & Client Title */}
                <div className="flex items-baseline gap-5 pl-2 lg:col-span-5 lg:pl-4">
                  <span className="font-mono text-xs text-[#8A8A93] transition-colors group-hover:text-[#CCFF00]">
                    {item.index}
                  </span>
                  <div>
                    <h3 className="font-display text-3xl font-extrabold uppercase tracking-[-0.03em] text-[#F5F5F7] transition-transform duration-300 group-hover:translate-x-2 group-hover:text-[#CCFF00] sm:text-4xl xl:text-5xl">
                      {item.client}
                    </h3>
                    <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8A8A93]">
                      {item.sector} — {item.year}
                    </div>
                  </div>
                </div>

                {/* Disciplines Tags */}
                <div className="flex flex-wrap gap-2 pl-2 lg:col-span-4 lg:pl-0">
                  {item.disciplines.map((disc) => (
                    <span
                      key={disc}
                      className="border border-white/[0.08] bg-[#0C0C10] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8A93] transition-colors group-hover:border-white/[0.18] group-hover:text-[#F5F5F7]"
                    >
                      {disc}
                    </span>
                  ))}
                </div>

                {/* KPI Badge + Arrow */}
                <div className="flex items-center justify-between gap-4 pl-2 lg:col-span-3 lg:justify-end lg:pl-0">
                  <div className="text-left lg:text-right">
                    <div className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[#CCFF00] sm:text-3xl">
                      {item.headlineKpi}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8A93]">
                      {item.headlineKpiLabel}
                    </div>
                  </div>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/[0.12] bg-[#0C0C10] text-[#F5F5F7] transition-all duration-300 group-hover:border-[#CCFF00] group-hover:bg-[#CCFF00] group-hover:text-[#050507]">
                    <ArrowUpRight className="h-5 w-5" />
                  </div>
                </div>

                {/* Compact Mobile Procedural Visual Preview */}
                <div className="h-44 w-full overflow-hidden border border-white/[0.08] lg:hidden">
                  <CaseVisual visualId={item.visualId} compact />
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Desktop Floating Mouse-Tracking Preview Card with Velocity Tilt */}
        <div
          ref={previewRef}
          aria-hidden="true"
          className={`pointer-events-none fixed left-0 top-0 z-40 hidden w-[360px] overflow-hidden border border-[#CCFF00]/45 bg-[#08080C] shadow-[0_28px_80px_rgba(0,0,0,0.9)] transition-opacity duration-300 will-change-transform lg:block ${
            hoveredCase ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {hoveredCase && (
            <>
              <div className="relative h-[215px] w-full">
                <CaseVisual visualId={hoveredCase.visualId} compact />
                <div className="absolute right-3 top-3 border border-[#CCFF00]/70 bg-[#050507]/90 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#CCFF00] backdrop-blur-md">
                  {hoveredCase.headlineKpi}
                </div>
                <div className="absolute left-3 top-3 border border-white/[0.12] bg-[#050507]/85 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-[#F5F5F7]">
                  CASE {hoveredCase.index}
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#0C0C10] px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em]">
                <span className="text-[#F5F5F7]">{hoveredCase.client}</span>
                <span className="text-[#8A8A93]">CLICK TO INSPECT</span>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Full Case Study Modal */}
      <CaseModal caseStudy={selectedCase} onClose={() => setSelectedCase(null)} />
    </>
  );
}
