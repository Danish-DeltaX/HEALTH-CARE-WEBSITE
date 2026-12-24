import { useState, FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Calendar, Check, X } from 'lucide-react'
import { EDITORIAL_EASE } from './MotionPrimitives'

interface AppointmentModalProps {
  open: boolean
  onClose: () => void
}

const SLOTS = ['09:30 AM', '11:00 AM', '02:15 PM', '04:00 PM']
const FOCUS_AREAS = ['Preventive Check-Up', 'Cardiometabolic', 'Longevity Consult', 'Imaging Review']

export function AppointmentModal({ open, onClose }: AppointmentModalProps) {
  const [focus, setFocus] = useState(FOCUS_AREAS[0])
  const [slot, setSlot] = useState(SLOTS[1])
  const [name, setName] = useState('')
  const [confirmed, setConfirmed] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setConfirmed(true)
    window.setTimeout(() => {
      setConfirmed(false)
      setName('')
      onClose()
    }, 1800)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0A0A0D]/28 backdrop-blur-md p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[480px] rounded-[30px] border border-white/80 bg-white/96 p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#8D83FF]">
                  Aurelia Clinic · Demo Preview
                </p>
                <h3 className="mt-1 font-display text-[24px] font-normal tracking-[-0.02em] text-[#0A0A0D]">
                  Request a Consultation
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F5F7] text-[#4A4E5A] hover:text-[#0A0A0D]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {confirmed ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#8D83FF] text-white">
                  <Check className="h-6 w-6" />
                </span>
                <p className="mt-4 font-display text-[20px] text-[#0A0A0D]">
                  Request preview confirmed
                </p>
                <p className="mt-1.5 text-[13px] text-[#7D8290]">
                  {focus} · {slot}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.08em] text-[#9296A3] mb-2">
                    Focus Area
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {FOCUS_AREAS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setFocus(item)}
                        className={`rounded-full px-3.5 py-1.5 text-[12px] transition-colors ${
                          focus === item
                            ? 'bg-[#8D83FF] text-white'
                            : 'bg-[#F4F5F7] text-[#4A4E5A] hover:bg-[#ECEEF2]'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.08em] text-[#9296A3] mb-2">
                    Preferred Window
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {SLOTS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setSlot(item)}
                        className={`flex items-center justify-center gap-1.5 rounded-full py-2 text-[12px] transition-colors ${
                          slot === item
                            ? 'bg-[#0A0A0D] text-white'
                            : 'bg-[#F4F5F7] text-[#4A4E5A] hover:bg-[#ECEEF2]'
                        }`}
                      >
                        <Calendar className="h-3 w-3" /> {item}
                      </button>
                    ))}
                  </div>
                </div>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="h-12 w-full rounded-full bg-[#F4F5F7] px-5 text-[13.5px] text-[#0A0A0D] placeholder:text-[#9296A3] outline-none focus:ring-2 focus:ring-[#8D83FF]/35"
                />

                <button
                  type="submit"
                  className="violet-glass-surface w-full rounded-full py-3.5 text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-transform hover:scale-[1.01]"
                >
                  Confirm Preview Request
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
