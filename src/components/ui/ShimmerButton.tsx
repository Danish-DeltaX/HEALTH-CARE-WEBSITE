import { motion } from 'framer-motion'

interface ShimmerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  variant?: 'violet' | 'dark'
  className?: string
}

/**
 * 21st.dev / Magic UI–inspired Shimmer Button:
 * Pill or rounded action button featuring a subtle traveling diagonal light sheen.
 */
export function ShimmerButton({
  children,
  variant = 'violet',
  className = '',
  ...rest
}: ShimmerButtonProps) {
  const palette =
    variant === 'violet'
      ? 'violet-glass-surface text-white hover:brightness-105'
      : 'bg-[#0A0A0D] text-white hover:bg-[#6E63F6]'

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden ${palette} ${className}`}
      {...(rest as React.ComponentProps<typeof motion.button>)}
    >
      <span
        aria-hidden="true"
        className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-[45%] bg-gradient-to-r from-transparent via-white/35 to-transparent"
      />
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  )
}
