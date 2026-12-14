'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, ArrowUpRight, Cpu, Terminal } from 'lucide-react';
import { ENGINE_365_PHASES, type EnginePhase } from '@/data/mockData';
import { useUI } from '@/context/UIContext';
import { MagneticButton } from './MagneticButton';

function AnimatedCountUp({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    let rafId = 0;
    const duration = 680;
    const startVal = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = startVal + (value - startVal) * eased;
      setDisplay(current);
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [value]);

  const formatted = decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString();

  return (
    <span>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

function buildSmoothPath(points: number[], width: number, height: number, padX: number, padY: number) {
  const usableW = width - padX * 2;
  const usableH = height - padY * 2;

  const coords = points.map((val, idx) => ({
    x: padX + (idx / (points.length - 1)) * usableW,
    y: height - padY - (val / 100) * usableH,
  }));

  if (coords.length === 0) return { line: '', area: '', coords: [] as { x: number; y: number }[] };

  let d = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const p0 = coords[i];
    const p1 = coords[i + 1];
    const cpX = ((p0.x + p1.x) / 2).toFixed(1);
    d += ` C ${cpX} ${p0.y.toFixed(1)}, ${cpX} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }

  const last = coords[coords.length - 1];
  const first = coords[0];
  const area = `${d} L ${last.x.toFixed(1)} ${(height - padY).toFixed(1)} L ${first.x.toFixed(1)} ${(height - padY).toFixed(1)} Z`;

  return { line: d, area, coords };
}

function CompoundingCurveChart({ phase }: { phase: EnginePhase }) {
  const width = 680;
  const height = 250;
  const padX = 28;
  const padY = 26;

  const revenueCurve = buildSmoothPath(phase.curvePoints, width, height, padX, padY);
  const effCurve = buildSmoothPath(phase.efficiencyPoints, width, height, padX, padY);

  const [rangeStart, rangeEnd] = phase.highlightRange;
  const xStart = revenueCurve.coords[rangeStart]?.x ?? padX;
  const xEnd = revenueCurve.coords[rangeEnd]?.x ?? width - padX;
  const peakNode = revenueCurve.coords[rangeEnd] ?? revenueCurve.coords[revenueCurve.coords.length - 1];

  return (
    <div className="relative overflow-hidden border border-white/[0.08] bg-[#07070A] p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.18em]">
        <div className="flex items-center gap-2 text-[#F5F5F7]">
          <Activity className="h-3.5 w-3.5 text-[#CCFF00]" />
          <span>COMPOUNDING REVENUE TRAJECTORY // {phase.windowLabel}</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-[#CCFF00]">
            <span className="h-2 w-2 bg-[#CCFF00]" />
            REVENUE INDEX
          </span>
          <span className="flex items-center gap-1.5 text-[#FF3B00]">
            <span className="h-2 w-2 bg-[#FF3B00]" />
            CAC EFFICIENCY
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full"
        role="img"
        aria-label={`Engine 365 compounding growth chart for ${phase.tabLabel}`}
      >
        <defs>
          <linearGradient id="engineAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#CCFF00" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#CCFF00" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Quarter Highlight Band */}
        <motion.rect
          animate={{ x: xStart, width: Math.max(24, xEnd - xStart) }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          y={padY}
          height={height - padY * 2}
          fill="rgba(204,255,0,0.06)"
          stroke="rgba(204,255,0,0.22)"
          strokeDasharray="3 3"
        />

        {/* Grid Lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const y = padY + t * (height - padY * 2);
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

        {/* Quarter Axis Markers */}
        {['DAY 01', 'DAY 90', 'DAY 180', 'DAY 270', 'DAY 365'].map((label, idx) => {
          const x = padX + (idx / 4) * (width - padX * 2);
          return (
            <g key={label}>
              <line
                x1={x}
                y1={padY}
                x2={x}
                y2={height - padY}
                stroke="rgba(255,255,255,0.05)"
              />
              <text
                x={x}
                y={height - 6}
                textAnchor={idx === 0 ? 'start' : idx === 4 ? 'end' : 'middle'}
                fill="#8A8A93"
                fontFamily="monospace"
                fontSize="9"
              >
                {label}
              </text>
            </g>
          );
        })}

        {/* Area Fill */}
        <motion.path
          key={`area-${phase.id}`}
          d={revenueCurve.area}
          fill="url(#engineAreaGrad)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.75 }}
        />

        {/* Secondary CAC Efficiency Curve */}
        <motion.path
          key={`eff-${phase.id}`}
          d={effCurve.line}
          fill="none"
          stroke="#FF3B00"
          strokeWidth="1.6"
          strokeDasharray="6 4"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 0.85 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Primary Compounding Revenue Curve */}
        <motion.path
          key={`rev-${phase.id}`}
          d={revenueCurve.line}
          fill="none"
          stroke="#CCFF00"
          strokeWidth="2.8"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Active Phase Target Node */}
        {peakNode && (
          <g>
            <motion.circle
              cx={peakNode.x}
              cy={peakNode.y}
              r="11"
              fill="rgba(204,255,0,0.16)"
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            />
            <motion.circle
              cx={peakNode.x}
              cy={peakNode.y}
              r="4.5"
              fill="#CCFF00"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4, delay: 0.4 }}
            />
          </g>
        )}
      </svg>
    </div>
  );
}

export function Engine365Section() {
  const { openBriefing } = useUI();
  const [activePhaseId, setActivePhaseId] = useState<EnginePhase['id']>('Q1');

  const activePhase =
    ENGINE_365_PHASES.find((p) => p.id === activePhaseId) ?? ENGINE_365_PHASES[0];

  return (
    <section
      id="engine-365"
      className="relative z-10 border-t border-white/[0.08] bg-[#050507] px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="bg-hud-grid pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#CCFF00]">
              <Cpu className="h-3.5 w-3.5" />
              <span>ENGINE 365 // CONTINUOUS GROWTH ARCHITECTURE</span>
            </div>
            <h2 className="display-section mt-3 font-display font-extrabold uppercase text-[#F5F5F7]">
              THE 365-DAY <span className="text-stroke-volt">FLYWHEEL</span>.
            </h2>
          </div>

          <p className="max-w-lg text-sm leading-relaxed text-[#8A8A93] sm:text-base">
            Campaigns spike and decay. Architectures compound. Inspect how VANTA 365 systematically
            engineers predictable revenue across every quarter of the year.
          </p>
        </div>

        {/* Cockpit Frame */}
        <div className="border border-white/[0.1] bg-[#0A0A0E]/95 shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
          {/* Top Cockpit Status Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] bg-[#0C0C10] px-5 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A8A93]">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#CCFF00] shadow-[0_0_8px_#CCFF00]" />
              <span className="text-[#F5F5F7]">VANTA-365 OS // MISSION TELEMETRY</span>
            </div>
            <div className="flex items-center gap-4">
              <span>CYCLE: {activePhase.windowLabel}</span>
              <span className="hidden text-[#CCFF00] sm:inline">STATUS: COMPOUNDING</span>
            </div>
          </div>

          {/* Interactive Phase Tabs with Framer Motion layoutId */}
          <div
            role="tablist"
            aria-label="Engine 365 quarterly growth phases"
            className="grid grid-cols-1 divide-y divide-white/[0.08] border-b border-white/[0.08] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4"
          >
            {ENGINE_365_PHASES.map((phase) => {
              const isActive = phase.id === activePhaseId;
              return (
                <button
                  key={phase.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActivePhaseId(phase.id)}
                  data-cursor="INSPECT"
                  className={`relative px-5 py-5 text-left transition-colors ${
                    isActive ? 'text-[#050507]' : 'text-[#8A8A93] hover:bg-white/[0.02] hover:text-[#F5F5F7]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="engine365ActiveTab"
                      transition={{ type: 'spring', stiffness: 340, damping: 32 }}
                      className="absolute inset-0 bg-[#CCFF00]"
                    />
                  )}
                  <div className="relative z-10 space-y-1">
                    <div
                      className={`font-mono text-[10px] uppercase tracking-[0.2em] ${
                        isActive ? 'text-[#050507]/75' : 'text-[#CCFF00]'
                      }`}
                    >
                      {phase.windowLabel}
                    </div>
                    <div className="font-mono text-xs font-bold uppercase tracking-[0.12em]">
                      {phase.tabLabel}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Main Cockpit Grid */}
          <div className="grid grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-12">
            {/* Left 7 Columns: Curve + Phase Strategy + Count-Up KPIs */}
            <div className="space-y-6 lg:col-span-7">
              <CompoundingCurveChart phase={activePhase} />

              {/* Count-Up KPI Strip */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {activePhase.kpis.map((kpi) => (
                  <div
                    key={`${activePhase.id}-${kpi.label}`}
                    className="border border-white/[0.08] bg-[#0C0C10] p-4"
                  >
                    <div className="font-display text-3xl font-extrabold tracking-[-0.03em] text-[#CCFF00]">
                      <AnimatedCountUp
                        value={kpi.value}
                        prefix={kpi.prefix}
                        suffix={kpi.suffix}
                        decimals={kpi.decimals}
                      />
                    </div>
                    <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F5F5F7]">
                      {kpi.label}
                    </div>
                    <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#8A8A93]">
                      {kpi.delta}
                    </div>
                  </div>
                ))}
              </div>

              {/* Phase Narrative & Active System Modules */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhase.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-5 border border-white/[0.08] bg-[#0C0C10]/70 p-6"
                >
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF3B00]">
                      DIRECTIVE // {activePhase.directive}
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold uppercase text-[#F5F5F7]">
                      {activePhase.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#8A8A93] sm:text-base">
                      {activePhase.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {activePhase.modules.map((mod) => (
                      <div
                        key={mod.code}
                        className="flex items-center justify-between gap-2 border border-white/[0.07] bg-[#050507] px-3.5 py-2.5 font-mono text-[10px]"
                      >
                        <div className="truncate">
                          <span className="text-[#8A8A93]">{mod.code} </span>
                          <span className="text-[#F5F5F7]">{mod.name}</span>
                        </div>
                        <span className="shrink-0 text-[#CCFF00]">{mod.status}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right 5 Columns: Live Operational Terminal Logs */}
            <div className="flex flex-col justify-between border border-white/[0.08] bg-[#060609] lg:col-span-5">
              <div>
                <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0C0C10] px-5 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em]">
                  <div className="flex items-center gap-2 text-[#F5F5F7]">
                    <Terminal className="h-3.5 w-3.5 text-[#CCFF00]" />
                    <span>LIVE OPERATIONAL STREAM</span>
                  </div>
                  <span className="text-[#FF3B00]">● FEED {activePhase.id}</span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePhase.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="divide-y divide-white/[0.05] p-5 font-mono text-xs"
                  >
                    {activePhase.logs.map((log, idx) => (
                      <motion.div
                        key={`${activePhase.id}-${log.time}`}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.35, delay: idx * 0.06 }}
                        className="py-3.5 first:pt-0"
                      >
                        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em]">
                          <span className="text-[#8A8A93]">[{log.time}]</span>
                          <span
                            className={
                              log.level === 'volt'
                                ? 'text-[#CCFF00]'
                                : log.level === 'signal'
                                  ? 'text-[#FF3B00]'
                                  : 'text-[#F5F5F7]'
                            }
                          >
                            {log.channel}
                          </span>
                        </div>
                        <p className="mt-1.5 leading-relaxed text-[#F5F5F7]/85">
                          <span className="mr-1.5 text-[#8A8A93]">&gt;</span>
                          {log.message}
                        </p>
                      </motion.div>
                    ))}

                    <div className="flex items-center gap-2 pt-4 text-[11px] text-[#CCFF00]">
                      <span>&gt; AWAITING NEXT DEPLOYMENT CYCLE</span>
                      <span className="inline-block h-3.5 w-2 animate-pulse bg-[#CCFF00]" />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Terminal Bottom CTA */}
              <div className="border-t border-white/[0.08] bg-[#0C0C10]/85 p-5">
                <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8A93]">
                  <span>DEPLOY ENGINE 365 FOR YOUR BRAND</span>
                  <span className="text-[#CCFF00]">14-DAY LAUNCH</span>
                </div>
                <MagneticButton
                  onClick={() => openBriefing('Full 365 Growth Retainer')}
                  cursorLabel="START"
                  className="btn-liquid flex w-full items-center justify-center gap-2 border border-[#CCFF00] bg-transparent px-5 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#CCFF00] transition-colors hover:text-[#050507]"
                >
                  <span>ACTIVATE ENGINE 365</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
