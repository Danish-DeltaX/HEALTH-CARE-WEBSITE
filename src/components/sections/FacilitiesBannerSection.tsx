import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { Activity, ArrowUpRight, Droplets, Moon, Plus, X } from 'lucide-react'
import { EDITORIAL_EASE } from '../MotionPrimitives'

interface FacilitiesBannerSectionProps {
  onOpenAppointment: () => void
}

type MetricKey = 'hr' | 'spo2' | 'hrv'

const METRICS: Record<
  MetricKey,
  {
    label: string
    title: string
    desc: string
    values: (number | string)[]
    unit: string
    path: string
    peakX: number
    peakY: number
    tag: string
    icon: typeof Activity
  }
> = {
  hr: {
    label: 'Heartrate',
    title: 'Average rate',
    desc: 'Continuous resting rhythm monitored across calm visits.',
    values: [67, 68, 69, 71, 69, 68],
    unit: 'bpm',
    path: 'M0 40 L26 40 L38 35 L48 44 L58 11 L68 56 L78 32 L88 40 L118 40 L128 34 L138 40 L180 40',
    peakX: 58,
    peakY: 11,
    tag: 'Peak',
    icon: Activity,
  },
  spo2: {
    label: 'Oxygenation',
    title: 'Blood SpO₂',
    desc: 'Optical pulse oximetry across peripheral micro-vessels.',
    values: [99, 98, 99, 99, 100, 99],
    unit: '%',
    path: 'M0 36 C 24 34, 42 18, 62 20 C 82 22, 98 38, 122 30 C 142 22, 162 18, 180 20',
    peakX: 62,
    peakY: 20,
    tag: 'Optimal',
    icon: Droplets,
  },
  hrv: {
    label: 'Recovery',
    title: 'Autonomic HRV',
    desc: 'Beat-to-beat variability reflecting parasympathetic calm.',
    values: [78, 81, 79, 83, 80, 77],
    unit: 'ms',
    path: 'M0 34 Q 20 12, 42 32 T 86 24 T 132 30 T 180 18',
    peakX: 86,
    peakY: 24,
    tag: 'Balanced',
    icon: Moon,
  },
}

const HOTSPOTS = [
  {
    id: 'palm',
    left: '64.5%',
    top: '56%',
    title: 'Optical Biosensor Core',
    detail: 'Sub-surface spectroscopic light array measuring real-time oxygenation & capillary flow.',
  },
  {
    id: 'wrist',
    left: '78%',
    top: '44%',
    title: 'Articulated Calibration Arm',
    detail: 'Whisper-quiet 0.2 mm precision positioning engineered for non-invasive screening.',
  },
]

