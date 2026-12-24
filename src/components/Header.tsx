import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Search, X, ArrowRight } from 'lucide-react'
import { EDITORIAL_EASE } from './MotionPrimitives'
import { ScrollProgressBar } from './ui/ScrollProgressBar'

interface HeaderProps {
  onOpenAppointment: () => void
}

const NAV_ITEMS = [
  { label: 'Mission', href: '#mission' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Specialities', href: '#specialities' },
  { label: 'Science', href: '#science' },
  { label: 'Advantages', href: '#advantages' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Specialists', href: '#team' },
  { label: 'History', href: '#history' },
  { label: 'Contact', href: '#contact' },
]

export function Header({ onOpenAppointment }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (menuOpen || searchOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen, searchOpen])

  const filteredItems = NAV_ITEMS.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase()),
  )

  return (
    <>
      <ScrollProgressBar />
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/80 backdrop-blur-xl border-b border-[#E6E8EE]/70 py-3.5'
            : 'bg-transparent py-5 md:py-6'
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 md:px-10">
          {/* Left: Wordmark + Menu Trigger */}
          <div className="flex items-center gap-6 md:gap-10">
            <a
              href="#top"
              className="font-display text-[17px] md:text-[19px] font-medium tracking-[0.14em] text-[#0A0A0D] uppercase transition-opacity hover:opacity-70"
            >
              AURELIA
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="group flex items-center gap-2.5 text-[12px] md:text-[13px] font-normal text-[#0A0A0D]/80 transition-colors hover:text-[#0A0A0D]"
            >
              <span className="flex flex-col gap-[5px] w-7">
                <span className="block h-[1px] w-full bg-[#0A0A0D] transition-transform duration-300 group-hover:translate-x-0.5" />
                <span className="block h-[1px] w-5 bg-[#0A0A0D] transition-all duration-300 group-hover:w-full" />
              </span>
              <span className="hidden sm:inline tracking-[0.01em]">Menu</span>
            </button>
          </div>

          {/* Right: Search + Circular Action Control */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search clinic sections"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#0A0A0D]/75 transition-colors hover:bg-[#F4F5F7] hover:text-[#0A0A0D]"
            >
              <Search className="h-[15px] w-[15px]" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={onOpenAppointment}
              aria-label="Book an appointment"
              className="group flex h-9 w-9 items-center justify-center rounded-full border border-[#0A0A0D]/22 bg-white/75 backdrop-blur-md transition-all duration-300 hover:border-[#8D83FF] hover:bg-[#8D83FF] hover:text-white"
            >
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Editorial Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-white/96 backdrop-blur-2xl px-6 md:px-14 py-6 md:py-8 overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-[19px] font-medium tracking-[0.14em] uppercase">
                AURELIA
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 rounded-full border border-[#E6E8EE] px-4 py-2 text-[12px] uppercase tracking-[0.06em] transition-colors hover:border-[#0A0A0D]"
              >
                Close <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <nav className="mx-auto my-10 grid w-full max-w-[1200px] grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-2">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ delay: 0.04 * idx, duration: 0.55, ease: EDITORIAL_EASE }}
                  className="group flex items-center justify-between border-b border-[#E6E8EE] py-3.5 md:py-4"
                >
                  <span className="font-display text-[clamp(1.6rem,3.4vw,2.8rem)] font-light tracking-[-0.025em] text-[#0A0A0D] transition-colors group-hover:text-[#8D83FF]">
                    {item.label}
                  </span>
                  <ArrowRight className="h-5 w-5 text-[#9296A3] transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-[#8D83FF]" strokeWidth={1.4} />
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E6E8EE] pt-6 text-[13px] text-[#9296A3]">
              <div>
                420 Pacific Avenue, San Francisco · +1 (415) 555-0194
              </div>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  onOpenAppointment()
                }}
                className="w-fit rounded-full bg-[#0A0A0D] px-6 py-2.5 text-[11px] uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#8D83FF]"
              >
                Book an Appointment
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Search Palette */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[75] flex items-start justify-center bg-[#0A0A0D]/20 backdrop-blur-md px-4 pt-24"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[540px] rounded-[28px] border border-white/80 bg-white/95 p-5 shadow-2xl"
            >
              <div className="flex items-center gap-3 rounded-full bg-[#F4F5F7] px-4 py-3">
                <Search className="h-4 w-4 text-[#9296A3]" />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Jump to specialities, doctors, history..."
                  className="w-full bg-transparent text-[14px] text-[#0A0A0D] placeholder:text-[#9296A3] outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="text-[#9296A3] hover:text-[#0A0A0D]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-4 flex flex-col gap-1 max-h-[260px] overflow-y-auto">
                {filteredItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setSearchOpen(false)
                      setQuery('')
                    }}
                    className="flex items-center justify-between rounded-2xl px-4 py-2.5 text-[14px] text-[#0A0A0D] transition-colors hover:bg-[#F4F5F7]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8D83FF]" />
                  </a>
                ))}
                {filteredItems.length === 0 && (
                  <p className="px-4 py-6 text-center text-[13px] text-[#9296A3]">
                    No matching sections found.
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
