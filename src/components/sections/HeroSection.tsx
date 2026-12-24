import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { EDITORIAL_EASE, ScrambleText } from '../MotionPrimitives'
import { HeroSculpture3D } from '../HeroSculpture3D'
import { BorderBeam } from '../ui/BorderBeam'

interface HeroSectionProps {
  onOpenAppointment: () => void
}

const ROTATING_FOCUS = ['your health', 'your vitality', 'longevity', 'whole body']

/** Per-character staggered blur-to-sharp kinetic headline line */
function KineticChars({ text, baseDelay = 0 }: { text: string; baseDelay?: number }) {
  return (
    <span className="inline-block" aria-label={text}>
      {text.split('').map((char, idx) => (
        <span key={`${char}-${idx}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: '115%', opacity: 0, filter: 'blur(10px)', rotateX: -55 }}
            animate={{ y: '0%', opacity: 1, filter: 'blur(0px)', rotateX: 0 }}
            transition={{
              duration: 0.72,
              delay: baseDelay + idx * 0.026,
              ease: EDITORIAL_EASE,
            }}
            style={{ transformOrigin: 'bottom center' }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export function HeroSection({ onOpenAppointment }: HeroSectionProps) {
  const containerRef = useRef<HTMLElement>(null)
  const [focusIdx, setFocusIdx] = useState(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const heroCopyY = useTransform(scrollYProgress, [0, 0.85], [0, 56])
  const heroCopyOpacity = useTransform(scrollYProgress, [0, 0.68], [1, 0.2])
  const highlightY = useTransform(scrollYProgress, [0, 1], [0, -34])

  useEffect(() => {
    const id = window.setInterval(() => {
      setFocusIdx((prev) => (prev + 1) % ROTATING_FOCUS.length)
    }, 3200)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative w-full overflow-x-clip bg-white pt-20 md:pt-24"
    >
      {/* Full-bleed Pure White WebGL 3D Dissolving Ink Particle DNA Double Helix */}
      <div className="absolute inset-0 z-[1] pointer-events-auto">
        <HeroSculpture3D scrollProgress={scrollYProgress} />
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-[34%] bg-gradient-to-r from-white via-white/75 to-transparent md:hidden"
          aria-hidden="true"
        />
      </div>

      {/* Main Hero Editorial Column */}
      <div className="pointer-events-none relative z-10 mx-auto flex min-h-[calc(100svh-88px)] max-w-[1440px] flex-col justify-between px-6 md:px-14">
        <motion.div
          style={{ y: heroCopyY, opacity: heroCopyOpacity }}
          className="pointer-events-auto my-auto max-w-[600px] py-14 md:py-20 lg:pl-12 w-fit"
        >
          {/* Animated Eyebrow with pulsing dot & drawing violet hairline */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: EDITORIAL_EASE }}
            className="flex items-center gap-3"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-halo-pulse absolute inset-[-4px] rounded-full bg-[#8B5CF6]/45" />
              <span className="relative h-2 w-2 rounded-full bg-[#7C3AED]" />
            </span>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A0A0D]">
              <ScrambleText text="PURPOSE OF AURELIA CLINIC" trigger delay={0.1} />
            </p>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.0, delay: 0.3, ease: EDITORIAL_EASE }}
              className="hidden sm:block h-[1px] w-12 origin-left bg-gradient-to-r from-[#8B5CF6] to-transparent"
              aria-hidden="true"
            />
          </motion.div>

          {/* Kinetic Per-Character Animated Headline + Morphing Gradient Phrase */}
          <h1
            style={{ perspective: 900 }}
            className="mt-6 font-display text-[clamp(2.75rem,5.2vw,4.65rem)] font-normal leading-[1.06] tracking-[-0.036em] text-[#0A0A0D]"
          >
            <span className="block pb-1">
              <KineticChars text="Detailed diagnostic" baseDelay={0.14} />
            </span>

            <span className="mt-0.5 flex flex-wrap items-baseline gap-x-[0.26em] pb-2">
              <KineticChars text="of" baseDelay={0.56} />

              <span className="relative inline-grid overflow-hidden align-baseline pb-1">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROTATING_FOCUS[focusIdx]}
                    initial={{ y: '95%', opacity: 0, filter: 'blur(12px)' }}
                    animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                    exit={{ y: '-95%', opacity: 0, filter: 'blur(12px)' }}
                    transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                    className="col-start-1 row-start-1 bg-gradient-to-r from-[#0A0A0D] via-[#6D28D9] to-[#8B5CF6] bg-clip-text text-transparent"
                  >
                    {ROTATING_FOCUS[focusIdx]}
                  </motion.span>
                </AnimatePresence>
                {/* Animated expanding signature violet underline */}
                <motion.span
                  key={`line-${focusIdx}`}
                  initial={{ scaleX: 0, opacity: 0.2 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.12, ease: EDITORIAL_EASE }}
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left rounded-full bg-gradient-to-r from-[#7C3AED] via-[#C026D3] to-[#60A5FA]"
                  aria-hidden="true"
                />
              </span>
            </span>
          </h1>

          {/* Word-by-word staggered editorial subtitle */}
          <p className="mt-6 max-w-[365px] text-[14.5px] md:text-[15.5px] leading-[1.6] text-[#3D404A]">
            {'Health is the most important thing. Do not put it off for later. Think about your future today.'
              .split(' ')
              .map((word, i) => (
                <motion.span
                  key={`${word}-${i}`}
                  initial={{ opacity: 0, y: 10, filter: 'blur(5px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.45,
                    delay: 0.68 + i * 0.025,
                    ease: EDITORIAL_EASE,
                  }}
                  className="inline-block mr-[0.26em]"
                >
                  {word}
                </motion.span>
              ))}
          </p>

          {/* Animated Pill CTA with expanding arrow icon */}
          <motion.div
            initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, delay: 0.96, ease: EDITORIAL_EASE }}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <motion.button
              type="button"
              onClick={onOpenAppointment}
              whileHover={{ scale: 1.025 }}
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-[#0A0A0D]/75 bg-white/90 backdrop-blur-md pl-7 pr-2.5 py-2.5 text-[10.5px] font-medium uppercase tracking-[0.09em] text-[#0A0A0D] shadow-[0_14px_30px_-16px_rgba(109,40,217,0.28)] transition-colors duration-400 hover:border-[#7C3AED] hover:text-white"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-y-[102%] rounded-full bg-gradient-to-r from-[#6D28D9] via-[#9333EA] to-[#6366F1] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
              />
              <span className="relative z-10">Make an Appointment</span>
              <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0A0D] text-white transition-all duration-500 group-hover:bg-white group-hover:text-[#6D28D9] group-hover:rotate-45">
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.9} />
              </span>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Bottom-Right Black Scroll Pill */}
        <div className="relative flex justify-end pb-7">
          <motion.a
            href="#mission"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 1.0, ease: EDITORIAL_EASE }}
            whileHover={{ scale: 1.04 }}
            className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full bg-[#111114] px-6 py-3 text-[12px] font-normal tracking-[0.01em] text-white shadow-[0_12px_28px_-12px_rgba(10,10,13,0.45)] transition-colors duration-300 hover:bg-[#6D28D9]"
          >
            <motion.span
              animate={{ y: [0, 2.5, 0] }}
              transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.8} />
            </motion.span>
            Scroll for more
          </motion.a>
        </div>

        {/* Attached Editorial Highlight Card with BorderBeam */}
        <motion.div
          style={{ y: highlightY }}
          initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, delay: 0.72, ease: EDITORIAL_EASE }}
          className="pointer-events-auto relative z-20 mb-4 overflow-hidden rounded-[26px] md:rounded-[30px] border border-[#E8EAF0]/90 bg-[#F4F5F7]/90 backdrop-blur-lg px-6 py-7 md:px-10 md:py-9 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.14)]"
        >
          <BorderBeam duration={11} colorFrom="#8B5CF6" colorTo="#E0D7FF" borderWidth={1.4} />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center md:gap-8">
            <div className="overflow-hidden md:col-span-1">
              <motion.span
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, delay: 0.88, ease: EDITORIAL_EASE }}
                className="block font-display text-[36px] md:text-[44px] font-light leading-none tracking-[-0.04em] text-[#0A0A0D] tabular-nums"
              >
                01
              </motion.span>
            </div>

            <div className="md:col-span-5">
              <p className="text-[11px] font-medium tracking-[0.06em] text-[#8D92A0] tabular-nums">
                EST. 2012 · SAN FRANCISCO
              </p>
              <h2 className="mt-1.5 font-display text-[20px] md:text-[24px] font-normal leading-[1.2] tracking-[-0.02em] text-[#0A0A0D]">
                First Integrative Pavilion in
                <br className="hidden sm:inline" /> Preventive Medicine
              </h2>
            </div>

            <div className="md:col-span-6 md:pl-6">
              <p className="text-[13px] md:text-[13.5px] leading-[1.6] text-[#666B78]">
                Aurelia unites internal medicine, high-resolution diagnostic imaging, and longevity science under one calm architectural roof — accredited to international clinical standards since 2012.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
