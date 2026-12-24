import { useState, useRef } from 'react'
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, CircleDot, Info } from 'lucide-react'
import { SCIENCE_STEPS } from '../../data/clinicData'
import { BlurReveal, EDITORIAL_EASE } from '../MotionPrimitives'

interface ScienceTimelineSectionProps {
  onOpenAppointment: () => void
}

export function ScienceTimelineSection({ onOpenAppointment }: ScienceTimelineSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [userLocked, setUserLocked] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 72%', 'end 40%'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (userLocked) return
    const nextIdx = Math.min(
      SCIENCE_STEPS.length - 1,
      Math.max(0, Math.floor(latest * SCIENCE_STEPS.length)),
    )
    setActiveIndex(nextIdx)
  })

  const goTo = (index: number) => {
    setUserLocked(true)
    setActiveIndex((index + SCIENCE_STEPS.length) % SCIENCE_STEPS.length)
  }

  const activeStep = SCIENCE_STEPS[activeIndex]

  return (
    <section
      id="science"
      ref={sectionRef}
      className="relative w-full bg-white py-20 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Top Row: Blur-to-Sharp Headline | Controls + Appointment Pill */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-start">
          <motion.h2
            initial={{ opacity: 0.15, filter: 'blur(14px)', y: 18 }}
            whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1.05, ease: EDITORIAL_EASE }}
            className="font-display text-[clamp(2.35rem,4.7vw,4.15rem)] font-normal leading-[1.05] tracking-[-0.032em] text-[#0A0A0D]"
          >
            The Science Behind
            <br />
            Our Care
          </motion.h2>

          <div className="flex flex-col items-start gap-5 lg:items-end lg:pt-2">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E6E8EE] text-[#9296A3]">
                <CircleDot className="h-3.5 w-3.5" strokeWidth={1.6} />
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E6E8EE] text-[#9296A3]">
                <Info className="h-3.5 w-3.5" strokeWidth={1.6} />
              </span>
            </div>
            <button
              type="button"
              onClick={onOpenAppointment}
              className="rounded-full border border-[#0A0A0D]/30 px-6 py-2.5 text-[10px] font-medium uppercase tracking-[0.11em] text-[#0A0A0D] transition-all duration-300 hover:border-[#0A0A0D] hover:bg-[#0A0A0D] hover:text-white"
            >
              Make an Appointment
            </button>
          </div>
        </div>

        {/* Middle Row: Arrow Controls | Two-Tone Lead Copy */}
        <div className="mt-14 md:mt-20 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          <div className="flex items-center gap-2 md:col-span-5">
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Previous science phase"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E6E8EE] text-[#4A4E5A] transition-all hover:border-[#0A0A0D] hover:text-[#0A0A0D]"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Next science phase"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E6E8EE] text-[#4A4E5A] transition-all hover:border-[#0A0A0D] hover:text-[#0A0A0D]"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          <BlurReveal className="md:col-span-7 lg:pr-16">
            <p className="font-display text-[clamp(1.2rem,2vw,1.6rem)] font-normal leading-[1.35] tracking-[-0.015em] text-[#0A0A0D]">
              Pioneering healthcare innovation,{' '}
              <span className="text-[#9296A3]">
                we leverage cutting-edge technologies, from longitudinal biomarker mapping to physician-guided analysis.
              </span>
            </p>
          </BlurReveal>
        </div>

        {/* Bottom Row: Interactive Glowing 6-Node Horizontal Timeline */}
        <div className="mt-16 md:mt-24">
          <div className="relative">
            {/* Horizontal hairline track */}
            <div className="hidden md:block absolute left-0 right-0 top-[7px] h-[1px] bg-[#E6E8EE]" />
            {/* Animated progress segment */}
            <motion.div
              className="hidden md:block absolute left-0 top-[7px] h-[1.5px] bg-gradient-to-r from-[#8D83FF]/35 via-[#8D83FF] to-[#B5AEFF]"
              animate={{
                width: `${(activeIndex / (SCIENCE_STEPS.length - 1)) * 100}%`,
              }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            />

            <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 md:grid-cols-6 md:gap-x-4">
              {SCIENCE_STEPS.map((step, idx) => {
                const isActive = idx === activeIndex
                const isPast = idx < activeIndex
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    className="group relative flex flex-col items-start text-left focus:outline-none"
                  >
                    {/* Glowing Node */}
                    <span className="relative mb-5 flex h-4 w-4 items-center justify-center">
                      {isActive && (
                        <>
                          <span className="animate-halo-pulse absolute -inset-3 rounded-full bg-[#8D83FF]/22" />
                          <span className="absolute -inset-1.5 rounded-full bg-[#8D83FF]/38" />
                        </>
                      )}
                      <span
                        className={`relative block h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                          isActive
                            ? 'bg-[#6E63F6] shadow-[0_0_16px_rgba(110,99,246,0.85)] scale-110'
                            : isPast
                              ? 'bg-[#A69EFF]'
                              : 'bg-[#D3D6E0] group-hover:bg-[#8D83FF]'
                        }`}
                      />
                    </span>

                    <p
                      className={`text-[12px] md:text-[12.5px] leading-[1.5] transition-colors duration-300 ${
                        isActive
                          ? 'text-[#0A0A0D] font-medium'
                          : 'text-[#B2B6C2] group-hover:text-[#666B78]'
                      }`}
                    >
                      {step.description}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Active Phase Meta Pill */}
          <div className="mt-8 flex items-center justify-between border-t border-[#ECEEF2] pt-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="flex flex-wrap items-center gap-3"
              >
                <span className="rounded-full bg-[#EEEBFF] px-3 py-1 text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#6E63F6] tabular-nums">
                  Phase 0{activeStep.id}
                </span>
                <span className="text-[13.5px] font-medium text-[#0A0A0D]">
                  {activeStep.title}
                </span>
                <span className="text-[12.5px] text-[#9296A3]">
                  · {activeStep.detail}
                </span>
              </motion.div>
            </AnimatePresence>
            <span className="hidden sm:inline text-[11px] text-[#A2A7B5] tabular-nums">
              0{activeStep.id} / 0{SCIENCE_STEPS.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
