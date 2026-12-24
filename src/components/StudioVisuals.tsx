import { useEffect, useRef } from 'react'

function useHighDPICanvas(
  draw: (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => void,
  animated = true,
) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let rafId = 0
    let width = 0
    let height = 0
    const startTime = performance.now()

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw(ctx, width, height, (performance.now() - startTime) * 0.001)
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    resize()

    if (animated && !prefersReduced) {
      const loop = (now: number) => {
        if (width && height) {
          draw(ctx, width, height, (now - startTime) * 0.001)
        }
        rafId = requestAnimationFrame(loop)
      }
      rafId = requestAnimationFrame(loop)
    }

    return () => {
      observer.disconnect()
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [draw, animated])

  return ref
}

function drawSpecularSphere(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  base: [string, string, string],
  rim = 'rgba(255,255,255,0.8)',
  shadowAlpha = 0.14,
) {
  // soft drop shadow
  ctx.save()
  ctx.beginPath()
  ctx.ellipse(x + r * 0.08, y + r * 0.92, r * 0.72, r * 0.16, 0, 0, Math.PI * 2)
  ctx.fillStyle = `rgba(92, 98, 128, ${shadowAlpha})`
  ctx.filter = 'blur(8px)'
  ctx.fill()
  ctx.restore()

  // body gradient
  const grad = ctx.createRadialGradient(x - r * 0.34, y - r * 0.36, r * 0.06, x, y, r)
  grad.addColorStop(0, base[0])
  grad.addColorStop(0.58, base[1])
  grad.addColorStop(1, base[2])
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fillStyle = grad
  ctx.fill()

  // crisp Fresnel rim
  ctx.lineWidth = Math.max(0.8, r * 0.025)
  ctx.strokeStyle = rim
  ctx.stroke()

  // sharp studio specular glint
  const glint = ctx.createRadialGradient(
    x - r * 0.32,
    y - r * 0.34,
    0,
    x - r * 0.32,
    y - r * 0.34,
    r * 0.36,
  )
  glint.addColorStop(0, 'rgba(255,255,255,0.92)')
  glint.addColorStop(0.45, 'rgba(255,255,255,0.22)')
  glint.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.beginPath()
  ctx.arc(x - r * 0.25, y - r * 0.27, r * 0.42, 0, Math.PI * 2)
  ctx.fillStyle = glint
  ctx.fill()
}

/** Tall sculpted porcelain-and-ice-blue cellular glass arch for Capabilities main visual */
export function CellularGlassCanvas({ className = '' }: { className?: string }) {
  const ref = useHighDPICanvas((ctx, w, h, t) => {
    const bg = ctx.createLinearGradient(0, 0, w, h)
    bg.addColorStop(0, '#E9EEF4')
    bg.addColorStop(0.5, '#EFF2F6')
    bg.addColorStop(1, '#DFE6EE')
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, w, h)

    // Soft atmospheric bloom
    const bloom = ctx.createRadialGradient(w * 0.38, h * 0.4, 10, w * 0.38, h * 0.4, w * 0.85)
    bloom.addColorStop(0, 'rgba(255,255,255,0.95)')
    bloom.addColorStop(0.5, 'rgba(182, 206, 228, 0.28)')
    bloom.addColorStop(1, 'rgba(215, 224, 236, 0)')
    ctx.fillStyle = bloom
    ctx.fillRect(0, 0, w, h)

    // Sculptural arched lattice spine made of layered translucent porcelain nodes
    const count = 42
    for (let i = 0; i < count; i++) {
      const p = i / (count - 1)
      const sway = Math.sin(t * 0.55 + p * 4.2) * (w * 0.014)
      const x = w * (0.04 + p * 0.86 + Math.sin(p * Math.PI * 1.45) * 0.14) + sway
      const y = h * (0.78 - p * 0.64 + Math.cos(p * Math.PI * 2.1) * 0.11)
      const r = w * (0.045 + Math.sin(p * Math.PI) * 0.062)

      drawSpecularSphere(
        ctx,
        x,
        y,
        r,
        ['#FFFFFF', '#DCE6F0', '#9EB4C8'],
        'rgba(255,255,255,0.75)',
        0.09,
      )

      // inner porous cellular halo
      ctx.beginPath()
      ctx.arc(x - r * 0.14, y - r * 0.12, r * 0.34, 0, Math.PI * 2)
      ctx.fillStyle = i % 3 === 0 ? 'rgba(141, 131, 255, 0.18)' : 'rgba(165, 201, 226, 0.24)'
      ctx.fill()
    }

    // Secondary delicate branch curve
    for (let i = 0; i < 20; i++) {
      const p = i / 19
      const sway = Math.cos(t * 0.6 + p * 3.5) * (w * 0.012)
      const x = w * (0.18 + p * 0.56) + sway
      const y = h * (0.35 + Math.sin(p * Math.PI * 1.2) * 0.22)
      const r = w * (0.022 + Math.sin(p * Math.PI) * 0.036)
      drawSpecularSphere(
        ctx,
        x,
        y,
        r,
        ['#FBFDFE', '#CEDBE8', '#8AA6BF'],
        'rgba(255,255,255,0.8)',
        0.06,
      )
    }
  })

  return <canvas ref={ref} className={`w-full h-full block ${className}`} />
}

