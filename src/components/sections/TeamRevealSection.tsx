import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronsRight } from 'lucide-react'
import { TEAM_DOCTORS } from '../../data/clinicData'
import { BlurReveal, EDITORIAL_EASE } from '../MotionPrimitives'

interface TeamRevealSectionProps {
  onOpenAppointment?: () => void
}

export function TeamRevealSection({ onOpenAppointment }: TeamRevealSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0)

  const cycle = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + TEAM_DOCTORS.length) % TEAM_DOCTORS.length)
  }

  return (
    <section
      id="team"
      className="relative w-full overflow-x-clip bg-white py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Header: Oversized Our Team | Minimal Typographic < >> Controls matching 00:21–00:24 */}
        <div className="flex items-end justify-between gap-4">
          <BlurReveal>
            <p className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#8A7FFF] mb-2">
              Medical Board · Aurelia Clinic
            </p>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.35rem)] font-normal leading-none tracking-[-0.032em] text-[#0A0A0D]">
              Our Team
            </h2>
          </BlurReveal>

          <div className="flex items-center gap-3 pb-1">
            <button
              type="button"
              onClick={() => cycle(-1)}
              aria-label="Previous specialist"
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#9296A3] transition-colors hover:bg-[#F4F5F7] hover:text-[#0A0A0D]"
            >
              <ChevronLeft className="h-6 w-6" strokeWidth={1.2} />
            </button>
            <button
              type="button"
              onClick={() => cycle(1)}
              aria-label="Next specialist"
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#4A4E5A] transition-colors hover:bg-[#F4F5F7] hover:text-[#0A0A0D]"
            >
              <ChevronsRight className="h-6 w-6" strokeWidth={1.2} />
            </button>
          </div>
        </div>

        {/* Counter-Tilted Two-Layer Portrait + Frosted Lavender Glass Reveal Grid */}
        <div className="mt-24 md:mt-32 grid grid-cols-1 gap-24 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-24 lg:grid-cols-3 lg:gap-8">
          {TEAM_DOCTORS.map((doctor, idx) => {
            const isActive = idx === activeIndex
            // Counter-tilted dual layer angles matching reference (photo left, glass card right)
            const photoAngle = idx % 2 === 0 ? -7.5 : -6.5
            const glassAngle = idx % 2 === 0 ? 3.8 : 4.2

            return (
              <div
                key={doctor.id}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className="relative h-[370px] sm:h-[390px] cursor-pointer select-none"
                style={{ zIndex: isActive ? 30 : 10 }}
              >
                {/* Resting Neutral Minimalist Card (Exact serene #F5F5F7 rectangle) */}
                <div
                  className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] bg-[#F5F5F7] p-7 transition-all duration-500 ${
                    isActive ? 'opacity-0 pointer-events-none' : 'opacity-100 hover:bg-[#EFEFF4]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-[19px] font-medium tracking-[-0.015em] text-[#0A0A0D]">
                        {doctor.name}
                      </h3>
                      <p className="mt-1 text-[12px] text-[#A2A7B5]">
                        {doctor.role}
                      </p>
                    </div>
                    <span className="font-display text-[11px] font-medium tracking-[0.1em] text-[#B4B8C4] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="max-w-[260px] text-[12.5px] leading-[1.58] text-[#3D404A]">
                        {doctor.bio}
                      </p>
                      <p className="mt-3 text-[10px] uppercase tracking-[0.09em] text-[#8E93A2]">
                        {doctor.credentials}
                      </p>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DDE0EA] text-[#7D8290]">
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                    </span>
                  </div>
                </div>

                {/* Active Signature Two-Layer Counter-Tilted Reveal (Matches 00:22.000–00:24.000!) */}
                <AnimatePresence>
                  {isActive && (
                    <div className="pointer-events-none absolute inset-0">
                      {/* BACK LAYER: Counter-tilted wide portrait card lifted cleanly so full face & eyes show clearly */}
                      <motion.div
                        initial={{ opacity: 0, y: 12, rotate: 0, scale: 0.94 }}
                        animate={{ opacity: 1, y: -112, rotate: photoAngle, scale: 1.03 }}
                        exit={{ opacity: 0, y: 12, rotate: 0, scale: 0.94 }}
                        transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
                        className="absolute inset-x-0 top-0 h-[335px] overflow-hidden rounded-[28px] bg-[#E3E6EC] shadow-[0_28px_60px_-24px_rgba(15,23,42,0.28)]"
                      >
                        <img
                          src={doctor.image}
                          alt={doctor.name}
                          style={{ objectPosition: doctor.objectPosition ?? 'center 10%' }}
                          className="h-full w-full object-cover object-top scale-[1.06]"
                        />
                        {/* Subtle top soft sheen */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-black/4 via-transparent to-white/14" />
                      </motion.div>

                      {/* FRONT LAYER: Oppositely-tilted frosted periwinkle glass card positioned cleanly below the portrait */}
                      <motion.div
                        initial={{ opacity: 0, y: 20, rotate: 0, scale: 0.96 }}
                        animate={{ opacity: 1, y: 108, x: 10, rotate: glassAngle, scale: 1.01 }}
                        exit={{ opacity: 0, y: 28, rotate: 0, scale: 0.95 }}
                        transition={{ duration: 0.62, delay: 0.04, ease: EDITORIAL_EASE }}
                        style={{
                          background:
                            'linear-gradient(155deg, rgba(196, 189, 255, 0.90) 0%, rgba(164, 152, 255, 0.94) 52%, rgba(145, 132, 255, 0.95) 100%)',
                          backdropFilter: 'blur(20px)',
                          WebkitBackdropFilter: 'blur(20px)',
                          boxShadow:
                            '0 30px 64px -22px rgba(102, 88, 240, 0.45), inset 0 1px 1px rgba(255, 255, 255, 0.65)',
                        }}
                        className="pointer-events-auto absolute inset-x-0 top-0 flex h-[288px] flex-col justify-between rounded-[28px] border border-white/55 p-6 text-white"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="font-display text-[21px] font-medium tracking-[-0.015em] text-white">
                              {doctor.name}
                            </h3>
                            <p className="mt-0.5 text-[12px] text-white/80">
                              {doctor.role}
                            </p>
                          </div>
                          <span className="rounded-full bg-white/22 px-2.5 py-0.5 text-[10px] font-medium tabular-nums text-white">
                            0{idx + 1}
                          </span>
                        </div>

                        <div>
                          <p className="text-[12.5px] leading-[1.55] text-white/95">
                            {doctor.bio}
                          </p>
                          <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/25 pt-3.5">
                            <span className="text-[10px] uppercase tracking-[0.09em] text-white/80">
                              {doctor.credentials.split('·')[0].trim()}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation()
                                onOpenAppointment?.()
                              }}
                              className="inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-1.5 text-[10px] font-medium text-[#5A4BE6] shadow-xs transition-transform hover:scale-105"
                            >
                              Consult <ArrowUpRight className="h-3 w-3" strokeWidth={2} />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

        {/* Clean subtle specialist progress indicator bar */}
        <div className="mt-16 md:mt-20 flex items-center justify-between border-t border-[#ECEEF2] pt-5">
          <p className="text-[12px] text-[#7D8290]">
            Hover or click any specialist card to reveal their portrait & credentials.
          </p>
          <div className="flex items-center gap-2">
            {TEAM_DOCTORS.map((doc, idx) => (
              <button
                key={doc.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Highlight ${doc.name}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'w-8 bg-[#7D72FF]' : 'w-2 bg-[#D6D9E4] hover:bg-[#A69EFF]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
