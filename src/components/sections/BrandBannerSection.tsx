import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/**
 * Executive-grade optical glass banner canvas:
 * - Atmospheric soft sky-blue -> sunlit porcelain -> warm ivory gradient with diffused lavender blooms
 * - 28 thoughtfully tiered depth-of-field bubbles (rich frosted amethyst, periwinkle-violet,
 *   iris glass, clear meniscus crystal, deep cobalt & pearl beads)
 * - Clean optical hierarchy (far bokeh -> crisp molecular clusters -> hero sphere -> foreground lens blur)
 * - Subtle pointer parallax & scroll-linked motion
 */
function OpticalMolecularBannerCanvas({
  scrollProgress,
}: {
  scrollProgress: ReturnType<typeof useScroll>['scrollYProgress']
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const scrollRef = useRef(0.5)
  const mouseRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 })

  useEffect(() => {
    return scrollProgress.on('change', (v) => {
      scrollRef.current = v
    })
  }, [scrollProgress])

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let seed = 73193
    const rand = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }

    // Crisp suspended cobalt, royal-violet & orchid crystal flakes inside the central lens
    const flakes = Array.from({ length: 118 }, () => ({
      ang: rand() * Math.PI * 2,
      rad: Math.sqrt(rand()) * 0.87,
      rx: 1.5 + rand() * 4.2,
      ry: 0.9 + rand() * 2.2,
      rot: rand() * Math.PI,
      hue:
        rand() > 0.58
          ? '#6C47F5'
          : rand() > 0.36
            ? '#2141D4'
            : rand() > 0.18
              ? '#A44DE8'
              : '#4674FF',
      spd: (rand() > 0.5 ? 1 : -1) * (0.04 + rand() * 0.08),
      phase: rand() * Math.PI * 2,
    }))

    // Curated composition of 28 layered optical bubbles (rich purple/lavender emphasis!)
    const bubbles = [
      // Left Wing — rich amethyst, iris & frosted blue balance
      { x: 0.06, y: 0.23, r: 0.082, depth: 0.35, kind: 'glass-purple', blur: 0.6, speckles: 14, phase: 0.3 },
      { x: 0.15, y: 0.72, r: 0.118, depth: 0.88, kind: 'frost-purple', blur: 3.5, speckles: 10, phase: 1.1 },
      { x: 0.21, y: 0.19, r: 0.042, depth: 0.62, kind: 'amethyst', blur: 1.4, speckles: 0, phase: 2.0 },
      { x: 0.28, y: 0.34, r: 0.026, depth: 0.45, kind: 'cobalt', blur: 0.4, speckles: 0, phase: 2.7 },
      { x: 0.12, y: 0.49, r: 0.048, depth: 0.52, kind: 'iris', blur: 0.5, speckles: 8, phase: 3.5 },
      { x: 0.31, y: 0.80, r: 0.062, depth: 0.66, kind: 'glass-purple', blur: 0.8, speckles: 9, phase: 4.0 },
      { x: 0.03, y: 0.79, r: 0.046, depth: 0.45, kind: 'amethyst', blur: 2.5, speckles: 0, phase: 4.9 },
      { x: 0.25, y: 0.60, r: 0.028, depth: 0.38, kind: 'violet-gloss', blur: 0, speckles: 0, phase: 0.8 },
      { x: 0.34, y: 0.14, r: 0.024, depth: 0.36, kind: 'pearl', blur: 0, speckles: 0, phase: 1.6 },
      { x: 0.18, y: 0.39, r: 0.020, depth: 0.42, kind: 'violet-gloss', blur: 0.3, speckles: 0, phase: 5.2 },
      { x: 0.08, y: 0.64, r: 0.022, depth: 0.50, kind: 'pearl', blur: 0.6, speckles: 0, phase: 2.3 },
      { x: 0.38, y: 0.86, r: 0.034, depth: 0.55, kind: 'iris', blur: 1.2, speckles: 0, phase: 3.1 },

      // Top/Bottom Center Bridge — ties outer wings smoothly into central crystal sphere
      { x: 0.44, y: 0.14, r: 0.030, depth: 0.58, kind: 'frost-purple', blur: 1.5, speckles: 4, phase: 1.9 },
      { x: 0.57, y: 0.86, r: 0.044, depth: 0.64, kind: 'amethyst', blur: 2.2, speckles: 0, phase: 4.4 },
      { x: 0.61, y: 0.14, r: 0.022, depth: 0.40, kind: 'violet-gloss', blur: 0.3, speckles: 0, phase: 0.5 },

      // Right Wing — warm pearl meets luminous purple/lavender glass
      { x: 0.70, y: 0.22, r: 0.072, depth: 0.42, kind: 'glass-purple', blur: 0.5, speckles: 12, phase: 0.9 },
      { x: 0.81, y: 0.33, r: 0.036, depth: 0.58, kind: 'amethyst', blur: 0.9, speckles: 0, phase: 2.4 },
      { x: 0.90, y: 0.22, r: 0.098, depth: 0.84, kind: 'frost-purple', blur: 3.2, speckles: 9, phase: 3.2 },
      { x: 0.77, y: 0.76, r: 0.092, depth: 0.76, kind: 'glass-purple', blur: 2.2, speckles: 11, phase: 4.6 },
      { x: 0.90, y: 0.68, r: 0.042, depth: 0.56, kind: 'violet-gloss', blur: 1.0, speckles: 0, phase: 1.5 },
      { x: 0.67, y: 0.63, r: 0.026, depth: 0.40, kind: 'iris', blur: 0.2, speckles: 0, phase: 3.9 },
      { x: 0.84, y: 0.12, r: 0.022, depth: 0.32, kind: 'cobalt', blur: 0.2, speckles: 0, phase: 5.5 },
      { x: 0.94, y: 0.47, r: 0.056, depth: 0.60, kind: 'iris', blur: 1.6, speckles: 6, phase: 2.9 },
      { x: 0.65, y: 0.84, r: 0.036, depth: 0.50, kind: 'amethyst', blur: 1.5, speckles: 0, phase: 0.3 },
      { x: 0.86, y: 0.50, r: 0.022, depth: 0.38, kind: 'pearl', blur: 0.3, speckles: 0, phase: 4.2 },
      { x: 0.73, y: 0.48, r: 0.032, depth: 0.44, kind: 'frost-blue', blur: 0.8, speckles: 4, phase: 1.8 },
      { x: 0.96, y: 0.82, r: 0.044, depth: 0.68, kind: 'frost-purple', blur: 2.8, speckles: 0, phase: 2.6 },
      { x: 0.75, y: 0.11, r: 0.026, depth: 0.46, kind: 'pearl', blur: 0.5, speckles: 0, phase: 3.7 },
    ]

    // Clean, balanced geometric molecular constellations
    const clusters = [
      [
        { x: 0.12, y: 0.29 },
        { x: 0.19, y: 0.22 },
        { x: 0.25, y: 0.32 },
        { x: 0.17, y: 0.43 },
        { x: 0.09, y: 0.41 },
      ],
      [
        { x: 0.73, y: 0.29 },
        { x: 0.81, y: 0.21 },
        { x: 0.88, y: 0.33 },
        { x: 0.81, y: 0.45 },
        { x: 0.72, y: 0.46 },
      ],
      [
        { x: 0.20, y: 0.64 },
        { x: 0.27, y: 0.56 },
        { x: 0.33, y: 0.70 },
        { x: 0.25, y: 0.80 },
      ],
      [
        { x: 0.71, y: 0.74 },
        { x: 0.79, y: 0.66 },
        { x: 0.86, y: 0.78 },
        { x: 0.78, y: 0.88 },
      ],
    ]

    // Restrained, deliberate suspended micro-dots (no messy confetti!)
    const ambientDots = Array.from({ length: 160 }, () => ({
      x: rand(),
      y: rand(),
      r: 1.0 + rand() * 3.0,
      depth: 0.25 + rand() * 0.75,
      hue:
        rand() < 0.46
          ? 'rgba(118, 76, 238, '
          : rand() < 0.72
            ? 'rgba(46, 78, 218, '
            : rand() < 0.88
              ? 'rgba(178, 126, 240, '
              : 'rgba(255, 255, 255, ',
      alpha: 0.26 + rand() * 0.46,
      phase: rand() * Math.PI * 2,
      spd: 0.24 + rand() * 0.48,
    }))

    let w = 0
    let h = 0
    let rafId = 0
    const startTime = performance.now()

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current.tx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2
      mouseRef.current.ty = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2
    }
    canvas.addEventListener('pointermove', onPointerMove, { passive: true })

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    resize()

    const drawBubble = (
      x: number,
      y: number,
      r: number,
      kind: string,
      blurPx: number,
      speckleCount: number,
      t: number,
      phase: number,
    ) => {
      // Zero-cost soft radial bokeh simulation (eliminates ultra-slow ctx.filter blur!)
      ctx.save()
      const outerR = blurPx > 0 ? r * (1 + blurPx * 0.16) : r

      if (kind === 'amethyst') {
        const g = ctx.createRadialGradient(x - r * 0.28, y - r * 0.3, r * 0.06, x, y, outerR)
        g.addColorStop(0, '#E4D4FF')
        g.addColorStop(0.4, '#9A6DF8')
        g.addColorStop(blurPx > 0 ? 0.68 : 0.85, blurPx > 0 ? 'rgba(98,56,207,0.55)' : '#6238CF')
        g.addColorStop(1, blurPx > 0 ? 'rgba(58,31,138,0)' : '#3A1F8A')
        ctx.beginPath()
        ctx.arc(x, y, outerR, 0, Math.PI * 2)
        ctx.fillStyle = g
        ctx.fill()
      } else if (kind === 'violet-gloss') {
        const g = ctx.createRadialGradient(x - r * 0.28, y - r * 0.28, r * 0.05, x, y, outerR)
        g.addColorStop(0, '#FFFFFF')
        g.addColorStop(0.32, '#C8B8FF')
        g.addColorStop(0.74, blurPx > 0 ? 'rgba(127,104,246,0.55)' : '#7F68F6')
        g.addColorStop(1, blurPx > 0 ? 'rgba(78,58,194,0)' : '#4E3AC2')
        ctx.beginPath()
        ctx.arc(x, y, outerR, 0, Math.PI * 2)
        ctx.fillStyle = g
        ctx.fill()
      } else if (kind === 'cobalt') {
        const g = ctx.createRadialGradient(x - r * 0.28, y - r * 0.3, r * 0.06, x, y, outerR)
        g.addColorStop(0, '#7AA0FF')
        g.addColorStop(0.5, '#2748D2')
        g.addColorStop(1, blurPx > 0 ? 'rgba(18,36,126,0)' : '#12247E')
        ctx.beginPath()
        ctx.arc(x, y, outerR, 0, Math.PI * 2)
        ctx.fillStyle = g
        ctx.fill()
      } else if (kind === 'pearl') {
        const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.06, x, y, outerR)
        g.addColorStop(0, 'rgba(255,255,255,0.96)')
        g.addColorStop(0.62, 'rgba(234,230,248,0.62)')
        g.addColorStop(1, 'rgba(170,158,218,0)')
        ctx.beginPath()
        ctx.arc(x, y, outerR, 0, Math.PI * 2)
        ctx.fillStyle = g
        ctx.fill()
      } else {
        // Translucent purple/iris/blue crystal bubbles with zero-lag smooth falloff
        const g = ctx.createRadialGradient(x - r * 0.28, y - r * 0.3, r * 0.08, x, y, outerR)
        if (kind === 'frost-purple') {
          g.addColorStop(0, 'rgba(255,255,255,0.82)')
          g.addColorStop(0.48, 'rgba(218,200,255,0.46)')
          g.addColorStop(0.76, 'rgba(146,112,246,0.28)')
          g.addColorStop(1, 'rgba(92,60,204,0)')
        } else if (kind === 'iris') {
          g.addColorStop(0, 'rgba(255,255,255,0.85)')
          g.addColorStop(0.55, 'rgba(206,192,255,0.44)')
          g.addColorStop(1, blurPx > 0.8 ? 'rgba(104,80,226,0)' : 'rgba(104,80,226,0.34)')
        } else if (kind === 'frost-blue') {
          g.addColorStop(0, 'rgba(255,255,255,0.84)')
          g.addColorStop(0.56, 'rgba(196,218,252,0.42)')
          g.addColorStop(1, 'rgba(92,126,226,0)')
        } else {
          g.addColorStop(0, 'rgba(255,255,255,0.88)')
          g.addColorStop(0.6, 'rgba(232,224,255,0.42)')
          g.addColorStop(0.86, 'rgba(156,126,246,0.36)')
          g.addColorStop(1, blurPx > 1.2 ? 'rgba(72,48,176,0)' : 'rgba(72,48,176,0.40)')
        }
        ctx.beginPath()
        ctx.arc(x, y, outerR, 0, Math.PI * 2)
        ctx.fillStyle = g
        ctx.fill()

        if (speckleCount > 0 && blurPx < 2.5) {
          ctx.save()
          ctx.beginPath()
          ctx.arc(x, y, r * 0.9, 0, Math.PI * 2)
          ctx.clip()
          for (let j = 0; j < speckleCount; j++) {
            const a = j * 2.399 + t * 0.12 + phase
            const dist = Math.sqrt((j + 0.5) / speckleCount) * r * 0.72
            ctx.beginPath()
            ctx.arc(
              x + Math.cos(a) * dist,
              y + Math.sin(a) * dist,
              Math.max(1.2, r * 0.055),
              0,
              Math.PI * 2,
            )
            ctx.fillStyle =
              j % 3 === 0
                ? 'rgba(108, 62, 232, 0.70)'
                : j % 3 === 1
                  ? 'rgba(168, 86, 235, 0.58)'
                  : 'rgba(38, 68, 212, 0.62)'
            ctx.fill()
          }
          ctx.restore()
        }

        if (blurPx < 2.0) {
          ctx.lineWidth = Math.max(1, r * 0.032)
          ctx.strokeStyle = 'rgba(255,255,255,0.88)'
          ctx.stroke()

          ctx.beginPath()
          ctx.arc(x, y, r * 0.98, Math.PI * 0.05, Math.PI * 0.88)
          ctx.lineWidth = Math.max(0.9, r * 0.028)
          ctx.strokeStyle = 'rgba(84, 54, 184, 0.34)'
          ctx.stroke()
        }
      }

      if (blurPx < 2.2) {
        ctx.beginPath()
        ctx.arc(x, y, r * 0.74, Math.PI * 1.12, Math.PI * 1.44)
        ctx.strokeStyle = 'rgba(255,255,255,0.84)'
        ctx.lineWidth = Math.max(1.2, r * 0.075)
        ctx.lineCap = 'round'
        ctx.stroke()
      }

      ctx.restore()
    }

    const draw = (t: number) => {
      if (!w || !h) return
      ctx.clearRect(0, 0, w, h)

      const s = scrollRef.current
      const m = mouseRef.current
      m.x += (m.tx - m.x) * 0.06
      m.y += (m.ty - m.y) * 0.06

      // Balanced daylight sky-blue -> porcelain white -> warm ivory canvas
      const bg = ctx.createLinearGradient(0, 0, w, h * 0.35)
      bg.addColorStop(0, '#C2D6F4')
      bg.addColorStop(0.28, '#E6ECFA')
      bg.addColorStop(0.52, '#F7F6FA')
      bg.addColorStop(0.84, '#ECE6DF')
      bg.addColorStop(1, '#E4DDD2')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, w, h)

      // Atmospheric soft lavender ambient glows grounding both wings
      const leftGlow = ctx.createRadialGradient(w * 0.18, h * 0.56, 10, w * 0.18, h * 0.56, w * 0.32)
      leftGlow.addColorStop(0, 'rgba(154, 126, 250, 0.20)')
      leftGlow.addColorStop(1, 'rgba(154, 126, 250, 0)')
      ctx.fillStyle = leftGlow
      ctx.fillRect(0, 0, w, h)

      const rightGlow = ctx.createRadialGradient(w * 0.82, h * 0.44, 10, w * 0.82, h * 0.44, w * 0.34)
      rightGlow.addColorStop(0, 'rgba(168, 128, 246, 0.18)')
      rightGlow.addColorStop(1, 'rgba(168, 128, 246, 0)')
      ctx.fillStyle = rightGlow
      ctx.fillRect(0, 0, w, h)

      // Sweeping orbital silver arc hairlines
      ctx.save()
      ctx.beginPath()
      ctx.moveTo(w * 0.32, h * 1.05)
      ctx.quadraticCurveTo(w * 0.56, h * 0.25, w * 0.78, -h * 0.08)
      ctx.strokeStyle = 'rgba(255,255,255,0.88)'
      ctx.lineWidth = 2.0
      ctx.stroke()

      ctx.beginPath()
      ctx.moveTo(w * 0.71, h * 1.06)
      ctx.quadraticCurveTo(w * 0.86, h * 0.65, w * 1.06, h * 0.32)
      ctx.strokeStyle = 'rgba(255,255,255,0.72)'
      ctx.lineWidth = 1.5
      ctx.stroke()

      ctx.beginPath()
      ctx.moveTo(-w * 0.05, h * 0.30)
      ctx.quadraticCurveTo(w * 0.22, h * 0.45, w * 0.44, h * 0.62)
      ctx.strokeStyle = 'rgba(255,255,255,0.62)'
      ctx.lineWidth = 1.4
      ctx.stroke()
      ctx.restore()

      // Clean geometric molecular constellations on both wings
      clusters.forEach((group, gIdx) => {
        const pts = group.map((pt, pIdx) => ({
          x: pt.x * w + Math.sin(t * 0.42 + gIdx + pIdx) * 8 + m.x * 12,
          y: pt.y * h + Math.cos(t * 0.38 + gIdx + pIdx * 1.4) * 8 + m.y * 10,
        }))

        ctx.save()
        ctx.strokeStyle = 'rgba(116, 86, 214, 0.22)'
        ctx.lineWidth = 1.15
        for (let i = 0; i < pts.length; i++) {
          for (let j = i + 1; j < pts.length; j++) {
            if (Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y) < Math.min(w, h) * 0.34) {
              ctx.beginPath()
              ctx.moveTo(pts[i].x, pts[i].y)
              ctx.lineTo(pts[j].x, pts[j].y)
              ctx.stroke()
            }
          }
        }
        pts.forEach((pt, idx) => {
          ctx.beginPath()
          ctx.arc(pt.x, pt.y, idx % 2 === 0 ? 4.4 : 2.9, 0, Math.PI * 2)
          ctx.fillStyle = idx % 2 === 0 ? 'rgba(114, 78, 232, 0.68)' : 'rgba(255, 255, 255, 0.94)'
          ctx.fill()
          ctx.lineWidth = 1
          ctx.strokeStyle = 'rgba(128, 98, 232, 0.45)'
          ctx.stroke()
        })
        ctx.restore()
      })

      // Restrained drifting micro-dots
      ambientDots.forEach((d) => {
        const dx = d.x * w + Math.sin(t * d.spd + d.phase) * 14 + m.x * d.depth * 18
        const dy = d.y * h + Math.cos(t * d.spd * 0.8 + d.phase) * 14 + m.y * d.depth * 14
        ctx.beginPath()
        ctx.arc(dx, dy, d.r, 0, Math.PI * 2)
        ctx.fillStyle = `${d.hue}${d.alpha})`
        ctx.fill()
      })

      // Back/Mid floating optical bubbles
      const minDim = Math.min(w, h)
      bubbles.forEach((b) => {
        if (b.depth >= 0.72) return
        const bx = b.x * w + Math.sin(t * 0.4 + b.phase) * 12 + m.x * b.depth * 24 + (s - 0.5) * -40 * b.depth
        const by = b.y * h + Math.cos(t * 0.34 + b.phase) * 10 + m.y * b.depth * 20
        drawBubble(bx, by, b.r * minDim, b.kind, b.blur, b.speckles, t, b.phase)
      })

      // Razor-sharp central crystal optical sphere
      const cx = w * 0.5 + m.x * 10
      const cy = h * 0.5 + Math.sin(t * 0.55) * 6 + m.y * 8
      const scaleScroll = 0.88 + Math.sin(Math.max(0, Math.min(1, s)) * Math.PI) * 0.14
      const R = minDim * 0.35 * scaleScroll

      // Zero-cost soft shadow gradient instead of slow ctx.filter blur
      const shadowG = ctx.createRadialGradient(
        cx + R * 0.04,
        cy + R * 0.07,
        R * 0.65,
        cx + R * 0.04,
        cy + R * 0.07,
        R * 1.18,
      )
      shadowG.addColorStop(0, 'rgba(72, 54, 168, 0.16)')
      shadowG.addColorStop(1, 'rgba(72, 54, 168, 0)')
      ctx.beginPath()
      ctx.arc(cx + R * 0.04, cy + R * 0.07, R * 1.18, 0, Math.PI * 2)
      ctx.fillStyle = shadowG
      ctx.fill()

      const bodyGrad = ctx.createRadialGradient(cx - R * 0.28, cy - R * 0.28, R * 0.06, cx, cy, R)
      bodyGrad.addColorStop(0, 'rgba(255,255,255,0.94)')
      bodyGrad.addColorStop(0.58, 'rgba(244,242,255,0.70)')
      bodyGrad.addColorStop(0.86, 'rgba(182,168,248,0.48)')
      bodyGrad.addColorStop(1, 'rgba(54,36,136,0.52)')
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, Math.PI * 2)
      ctx.fillStyle = bodyGrad
      ctx.fill()

      // Suspended royal-violet, amethyst & cobalt flakes inside central sphere
      ctx.save()
      ctx.beginPath()
      ctx.arc(cx, cy, R * 0.96, 0, Math.PI * 2)
      ctx.clip()

      flakes.forEach((f) => {
        const a = f.ang + (prefersReduced ? 0 : t * f.spd + (s - 0.5) * 1.4)
        const wob = Math.sin(t * 0.8 + f.phase) * 0.04
        const rr = (f.rad + wob) * R
        const fx = cx + Math.cos(a) * rr
        const fy = cy + Math.sin(a) * rr

        ctx.save()
        ctx.translate(fx, fy)
        ctx.rotate(f.rot + a * 0.6)
        ctx.beginPath()
        ctx.ellipse(0, 0, f.rx * scaleScroll, f.ry * scaleScroll, 0, 0, Math.PI * 2)
        ctx.fillStyle = f.hue
        ctx.globalAlpha = 0.8 + Math.sin(t * 1.2 + f.phase) * 0.16
        ctx.fill()
        ctx.restore()
      })
      ctx.globalAlpha = 1
      ctx.restore()

      // Sharp deep-indigo optical meniscus rim + window specular highlights
      ctx.save()
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, Math.PI * 2)
      const rimGrad = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R)
      rimGrad.addColorStop(0, 'rgba(255,255,255,0.96)')
      rimGrad.addColorStop(0.28, 'rgba(48,32,118,0.58)')
      rimGrad.addColorStop(0.55, 'rgba(148,128,242,0.45)')
      rimGrad.addColorStop(0.8, 'rgba(32,20,92,0.72)')
      rimGrad.addColorStop(1, 'rgba(255,255,255,0.92)')
      ctx.strokeStyle = rimGrad
      ctx.lineWidth = 3.2
      ctx.stroke()

      ctx.beginPath()
      ctx.arc(cx, cy, R * 0.87, Math.PI * 1.12, Math.PI * 1.44)
      ctx.strokeStyle = 'rgba(255,255,255,0.92)'
      ctx.lineWidth = 5.5
      ctx.lineCap = 'round'
      ctx.stroke()

      ctx.beginPath()
      ctx.arc(cx, cy, R * 0.82, Math.PI * 1.48, Math.PI * 1.56)
      ctx.strokeStyle = 'rgba(255,255,255,0.88)'
      ctx.lineWidth = 4
      ctx.lineCap = 'round'
      ctx.stroke()
      ctx.restore()

      // Foreground soft lavender bokeh glass spheres
      bubbles.forEach((b) => {
        if (b.depth < 0.72) return
        const bx = b.x * w + Math.cos(t * 0.36 + b.phase) * 14 + m.x * b.depth * 32 + (s - 0.5) * -68 * b.depth
        const by = b.y * h + Math.sin(t * 0.3 + b.phase) * 12 + m.y * b.depth * 24
        drawBubble(bx, by, b.r * minDim, b.kind, b.blur, b.speckles, t, b.phase)
      })
    }

    let isVisible = true
    const visObs = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
      },
      { threshold: 0.01 },
    )
    visObs.observe(canvas)

    if (prefersReduced) {
      draw(0)
    } else {
      const loop = (now: number) => {
        if (isVisible) draw((now - startTime) * 0.001)
        rafId = requestAnimationFrame(loop)
      }
      rafId = requestAnimationFrame(loop)
    }

    return () => {
      visObs.disconnect()
      observer.disconnect()
      canvas.removeEventListener('pointermove', onPointerMove)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return <canvas ref={ref} className="h-full w-full block" />
}

