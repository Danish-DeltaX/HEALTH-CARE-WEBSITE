import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { AlertCircle, HelpCircle, Pause, Play, Plus, X } from 'lucide-react'
import { CAPABILITY_ROWS, TEAM_DOCTORS } from '../../data/clinicData'
import { BlurReveal, EDITORIAL_EASE } from '../MotionPrimitives'
import { CellJourneyMovie3D } from '../CellJourneyMovie3D'
import { MolecularSculpture3D } from '../MolecularSculpture3D'

interface CapabilitiesSectionProps {
  onOpenAppointment: () => void
}

const ROW_DETAILS = [
  '3-Tesla quiet MRI · 80+ longitudinal biomarker panels · Same-day specialist review',
  'Coordinated board across internal medicine, cardiology, endocrinology & radiology',
  'Peer-reviewed protocols aligned to international preventive care governance',
]

const MOVIE_STAGES = [
  {
    num: '01',
    label: 'Bloodstream',
    caption: 'Macro erythrocyte circulation',
    bg: 'radial-gradient(circle at 38% 24%, #F8F5FC 0%, #ECE7F4 58%, #E1DAE9 100%)',
  },
  {
    num: '02',
    label: 'Inside Cell',
    caption: 'Entering genomic double helix',
    bg: 'radial-gradient(circle at 42% 28%, #F4F0FC 0%, #E5DEF6 58%, #D6CCF0 100%)',
  },
  {
    num: '03',
    label: 'Analysis',
    caption: 'Molecular biomarker lattice',
    bg: 'radial-gradient(circle at 42% 28%, #F2F5FC 0%, #E3EAF7 60%, #D4DEF1 100%)',
  },
  {
    num: '04',
    label: 'Clarity',
    caption: 'Restored preventive balance',
    bg: 'radial-gradient(circle at 38% 22%, #F9FAFD 0%, #ECEFF8 58%, #DFE3F2 100%)',
  },
]