/** Small interlocking silver-pearl and crystal glass spheres for Capabilities right card */
export function MolecularSpheresCanvas({ className = '' }: { className?: string }) {
  const ref = useHighDPICanvas((ctx, w, h, t) => {
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.42, 8, w * 0.5, h * 0.5, w * 0.72)
    bg.addColorStop(0, '#FFFFFF')
    bg.addColorStop(0.65, '#ECEEF2')
    bg.addColorStop(1, '#DFE2E9')
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, w, h)

    const drift = (phase: number, amp = 0.016) => Math.sin(t * 0.65 + phase) * w * amp

    // Metallic connector arcs
    ctx.save()
    ctx.strokeStyle = 'rgba(130, 136, 152, 0.35)'
    ctx.lineWidth = w * 0.065
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(w * 0.26, h * 0.36 + drift(0.2))
    ctx.quadraticCurveTo(w * 0.5, h * 0.2, w * 0.72, h * 0.46 + drift(1.1))
    ctx.stroke()

    ctx.strokeStyle = 'rgba(255,255,255,0.75)'
    ctx.lineWidth = w * 0.018
    ctx.beginPath()
    ctx.moveTo(w * 0.27, h * 0.34 + drift(0.2))
    ctx.quadraticCurveTo(w * 0.5, h * 0.18, w * 0.71, h * 0.44 + drift(1.1))
    ctx.stroke()
    ctx.restore()

    drawSpecularSphere(ctx, w * 0.68, h * 0.45 + drift(1.1), w * 0.19, ['#FFFFFF', '#D1D5DC', '#7D8390'], 'rgba(255,255,255,0.85)', 0.16)
    drawSpecularSphere(ctx, w * 0.31, h * 0.38 + drift(0.2), w * 0.14, ['#FFFFFF', '#DFE2E8', '#9DA3AF'], 'rgba(255,255,255,0.9)', 0.12)
    drawSpecularSphere(ctx, w * 0.52, h * 0.62 + drift(2.3), w * 0.12, ['#F7F6FF', '#C9C3FF', '#8D83FF'], 'rgba(255,255,255,0.88)', 0.15)
    drawSpecularSphere(ctx, w * 0.44, h * 0.24 + drift(3.1), w * 0.085, ['#FFFFFF', '#E2E6EC', '#AEB4C0'], 'rgba(255,255,255,0.95)', 0.1)
  })

  return <canvas ref={ref} className={`w-full h-full block ${className}`} />
}