export function BrandBannerSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const wordmarkScale = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0.9, 1.0, 1.08])
  const wordmarkOpacity = useTransform(scrollYProgress, [0.05, 0.42, 0.88], [0.76, 1, 0.86])

  // Sweeping foreground lavender lens-blur bokeh sphere gliding over AURELIA on scroll
  const fgLeftSphereX = useTransform(scrollYProgress, [0, 0.55, 1], ['-18%', '60%', '148%'])
  const fgLeftOpacity = useTransform(scrollYProgress, [0.1, 0.35, 0.62], [0.85, 0.58, 0])

  return (
    <section
      ref={ref}
      className="relative w-full bg-white py-14 md:py-22"
    >
      <div className="mx-auto max-w-[1440px] px-4 md:px-10">
        <div className="relative h-[400px] sm:h-[500px] md:h-[620px] w-full overflow-hidden rounded-[32px] md:rounded-[40px] bg-[#E8ECF7] shadow-[0_30px_76px_-40px_rgba(62,48,148,0.2)]">
          <div className="absolute inset-0 z-0">
            <OpticalMolecularBannerCanvas scrollProgress={scrollYProgress} />
          </div>

          {/* Whisper-Quiet Editorial Brand Framing Corners */}
          <div className="pointer-events-none absolute inset-x-6 top-6 md:inset-x-10 md:top-8 z-20 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.14em] text-[#3B3560]/75">
            <span>Aurelia Pavilion · San Francisco</span>
            <span className="hidden sm:inline">Precision Preventive Medicine</span>
          </div>

          {/* Giant Centered Crisp White Display Wordmark with subtle indigo legibility halo */}
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
            <motion.span
              style={{ scale: wordmarkScale, opacity: wordmarkOpacity }}
              className="font-display text-[clamp(3.8rem,12.4vw,10.4rem)] font-medium uppercase leading-none tracking-[0.045em] text-white drop-shadow-[0_10px_34px_rgba(44,32,126,0.24)] select-none"
            >
              AURELIA
            </motion.span>
          </div>

          {/* Subtle Bottom Editorial Anchor */}
          <div className="pointer-events-none absolute inset-x-0 bottom-6 md:bottom-8 z-20 flex justify-center">
            <span className="rounded-full border border-white/65 bg-white/45 backdrop-blur-md px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#3B3560]/85">
              Est. 2012 · Human Longevity Architecture
            </span>
          </div>

          {/* Sweeping foreground lavender lens-blur bokeh pass */}
          <motion.div
            style={{ x: fgLeftSphereX, opacity: fgLeftOpacity }}
            aria-hidden="true"
            className="pointer-events-none absolute left-[-10%] top-[8%] z-20 h-[340px] w-[340px] md:h-[480px] md:w-[480px] rounded-full border border-white/55 bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.58)_0%,rgba(196,178,252,0.34)_55%,transparent_100%)] backdrop-blur-[9px]"
          >
            <div className="absolute left-[28%] top-[36%] h-20 w-20 rounded-full bg-[#7A52F6]/34 blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
