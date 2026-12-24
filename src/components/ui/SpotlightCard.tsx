import { useRef, useState } from 'react'

interface SpotlightCardProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode
  spotlightColor?: string
  className?: string
}

/**
 * 21st.dev / Magic UI–inspired Spotlight Card:
 * Tracks mouse coordinates smoothly to cast a soft luminous radial glow across the surface.
 */
export function SpotlightCard({
  children,
  spotlightColor = 'rgba(141, 131, 255, 0.16)',
  className = '',
  onMouseMove,
  onMouseLeave,
  ...rest
}: SpotlightCardProps) {
  const ref = useRef<HTMLElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0, active: false })

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current
    if (el) {
      const rect = el.getBoundingClientRect()
      setPos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      })
    }
    onMouseMove?.(e)
  }

  const handleLeave = (e: React.MouseEvent<HTMLElement>) => {
    setPos((prev) => ({ ...prev, active: false }))
    onMouseLeave?.(e)
  }

  return (
    <article
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`relative overflow-hidden ${className}`}
      {...rest}
    >
      <div
        aria-hidden="true"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 72%)`,
        }}
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500"
      />
      <div className="relative z-10 flex h-full w-full flex-col justify-between">
        {children}
      </div>
    </article>
  )
}
