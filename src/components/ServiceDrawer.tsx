'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Cpu, Layers, X } from 'lucide-react';
import type { ServiceItem } from '@/data/mockData';
import { useUI } from '@/context/UIContext';
import { MagneticButton } from './MagneticButton';

interface ServiceDrawerProps {
  service: ServiceItem | null;
  onClose: () => void;
}

export function ServiceDrawer({ service, onClose }: ServiceDrawerProps) {
  const { openBriefing, lockScroll, unlockScroll } = useUI();

  useEffect(() => {
    if (!service) return;
    lockScroll();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      unlockScroll();
    };
  }, [service, onClose, lockScroll, unlockScroll]);

  const handleSelectForBriefing = () => {
    if (!service) return;
    const targetTitle = service.shortTitle;
    onClose();
    window.setTimeout(() => {
      openBriefing(targetTitle);
    }, 120);
  };

  return (
    <AnimatePresence>
      {service && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Technical scope for ${service.title}`}
          className="fixed inset-0 z-[80] flex justify-end"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            data-lenis-prevent
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-white/[0.1] bg-[#08080C] shadow-[-24px_0_80px_rgba(0,0,0,0.85)]"
          >
            {/* Sticky Drawer Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/[0.08] bg-[#08080C]/95 px-6 py-5 backdrop-blur-md sm:px-8">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
                <span className="h-2 w-2 bg-[#CCFF00]" />
                <span className="text-[#CCFF00]">TECHNICAL SCOPE</span>
                <span className="text-white/20">{'//'}</span>
                <span className="text-[#8A8A93]">UNIT {service.index}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close technical scope drawer"
                data-cursor="CLOSE"
                className="flex h-9 w-9 items-center justify-center border border-white/[0.12] bg-[#0C0C10] text-[#F5F5F7] transition-colors hover:border-[#CCFF00] hover:text-[#CCFF00]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-8 p-6 sm:p-8">
              {/* Heading & Metric Callout */}
              <div className="space-y-4">
                <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#8A8A93]">
                  {service.code}
                </div>
                <h3 className="font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-[#F5F5F7] sm:text-4xl">
                  {service.title}
                </h3>
                <p className="text-base leading-relaxed text-[#8A8A93]">{service.description}</p>
              </div>

              {/* Dual Metric Strip */}
              <div className="grid grid-cols-1 gap-4 border-y border-white/[0.08] py-5 sm:grid-cols-2">
                <div className="border border-white/[0.08] bg-[#0C0C10] p-4">
                  <div className="font-display text-3xl font-extrabold text-[#CCFF00]">
                    {service.metricValue}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8A93]">
                    {service.metricLabel}
                  </div>
                </div>
                <div className="border border-white/[0.08] bg-[#0C0C10] p-4">
                  <div className="font-mono text-sm font-semibold text-[#F5F5F7]">
                    {service.secondaryMetric}
                  </div>
                  <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8A93]">
                    {service.cadence}
                  </div>
                </div>
              </div>

              {/* Core Deliverables */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#F5F5F7]">
                  <Layers className="h-3.5 w-3.5 text-[#CCFF00]" />
                  <span>CORE DELIVERABLES & ARCHITECTURE</span>
                </div>
                <ul className="space-y-3">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 border border-white/[0.06] bg-[#0C0C10]/70 p-3.5 text-sm leading-relaxed text-[#F5F5F7]/90"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#CCFF00]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Matrix */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#F5F5F7]">
                  <Cpu className="h-3.5 w-3.5 text-[#CCFF00]" />
                  <span>DEPLOYED HARDWARE & SOFTWARE STACK</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {service.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/[0.1] bg-[#0C0C10] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F5F7]/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Verified Benchmark Result */}
              <div className="border border-[#CCFF00]/30 bg-[linear-gradient(135deg,rgba(204,255,0,0.06),rgba(12,12,16,0.95))] p-5">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#CCFF00]">
                  <span>VERIFIED BENCHMARK RESULT</span>
                  <span>CLIENT: {service.benchmark.client}</span>
                </div>
                <div className="mt-2 font-display text-xl font-bold text-[#F5F5F7]">
                  {service.benchmark.result}
                </div>
                <p className="mt-1.5 text-sm text-[#8A8A93]">{service.benchmark.detail}</p>
              </div>
            </div>

            {/* Sticky Bottom Action Bar */}
            <div className="sticky bottom-0 z-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] bg-[#08080C]/95 px-6 py-5 backdrop-blur-md sm:px-8">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8A93]">
                READY FOR DEPLOYMENT // Q1–Q4
              </div>
              <MagneticButton
                onClick={handleSelectForBriefing}
                cursorLabel="START"
                className="btn-liquid border border-[#CCFF00] bg-[#CCFF00] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#050507]"
              >
                <span>ADD TO 365 BRIEF</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
