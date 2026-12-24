import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { ORBITAL_STAGES, STATS } from '../../data/clinicData'
import { CountUpStat, EDITORIAL_EASE } from '../MotionPrimitives'

const CHAPTER_INDEX = [
  {
    num: '01',
    title: 'Preventive Diagnostics',
    meta: 'Quiet 3T & Biomarkers',
    note: 'Multi-modal baseline mapping engineered to surface silent risk patterns years before symptoms begin.',
    href: '#specialities',
  },
  {
    num: '02',
    title: 'Cardiometabolic Care',
    meta: 'Vascular & Lipid Insight',
    note: 'Longitudinal heart rhythm, endothelial profiling, and metabolic clarity interpreted by sub-specialists.',
    href: '#science',
  },
  {
    num: '03',
    title: 'Longevity Medicine',
    meta: 'Restorative Protocols',
    note: 'Measured interventions across sleep architecture, strength, nutrition, and cellular resilience.',
    href: '#advantages',
  },
  {
    num: '04',
    title: 'Physician Continuity',
    meta: 'Year-Round Guidance',
    note: 'Unhurried follow-up with the same dedicated clinical team wherever your life and travel lead.',
    href: '#team',
  },
]

const FOOTNOTES = [
  {
    key: '1',
    term: 'unravel complex physiology',
    detail: 'Correlating 80+ blood, vascular, and imaging markers into one unified longitudinal record.',
  },
  {
    key: '2',
    term: 'precision diagnostics',
    detail: 'Dual-physician review ensures every scan and laboratory shift is read with calm clinical context.',
  },
  {
    key: '3',
    term: 'measurable healthspan',
    detail: 'Quarterly biomarker recalibration keeps your care plan aligned to how your body actually responds.',
  },
]

