import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { ADVANTAGES } from '../../data/clinicData'
import { BlurReveal, EDITORIAL_EASE } from '../MotionPrimitives'
import { SpotlightCard } from '../ui/SpotlightCard'

interface AdvantagesSectionProps {
  onOpenAppointment: () => void
}

export function AdvantagesSection({ onOpenAppointment }: AdvantagesSectionProps) {
  return (
    <section
      id="advantages"
      className="relative w-full bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Top Row: Muted Left Label | Oversized Right-Aligned Headline */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <p className="text-[12.5px] md:text-[13px] tracking-[0.02em] text-[#7D8290]">
            Your Health, Our Expertise
          </p>
          <BlurReveal>
            <h2 className="font-display text-[clamp(2.4rem,4.9vw,4.35rem)] font-normal leading-none tracking-[-0.032em] text-[#0A0A0D] sm:text-right">
              Our Advantages
            </h2>
          </BlurReveal>
        </div>

        {/* 3 Equal Neutral Editorial Cards */}
        <div className="mt-10 md:mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {ADVANTAGES.map((item, idx) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: idx * 0.09, ease: EDITORIAL_EASE }}
            >
              <SpotlightCard
                spotlightColor="rgba(141, 131, 255, 0.22)"
                className="group flex min-h-[360px] md:min-h-[420px] flex-col justify-between rounded-[28px] border border-transparent bg-[#F4F5F7] p-6 md:p-8 transition-colors duration-500 hover:border-[#DCD8FF] hover:bg-[#F2F1FD]"
              >
                {/* Top Row: Pill badge + Oversized Thin Periwinkle Diagonal Arrow */}
                <div className="flex items-start justify-between">
                  <span className="rounded-full border border-[#0A0A0D]/22 bg-white/60 px-4 py-1 text-[11px] font-medium text-[#0A0A0D]">
                    {item.badge}
                  </span>
                  <span className="text-[#B3ABFF] transition-all duration-500 group-hover:translate-x-1.5 group-hover:-translate-y-1.5 group-hover:text-[#7D72FF]">
                    <ArrowUpRight className="h-16 w-16 md:h-20 md:w-20" strokeWidth={1} />
                  </span>
                </div>

                {/* Middle Title */}
                <div className="my-auto pt-4">
                  <h3 className="whitespace-pre-line font-display text-[26px] md:text-[30px] font-normal leading-[1.15] tracking-[-0.025em] text-[#0A0A0D]">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-[260px] text-[13px] leading-[1.55] text-[#7D8290]">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Flush Cropped Numeral + Explore Pill */}
                <div className="relative flex items-end justify-between pt-8">
                  <span
                    className="font-display text-[88px] md:text-[116px] font-light leading-[0.68] tracking-[-0.055em] text-[#0A0A0D] translate-y-6 md:translate-y-8 select-none tabular-nums transition-transform duration-500 group-hover:translate-y-4"
                    aria-hidden="true"
                  >
                    {item.num}
                  </span>

                  <button
                    type="button"
                    onClick={onOpenAppointment}
                    className="relative z-10 inline-flex items-center gap-2 rounded-full border border-[#0A0A0D]/30 bg-white/75 backdrop-blur-sm px-4 py-1.5 text-[11px] font-medium text-[#0A0A0D] transition-all duration-300 hover:border-[#0A0A0D] hover:bg-[#0A0A0D] hover:text-white"
                  >
                    explore
                    <span className="flex h-5 w-5 items-center justify-center rounded-full border border-current">
                      <ArrowRight className="h-2.5 w-2.5" strokeWidth={1.8} />
                    </span>
                  </button>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
