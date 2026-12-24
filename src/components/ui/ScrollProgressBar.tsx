import { motion, useScroll, useSpring } from 'framer-motion'

/** Ultra-thin luminous periwinkle scroll progress bar pinned beneath the header */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  })

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#8D83FF] via-[#B4ACFF] to-[#6E63F6]"
    />
  )
}