export function CapabilitiesSection({ onOpenAppointment }: CapabilitiesSectionProps) {
  const trackRef = useRef<HTMLElement>(null)
  const [infoOpen, setInfoOpen] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [moleculeTipOpen, setMoleculeTipOpen] = useState(false)
  const [expandedRow, setExpandedRow] = useState<number | null>(null)
  const [activeStage, setActiveStage] = useState(0)
  const [manualStage, setManualStage] = useState<number | null>(null)

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  })

  const stageMeta = MOVIE_STAGES[activeStage]

  const jumpToStage = (idx: number) => {
    setIsPlaying(false)
    setManualStage(idx)
    setActiveStage(idx)
  }

  return (
    <section
      id="capabilities"
      ref={trackRef}
      className="relative w-full bg-white lg:h-[260vh]"
    >
      {/* Sticky full-section viewport stage on desktop so the entire 4-act movie scrubs smoothly! */}
      <div className="lg:sticky lg:top-14 py-14 md:py-20 lg:min-h-[calc(100vh-56px)] flex items-center">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-10 px-5 md:px-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: 4-ACT SCROLL-DRIVEN 3D MICROSCOPIC MOVIE */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.95, ease: EDITORIAL_EASE }}
            style={{ background: stageMeta.bg }}
            className="relative min-h-[520px] sm:min-h-[580px] lg:col-span-5 lg:min-h-[650px] overflow-hidden rounded-[30px] transition-colors duration-700"
          >
            {/* Single continuous WebGL 3D camera journey */}
            <div className="absolute inset-0 z-[1]">
              <CellJourneyMovie3D
                scrollProgress={scrollYProgress}
                isPlaying={isPlaying}
                manualStage={manualStage}
                onStageChange={(st) => setActiveStage(st)}
              />
            </div>

            {/* Dynamic Chapter Readout Top-Left */}
            <div className="pointer-events-none absolute left-5 top-5 z-20">
              <AnimatePresence mode="wait">
                <motion.div
                  key={stageMeta.num}
                  initial={{ opacity: 0, y: 6, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  className="rounded-full border border-white/80 bg-white/76 px-3.5 py-1.5 text-[#0A0A0D] backdrop-blur-md shadow-xs"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] tabular-nums">
                    {stageMeta.num} · {stageMeta.label}
                  </p>
                  <p className="text-[10.5px] leading-tight text-[#5C6170]">
                    {stageMeta.caption}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Top-right Clean White Circular Controls (! Info & Play/Pause Auto-Movie) */}
            <div className="absolute right-5 top-5 z-20 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setInfoOpen((prev) => !prev)
                  if (!infoOpen) setIsPlaying(false)
                }}
                aria-label="Toggle movie stage details"
                className={`flex h-11 w-11 items-center justify-center rounded-full shadow-[0_6px_18px_-6px_rgba(15,23,42,0.22)] transition-all duration-300 hover:scale-105 ${
                  infoOpen ? 'bg-[#0A0A0D] text-white' : 'bg-white text-[#0A0A0D]'
                }`}
              >
                {infoOpen ? (
                  <X className="h-4 w-4" strokeWidth={1.7} />
                ) : (
                  <AlertCircle className="h-[18px] w-[18px]" strokeWidth={1.5} />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsPlaying((prev) => !prev)
                  if (!isPlaying) setInfoOpen(false)
                }}
                aria-label={isPlaying ? 'Pause auto-play movie' : 'Auto-play 4-act movie'}
                className={`relative flex h-11 w-11 items-center justify-center rounded-full shadow-[0_6px_18px_-6px_rgba(15,23,42,0.22)] transition-all duration-300 hover:scale-105 ${
                  isPlaying ? 'bg-[#8B7BFF] text-white' : 'bg-white text-[#0A0A0D]'
                }`}
              >
                {isPlaying && (
                  <motion.span
                    animate={{ scale: [1, 1.38], opacity: [0.65, 0] }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
                    className="pointer-events-none absolute inset-0 rounded-full border border-[#8B7BFF]"
                  />
                )}
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5" strokeWidth={1.8} />
                ) : (
                  <Play className="h-3.5 w-3.5 ml-0.5" strokeWidth={1.6} />
                )}
              </button>
            </div>

            {/* Interactive 4-Act Chapter Switcher Pills (Right edge vertical rail) */}
            <div className="absolute right-5 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-2">
              {MOVIE_STAGES.map((st, idx) => {
                const isAct = activeStage === idx
                return (
                  <button
                    key={st.num}
                    type="button"
                    onClick={() => jumpToStage(idx)}
                    aria-label={`Jump to ${st.label}`}
                    className={`group flex h-8 w-8 items-center justify-center rounded-full text-[9.5px] font-semibold tabular-nums backdrop-blur-md transition-all duration-300 ${
                      isAct
                        ? 'bg-[#7D72FF] text-white scale-110 shadow-md'
                        : 'border border-white/85 bg-white/72 text-[#4A4E5A] hover:bg-white hover:text-[#0A0A0D]'
                    }`}
                  >
                    {st.num}
                  </button>
                )
              })}
            </div>

            {/* Info Drawer inside left card */}
            <AnimatePresence>
              {infoOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  className="absolute inset-x-5 top-24 z-30 rounded-[24px] border border-white/80 bg-white/90 backdrop-blur-xl p-6 shadow-[0_20px_48px_-20px_rgba(15,23,42,0.25)]"
                >
                  <p className="text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#7D72FF]">
                    Scroll Movie · 4 Acts
                  </p>
                  <h3 className="mt-1.5 font-display text-[20px] font-normal text-[#0A0A0D]">
                    From Blood to Genomic Clarity
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.58] text-[#4A4E5A]">
                    Scroll down (or press Play) to fly inside a red blood cell, reveal its DNA helix, inspect the diagnostic matrix, and arrive at restored clarity.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenAppointment}
                    className="mt-4 w-full rounded-full bg-[#0A0A0D] py-2.5 text-[10.5px] font-medium uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#7D72FF]"
                  >
                    Schedule Visit
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom-Left Floating Frosted Glass Team Chip */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.75, delay: 0.16, ease: EDITORIAL_EASE }}
              className="absolute bottom-5 left-5 right-5 sm:right-auto z-20 flex items-center gap-4 rounded-[26px] border border-white/75 bg-white/68 backdrop-blur-xl px-4 py-3.5 pr-6 shadow-[0_14px_38px_-18px_rgba(15,23,42,0.2)]"
            >
              <div className="flex -space-x-2 shrink-0">
                {TEAM_DOCTORS.map((doc) => (
                  <div
                    key={doc.id}
                    className="h-12 w-12 overflow-hidden rounded-full border-2 border-white bg-[#A295FF] p-[1.5px]"
                  >
                    <img
                      src={doc.image}
                      alt={doc.name}
                      className="h-full w-full rounded-full object-cover object-top"
                    />
                  </div>
                ))}
              </div>

              <div className="flex flex-col items-start gap-2">
                <span className="font-display text-[13.5px] font-medium leading-[1.2] text-[#0A0A0D]">
                  Meet Our Team
                  <br />
                  Of Experts
                </span>
                <a
                  href="#team"
                  className="rounded-full bg-white px-4 py-1.5 text-[10.5px] font-medium text-[#0A0A0D] shadow-xs transition-colors hover:bg-[#0A0A0D] hover:text-white"
                >
                  Explore more
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN: Preserved Particle Torus Knot Card + Calm Outlined (+) Rows */}
          <div className="flex flex-col justify-between gap-12 lg:col-span-7">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-12 sm:items-start">
              <BlurReveal className="flex flex-col items-start gap-6 sm:col-span-5 lg:pt-2">
                <p className="max-w-[260px] text-[14px] leading-[1.6] text-[#3D404A]">
                  Scroll slowly beside the lens to travel from bloodstream into cellular DNA, biomarker analysis, and clarity.
                </p>
                <a
                  href="#science"
                  className="rounded-full bg-[#0A0A0D] px-7 py-3 text-[10.5px] font-medium uppercase tracking-[0.11em] text-white transition-colors hover:bg-[#7D72FF]"
                >
                  Learn More
                </a>
              </BlurReveal>

              {/* Preserved Right-Side 3D Particle Torus Knot Card (user loved it!) */}
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.85, delay: 0.1, ease: EDITORIAL_EASE }}
                className="relative sm:col-span-7 pb-8"
              >
                <div className="relative aspect-[5/4] sm:aspect-[1/1] max-h-[340px] w-full overflow-hidden rounded-[28px] bg-[radial-gradient(circle_at_45%_28%,#F2F4F7_0%,#E2E5EB_68%,#D6DBE3_100%)]">
                  <MolecularSculpture3D />
                </div>

                <div className="relative z-10 -mt-32 ml-0 sm:ml-[-20px] w-[200px] sm:w-[220px] rounded-[24px] border border-white/85 bg-white/88 backdrop-blur-xl p-5 shadow-[0_18px_40px_-20px_rgba(15,23,42,0.12)]">
                  <p className="font-display text-[19px] font-normal leading-[1.15] tracking-[-0.02em] text-[#0A0A0D]">
                    Harmonious
                    <br />
                    care built for
                    <br />
                    longevity
                  </p>

                  <button
                    type="button"
                    onClick={onOpenAppointment}
                    className="mt-4 rounded-full bg-[#9285FF] px-4 py-1.5 text-[10px] font-medium text-white transition-colors hover:bg-[#6D5DF5]"
                  >
                    Learn more
                  </button>

                  <button
                    type="button"
                    onClick={() => setMoleculeTipOpen((prev) => !prev)}
                    aria-label="Learn about molecular precision"
                    className="absolute -right-5 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#E6E8EE] bg-white text-[#0A0A0D] shadow-md transition-transform hover:scale-105"
                  >
                    <HelpCircle className="h-4 w-4" strokeWidth={1.6} />
                  </button>
                </div>

                <AnimatePresence>
                  {moleculeTipOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      className="mt-3 max-w-[280px] rounded-[18px] border border-[#E6E8EE] bg-[#FAFBFD] px-4 py-3 text-[12px] leading-[1.5] text-[#4A4E5A]"
                    >
                      Targeted biomarker synthesis links metabolic, vascular, and cellular health signals. Drag the torus knot above to spin in 3D.
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>

            {/* 3 Calm Hairline-Divided Capability Rows with Outlined (+) Controls */}
            <div className="divide-y divide-[#ECEEF2] border-t border-b border-[#ECEEF2]">
              {CAPABILITY_ROWS.map((row, idx) => {
                const isOpen = expandedRow === idx || activeStage === idx
                return (
                  <button
                    key={row.id}
                    type="button"
                    onClick={() => {
                      setExpandedRow(expandedRow === idx ? null : idx)
                      jumpToStage(idx)
                    }}
                    className="group w-full py-6 text-left focus:outline-none"
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-center sm:gap-6">
                      <div className="flex items-center gap-4 sm:col-span-5">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                            isOpen
                              ? 'border-[#0A0A0D] bg-[#0A0A0D] text-white rotate-45'
                              : 'border-[#B8BCC7] text-[#4A4E5A] group-hover:border-[#0A0A0D] group-hover:text-[#0A0A0D]'
                          }`}
                        >
                          <Plus className="h-4 w-4" strokeWidth={1.3} />
                        </span>
                        <h3 className="whitespace-pre-line font-display text-[17px] md:text-[18px] font-normal leading-[1.2] tracking-[-0.015em] text-[#0A0A0D]">
                          {row.title}
                        </h3>
                      </div>

                      <p
                        className={`text-[13px] md:text-[13.5px] leading-[1.6] transition-colors sm:col-span-7 ${
                          isOpen ? 'text-[#2A2E39]' : 'text-[#8B90A0] group-hover:text-[#4A4E5A]'
                        }`}
                      >
                        {row.description}
                      </p>
                    </div>

                    <AnimatePresence initial={false}>
                      {expandedRow === idx && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3 sm:pl-[52px] text-[12px] text-[#6E63F6]">
                            {ROW_DETAILS[idx]}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
