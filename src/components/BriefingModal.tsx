'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, ShieldCheck, X } from 'lucide-react';
import { BRIEFING_BUDGETS, BRIEFING_GOALS, BRIEFING_SERVICES } from '@/data/mockData';
import { useUI } from '@/context/UIContext';
import { MagneticButton } from './MagneticButton';

export function BriefingModal() {
  const { isBriefingOpen, closeBriefing, preselectedService } = useUI();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedServices, setSelectedServices] = useState<string[]>(['Full 365 Growth Retainer']);
  const [budgetId, setBudgetId] = useState<string>('30k-75k');
  const [goal, setGoal] = useState<string>(BRIEFING_GOALS[0]);
  const [notes, setNotes] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [referenceCode, setReferenceCode] = useState('V365-8842');

  // Sync preselected service when opened from a Service Drawer or Case Modal
  useEffect(() => {
    if (!isBriefingOpen) return;
    setStep(1);
    setErrorMsg('');
    if (preselectedService) {
      const matched = BRIEFING_SERVICES.find(
        (s) => s.toLowerCase().includes(preselectedService.toLowerCase().split(' ')[0])
      );
      setSelectedServices([matched ?? preselectedService]);
    }
  }, [isBriefingOpen, preselectedService]);

  useEffect(() => {
    if (!isBriefingOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBriefing();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isBriefingOpen, closeBriefing]);

  const toggleService = (service: string) => {
    setErrorMsg('');
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service]
    );
  };

  const selectedBudget = useMemo(
    () => BRIEFING_BUDGETS.find((b) => b.id === budgetId) ?? BRIEFING_BUDGETS[1],
    [budgetId]
  );

  const handleNextFromStep1 = () => {
    if (selectedServices.length === 0) {
      setErrorMsg('Select at least one capability to initialize your 365 architecture.');
      return;
    }
    setErrorMsg('');
    setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !company.trim()) {
      setErrorMsg('Please complete your name, work email, and company to transmit the brief.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid work email address.');
      return;
    }

    setErrorMsg('');
    const code = `V365-${Math.floor(1000 + Math.random() * 9000)}`;
    setReferenceCode(code);
    setStep(4);
  };

  const progressPct = step === 1 ? 33 : step === 2 ? 66 : 100;

  return (
    <AnimatePresence>
      {isBriefingOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Start a VANTA 365 Project Briefing"
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeBriefing}
            className="absolute inset-0 bg-black/82 backdrop-blur-xl"
          />

          {/* Modal Surface */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            data-lenis-prevent
            className="relative z-10 flex max-h-[92vh] w-full max-w-2xl flex-col overflow-y-auto border border-white/[0.12] bg-[#08080C] shadow-[0_32px_100px_rgba(0,0,0,0.92)]"
          >
            {/* Header & Animated Progress Bar */}
            <div className="sticky top-0 z-20 border-b border-white/[0.08] bg-[#08080C]/95 backdrop-blur-md">
              <div className="flex items-center justify-between px-6 py-4 sm:px-8">
                <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
                  <span className="h-2 w-2 animate-pulse bg-[#CCFF00]" />
                  <span className="text-[#F5F5F7]">VANTA 365 // PROJECT BRIEFING</span>
                  {step <= 3 && (
                    <span className="text-[#CCFF00]">STEP 0{step} / 03</span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={closeBriefing}
                  aria-label="Close briefing modal"
                  data-cursor="CLOSE"
                  className="flex h-9 w-9 items-center justify-center border border-white/[0.12] bg-[#0C0C10] text-[#F5F5F7] transition-colors hover:border-[#CCFF00] hover:text-[#CCFF00]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="h-[2px] w-full bg-white/[0.06]">
                <motion.div
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full bg-[#CCFF00]"
                />
              </div>
            </div>

            {/* Step Body */}
            <div className="p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#CCFF00]">
                        01 // CAPABILITY SELECTION
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-extrabold uppercase text-[#F5F5F7] sm:text-3xl">
                        WHICH ENGINES ARE WE DEPLOYING?
                      </h3>
                      <p className="mt-2 text-sm text-[#8A8A93]">
                        Select all disciplines required for your upcoming growth cycle.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {BRIEFING_SERVICES.map((service) => {
                        const isSelected = selectedServices.includes(service);
                        return (
                          <button
                            key={service}
                            type="button"
                            onClick={() => toggleService(service)}
                            className={`flex items-center justify-between gap-3 border px-4 py-4 text-left transition-all ${
                              isSelected
                                ? 'border-[#CCFF00] bg-[#CCFF00]/[0.1] text-[#F5F5F7]'
                                : 'border-white/[0.1] bg-[#0C0C10] text-[#8A8A93] hover:border-white/25 hover:text-[#F5F5F7]'
                            }`}
                          >
                            <span className="font-mono text-xs uppercase tracking-[0.12em]">
                              {service}
                            </span>
                            <span
                              className={`flex h-5 w-5 shrink-0 items-center justify-center border ${
                                isSelected
                                  ? 'border-[#CCFF00] bg-[#CCFF00] text-[#050507]'
                                  : 'border-white/20'
                              }`}
                            >
                              {isSelected && <Check className="h-3.5 w-3.5" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {errorMsg && (
                      <div className="border border-[#FF3B00]/50 bg-[#FF3B00]/10 px-4 py-2.5 font-mono text-xs text-[#FF3B00]">
                        {errorMsg}
                      </div>
                    )}

                    <div className="flex items-center justify-between border-t border-white/[0.08] pt-6">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8A93]">
                        {selectedServices.length} SELECTED
                      </span>
                      <MagneticButton
                        onClick={handleNextFromStep1}
                        cursorLabel="NEXT"
                        className="btn-liquid border border-[#CCFF00] bg-[#CCFF00] px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#050507]"
                      >
                        <span>CONTINUE TO BUDGET</span>
                        <ArrowRight className="h-4 w-4" />
                      </MagneticButton>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#CCFF00]">
                        02 // INVESTMENT & PRIMARY OBJECTIVE
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-extrabold uppercase text-[#F5F5F7] sm:text-3xl">
                        CALIBRATE YOUR GROWTH SCALE.
                      </h3>
                    </div>

                    <div className="space-y-3">
                      <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A8A93]">
                        MONTHLY MARKETING INVESTMENT (USD)
                      </label>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {BRIEFING_BUDGETS.map((tier) => {
                          const isSelected = budgetId === tier.id;
                          return (
                            <button
                              key={tier.id}
                              type="button"
                              onClick={() => setBudgetId(tier.id)}
                              className={`border p-4 text-left transition-all ${
                                isSelected
                                  ? 'border-[#CCFF00] bg-[#CCFF00]/[0.1]'
                                  : 'border-white/[0.1] bg-[#0C0C10] hover:border-white/25'
                              }`}
                            >
                              <div
                                className={`font-mono text-xs font-bold uppercase tracking-[0.14em] ${
                                  isSelected ? 'text-[#CCFF00]' : 'text-[#F5F5F7]'
                                }`}
                              >
                                {tier.label}
                              </div>
                              <div className="mt-1 text-xs text-[#8A8A93]">{tier.note}</div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A8A93]">
                        PRIMARY 365 GROWTH OBJECTIVE
                      </label>
                      <div className="grid grid-cols-1 gap-2.5">
                        {BRIEFING_GOALS.map((g) => {
                          const isSelected = goal === g;
                          return (
                            <button
                              key={g}
                              type="button"
                              onClick={() => setGoal(g)}
                              className={`flex items-center justify-between border px-4 py-3 text-left text-sm transition-all ${
                                isSelected
                                  ? 'border-[#CCFF00] bg-[#CCFF00]/[0.08] text-[#F5F5F7]'
                                  : 'border-white/[0.08] bg-[#0C0C10] text-[#8A8A93] hover:border-white/20 hover:text-[#F5F5F7]'
                              }`}
                            >
                              <span>{g}</span>
                              {isSelected && <Check className="h-4 w-4 text-[#CCFF00]" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/[0.08] pt-6">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#8A8A93] transition-colors hover:text-[#F5F5F7]"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        <span>BACK</span>
                      </button>

                      <MagneticButton
                        onClick={() => setStep(3)}
                        cursorLabel="NEXT"
                        className="btn-liquid border border-[#CCFF00] bg-[#CCFF00] px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#050507]"
                      >
                        <span>FINAL COORDINATES</span>
                        <ArrowRight className="h-4 w-4" />
                      </MagneticButton>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.form
                    key="step-3"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-5"
                  >
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#CCFF00]">
                        03 // DIRECT TRANSMISSION
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-extrabold uppercase text-[#F5F5F7] sm:text-3xl">
                        WHERE DO WE SEND YOUR DIAGNOSTIC?
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="brief-name"
                          className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A8A93]"
                        >
                          FULL NAME *
                        </label>
                        <input
                          id="brief-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Alex Mercer"
                          className="w-full border border-white/[0.12] bg-[#0C0C10] px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#8A8A93]/50 focus:border-[#CCFF00] focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="brief-email"
                          className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A8A93]"
                        >
                          WORK EMAIL *
                        </label>
                        <input
                          id="brief-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="alex@company.com"
                          className="w-full border border-white/[0.12] bg-[#0C0C10] px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#8A8A93]/50 focus:border-[#CCFF00] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="brief-company"
                        className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A8A93]"
                      >
                        COMPANY / BRAND URL *
                      </label>
                      <input
                        id="brief-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Aero Motors — aeromotors.io"
                        className="w-full border border-white/[0.12] bg-[#0C0C10] px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#8A8A93]/50 focus:border-[#CCFF00] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="brief-notes"
                        className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A8A93]"
                      >
                        TACTICAL CONTEXT (OPTIONAL)
                      </label>
                      <textarea
                        id="brief-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Target launch window, current monthly spend, or revenue goal..."
                        className="w-full resize-none border border-white/[0.12] bg-[#0C0C10] px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#8A8A93]/50 focus:border-[#CCFF00] focus:outline-none"
                      />
                    </div>

                    {errorMsg && (
                      <div className="border border-[#FF3B00]/50 bg-[#FF3B00]/10 px-4 py-2.5 font-mono text-xs text-[#FF3B00]">
                        {errorMsg}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#8A8A93] transition-colors hover:text-[#F5F5F7]"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        <span>BACK</span>
                      </button>

                      <MagneticButton
                        type="submit"
                        cursorLabel="TRANSMIT"
                        className="btn-liquid border border-[#CCFF00] bg-[#CCFF00] px-7 py-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#050507]"
                      >
                        <span>TRANSMIT 365 BRIEF</span>
                        <ArrowRight className="h-4 w-4" />
                      </MagneticButton>
                    </div>
                  </motion.form>
                )}

                {step === 4 && (
                  <motion.div
                    key="step-4"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-6 py-4"
                  >
                    <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[#CCFF00]">
                      <CheckCircle2 className="h-5 w-5" />
                      <span>BRIEFING TRANSMITTED // REF #{referenceCode}</span>
                    </div>

                    <div>
                      <h3 className="font-display text-3xl font-extrabold uppercase leading-tight text-[#F5F5F7] sm:text-4xl">
                        YOUR 365 GROWTH DOSSIER IS QUEUED.
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#8A8A93]">
                        Thank you, <span className="text-[#F5F5F7]">{name}</span>. A managing
                        partner from our New York strategy desk will review{' '}
                        <span className="text-[#F5F5F7]">{company}</span> and reply to{' '}
                        <span className="text-[#CCFF00]">{email}</span> within 12 business hours
                        with an initial architecture teardown.
                      </p>
                    </div>

                    {/* Transmission Receipt Card */}
                    <div className="space-y-3 border border-white/[0.08] bg-[#0C0C10] p-5 font-mono text-xs">
                      <div className="flex flex-wrap justify-between gap-2 border-b border-white/[0.06] pb-3">
                        <span className="text-[#8A8A93]">BUDGET TIER</span>
                        <span className="text-[#CCFF00]">{selectedBudget.label}</span>
                      </div>
                      <div className="flex flex-wrap justify-between gap-2 border-b border-white/[0.06] pb-3">
                        <span className="text-[#8A8A93]">PRIMARY GOAL</span>
                        <span className="text-right text-[#F5F5F7]">{goal}</span>
                      </div>
                      <div className="space-y-2 pt-1">
                        <span className="block text-[#8A8A93]">SCOPED CAPABILITIES</span>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedServices.map((s) => (
                            <span
                              key={s}
                              className="border border-[#CCFF00]/35 bg-[#CCFF00]/10 px-2.5 py-1 text-[10px] uppercase text-[#CCFF00]"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8A93]">
                        <ShieldCheck className="h-4 w-4 text-[#CCFF00]" />
                        <span>NDA PROTECTED // ZERO OBLIGATION</span>
                      </div>
                      <MagneticButton
                        onClick={closeBriefing}
                        cursorLabel="DONE"
                        className="border border-white/[0.2] bg-[#0C0C10] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-[#F5F5F7] transition-colors hover:border-[#CCFF00] hover:text-[#CCFF00]"
                      >
                        <span>RETURN TO VANTA 365</span>
                      </MagneticButton>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