/** Sculpted optical glass lenses with pale periwinkle refraction for Service card 2 */
export function OpticalLensesCanvas({ className = '' }: { className?: string }) {
  const ref = useHighDPICanvas((ctx, w, h, t) => {
    const bg = ctx.createLinearGradient(0, 0, w, h)
    bg.addColorStop(0, '#F7F8FC')
    bg.addColorStop(0.5, '#EDF0F8')
    bg.addColorStop(1, '#E2E5F2')
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, w, h)

    // Layered diagonal glass plates
    const plates = [
      { x: 0.25, y: 0.35, rw: 0.62, rh: 0.32, rot: -0.38, a: 0.42 },
      { x: 0.55, y: 0.52, rw: 0.64, rh: 0.36, rot: 0.32, a: 0.58 },
      { x: 0.48, y: 0.48, rw: 0.48, rh: 0.48, rot: 0.12, a: 0.52 },
    ]

    plates.forEach((p, idx) => {
      ctx.save()
      ctx.translate(
        w * p.x + Math.sin(t * 0.45 + idx) * 6,
        h * p.y + Math.cos(t * 0.4 + idx) * 5,
      )
      ctx.rotate(p.rot + Math.sin(t * 0.3 + idx) * 0.025)
      const pw = w * p.rw
      const ph = h * p.rh
      const grad = ctx.createLinearGradient(-pw / 2, -ph / 2, pw / 2, ph / 2)
      grad.addColorStop(0, `rgba(255,255,255,${p.a + 0.35})`)
      grad.addColorStop(0.5, `rgba(176, 170, 255, ${p.a * 0.38})`)
      grad.addColorStop(1, `rgba(198, 212, 236, ${p.a * 0.6})`)
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.roundRect(-pw / 2, -ph / 2, pw, ph, Math.min(pw, ph) * 0.42)
      ctx.fill()
      ctx.lineWidth = 1.5
      ctx.strokeStyle = 'rgba(255,255,255,0.9)'
      ctx.stroke()
      ctx.restore()
    })

    // Subtle crisp optical arc ring
    ctx.save()
    ctx.translate(w * 0.52, h * 0.5)
    ctx.rotate(t * 0.08)
    ctx.beginPath()
    ctx.arc(0, 0, w * 0.29, 0, Math.PI * 1.6)
    ctx.lineWidth = w * 0.048
    const ringGrad = ctx.createLinearGradient(-w * 0.29, -w * 0.29, w * 0.29, w * 0.29)
    ringGrad.addColorStop(0, 'rgba(255,255,255,0.92)')
    ringGrad.addColorStop(0.5, 'rgba(141,131,255,0.32)')
    ringGrad.addColorStop(1, 'rgba(182,202,228,0.68)')
    ctx.strokeStyle = ringGrad
    ctx.lineCap = 'round'
    ctx.stroke()
    ctx.restore()
  })

  return <canvas ref={ref} className={`w-full h-full block ${className}`} />
}

/** Overhead translucent ice-lavender glass capsules framing a luminous white center */
export function CapsuleRingCanvas({ className = '' }: { className?: string }) {
  const ref = useHighDPICanvas((ctx, w, h, t) => {
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.08, w * 0.5, h * 0.5, w * 0.72)
    bg.addColorStop(0, '#FFFFFF')
    bg.addColorStop(0.52, '#F4F5FA')
    bg.addColorStop(1, '#E3E5F2')
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, w, h)

    // Draw perimeter rounded-square array of frosted glass cushions
    const positions: [number, number, number, number][] = [
      [0.2, 0.16, 0.22, 0.2],
      [0.41, 0.14, 0.22, 0.18],
      [0.62, 0.16, 0.22, 0.2],
      [0.14, 0.36, 0.18, 0.24],
      [0.68, 0.36, 0.18, 0.24],
      [0.14, 0.61, 0.18, 0.24],
      [0.68, 0.61, 0.18, 0.24],
      [0.22, 0.78, 0.2, 0.16],
      [0.41, 0.8, 0.2, 0.16],
      [0.61, 0.78, 0.2, 0.16],
    ]

    positions.forEach(([px, py, pw, ph], idx) => {
      const pulse = Math.sin(t * 0.75 + idx * 0.6) * 0.008
      const x = (px - pw / 2) * w + w * 0.09
      const y = (py - ph / 2) * h + h * 0.04 + pulse * h
      const cw = pw * w
      const ch = ph * h

      ctx.save()
      const grad = ctx.createLinearGradient(x, y, x + cw, y + ch)
      grad.addColorStop(0, 'rgba(255,255,255,0.95)')
      grad.addColorStop(0.48, 'rgba(208, 212, 238, 0.62)')
      grad.addColorStop(1, 'rgba(155, 148, 245, 0.32)')
      ctx.fillStyle = grad
      ctx.shadowColor = 'rgba(108, 102, 198, 0.14)'
      ctx.shadowBlur = 18
      ctx.shadowOffsetY = 6
      ctx.beginPath()
      ctx.roundRect(x, y, cw, ch, Math.min(cw, ch) * 0.38)
      ctx.fill()
      ctx.shadowColor = 'transparent'
      ctx.lineWidth = 1.4
      ctx.strokeStyle = 'rgba(255,255,255,0.92)'
      ctx.stroke()
      ctx.restore()
    })
  })

  return <canvas ref={ref} className={`w-full h-full block ${className}`} />
}