export function MissionOrbitalSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeChapter, setActiveChapter] = useState(0)
  const [activeNote, setActiveNote] = useState(0)
  const [activeStageIdx, setActiveStageIdx] = useState(0)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  })

  const orbitScale = useTransform(scrollYProgress, [0, 0.9], [0.76, 1])
  const ringRotate = useTransform(scrollYProgress, [0, 1], [-16, 0])
  const activeStage = ORBITAL_STAGES[activeStageIdx]

  const stepStage = (delta: number) => {
    setActiveStageIdx((prev) => (prev + delta + ORBITAL_STAGES.length) % ORBITAL_STAGES.length)
  }

  return (
    <section
      id="mission"
      ref={sectionRef}
      className="relative w-full overflow-x-clip bg-white pt-6 pb-24 md:pt-10 md:pb-32"
    >
      {/* 1. Architectural 4-Column Clinical Index Bar (Replaces looping marquee) */}
      <div className="border-y border-[#E6E8EE] bg-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E6E8EE]">
          {CHAPTER_INDEX.map((chapter, idx) => {
            const isSelected = activeChapter === idx
            return (
              <button
                key={chapter.num}
                type="button"
                onMouseEnter={() => setActiveChapter(idx)}
                onClick={() => setActiveChapter(idx)}
                className={`group relative flex flex-col justify-between px-5 py-6 md:px-8 md:py-7 text-left transition-colors duration-300 ${
                  isSelected ? 'bg-[#F8F8FC]' : 'bg-white hover:bg-[#FAFAFD]'
                }`}
              >
                {/* Crisp animated top accent line on active chapter */}
                <motion.span
                  animate={{ scaleX: isSelected ? 1 : 0 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  className="absolute inset-x-0 top-0 h-[2px] origin-left bg-[#6D28D9]"
                />

                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-[11px] font-medium tracking-[0.12em] text-[#8E93A2] tabular-nums">
                    /{chapter.num}
                  </span>
                  <ArrowUpRight
                    className={`h-3.5 w-3.5 transition-all duration-300 ${
                      isSelected
                        ? 'text-[#6D28D9] translate-x-0.5 -translate-y-0.5'
                        : 'text-[#C2C6D2] group-hover:text-[#0A0A0D]'
                    }`}
                    strokeWidth={1.6}
                  />
                </div>

                <div className="mt-5">
                  <p className="font-display text-[16px] md:text-[18px] font-normal tracking-[-0.015em] text-[#0A0A0D]">
                    {chapter.title}
                  </p>
                  <p className="mt-1 text-[11.5px] text-[#7D8290]">
                    {chapter.meta}
                  </p>
                </div>
              </button>
            )
          })}
        </div>

        {/* Dynamic editorial note line for hovered/selected chapter */}
        <div className="border-t border-[#ECEEF2] bg-[#FCFCFE]">
          <div className="mx-auto flex max-w-[1440px] flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-3.5 md:px-8">
            <AnimatePresence mode="wait">
              <motion.p
                key={CHAPTER_INDEX[activeChapter].num}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                className="text-[12.5px] md:text-[13px] text-[#3D404A]"
              >
                <span className="mr-2 font-medium text-[#6D28D9] tabular-nums">
                  {CHAPTER_INDEX[activeChapter].num} —
                </span>
                {CHAPTER_INDEX[activeChapter].note}
              </motion.p>
            </AnimatePresence>
            <a
              href={CHAPTER_INDEX[activeChapter].href}
              className="shrink-0 text-[11px] font-medium uppercase tracking-[0.11em] text-[#0A0A0D] underline underline-offset-4 decoration-[#C8CBD5] hover:decoration-[#6D28D9] hover:text-[#6D28D9] transition-colors"
            >
              Read section
            </a>
          </div>
        </div>
      </div>

      {/* 2. High-Contrast Editorial Mission Statement + Footnotes & Architectural Ledger */}
      <div className="mx-auto mt-16 md:mt-24 grid max-w-[1440px] grid-cols-1 gap-16 px-5 md:px-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column */}
        <div className="flex flex-col justify-between lg:col-span-6 lg:pr-6">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#6E7382]">
              Clinical Manifesto — 2025
            </p>

            {/* Full-contrast crisp typography with interactive Swiss editorial footnotes (NO faded grey scroll words!) */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
              className="mt-6 font-display text-[clamp(1.85rem,3.3vw,2.9rem)] font-normal leading-[1.18] tracking-[-0.03em] text-[#0A0A0D]"
            >
              Our work is to{' '}
              <button
                type="button"
                onClick={() => setActiveNote(0)}
                onMouseEnter={() => setActiveNote(0)}
                className={`inline border-b-2 pb-0.5 text-left transition-colors ${
                  activeNote === 0
                    ? 'border-[#6D28D9] text-[#6D28D9]'
                    : 'border-[#D5D8E4] text-[#0A0A0D] hover:border-[#6D28D9]'
                }`}
              >
                unravel complex physiology
              </button>
              <sup className="ml-0.5 text-[0.42em] font-medium text-[#6D28D9] align-super">1</sup>{' '}
              through{' '}
              <button
                type="button"
                onClick={() => setActiveNote(1)}
                onMouseEnter={() => setActiveNote(1)}
                className={`inline border-b-2 pb-0.5 text-left transition-colors ${
                  activeNote === 1
                    ? 'border-[#6D28D9] text-[#6D28D9]'
                    : 'border-[#D5D8E4] text-[#0A0A0D] hover:border-[#6D28D9]'
                }`}
              >
                precision diagnostics
              </button>
              <sup className="ml-0.5 text-[0.42em] font-medium text-[#6D28D9] align-super">2</sup>
              , turning clarity into{' '}
              <button
                type="button"
                onClick={() => setActiveNote(2)}
                onMouseEnter={() => setActiveNote(2)}
                className={`inline border-b-2 pb-0.5 text-left transition-colors ${
                  activeNote === 2
                    ? 'border-[#6D28D9] text-[#6D28D9]'
                    : 'border-[#D5D8E4] text-[#0A0A0D] hover:border-[#6D28D9]'
                }`}
              >
                measurable healthspan
              </button>
              <sup className="ml-0.5 text-[0.42em] font-medium text-[#6D28D9] align-super">3</sup>.
            </motion.h2>

            {/* Interactive Editorial Footnote Reference Block */}
            <div className="mt-7 border-l-2 border-[#6D28D9] pl-4 min-h-[54px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={FOOTNOTES[activeNote].key}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 6 }}
                  transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                >
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#6D28D9]">
                    Note [{FOOTNOTES[activeNote].key}] · {FOOTNOTES[activeNote].term}
                  </p>
                  <p className="mt-1 text-[13px] leading-[1.55] text-[#4A4E5A]">
                    {FOOTNOTES[activeNote].detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Open Architectural Hairline-Ruled Stat Ledger (No boxed AI cards) */}
          <div className="mt-14 md:mt-20 grid grid-cols-2 gap-x-10 gap-y-10">
            {STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.6, delay: idx * 0.06, ease: EDITORIAL_EASE }}
                className="group border-t border-[#0A0A0D] pt-4 transition-colors duration-300 hover:border-[#6D28D9]"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-[clamp(2.4rem,4.1vw,3.75rem)] font-light leading-none tracking-[-0.04em] text-[#0A0A0D]">
                    <CountUpStat value={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className="text-[10px] font-medium tracking-[0.1em] text-[#A2A7B5] tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
                <p className="mt-2.5 whitespace-pre-line text-[12.5px] leading-[1.45] text-[#5C6170]">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column: Precision Architectural Orbital Diagram */}
        <div className="relative flex flex-col justify-between lg:col-span-6">
          <div className="mb-4 flex items-center justify-between border-b border-[#ECEEF2] pb-3.5">
            <span className="text-[11px] font-medium uppercase tracking-[0.13em] text-[#4A4E5A]">
              Care Pathway Diagram
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepStage(-1)}
                aria-label="Previous care stage"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DDE0E8] text-[#0A0A0D] transition-colors hover:border-[#0A0A0D]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <span className="w-12 text-center text-[11px] font-medium tabular-nums text-[#0A0A0D]">
                0{activeStageIdx + 1} / 0{ORBITAL_STAGES.length}
              </span>
              <button
                type="button"
                onClick={() => stepStage(1)}
                aria-label="Next care stage"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DDE0E8] text-[#0A0A0D] transition-colors hover:border-[#0A0A0D]"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="relative mx-auto my-2 aspect-square w-full max-w-[500px]">
            {/* Minimal crosshair architectural axes */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 h-[1px] bg-[#ECEEF2]" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 w-[1px] bg-[#ECEEF2]" />

            <motion.div
              style={{ scale: orbitScale, rotate: ringRotate }}
              className="relative h-full w-full"
            >
              {ORBITAL_STAGES.map((stage, idx) => {
                const isActive = idx === activeStageIdx
                const size = `${stage.radiusPercent}%`
                const offsetPct = (100 - stage.radiusPercent) * 0.42
                const angleRad = (stage.dotAngleDeg * Math.PI) / 180
                const dotX = 50 + Math.cos(angleRad) * 50
                const dotY = 50 + Math.sin(angleRad) * 50

                return (
                  <div
                    key={stage.id}
                    style={{
                      width: size,
                      height: size,
                      bottom: `${offsetPct * 0.45}%`,
                      left: `${offsetPct * 0.65}%`,
                      zIndex: 10 + idx,
                    }}
                    className={`absolute rounded-full transition-all duration-500 ${
                      isActive
                        ? 'border border-[#6D28D9] bg-[#6D28D9]/[0.045]'
                        : 'border border-[#DDE0EA] bg-transparent'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveStageIdx(idx)}
                      onMouseEnter={() => setActiveStageIdx(idx)}
                      style={{ left: `${dotX}%`, top: `${dotY}%` }}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 focus:outline-none"
                      aria-label={`Inspect ${stage.shortLabel} stage`}
                    >
                      <span
                        className={`block rounded-full transition-all duration-300 ${
                          isActive
                            ? 'h-3.5 w-3.5 bg-[#6D28D9] ring-4 ring-[#6D28D9]/20'
                            : 'h-2.5 w-2.5 bg-[#9AA0AE] group-hover:bg-[#0A0A0D]'
                        }`}
                      />
                      <span
                        className={`hidden sm:block whitespace-pre-line text-left text-[10.5px] leading-[1.18] transition-colors ${
                          isActive
                            ? 'font-semibold text-[#0A0A0D]'
                            : 'text-[#8B90A0] group-hover:text-[#0A0A0D]'
                        }`}
                      >
                        {stage.label}
                      </span>
                    </button>
                  </div>
                )
              })}
            </motion.div>
          </div>

          {/* Crisp Flat Specification Strip (No neon glow gimmicks) */}
          <div className="mt-4 border-t border-[#0A0A0D] pt-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                className="flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div className="shrink-0">
                  <span className="text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#6D28D9] tabular-nums">
                    Phase 0{activeStageIdx + 1}
                  </span>
                  <h3 className="mt-0.5 font-display text-[17px] font-medium text-[#0A0A0D]">
                    {activeStage.shortLabel}
                  </h3>
                </div>
                <p className="max-w-[380px] text-[13px] leading-[1.58] text-[#4A4E5A]">
                  {activeStage.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
