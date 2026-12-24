import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { Activity, ArrowUpRight, HeartPulse, Sparkles } from 'lucide-react'
import { SERVICES } from '../../data/clinicData'
import { EDITORIAL_EASE } from '../MotionPrimitives'

interface ServicesStackSectionProps {
  onOpenAppointment: () => void
}

const ICONS = [Sparkles, HeartPulse, Activity]

export function ServicesStackSection({ onOpenAppointment }: ServicesStackSectionProps) {
  const trackRef = useRef<HTMLElement>(null)
  const [activeCard, setActiveCard] = useState(0)

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const next = latest < 0.34 ? 0 : latest < 0.68 ? 1 : 2
    if (next !== activeCard) setActiveCard(next)
  })

  // Scroll-driven opposing kinetic display type behind the cards (NO looping ticker spam!)
  const topTypeX = useTransform(scrollYProgress, [0, 1], ['8%', '-22%'])
  const botTypeX = useTransform(scrollYProgress, [0, 1], ['-16%', '12%'])

  // Smooth scroll-linked card stack rotation & vertical glide (matching 00:06–00:09 choreography)
  const card1Y = useTransform(scrollYProgress, [0, 0.34, 0.56], ['12%', '0%', '-118%'])
  const card1Rot = useTransform(scrollYProgress, [0, 0.34, 0.56], [-4.5, 0, -7])
  const card1Scale = useTransform(scrollYProgress, [0, 0.34, 0.56], [0.97, 1, 0.94])
  const card1Opacity = useTransform(scrollYProgress, [0.42, 0.58], [1, 0])

  const card2Y = useTransform(scrollYProgress, [0.16, 0.48, 0.82], ['122%', '0%', '-118%'])
  const card2Rot = useTransform(scrollYProgress, [0.16, 0.48, 0.82], [8, 1.5, -6])
  const card2Scale = useTransform(scrollYProgress, [0.16, 0.48, 0.82], [0.94, 1, 0.94])
  const card2Opacity = useTransform(scrollYProgress, [0.14, 0.26, 0.72, 0.86], [0, 1, 1, 0])

  const card3Y = useTransform(scrollYProgress, [0.5, 0.82, 1], ['122%', '0%', '-3%'])
  const card3Rot = useTransform(scrollYProgress, [0.5, 0.82, 1], [-7.5, -1.5, 0])
  const card3Scale = useTransform(scrollYProgress, [0.5, 0.82, 1], [0.94, 1, 1])
  const card3Opacity = useTransform(scrollYProgress, [0.46, 0.58], [0, 1])

  const transforms = [
    { y: card1Y, rotate: card1Rot, scale: card1Scale, opacity: card1Opacity },
    { y: card2Y, rotate: card2Rot, scale: card2Scale, opacity: card2Opacity },
    { y: card3Y, rotate: card3Rot, scale: card3Scale, opacity: card3Opacity },
  ]

  const scrollToCard = (idx: number) => {
    const el = trackRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const top = window.scrollY + rect.top
    const scrollable = Math.max(0, el.offsetHeight - window.innerHeight)
    const stops = [0.12, 0.48, 0.88]
    window.scrollTo({ top: top + scrollable * stops[idx], behavior: 'smooth' })
  }

  return (
    <section
      id="specialities"
      ref={trackRef}
      className="relative bg-white"
    >
      {/* Desktop: Sticky Scroll-Driven Rotating Card Showcase */}
      <div className="hidden md:block relative h-[285vh]">
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-white">
          {/* Top Section Micro Label */}
          <div className="absolute left-10 top-24 z-20 flex flex-col gap-1">
            <span className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#7D72FF]">
              Medical Specialities
            </span>
            <p className="text-[12.5px] text-[#7D8290]">
              Scroll to explore · 0{activeCard + 1} / 0{SERVICES.length}
            </p>
          </div>

          {/* Right Vertical Interactive Card Progress Rail */}
          <div className="absolute right-10 top-1/2 -translate-y-1/2 z-20 flex flex-col items-end gap-3">
            {SERVICES.map((srv, idx) => {
              const isAct = activeCard === idx
              return (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => scrollToCard(idx)}
                  className="group flex items-center gap-3 focus:outline-none"
                  aria-label={`Jump to ${srv.title.replace('\n', ' ')}`}
                >
                  <span
                    className={`text-[11px] font-medium transition-all duration-300 ${
                      isAct
                        ? 'opacity-100 translate-x-0 text-[#0A0A0D]'
                        : 'opacity-0 translate-x-2 text-[#9296A3] group-hover:opacity-100 group-hover:translate-x-0'
                    }`}
                  >
                    {srv.title.split('\n')[0]}
                  </span>
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      isAct
                        ? 'h-8 w-[3px] bg-[#7D72FF]'
                        : 'h-4 w-[2px] bg-[#D8DCE6] group-hover:bg-[#7D72FF]/60'
                    }`}
                  />
                </button>
              )
            })}
          </div>

          {/* Scroll-Scrubbed Kinetic Display Typography behind the cards (NO looping ticker!) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 z-0 flex flex-col gap-3 select-none overflow-hidden"
          >
            <motion.p
              style={{ x: topTypeX }}
              className="whitespace-nowrap font-display text-[clamp(3.6rem,7.2vw,6.4rem)] font-light uppercase leading-none tracking-[-0.03em] text-[#8E84FF]"
            >
              PRECISION SERVICES · EXPERT RESULTS ·
            </motion.p>
            <motion.p
              style={{ x: botTypeX }}
              className="whitespace-nowrap font-display text-[clamp(3.6rem,7.2vw,6.4rem)] font-light uppercase leading-none tracking-[-0.03em] text-[#0A0A0D]/[0.06]"
            >
              PERSONALIZED CARE · LONGEVITY MEDICINE ·
            </motion.p>
          </div>

          {/* Elevated Rotating Layered Gallery Cards */}
          <div className="relative z-10 h-[540px] w-[410px] lg:h-[575px] lg:w-[440px]">
            {SERVICES.map((service, idx) => {
              const Icon = ICONS[idx]
              return (
                <motion.article
                  key={service.id}
                  style={transforms[idx]}
                  className="group absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[32px] border border-[#E7E9F2] bg-white p-5 shadow-[0_38px_80px_-30px_rgba(15,23,42,0.22)] will-change-transform"
                >
                  <div className="relative aspect-[1/0.92] w-full overflow-hidden rounded-[24px] bg-[#EFEFF5]">
                    {service.image && (
                      <img
                        src={service.image}
                        alt={service.title.replace('\n', ' ')}
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                    )}

                    {/* Top-left frosted category icon */}
                    <span className="absolute left-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 backdrop-blur-md text-[#6E63F6] shadow-xs">
                      <Icon className="h-4 w-4" strokeWidth={1.6} />
                    </span>

                    {/* Top-right index pill */}
                    <span className="absolute right-3.5 top-3.5 rounded-full bg-white/85 backdrop-blur-md px-3 py-1 text-[10.5px] font-medium tabular-nums text-[#0A0A0D]">
                      0{idx + 1} / 0{SERVICES.length}
                    </span>
                  </div>

                  <div className="flex flex-col justify-between gap-4 pt-5 px-1.5 pb-1">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="whitespace-pre-line font-display text-[23px] font-normal leading-[1.15] tracking-[-0.02em] text-[#0A0A0D]">
                        {service.title}
                      </h3>
                      <button
                        type="button"
                        onClick={onOpenAppointment}
                        aria-label={`Book ${service.title.replace('\n', ' ')}`}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#0A0A0D]/20 text-[#0A0A0D] transition-all duration-300 hover:border-[#7D72FF] hover:bg-[#7D72FF] hover:text-white"
                      >
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                      </button>
                    </div>
                    <p className="text-[12.5px] leading-[1.55] text-[#6E7382] line-clamp-2">
                      {service.description}
                    </p>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Clean Recomposition */}
      <div className="md:hidden py-16 px-5">
        <div className="mb-10">
          <p className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#7D72FF]">
            Medical Specialities
          </p>
          <h2 className="mt-2 font-display text-[2rem] font-normal leading-[1.08] tracking-[-0.03em] text-[#0A0A0D]">
            Precision care tailored to you.
          </h2>
        </div>

        <div className="flex flex-col gap-6">
          {SERVICES.map((service, idx) => {
            const Icon = ICONS[idx]
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
                className="overflow-hidden rounded-[28px] border border-[#E7E9F2] bg-white p-4 shadow-[0_24px_54px_-28px_rgba(15,23,42,0.16)]"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-[20px] bg-[#EFEFF5]">
                  {service.image && (
                    <img
                      src={service.image}
                      alt={service.title.replace('\n', ' ')}
                      className="h-full w-full object-cover"
                    />
                  )}
                  <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 backdrop-blur-md text-[#6E63F6]">
                    <Icon className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </span>
                  <span className="absolute right-3 top-3 rounded-full bg-white/85 backdrop-blur-md px-2.5 py-1 text-[10px] font-medium tabular-nums">
                    0{idx + 1}
                  </span>
                </div>

                <div className="pt-4 px-1 pb-1">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="whitespace-pre-line font-display text-[21px] font-normal leading-[1.18] text-[#0A0A0D]">
                      {service.title}
                    </h3>
                    <button
                      type="button"
                      onClick={onOpenAppointment}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#0A0A0D]/20 text-[#0A0A0D]"
                    >
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                    </button>
                  </div>
                  <p className="mt-2 text-[13px] leading-[1.55] text-[#6E7382]">
                    {service.description}
                  </p>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
