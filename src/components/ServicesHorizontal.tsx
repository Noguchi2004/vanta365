'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { SERVICES_DATA, type ServiceItem } from '@/data/mockData';
import { useUI } from '@/context/UIContext';
import { MagneticButton } from './MagneticButton';
import { ServiceVisual } from './ServiceVisual';
import { ServiceDrawer } from './ServiceDrawer';

gsap.registerPlugin(ScrollTrigger);

export function ServicesHorizontal() {
  const { scrollToTarget } = useUI();
  const wrapperRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        const track = trackRef.current;
        const container = wrapperRef.current;
        if (!track || !container) return;

        const getScrollDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);

        const tween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top top',
            end: () => `+=${Math.max(getScrollDistance(), window.innerHeight * 2.5)}`,
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              triggerRef.current = self;
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${self.progress})`;
              }
              const nextIdx = Math.min(
                SERVICES_DATA.length - 1,
                Math.round(self.progress * (SERVICES_DATA.length - 1))
              );
              setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
            },
          },
        });

        triggerRef.current = tween.scrollTrigger ?? null;

        return () => {
          triggerRef.current = null;
        };
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const jumpToPanel = (index: number) => {
    const st = triggerRef.current;
    if (st) {
      const progress = index / (SERVICES_DATA.length - 1);
      const targetY = st.start + (st.end - st.start) * progress;
      scrollToTarget(targetY);
    }
  };

  return (
    <>
      <section
        id="services"
        ref={wrapperRef}
        className="relative z-10 overflow-hidden bg-[#050507]"
      >
        {/* Top Fixed-Within-Pin Header Bar (Desktop) & Section Intro (Mobile) */}
        <div className="border-b border-white/[0.08] bg-[#050507]/90 px-5 pb-4 pt-20 backdrop-blur-md sm:px-8 md:pt-24">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#CCFF00]">
                <span className="h-1.5 w-1.5 bg-[#CCFF00]" />
                <span>365 DISCIPLINE ARCHITECTURE</span>
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold uppercase tracking-[-0.03em] text-[#F5F5F7] sm:text-4xl">
                FIVE ENGINES. ONE REVENUE SYSTEM.
              </h2>
            </div>

            {/* Oversized Synced Index Counter (Desktop) */}
            <div className="hidden items-baseline gap-2 font-mono md:flex">
              <span className="text-4xl font-bold tracking-[-0.05em] text-[#CCFF00] lg:text-5xl">
                {String(activeIndex + 1).padStart(2, '0')}
              </span>
              <span className="text-lg text-[#8A8A93]">/</span>
              <span className="text-xl text-[#8A8A93]">
                {String(SERVICES_DATA.length).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>

        {/* Horizontal Track on Desktop, Responsive Vertical Stack on Mobile */}
        <div
          ref={trackRef}
          className="flex flex-col md:h-[calc(100vh-12.5rem)] md:w-max md:flex-row"
        >
          {SERVICES_DATA.map((service) => (
            <article
              key={service.id}
              className="flex w-full shrink-0 items-center border-b border-white/[0.08] px-5 py-12 sm:px-8 md:h-full md:w-[92vw] md:border-b-0 md:border-r md:py-6 lg:w-[88vw] xl:w-[84vw]"
            >
              <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-8 md:grid-cols-12 md:items-center lg:gap-12">
                {/* Left Content Column */}
                <div className="flex flex-col justify-between space-y-6 md:col-span-7">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.22em]">
                      <span
                        className={
                          service.accentColor === 'signal'
                            ? 'border border-[#FF3B00]/50 bg-[#FF3B00]/10 px-2.5 py-1 text-[#FF3B00]'
                            : 'border border-[#CCFF00]/50 bg-[#CCFF00]/10 px-2.5 py-1 text-[#CCFF00]'
                        }
                      >
                        {service.code}
                      </span>
                      <span className="text-[#8A8A93]">{service.secondaryMetric}</span>
                    </div>

                    <h3 className="font-display text-3xl font-extrabold uppercase leading-[0.94] tracking-[-0.035em] text-[#F5F5F7] sm:text-5xl lg:text-6xl">
                      {service.title}
                    </h3>

                    <p className="max-w-xl text-base leading-relaxed text-[#8A8A93] sm:text-lg">
                      {service.description}
                    </p>
                  </div>

                  {/* Capability Tags */}
                  <div className="flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-white/[0.08] bg-[#0C0C10] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F5F7]/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Metric + Scope Drawer CTA */}
                  <div className="flex flex-wrap items-end justify-between gap-6 border-t border-white/[0.08] pt-6">
                    <div>
                      <div className="font-display text-4xl font-extrabold leading-none tracking-[-0.04em] text-[#CCFF00] sm:text-5xl">
                        {service.metricValue}
                      </div>
                      <div className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8A8A93]">
                        {service.metricLabel}
                      </div>
                    </div>

                    <MagneticButton
                      onClick={() => setSelectedService(service)}
                      cursorLabel="EXPLORE"
                      className="btn-liquid border border-white/[0.2] bg-[#0C0C10] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F5F7] transition-colors duration-300 hover:border-[#CCFF00] hover:text-[#050507]"
                    >
                      <SlidersHorizontal className="h-3.5 w-3.5" />
                      <span>VIEW TECHNICAL SCOPE</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </MagneticButton>
                  </div>
                </div>

                {/* Right Procedural Visual / HUD Column */}
                <div className="h-[310px] sm:h-[360px] md:col-span-5 md:h-[400px] lg:h-[430px]">
                  <ServiceVisual visualId={service.visualId} />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Progress & Panel Selector Bar (Desktop Only) */}
        <div className="hidden border-t border-white/[0.08] bg-[#050507] px-8 py-4 md:block">
          <div className="mx-auto max-w-[1440px] space-y-3">
            {/* Razor-Thin Synced Progress Bar */}
            <div className="h-[2px] w-full overflow-hidden bg-white/[0.08]">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left scale-x-0 bg-[#CCFF00]"
              />
            </div>

            {/* Interactive Panel Step Indicators */}
            <div className="grid grid-cols-5 gap-4">
              {SERVICES_DATA.map((service, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => jumpToPanel(idx)}
                    data-cursor="EXPLORE"
                    className={`group flex items-center gap-2 text-left font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                      isActive ? 'text-[#CCFF00]' : 'text-[#8A8A93] hover:text-[#F5F5F7]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 transition-colors ${
                        isActive ? 'bg-[#CCFF00]' : 'bg-white/20 group-hover:bg-white/60'
                      }`}
                    />
                    <span className="truncate">
                      {service.index} {service.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Slide-Over Technical Scope Drawer */}
      <ServiceDrawer
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </>
  );
}
