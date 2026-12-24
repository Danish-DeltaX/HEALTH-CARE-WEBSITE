import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface BlurRevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
  y?: number
  blur?: number
}

export function BlurReveal({
  children,
  className = '',
  delay = 0,
  y = 20,
  blur = 10,
}: BlurRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: `blur(${blur}px)` }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface ScrambleTextProps {
  text: string
  className?: string
  trigger?: boolean
  delay?: number
}

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

export function ScrambleText({ text, className = '', trigger, delay = 0 }: ScrambleTextProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const [display, setDisplay] = useState(text)
  const shouldRun = trigger ?? inView

  useEffect(() => {
    if (!shouldRun) return
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setDisplay(text)
      return
    }

    let frame = 0
    let timer: number | undefined
    const totalFrames = Math.max(18, text.length * 1.4)

    const start = () => {
      const id = window.setInterval(() => {
        frame += 1
        const progress = frame / totalFrames
        const settledCount = Math.floor(progress * text.length)
        const next = text
          .split('')
          .map((ch, idx) => {
            if (ch === ' ' || ch === '\n') return ch
            if (idx < settledCount) return ch
            return CHARS[(frame * 7 + idx * 13) % CHARS.length]
          })
          .join('')
        setDisplay(next)
        if (frame >= totalFrames) {
          setDisplay(text)
          window.clearInterval(id)
        }
      }, 28)
      return id
    }

    let intervalId: number | undefined
    if (delay > 0) {
      timer = window.setTimeout(() => {
        intervalId = start()
      }, delay * 1000)
    } else {
      intervalId = start()
    }

    return () => {
      if (timer) window.clearTimeout(timer)
      if (intervalId) window.clearInterval(intervalId)
    }
  }, [shouldRun, text, delay])

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  )
}

interface CountUpStatProps {
  value: number
  suffix?: string
  className?: string
  duration?: number
}

export function CountUpStat({ value, suffix = '', className = '', duration = 1400 }: CountUpStatProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.45 })
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!inView) return
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setCurrent(value)
      return
    }

    const startTime = performance.now()
    let raf = 0

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration)
      const eased = 1 - Math.pow(1 - t, 3.2)
      setCurrent(Math.round(eased * value))
      if (t < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setCurrent(value)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value, duration])

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {current}
      {suffix}
    </span>
  )
}

interface MarqueeProps {
  items: string[]
  tone?: 'dark' | 'violet' | 'split'
  size?: 'lg' | 'md'
  reverse?: boolean
  className?: string
}

export function EditorialMarquee({
  items,
  tone = 'dark',
  size = 'lg',
  reverse = false,
  className = '',
}: MarqueeProps) {
  const repeated = [...items, ...items, ...items, ...items]
  const fontSizeClass =
    size === 'lg'
      ? 'text-[clamp(2.4rem,5.4vw,4.7rem)] tracking-[-0.03em]'
      : 'text-[clamp(1.9rem,4.1vw,3.45rem)] tracking-[-0.025em]'

  return (
    <div className={`marquee-wrapper overflow-hidden select-none w-full ${className}`}>
      <div className={reverse ? 'animate-marquee-reverse' : 'animate-marquee'}>
        {repeated.map((label, idx) => {
          const isViolet =
            tone === 'violet' || (tone === 'split' && idx % 2 === 1)
          const textColor = isViolet ? 'text-[#8D83FF]' : 'text-[#0A0A0D]'
          const borderColor = isViolet ? 'border-[#8D83FF]/60' : 'border-[#0A0A0D]/35'

          return (
            <div key={`${label}-${idx}`} className="flex items-center shrink-0">
              <span
                className={`font-display font-light uppercase whitespace-nowrap leading-none ${fontSizeClass} ${textColor}`}
              >
                {label}
              </span>
              <span
                className={`mx-4 md:mx-6 inline-flex h-8 w-8 md:h-10 md:w-10 shrink-0 items-center justify-center rounded-full border ${borderColor} ${textColor}`}
                aria-hidden="true"
              >
                <ArrowRight className="h-3.5 w-3.5 md:h-4 md:w-4" strokeWidth={1.3} />
              </span>
              <span
                className="mr-4 md:mr-6 text-[clamp(2rem,4vw,3.5rem)] font-extralight text-[#C5C8D3] leading-none"
                aria-hidden="true"
              >
                /
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
