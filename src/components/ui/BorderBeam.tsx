import type { CSSProperties } from 'react'

interface BorderBeamProps {
  duration?: number
  colorFrom?: string
  colorTo?: string
  borderWidth?: number
  className?: string
}

/**
 * 21st.dev / Magic UI–inspired Border Beam:
 * Renders a razor-thin luminous gradient beam traveling continuously around a rounded container edge.
 */
export function BorderBeam({
  duration = 10,
  colorFrom = '#8D83FF',
  colorTo = '#D7D2FF',
  borderWidth = 1.5,
  className = '',
}: BorderBeamProps) {
  return (
    <div
      style={
        {
          padding: `${borderWidth}px`,
          '--beam-duration': `${duration}s`,
          WebkitMask:
            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        } as CSSProperties
      }
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden ${className}`}
    >
      <div
        style={{
          background: `conic-gradient(from 0deg, transparent 0deg, transparent 275deg, ${colorTo} 312deg, ${colorFrom} 342deg, transparent 360deg)`,
        }}
        className="animate-border-beam absolute -inset-[100%] h-[300%] w-[300%] m-auto"
      />
    </div>
  )
}
