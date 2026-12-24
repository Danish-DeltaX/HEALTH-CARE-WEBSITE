import { useRef, useState, FormEvent } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUp, Check, Copy, Send } from 'lucide-react'
import { EDITORIAL_EASE } from '../MotionPrimitives'

const TOPICS = ['General Inquiry', 'Whole-Body Check-Up', 'Cardiometabolic', 'International Care']

export function ContactFinaleSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 88%', 'center 52%'],
  })

  // Exact video choreography (00:30.0 -> 00:30.67): tilted glass card sweeps up from -26° and settles level across CONTACT US!
  const cardRotate = useTransform(scrollYProgress, [0.05, 0.85], [-26, 0])
  const cardY = useTransform(scrollYProgress, [0.05, 0.85], [140, 0])
  const cardScale = useTransform(scrollYProgress, [0.05, 0.85], [0.92, 1])

  const handleCopy = (field: 'phone' | 'email', text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {})
    }
    setCopiedField(field)
    window.setTimeout(() => setCopiedField(null), 1800)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() && !email.trim() && !message.trim()) return
    setSent(true)
    window.setTimeout(() => {
      setSent(false)
      setName('')
      setEmail('')
      setSubject('')
      setMessage('')
    }, 3400)
  }

  const headline = 'CONTACT US'

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full overflow-x-clip bg-white pt-20 pb-12 md:pt-28 md:pb-16"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Iconic Full-Width CONTACT US with 3D letter-by-letter perspective unfold (00:29.333) + Settling Lavender Glass Card */}
        <div
          style={{ perspective: 1100 }}
          className="relative flex min-h-[220px] sm:min-h-[270px] md:min-h-[330px] items-center justify-center py-8"
        >
          <h2 className="w-full text-center font-display text-[clamp(3.2rem,12.2vw,10.9rem)] font-normal uppercase leading-none tracking-[-0.04em] text-[#0A0A0D] select-none">
            {headline.split('').map((ch, idx) => (
              <motion.span
                key={`${ch}-${idx}`}
                initial={{ opacity: 0, rotateY: -48, y: 18 }}
                whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.045,
                  ease: EDITORIAL_EASE,
                }}
                style={{ display: 'inline-block', transformOrigin: 'left center' }}
              >
                {ch === ' ' ? '\u00A0' : ch}
              </motion.span>
            ))}
          </h2>

          {/* Settling Luminous Lavender Glass Contact Card (interactive click-to-copy!) */}
          <motion.div
            style={{
              rotate: cardRotate,
              y: cardY,
              scale: cardScale,
              background:
                'radial-gradient(circle at 22% 18%, rgba(206,198,255,0.92) 0%, rgba(164,152,255,0.94) 54%, rgba(144,132,255,0.95) 100%)',
              boxShadow:
                '0 30px 68px -24px rgba(108, 96, 240, 0.45), inset 0 1px 1px rgba(255, 255, 255, 0.65)',
            }}
            className="absolute z-10 w-[275px] sm:w-[340px] md:w-[370px] rounded-[20px] border border-white/60 px-6 py-5 md:px-8 md:py-6 text-white backdrop-blur-xl will-change-transform"
          >
            <div className="flex items-center justify-between">
              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-white/95">
                Aurelia Clinic
              </p>
              <span className="h-2 w-2 rounded-full bg-white/85" aria-hidden="true" />
            </div>

            <div className="mt-2.5 space-y-1.5">
              <button
                type="button"
                onClick={() => handleCopy('phone', '+1 (415) 555-0194')}
                className="group flex w-full items-center justify-between text-left text-[12.5px] tracking-[0.04em] text-white/95 tabular-nums transition-opacity hover:opacity-80"
              >
                <span>+1 (415) 555-0194</span>
                {copiedField === 'phone' ? (
                  <Check className="h-3.5 w-3.5 text-white" />
                ) : (
                  <Copy className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-80" />
                )}
              </button>

              <button
                type="button"
                onClick={() => handleCopy('email', 'CARE@AURELIACLINIC.COM')}
                className="group flex w-full items-center justify-between text-left text-[11.5px] uppercase tracking-[0.06em] text-white/95 transition-opacity hover:opacity-80"
              >
                <span>CARE@AURELIACLINIC.COM</span>
                {copiedField === 'email' ? (
                  <Check className="h-3.5 w-3.5 text-white" />
                ) : (
                  <Copy className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-80" />
                )}
              </button>

              <p className="pt-0.5 text-[11px] uppercase tracking-[0.06em] text-white/82">
                420 PACIFIC AVENUE, SAN FRANCISCO
              </p>
            </div>
          </motion.div>
        </div>

        {/* Subtle Topic Quick-Select Bar */}
        <div className="mx-auto mt-8 md:mt-12 flex max-w-[1160px] flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#9296A3]">
              Topic
            </span>
            {TOPICS.map((topic) => {
              const active = subject === topic
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setSubject(topic)}
                  className={`rounded-full px-3.5 py-1.5 text-[11px] font-medium transition-colors ${
                    active
                      ? 'bg-[#0A0A0D] text-white'
                      : 'bg-[#F4F5F7] text-[#5C6170] hover:bg-[#EEEBFF] hover:text-[#6D5DF5]'
                  }`}
                >
                  {topic}
                </button>
              )
            })}
          </div>

          <p className="text-[11.5px] text-[#8B90A0]">
            Mon–Sat · 08:00–19:00 PT · Reply under 2h
          </p>
        </div>

        {/* Refined Rounded Pill Contact Form Composition (Matching 00:31.333!) */}
        <form onSubmit={handleSubmit} className="mx-auto mt-5 max-w-[1160px]">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:gap-5">
            {[
              { val: name, set: setName, ph: 'Name', type: 'text', label: 'Name' },
              { val: email, set: setEmail, ph: 'E-mail', type: 'email', label: 'Email' },
              { val: subject, set: setSubject, ph: 'Subject', type: 'text', label: 'Subject' },
            ].map((field, idx) => (
              <motion.input
                key={field.label}
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: idx * 0.07, ease: EDITORIAL_EASE }}
                type={field.type}
                value={field.val}
                onChange={(e) => field.set(e.target.value)}
                placeholder={field.ph}
                aria-label={field.label}
                className="h-[60px] md:h-[66px] w-full rounded-full bg-[#F5F5F7] px-7 text-[13.5px] text-[#0A0A0D] placeholder:text-[#8E93A2] outline-none transition-all focus:bg-[#F0EEFF] focus:ring-2 focus:ring-[#8D83FF]/35"
              />
            ))}
          </div>

          <div className="mt-4 md:mt-5 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.14, ease: EDITORIAL_EASE }}
              className="md:col-span-9"
            >
              <textarea
                rows={6}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Message"
                aria-label="Message"
                className="h-[195px] md:h-[245px] w-full resize-none rounded-[30px] md:rounded-[38px] bg-[#F5F5F7] p-7 md:p-8 text-[13.5px] text-[#0A0A0D] placeholder:text-[#8E93A2] outline-none transition-all focus:bg-[#F0EEFF] focus:ring-2 focus:ring-[#8D83FF]/35"
              />
            </motion.div>

            {/* Iconic Luminous Radial Lavender Rounded Square Send Button (00:31.333!) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.72 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: 0.22, ease: EDITORIAL_EASE }}
              className="md:col-span-3"
            >
              <motion.button
                type="submit"
                whileHover={{ scale: 1.025 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  background:
                    'radial-gradient(circle at 50% 48%, #7F72FF 0%, #A99EFF 52%, #CFC9FF 100%)',
                  boxShadow:
                    '0 26px 56px -22px rgba(114, 100, 245, 0.45), inset 0 1px 2px rgba(255, 255, 255, 0.72)',
                }}
                className="group relative flex h-[116px] md:h-[245px] w-full flex-col items-center justify-center gap-2.5 overflow-hidden rounded-[30px] md:rounded-[38px] text-white transition-all hover:brightness-105"
              >
                <span
                  aria-hidden="true"
                  className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-[45%] bg-gradient-to-r from-transparent via-white/30 to-transparent"
                />
                <span className="relative z-10 flex flex-col items-center gap-2">
                  {sent ? (
                    <>
                      <Check className="h-6 w-6" strokeWidth={2} />
                      <span className="text-[13.5px] font-medium tracking-[0.03em]">
                        Sent
                      </span>
                    </>
                  ) : (
                    <>
                      <Send
                        className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        strokeWidth={1.6}
                      />
                      <span className="text-[13.5px] font-medium tracking-[0.02em]">
                        Send
                      </span>
                    </>
                  )}
                </span>
              </motion.button>
            </motion.div>
          </div>

          <AnimatePresence>
            {sent && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 text-center text-[12.5px] font-medium text-[#6D5DF5]"
              >
                Inquiry received — preview confirmation only (frontend concept).
              </motion.p>
            )}
          </AnimatePresence>
        </form>

        {/* Clean Architectural Footer with Back to Top */}
        <footer className="mt-20 md:mt-28 flex flex-col gap-6 border-t border-[#ECEEF2] pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
            <span className="font-display text-[16px] font-medium tracking-[0.16em] uppercase text-[#0A0A0D]">
              AURELIA
            </span>
            <span className="text-[12px] text-[#9296A3]">
              © {new Date().getFullYear()} Aurelia Clinic · 420 Pacific Ave, San Francisco
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] text-[#6E7382]">
            <a href="#mission" className="hover:text-[#0A0A0D] transition-colors">Mission</a>
            <a href="#capabilities" className="hover:text-[#0A0A0D] transition-colors">Capabilities</a>
            <a href="#specialities" className="hover:text-[#0A0A0D] transition-colors">Specialities</a>
            <a href="#journal" className="hover:text-[#0A0A0D] transition-colors">Journal</a>
            <a href="#team" className="hover:text-[#0A0A0D] transition-colors">Specialists</a>
            <a href="#history" className="hover:text-[#0A0A0D] transition-colors">History</a>

            <a
              href="#top"
              aria-label="Back to top"
              className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-[#E2E5EE] px-3.5 py-1.5 text-[11px] font-medium text-[#0A0A0D] transition-colors hover:border-[#0A0A0D] hover:bg-[#0A0A0D] hover:text-white"
            >
              Top <ArrowUp className="h-3 w-3" strokeWidth={1.8} />
            </a>
          </div>
        </footer>
      </div>
    </section>
  )
}
