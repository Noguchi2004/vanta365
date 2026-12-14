'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Quote, TrendingUp, X } from 'lucide-react';
import type { CaseStudyItem } from '@/data/mockData';
import { useUI } from '@/context/UIContext';
import { CaseVisual } from './CaseVisual';
import { MagneticButton } from './MagneticButton';

interface CaseModalProps {
  caseStudy: CaseStudyItem | null;
  onClose: () => void;
}

function CaseResultsChart({ caseStudy }: { caseStudy: CaseStudyItem }) {
  const [hoveredIdx, setHoveredIdx] = useState<number>(caseStudy.chartData.length - 1);

  const width = 640;
  const height = 220;
  const padX = 36;
  const padTop = 26;
  const padBottom = 34;

  const allValues = caseStudy.chartData.flatMap((d) => [d.baseline, d.vanta]);
  const maxVal = Math.max(...allValues) * 1.12;

  const getX = (idx: number) =>
    padX + (idx / (caseStudy.chartData.length - 1)) * (width - padX * 2);
  const getY = (val: number) =>
    height - padBottom - (val / maxVal) * (height - padTop - padBottom);

  const vantaPath = caseStudy.chartData
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${getX(idx)} ${getY(pt.vanta)}`)
    .join(' ');

  const baselinePath = caseStudy.chartData
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${getX(idx)} ${getY(pt.baseline)}`)
    .join(' ');

  const areaPath = `${vantaPath} L ${getX(caseStudy.chartData.length - 1)} ${height - padBottom} L ${getX(0)} ${height - padBottom} Z`;

  const activePoint = caseStudy.chartData[hoveredIdx] ?? caseStudy.chartData[caseStudy.chartData.length - 1];

  return (
    <div className="border border-white/[0.08] bg-[#07070A] p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#CCFF00]">
            <TrendingUp className="h-3.5 w-3.5" />
            <span>VERIFIED 6-MONTH PERFORMANCE DELTA</span>
          </div>
          <div className="mt-1 font-display text-lg font-bold text-[#F5F5F7]">
            {caseStudy.chartLabel}
          </div>
        </div>

        <div className="flex items-center gap-5 font-mono text-[10px] uppercase tracking-[0.16em]">
          <div className="flex items-center gap-2 text-[#CCFF00]">
            <span className="h-2 w-2 bg-[#CCFF00]" />
            <span>VANTA 365</span>
          </div>
          <div className="flex items-center gap-2 text-[#8A8A93]">
            <span className="h-2 w-2 border border-white/40 bg-transparent" />
            <span>PRE-VANTA BASELINE</span>
          </div>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label={`Performance chart for ${caseStudy.client}`}
      >
        <defs>
          <linearGradient id={`caseGrad-${caseStudy.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#CCFF00" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#CCFF00" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Horizontal Gridlines */}
        {[0, 0.33, 0.66, 1].map((t) => {
          const y = padTop + t * (height - padTop - padBottom);
          return (
            <line
              key={t}
              x1={padX}
              y1={y}
              x2={width - padX}
              y2={y}
              stroke="rgba(255,255,255,0.06)"
            />
          );
        })}

        {/* Area Fill */}
        <motion.path
          d={areaPath}
          fill={`url(#caseGrad-${caseStudy.id})`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.25 }}
        />

        {/* Baseline Curve */}
        <motion.path
          d={baselinePath}
          fill="none"
          stroke="rgba(138,138,147,0.55)"
          strokeWidth="1.6"
          strokeDasharray="5 5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* VANTA 365 Curve */}
        <motion.path
          d={vantaPath}
          fill="none"
          stroke="#CCFF00"
          strokeWidth="2.6"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Interactive Nodes */}
        {caseStudy.chartData.map((pt, idx) => {
          const x = getX(idx);
          const yVanta = getY(pt.vanta);
          const yBase = getY(pt.baseline);
          const isSelected = idx === hoveredIdx;
          return (
            <g
              key={pt.month}
              onMouseEnter={() => setHoveredIdx(idx)}
              onClick={() => setHoveredIdx(idx)}
              className="cursor-pointer"
            >
              {isSelected && (
                <line
                  x1={x}
                  y1={padTop}
                  x2={x}
                  y2={height - padBottom}
                  stroke="rgba(204,255,0,0.3)"
                  strokeDasharray="3 3"
                />
              )}
              <circle cx={x} cy={yBase} r={isSelected ? 4 : 3} fill="#0C0C10" stroke="#8A8A93" strokeWidth="1.4" />
              <circle
                cx={x}
                cy={yVanta}
                r={isSelected ? 6 : 4}
                fill={isSelected ? '#CCFF00' : '#050507'}
                stroke="#CCFF00"
                strokeWidth="2"
              />
              {pt.annotation && (
                <text
                  x={x}
                  y={yVanta - 12}
                  textAnchor="middle"
                  fill={isSelected ? '#CCFF00' : '#8A8A93'}
                  fontFamily="monospace"
                  fontSize="9"
                >
                  {pt.annotation}
                </text>
              )}
              <text
                x={x}
                y={height - 10}
                textAnchor="middle"
                fill={isSelected ? '#F5F5F7' : '#8A8A93'}
                fontFamily="monospace"
                fontSize="10"
              >
                {pt.month}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Active Month Telemetry Readout */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-3 font-mono text-[11px] uppercase tracking-[0.16em]">
        <div className="text-[#8A8A93]">
          INSPECTING <span className="text-[#F5F5F7]">{activePoint.month}</span>
          {activePoint.annotation && (
            <span className="ml-2 text-[#FF3B00]">{`// ${activePoint.annotation}`}</span>
          )}
        </div>
        <div className="flex items-center gap-6">
          <span className="text-[#8A8A93]">
            BASELINE: <strong className="text-[#F5F5F7]">{activePoint.baseline} {caseStudy.chartUnit}</strong>
          </span>
          <span className="text-[#CCFF00]">
            VANTA 365: <strong>{activePoint.vanta} {caseStudy.chartUnit}</strong>
          </span>
        </div>
      </div>
    </div>
  );
}

export function CaseModal({ caseStudy, onClose }: CaseModalProps) {
  const { openBriefing, lockScroll, unlockScroll } = useUI();

  useEffect(() => {
    if (!caseStudy) return;
    lockScroll();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      unlockScroll();
    };
  }, [caseStudy, onClose, lockScroll, unlockScroll]);

  const handleReplicate = () => {
    onClose();
    window.setTimeout(() => {
      openBriefing('Full 365 Growth Retainer');
    }, 120);
  };

  return (
    <AnimatePresence>
      {caseStudy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Case study: ${caseStudy.client}`}
          className="fixed inset-0 z-[85] flex items-center justify-center p-3 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-lg"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            data-lenis-prevent
            className="relative z-10 max-h-[92vh] w-full max-w-5xl overflow-y-auto border border-white/[0.12] bg-[#08080C] shadow-[0_32px_100px_rgba(0,0,0,0.9)]"
          >
            {/* Top Sticky Modal Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/[0.08] bg-[#08080C]/95 px-6 py-4 backdrop-blur-md sm:px-8">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
                <span className="text-[#CCFF00]">CASE FILE {caseStudy.index}</span>
                <span className="text-white/20">{'//'}</span>
                <span className="text-[#F5F5F7]">{caseStudy.client}</span>
                <span className="hidden text-[#8A8A93] sm:inline">• {caseStudy.year}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study modal"
                data-cursor="CLOSE"
                className="flex h-9 w-9 items-center justify-center border border-white/[0.12] bg-[#0C0C10] text-[#F5F5F7] transition-colors hover:border-[#CCFF00] hover:text-[#CCFF00]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Procedural Visual Hero Banner */}
            <div className="relative h-56 border-b border-white/[0.08] sm:h-72">
              <CaseVisual visualId={caseStudy.visualId} />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#08080C] via-[#08080C]/40 to-transparent p-6 sm:p-8">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8A8A93]">
                      {`${caseStudy.sector} // ${caseStudy.location}`}
                    </div>
                    <h3 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl">
                      {caseStudy.client}
                    </h3>
                  </div>
                  <div className="border border-[#CCFF00]/50 bg-[#050507]/90 px-4 py-2.5 text-right backdrop-blur-md">
                    <div className="font-display text-2xl font-extrabold text-[#CCFF00] sm:text-3xl">
                      {caseStudy.headlineKpi}
                    </div>
                    <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#8A8A93]">
                      {caseStudy.headlineKpiLabel}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Case Content */}
            <div className="space-y-8 p-6 sm:p-8">
              {/* Secondary KPI Strip */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {caseStudy.secondaryKpis.map((kpi) => (
                  <div
                    key={kpi.label}
                    className="border border-white/[0.08] bg-[#0C0C10] p-4"
                  >
                    <div className="font-display text-2xl font-extrabold text-[#F5F5F7] sm:text-3xl">
                      {kpi.value}
                    </div>
                    <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8A93]">
                      {kpi.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Challenge & Strategy Grid */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-3 border border-white/[0.08] bg-[#0C0C10]/60 p-6">
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF3B00]">
                    01 // THE CHALLENGE
                  </div>
                  <p className="text-sm leading-relaxed text-[#F5F5F7]/85 sm:text-base">
                    {caseStudy.challenge}
                  </p>
                </div>

                <div className="space-y-3 border border-white/[0.08] bg-[#0C0C10]/60 p-6">
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#CCFF00]">
                    02 // THE 365 STRATEGY
                  </div>
                  <p className="text-sm leading-relaxed text-[#F5F5F7]/85 sm:text-base">
                    {caseStudy.strategy}
                  </p>
                </div>
              </div>

              {/* Animated SVG Results Chart */}
              <CaseResultsChart caseStudy={caseStudy} />

              {/* Stack Deployed */}
              <div className="space-y-3">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8A8A93]">
                  03 // ARCHITECTURE & STACK DEPLOYED
                </div>
                <div className="flex flex-wrap gap-2">
                  {caseStudy.stackDeployed.map((item) => (
                    <span
                      key={item}
                      className="border border-white/[0.1] bg-[#0C0C10] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.15em] text-[#F5F5F7]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Executive Quote + CTA */}
              <div className="flex flex-col justify-between gap-6 border border-white/[0.08] bg-[#0C0C10] p-6 sm:flex-row sm:items-center">
                <div className="max-w-xl space-y-2.5">
                  <Quote className="h-5 w-5 text-[#CCFF00]" />
                  <p className="text-sm italic leading-relaxed text-[#F5F5F7] sm:text-base">
                    &ldquo;{caseStudy.quote.text}&rdquo;
                  </p>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8A93]">
                    {caseStudy.quote.author} — <span className="text-[#CCFF00]">{caseStudy.quote.role}</span>
                  </div>
                </div>

                <MagneticButton
                  onClick={handleReplicate}
                  cursorLabel="START"
                  className="btn-liquid shrink-0 border border-[#CCFF00] bg-[#CCFF00] px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#050507]"
                >
                  <span>REPLICATE THIS SYSTEM</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
