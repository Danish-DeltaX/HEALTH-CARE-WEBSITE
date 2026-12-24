import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react'
import { HISTORY_MILESTONES, TEAM_DOCTORS } from '../../data/clinicData'
import { BlurReveal, EDITORIAL_EASE } from '../MotionPrimitives'

interface HistoryTimelineSectionProps {
  onOpenAppointment: () => void
}

export function HistoryTimelineSection({ onOpenAppointment }: HistoryTimelineSectionProps) {
  const [activeIdx, setActiveIdx] = useState(2) // Start on 2017 (or click any year!)
  const activeMilestone = HISTORY_MILESTONES[activeIdx]

  const step = (delta: number) => {
    setActiveIdx((prev) => (prev + delta + HISTORY_MILESTONES.length) % HISTORY_MILESTONES.length)
  }

  return (
    <section
      id="history"
      className="relative w-full overflow-x-clip bg-white py-20 md:py-28"
    >
      {/* Crisp Architectural Section Divider (Replaces looping marquee) */}
      <div className="border-y border-[#ECEEF2] bg-[#FAFBFD]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-4 md:px-10">
          <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0A0A0D]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7D72FF]" />
            Clinic Archive · 2012 — 2025
          </div>
          <p className="text-[12px] text-[#7D8290]">
            Thirteen years of serene, evidence-led preventive medicine
          </p>
        </div>
      </div>

      {/* Balanced 3-Column Swiss Editorial Timeline */}
      <div className="mx-auto mt-16 md:mt-20 grid max-w-[1440px] grid-cols-1 gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
        {/* LEFT COLUMN: Editorial Title, Description, Controls & Advisor Card */}
        <div className="flex flex-col justify-between gap-10 lg:col-span-4">
          <BlurReveal>
            <p className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#7D72FF]">
              Our Journey
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.4rem,4.4vw,3.7rem)] font-normal leading-[1.04] tracking-[-0.032em] text-[#0A0A0D]">
              Our History
            </h2>
            <p className="mt-4 max-w-[320px] text-[14px] leading-[1.6] text-[#666B78]">
              From a single unhurried consultation room to a flagship preventive pavilion serving members worldwide.
            </p>

            {/* Stepper Controls + Era Counter */}
            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous milestone"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E5EE] text-[#0A0A0D] transition-colors hover:border-[#0A0A0D] hover:bg-[#0A0A0D] hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next milestone"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E5EE] text-[#0A0A0D] transition-colors hover:border-[#0A0A0D] hover:bg-[#0A0A0D] hover:text-white"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
              </button>
              <span className="ml-2 font-display text-[12.5px] font-medium tabular-nums text-[#7D8290]">
                <span className="text-[#0A0A0D]">0{activeIdx + 1}</span> / 0{HISTORY_MILESTONES.length}
              </span>
            </div>
          </BlurReveal>

          {/* Refined Bottom Advisor Chip */}
          <button
            type="button"
            onClick={onOpenAppointment}
            className="group flex w-fit items-center gap-3.5 rounded-[22px] border border-[#ECEEF2] bg-[#F7F8FC] p-3 pr-5 text-left transition-all duration-300 hover:border-[#D5CFFF] hover:bg-[#F3F1FF]"
          >
            <div className="relative h-12 w-12 shrink-0">
              <img
                src={TEAM_DOCTORS[1].image}
                alt="Ask a clinical advisor"
                className="h-full w-full rounded-full object-cover object-top ring-2 ring-white"
              />
              <span className="absolute -left-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#7D72FF] text-white shadow-xs">
                <MessageCircle className="h-2.5 w-2.5" strokeWidth={2} />
              </span>
            </div>
            <div>
              <p className="text-[12.5px] font-medium text-[#0A0A0D] leading-tight">
                Have a question?
              </p>
              <p className="mt-0.5 text-[11px] text-[#6E7382] group-hover:text-[#6D5DF5]">
                Speak with our care desk
              </p>
            </div>
          </button>
        </div>

        {/* CENTER COLUMN: Vertical Track + Scaling Interactive Years */}
        <div className="relative flex flex-row flex-wrap items-center gap-3 sm:gap-5 lg:col-span-2 lg:flex-col lg:items-end lg:justify-center lg:gap-3 lg:pr-8">
          {/* Vertical hairline progress rail on desktop */}
          <div className="hidden lg:block absolute right-2 top-3 bottom-3 w-[1px] bg-[#E6E8EE]" aria-hidden="true" />

          {HISTORY_MILESTONES.map((milestone, idx) => {
            const isActive = idx === activeIdx
            return (
              <button
                key={milestone.year}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className="group relative flex items-center gap-3 focus:outline-none"
              >
                <span
                  className={`font-display tabular-nums leading-none transition-all duration-400 ${
                    isActive
                      ? 'text-[clamp(2.2rem,3.6vw,3.15rem)] font-normal tracking-[-0.04em] text-[#0A0A0D]'
                      : 'text-[16px] md:text-[17px] font-light text-[#B6BAC6] group-hover:text-[#4A4E5A]'
                  }`}
                >
                  {milestone.year}
                </span>

                {/* Active glowing dot on vertical track */}
                <span
                  aria-hidden="true"
                  className={`hidden lg:block relative z-10 h-2.5 w-2.5 -mr-[27px] rounded-full transition-all duration-300 ${
                    isActive
                      ? 'bg-[#7D72FF] ring-4 ring-[#7D72FF]/22 scale-110'
                      : 'bg-[#D5D8E2] group-hover:bg-[#7D72FF]/60'
                  }`}
                />
              </button>
            )
          })}
        </div>

        {/* RIGHT COLUMN: Framed Studio Render / Photo Card + Dynamic 3-Metric Strip */}
        <div className="lg:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMilestone.year}
              initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
              transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
            >
              <div className="relative overflow-hidden rounded-[30px] border border-[#E7E9F2] bg-[#F4F5F8] shadow-[0_26px_64px_-32px_rgba(15,23,42,0.18)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <motion.img
                    key={activeMilestone.image}
                    initial={{ scale: 1.07 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
                    src={activeMilestone.image}
                    alt={`${activeMilestone.year} — ${activeMilestone.title}`}
                    className="h-full w-full object-cover object-center"
                  />
                  {/* Subtle top readability fade */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/90 via-white/50 to-transparent" />
                </div>

                {/* Top Editorial Caption + Year Tag */}
                <div className="absolute inset-x-5 top-5 md:inset-x-7 md:top-6 flex items-start justify-between gap-4">
                  <p className="max-w-[360px] text-[13px] md:text-[13.5px] font-normal leading-[1.5] text-[#1D202A]">
                    {activeMilestone.caption}
                  </p>
                  <span className="shrink-0 rounded-full bg-white/90 backdrop-blur-md px-3.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#6D5DF5] tabular-nums shadow-xs">
                    {activeMilestone.year}
                  </span>
                </div>
              </div>

              {/* Dynamic Milestone Metadata Strip below image */}
              <div className="mt-5 grid grid-cols-1 gap-4 rounded-[24px] border border-[#ECEEF2] bg-[#F8F9FC] p-5 sm:grid-cols-3 sm:gap-6">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#8E93A2]">
                    Milestone
                  </p>
                  <p className="mt-1 font-display text-[15px] font-medium text-[#0A0A0D]">
                    {activeMilestone.title}
                  </p>
                </div>
                <div className="sm:border-l sm:border-[#E4E7EF] sm:pl-6">
                  <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#8E93A2]">
                    Core Focus
                  </p>
                  <p className="mt-1 font-display text-[15px] font-medium text-[#0A0A0D]">
                    {activeMilestone.focus}
                  </p>
                </div>
                <div className="sm:border-l sm:border-[#E4E7EF] sm:pl-6">
                  <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#8E93A2]">
                    Members Reached
                  </p>
                  <p className="mt-1 font-display text-[15px] font-medium text-[#6D5DF5] tabular-nums">
                    {activeMilestone.reach}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