/** Iconic panoramic glass-sphere banner with floating cobalt & periwinkle micro-particles */
export function CrystalSphereBannerCanvas({ className = '' }: { className?: string }) {
  const particlesRef = useRef(
    Array.from({ length: 78 }, (_, i) => {
      const angle = (i * 2.39996) % (Math.PI * 2)
      const radius = Math.sqrt((i + 0.5) / 78) * 0.84
      return {
        angle,
        radius,
        size: 1.5 + (i % 5) * 0.9,
        hue: i % 3 === 0 ? '#2749F5' : i % 3 === 1 ? '#6A63FF' : '#4E7BFF',
        speed: 0.18 + (i % 7) * 0.05,
        phase: i * 1.13,
      }
    }),
  )

  const ref = useHighDPICanvas((ctx, w, h, t) => {
    // Luminous airy sky-to-ivory studio backdrop
    const bg = ctx.createLinearGradient(0, 0, w, h * 0.6)
    bg.addColorStop(0, '#C7DBF5')
    bg.addColorStop(0.28, '#E6EFF9')
    bg.addColorStop(0.55, '#F5F4F1')
    bg.addColorStop(0.82, '#EDE6D8')
    bg.addColorStop(1, '#E6DFD2')
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, w, h)

    // Dreamy bokeh foreground/background orbs
    const bokehOrbs = [
      { x: 0.11, y: 0.56, r: 0.09, c: 'rgba(130, 152, 245, 0.24)' },
      { x: 0.27, y: 0.44, r: 0.025, c: 'rgba(26, 46, 168, 0.82)' },
      { x: 0.82, y: 0.72, r: 0.085, c: 'rgba(165, 148, 255, 0.25)' },
      { x: 0.92, y: 0.18, r: 0.055, c: 'rgba(255,255,255,0.68)' },
    ]
    bokehOrbs.forEach((o, i) => {
      const oy = o.y * h + Math.sin(t * 0.5 + i * 1.7) * 10
      const r = o.r * Math.min(w, h)
      const g = ctx.createRadialGradient(o.x * w, oy, r * 0.1, o.x * w, oy, r)
      g.addColorStop(0, o.c)
      g.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.beginPath()
      ctx.arc(o.x * w, oy, r, 0, Math.PI * 2)
      ctx.fillStyle = g
      ctx.fill()
    })

    // Delicate sweeping silver orbital arc across the banner
    ctx.save()
    ctx.beginPath()
    ctx.moveTo(-w * 0.05, h * 0.72)
    ctx.bezierCurveTo(w * 0.25, h * 0.56, w * 0.65, h * 0.42, w * 1.05, h * 0.14)
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'
    ctx.lineWidth = 2.2
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(w * 0.66, -h * 0.05)
    ctx.quadraticCurveTo(w * 0.82, h * 0.55, w * 1.08, h * 0.62)
    ctx.strokeStyle = 'rgba(255,255,255,0.72)'
    ctx.lineWidth = 1.6
    ctx.stroke()
    ctx.restore()

    // Central crystal sphere
    const cx = w * 0.5
    const cy = h * 0.5
    const R = Math.min(w, h) * 0.34

    // Soft glass shadow halo
    ctx.save()
    ctx.beginPath()
    ctx.arc(cx, cy + R * 0.08, R * 1.04, 0, Math.PI * 2)
    ctx.fillStyle = 'rgba(130, 148, 198, 0.12)'
    ctx.filter = 'blur(24px)'
    ctx.fill()
    ctx.restore()

    // Translucent lens body
    const sphereGrad = ctx.createRadialGradient(cx - R * 0.28, cy - R * 0.3, R * 0.08, cx, cy, R)
    sphereGrad.addColorStop(0, 'rgba(255,255,255,0.82)')
    sphereGrad.addColorStop(0.55, 'rgba(244,247,255,0.48)')
    sphereGrad.addColorStop(0.86, 'rgba(182,196,245,0.34)')
    sphereGrad.addColorStop(1, 'rgba(84,104,198,0.28)')
    ctx.beginPath()
    ctx.arc(cx, cy, R, 0, Math.PI * 2)
    ctx.fillStyle = sphereGrad
    ctx.fill()

    // Clip to draw suspended royal-blue & periwinkle micro-particles inside sphere
    ctx.save()
    ctx.beginPath()
    ctx.arc(cx, cy, R * 0.96, 0, Math.PI * 2)
    ctx.clip()

    particlesRef.current.forEach((p) => {
      const a = p.angle + t * 0.06 * (p.speed > 0.35 ? 1 : -0.7)
      const wobble = Math.sin(t * p.speed + p.phase) * 0.045
      const rr = (p.radius + wobble) * R
      const px = cx + Math.cos(a) * rr
      const py = cy + Math.sin(a) * rr
      ctx.beginPath()
      ctx.arc(px, py, p.size, 0, Math.PI * 2)
      ctx.fillStyle = p.hue
      ctx.globalAlpha = 0.72 + Math.sin(t + p.phase) * 0.2
      ctx.fill()
    })
    ctx.globalAlpha = 1
    ctx.restore()

    // Outer optical rim refraction ring
    ctx.beginPath()
    ctx.arc(cx, cy, R, 0, Math.PI * 2)
    ctx.lineWidth = 2.6
    const rimGrad = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R)
    rimGrad.addColorStop(0, 'rgba(255,255,255,0.95)')
    rimGrad.addColorStop(0.45, 'rgba(162,175,255,0.45)')
    rimGrad.addColorStop(0.8, 'rgba(30,54,160,0.45)')
    rimGrad.addColorStop(1, 'rgba(255,255,255,0.88)')
    ctx.strokeStyle = rimGrad
    ctx.stroke()

    // Inner specular arc
    ctx.beginPath()
    ctx.arc(cx, cy, R * 0.88, Math.PI * 1.12, Math.PI * 1.56)
    ctx.lineWidth = 4
    ctx.strokeStyle = 'rgba(255,255,255,0.72)'
    ctx.lineCap = 'round'
    ctx.stroke()
  })

  return <canvas ref={ref} className={`w-full h-full block ${className}`} />
}