export function FacilitiesBannerSection({ onOpenAppointment }: FacilitiesBannerSectionProps) {
  const bannerRef = useRef<HTMLElement>(null)
  const [metricKey, setMetricKey] = useState<MetricKey>('hr')
  const [tick, setTick] = useState(0)
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null)

  useEffect(() => {
    const id = window.setInterval(() => {
      setTick((prev) => prev + 1)
    }, 2200)
    return () => window.clearInterval(id)
  }, [])

  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  })

  // Smooth horizontal parallax glide across the frosted robotic hand
  const cardX = useTransform(scrollYProgress, [0.16, 0.78], ['-6%', '92%'])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.0])
  const imgY = useTransform(scrollYProgress, [0, 1], ['-3%', '4%'])

  const activeMetric = METRICS[metricKey]
  const currentValue = activeMetric.values[tick % activeMetric.values.length]

  return (
    <section
      id="facilities"
      ref={bannerRef}
      className="relative w-full bg-white py-14 md:py-22"
    >
      <div className="mx-auto max-w-[1440px] px-4 md:px-10">
        <div className="relative min-h-[540px] sm:min-h-[600px] md:min-h-[670px] w-full overflow-hidden rounded-[32px] md:rounded-[38px] bg-[#E2E6EE] shadow-[0_32px_80px_-42px_rgba(15,23,42,0.2)]">
          {/* Panoramic Translucent Frosted Robotic Hand Visual */}
          <motion.img
            style={{ scale: imgScale, y: imgY }}
            src="/images/history-2019.jpg"
            alt="Aurelia Clinic advanced diagnostic optics and robotic calibration"
            className="absolute inset-0 h-full w-full object-cover object-[58%_center] will-change-transform"
          />

          {/* Refined soft luminous editorial veil preserving crisp glass contrast */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#E9EDF5]/78 via-white/10 to-[#CBD4E5]/28" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#EEF1F7]/92 via-[#EEF1F7]/45 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/40 to-transparent" />

          {/* Subtle optical lens flare anchored on the glowing palm core */}
          <div
            className="animate-flare-breathe pointer-events-none absolute left-[63%] top-[53%] h-28 w-28 -translate-x-1/2 -translate-y-1/2"
            aria-hidden="true"
          >
            <div className="absolute inset-0 rounded-full bg-[#B9B0FF]/35 blur-2xl" />
            <div className="absolute left-1/2 top-0 h-full w-[1.5px] -translate-x-1/2 bg-gradient-to-b from-transparent via-white to-transparent" />
            <div className="absolute top-1/2 left-0 h-[1.5px] w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-white to-transparent" />
          </div>

          {/* Interactive Technical Hotspots over the Diagnostic Hand (Desktop) */}
          {HOTSPOTS.map((spot) => {
            const isOpen = activeHotspot === spot.id
            return (
              <div
                key={spot.id}
                style={{ left: spot.left, top: spot.top }}
                className="hidden lg:block absolute z-20 -translate-x-1/2 -translate-y-1/2"
              >
                <button
                  type="button"
                  onClick={() => setActiveHotspot(isOpen ? null : spot.id)}
                  aria-label={`Inspect ${spot.title}`}
                  className="group relative flex h-8 w-8 items-center justify-center rounded-full border border-white/90 bg-white/75 backdrop-blur-md text-[#0A0A0D] shadow-md transition-transform duration-300 hover:scale-110"
                >
                  {!isOpen && (
                    <span className="animate-halo-pulse absolute inset-[-6px] rounded-full border border-white/75" />
                  )}
                  {isOpen ? (
                    <X className="h-3.5 w-3.5" strokeWidth={1.8} />
                  ) : (
                    <Plus className="h-3.5 w-3.5" strokeWidth={1.8} />
                  )}
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.96 }}
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      className="mt-3 w-[235px] -translate-x-1/2 rounded-[18px] border border-white/90 bg-white/90 backdrop-blur-xl p-4 shadow-xl"
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#6E63F6]">
                        Hardware Spec
                      </p>
                      <p className="mt-1 font-display text-[14px] font-medium text-[#0A0A0D]">
                        {spot.title}
                      </p>
                      <p className="mt-1 text-[11.5px] leading-[1.45] text-[#5C6170]">
                        {spot.detail}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}

          {/* Top Bar: Left Live Suite Indicator | Right Crisp Action Pills */}
          <div className="relative lg:absolute inset-x-0 top-0 z-20 flex flex-wrap items-center justify-between gap-4 p-5 md:p-8 lg:p-10">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/85 bg-white/72 backdrop-blur-md px-4 py-2 text-[10.5px] font-medium uppercase tracking-[0.11em] text-[#0A0A0D] shadow-xs">
              <span className="h-2 w-2 rounded-full bg-[#6E63F6] animate-pulse" />
              Diagnostic Pavilion · Live Telemetry
            </div>

            <div className="flex flex-wrap justify-end gap-2.5">
              <a
                href="#contact"
                className="rounded-full bg-white/92 backdrop-blur-md px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.1em] text-[#0A0A0D] shadow-xs transition-colors hover:bg-[#8D83FF] hover:text-white"
              >
                Patient Suite
              </a>
              <button
                type="button"
                onClick={onOpenAppointment}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0D] px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.1em] text-white shadow-xs transition-colors hover:bg-[#6E63F6]"
              >
                Make an Appointment
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
              </button>
            </div>
          </div>

          {/* Upgraded Interactive VisionOS Floating Glass Telemetry Card (glides cleanly on scroll!) */}
          <motion.div
            style={{ x: cardX }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
            className="hidden lg:flex absolute left-10 top-[26%] z-20 w-[356px] flex-col justify-between rounded-[28px] border border-white/90 bg-white/72 backdrop-blur-2xl p-6 shadow-[0_32px_70px_-26px_rgba(62,56,140,0.24)]"
          >
            {/* Vital Mode Switcher Pills */}
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex rounded-full bg-[#0A0A0D]/[0.05] p-1">
                {(['hr', 'spo2', 'hrv'] as MetricKey[]).map((key) => {
                  const isAct = key === metricKey
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setMetricKey(key)}
                      className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] transition-all ${
                        isAct
                          ? 'bg-white text-[#0A0A0D] shadow-xs'
                          : 'text-[#6E7382] hover:text-[#0A0A0D]'
                      }`}
                    >
                      {key === 'hr' ? 'HR' : key === 'spo2' ? 'SpO₂' : 'HRV'}
                    </button>
                  )
                })}
              </div>
              <span className="h-2 w-2 rounded-full bg-[#6E63F6]" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={metricKey}
                initial={{ opacity: 0, y: 6, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
                transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                className="mt-5"
              >
                <p className="text-[11px] font-medium text-[#6E7382]">
                  {activeMetric.label}
                </p>
                <p className="mt-0.5 font-display text-[19px] font-medium tracking-[-0.02em] text-[#0A0A0D]">
                  {activeMetric.title}
                </p>
                <p className="mt-1 max-w-[230px] text-[11px] leading-[1.45] text-[#6E7382]">
                  {activeMetric.desc}
                </p>

                <div className="mt-5 flex items-end justify-between gap-3">
                  <div className="flex items-baseline gap-1">
                    <span className="font-display text-[46px] font-light leading-none tracking-[-0.04em] text-[#0A0A0D] tabular-nums">
                      {currentValue}
                    </span>
                    <span className="text-[12px] text-[#6E7382]">
                      {activeMetric.unit}
                    </span>
                  </div>

                  {/* Crisp Animated SVG Waveform */}
                  <svg viewBox="0 0 180 64" className="h-14 w-[166px] overflow-visible" aria-hidden="true">
                    <motion.path
                      key={`${metricKey}-path`}
                      d={activeMetric.path}
                      fill="none"
                      stroke="#0A0A0D"
                      strokeWidth="1.65"
                      strokeOpacity="0.65"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.15, ease: 'easeInOut' }}
                    />
                    <circle cx={activeMetric.peakX} cy={activeMetric.peakY} r="7" fill="#8D83FF" fillOpacity="0.24" />
                    <circle cx={activeMetric.peakX} cy={activeMetric.peakY} r="3" fill="#6E63F6" />
                    <text
                      x={activeMetric.peakX + 9}
                      y={activeMetric.peakY + 2}
                      fontSize="8.5"
                      fill="#6E63F6"
                      fontWeight="600"
                    >
                      {activeMetric.tag}
                    </text>
                  </svg>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Bottom Editorial Bar: Left Tags + Headline | Right Precision Stats */}
          <div className="relative lg:absolute inset-x-0 bottom-0 z-20 flex flex-col justify-between gap-8 p-6 pt-28 md:p-10 lg:flex-row lg:items-end">
            <div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={onOpenAppointment}
                  className="rounded-full bg-white/92 px-4 py-1.5 text-[9.5px] font-medium uppercase tracking-[0.09em] text-[#0A0A0D] transition-colors hover:bg-[#0A0A0D] hover:text-white"
                >
                  Whole-Body Check-Up
                </button>
                <button
                  type="button"
                  onClick={onOpenAppointment}
                  className="rounded-full bg-white/92 px-4 py-1.5 text-[9.5px] font-medium uppercase tracking-[0.09em] text-[#0A0A0D] transition-colors hover:bg-[#0A0A0D] hover:text-white"
                >
                  Protect Your Health
                </button>
              </div>

              <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.2rem)] font-normal leading-[1.06] tracking-[-0.03em] text-[#0A0A0D]">
                Your Source for
                <br />
                Knowledge and Insights
              </h2>
            </div>

            {/* Clean Architectural Specs Strip bottom-right */}
            <div className="hidden sm:flex items-center gap-7 rounded-[22px] border border-white/80 bg-white/62 backdrop-blur-xl px-6 py-4 shadow-xs">
              <div>
                <p className="font-display text-[20px] font-normal leading-none tracking-[-0.02em] text-[#0A0A0D] tabular-nums">
                  0.2 mm
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.09em] text-[#6E7382]">
                  Optical Precision
                </p>
              </div>
              <span className="h-7 w-[1px] bg-[#0A0A0D]/12" aria-hidden="true" />
              <div>
                <p className="font-display text-[20px] font-normal leading-none tracking-[-0.02em] text-[#0A0A0D] tabular-nums">
                  3-Tesla
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.09em] text-[#6E7382]">
                  Quiet Imaging
                </p>
              </div>
              <span className="h-7 w-[1px] bg-[#0A0A0D]/12" aria-hidden="true" />
              <div>
                <p className="font-display text-[20px] font-normal leading-none tracking-[-0.02em] text-[#0A0A0D] tabular-nums">
                  100%
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.09em] text-[#6E7382]">
                  Non-Invasive
                </p>
              </div>
            </div>

            {/* Mobile compact interactive vital card */}
            <div className="lg:hidden rounded-[22px] border border-white/85 bg-white/80 backdrop-blur-xl p-4">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="inline-flex rounded-full bg-[#0A0A0D]/[0.05] p-0.5">
                  {(['hr', 'spo2', 'hrv'] as MetricKey[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setMetricKey(key)}
                      className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase ${
                        key === metricKey ? 'bg-white text-[#0A0A0D] shadow-xs' : 'text-[#6E7382]'
                      }`}
                    >
                      {key === 'hr' ? 'HR' : key === 'spo2' ? 'SpO₂' : 'HRV'}
                    </button>
                  ))}
                </div>
                <span className="font-display text-[24px] font-light tabular-nums text-[#0A0A0D]">
                  {currentValue} <span className="text-[11px] text-[#6E7382]">{activeMetric.unit}</span>
                </span>
              </div>
              <svg viewBox="0 0 180 64" className="h-10 w-full" aria-hidden="true">
                <path
                  d={activeMetric.path}
                  fill="none"
                  stroke="#6E63F6"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