/** Crisp circular studio-art thumbnail visuals for the Journal strip */
export function JournalThumbnailVisual({ type }: { type: 'spheres' | 'rings' | 'fibers' }) {
  if (type === 'spheres') {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-full bg-[radial-gradient(circle_at_35%_30%,#FFFFFF_0%,#ECEFF9_60%,#D4DCF4_100%)]">
        <div className="absolute left-[18%] top-[24%] h-[42%] w-[42%] rounded-full bg-[radial-gradient(circle_at_32%_28%,#FFFFFF_0%,#B7C4FF_55%,#6E75FF_100%)] opacity-85 shadow-md" />
        <div className="absolute right-[16%] bottom-[20%] h-[28%] w-[28%] rounded-full bg-[radial-gradient(circle_at_30%_30%,#FFFFFF_0%,#C8D4FF_60%,#8D83FF_100%)] opacity-90" />
        <div className="absolute right-[28%] top-[22%] h-[14%] w-[14%] rounded-full bg-[radial-gradient(circle_at_30%_30%,#FFFFFF_0%,#A4B0FF_100%)] opacity-80" />
      </div>
    )
  }

  if (type === 'rings') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[radial-gradient(circle_at_45%_40%,#FFFFFF_0%,#EFEFF5_65%,#DDDFF0_100%)]">
        <div className="h-[78%] w-[78%] rounded-full border-[10px] border-white/80 shadow-[inset_0_2px_10px_rgba(110,99,246,0.22),0_4px_12px_rgba(110,99,246,0.12)]" />
        <div className="absolute h-[50%] w-[50%] rounded-full border-[6px] border-[#9E94FF]/45" />
        <div className="absolute h-[20%] w-[20%] rounded-full bg-gradient-to-br from-white to-[#8D83FF]/50" />
      </div>
    )
  }

  return (
    <div className="relative h-full w-full overflow-hidden rounded-full bg-[linear-gradient(145deg,#FBFBFF_0%,#E9E7FF_55%,#D7D2FF_100%)]">
      <svg viewBox="0 0 120 120" className="h-full w-full opacity-90" aria-hidden="true">
        <defs>
          <linearGradient id="fiberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#9A91FF" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#6E63F6" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        {[0, 12, 24, 36, 48].map((offset) => (
          <path
            key={offset}
            d={`M -10 ${85 + offset * 0.45} C 28 ${20 + offset * 0.9}, 68 ${105 - offset * 0.65}, 130 ${30 + offset * 0.55}`}
            fill="none"
            stroke="url(#fiberGrad)"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
        ))}
      </svg>
    </div>
  )
}
