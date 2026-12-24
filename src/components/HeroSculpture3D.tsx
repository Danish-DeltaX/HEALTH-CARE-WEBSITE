import { useEffect, useRef } from 'react'
import { MotionValue } from 'framer-motion'
import * as THREE from 'three'

interface HeroSculpture3DProps {
  scrollProgress: MotionValue<number>
  className?: string
}

/**
 * GPU-accelerated WebGL Three.js dissolving-ink particle Double Helix.
 * Renders ~28,000 custom GLSL shader particles forming two vivid twisted backbone rails,
 * crisp evenly-spaced ladder rungs, and wispy painterly liquid-ink plumes drifting off
 * the edges—colored with an exact top-to-bottom violet → magenta-orchid → rose → ice-blue
 * gradient on a pure white studio canvas. Supports continuous 3D rotation, cursor scatter,
 * drag-to-spin inertia, and scroll-linked rotation/unwind.
 */
export function HeroSculpture3D({ scrollProgress, className = '' }: HeroSculpture3DProps) {
  const mountRef = useRef<HTMLDivElement>(null)
  const interactionRef = useRef({
    mouseX: 0,
    mouseY: 0,
    targetMouseX: 0,
    targetMouseY: 0,
    isDragging: false,
    lastX: 0,
    dragYaw: 0,
    dragVel: 0,
    scroll: 0,
  })

  useEffect(() => {
    return scrollProgress.on('change', (v) => {
      interactionRef.current.scroll = v
    })
  }, [scrollProgress])

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const scene = new THREE.Scene()
    const initW = container.clientWidth || window.innerWidth
    const initH = container.clientHeight || window.innerHeight

    const camera = new THREE.PerspectiveCamera(40, initW / initH, 0.1, 100)
    camera.position.set(0, 0, 10.6)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    renderer.setSize(initW, initH)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    // Root diagonal group matching exact hero tilt from reference
    const rootGroup = new THREE.Group()
    rootGroup.position.set(initW < 768 ? 0.5 : 1.05, 0.15, 0)
    rootGroup.rotation.z = 0.23
    rootGroup.rotation.x = 0.08
    scene.add(rootGroup)

    const spinGroup = new THREE.Group()
    rootGroup.add(spinGroup)

    // Deterministic seeded PRNG for lush artistic particle dispersion
    let seed = 42197
    const rand = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }

    // Helix physical proportions (monumental, thicker & bolder!)
    const HELIX_HEIGHT = 12.6
    const HELIX_RADIUS = 1.88
    const HELIX_TURNS = 1.28 * Math.PI * 2
    const RUNG_COUNT = 22

    // Subtle translucent backbone tubes & rungs inside the particle cloud so geometry reads razor-sharp
    const strandPtsA: THREE.Vector3[] = []
    const strandPtsB: THREE.Vector3[] = []
    const curveSamples = 120
    for (let i = 0; i <= curveSamples; i++) {
      const u = i / curveSamples
      const y = (u - 0.5) * HELIX_HEIGHT
      const theta = u * HELIX_TURNS
      strandPtsA.push(new THREE.Vector3(Math.cos(theta) * HELIX_RADIUS, y, Math.sin(theta) * HELIX_RADIUS))
      strandPtsB.push(new THREE.Vector3(Math.cos(theta + Math.PI) * HELIX_RADIUS, y, Math.sin(theta + Math.PI) * HELIX_RADIUS))
    }
    const curveA = new THREE.CatmullRomCurve3(strandPtsA)
    const curveB = new THREE.CatmullRomCurve3(strandPtsB)

    const railGeoA = new THREE.TubeGeometry(curveA, 150, 0.175, 14, false)
    const railGeoB = new THREE.TubeGeometry(curveB, 150, 0.175, 14, false)

    // Vertical-gradient custom shader material for subtle translucent core glass skeleton
    const skeletonMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: /* glsl */ `
        varying float vNormY;
        varying float vFresnel;
        void main() {
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vec3 n = normalize(normalMatrix * normal);
          vec3 v = normalize(-mvPos.xyz);
          vFresnel = pow(1.0 - abs(dot(n, v)), 1.6);
          vNormY = clamp((position.y + 6.1) / 12.2, 0.0, 1.0);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vNormY;
        varying float vFresnel;
        void main() {
          vec3 cBottom = vec3(0.45, 0.62, 0.96);   // translucent ice-blue bottom
          vec3 cMidLow = vec3(0.76, 0.48, 0.72);   // dusty rose-orchid
          vec3 cMid    = vec3(0.72, 0.34, 0.78);   // amethyst magenta
          vec3 cTop    = vec3(0.50, 0.24, 0.94);   // vivid electric violet top

          vec3 col = mix(cBottom, cMidLow, smoothstep(0.0, 0.34, vNormY));
          col = mix(col, cMid, smoothstep(0.32, 0.64, vNormY));
          col = mix(col, cTop, smoothstep(0.60, 1.0, vNormY));

          float alpha = 0.34 + vFresnel * 0.42;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    })

    const railMeshA = new THREE.Mesh(railGeoA, skeletonMat)
    const railMeshB = new THREE.Mesh(railGeoB, skeletonMat)
    spinGroup.add(railMeshA, railMeshB)

    const rungGeo = new THREE.CylinderGeometry(0.078, 0.078, 1, 12)
    const upVec = new THREE.Vector3(0, 1, 0)
    const rungGeosToDispose: THREE.BufferGeometry[] = [railGeoA, railGeoB, rungGeo]

    for (let i = 1; i < RUNG_COUNT; i++) {
      const u = i / RUNG_COUNT
      const pA = curveA.getPointAt(u)
      const pB = curveB.getPointAt(u)
      const dir = new THREE.Vector3().subVectors(pB, pA)
      const len = dir.length()
      const m = new THREE.Mesh(rungGeo, skeletonMat)
      m.position.copy(pA).addScaledVector(dir, 0.5)
      m.scale.set(1, len, 1)
      m.quaternion.setFromUnitVectors(upVec, dir.normalize())
      spinGroup.add(m)
    }

    // Build 22,000 crisp stippled watercolor/ink particles (balanced GPU speed + bold thickness!)
    const PARTICLE_COUNT = 22000
    const positions = new Float32Array(PARTICLE_COUNT * 3)
    const dispersion = new Float32Array(PARTICLE_COUNT * 3)
    const aSize = new Float32Array(PARTICLE_COUNT)
    const aPhase = new Float32Array(PARTICLE_COUNT)
    const aKind = new Float32Array(PARTICLE_COUNT) // 0=rail core, 1=ink spray plume, 2=rung dot
    const aNormY = new Float32Array(PARTICLE_COUNT)
    const aSeed = new Float32Array(PARTICLE_COUNT)

    let idx = 0
    const pushParticle = (
      x: number,
      y: number,
      z: number,
      dx: number,
      dy: number,
      dz: number,
      size: number,
      kind: number,
      normY: number,
    ) => {
      if (idx >= PARTICLE_COUNT) return
      positions[idx * 3] = x
      positions[idx * 3 + 1] = y
      positions[idx * 3 + 2] = z
      dispersion[idx * 3] = dx
      dispersion[idx * 3 + 1] = dy
      dispersion[idx * 3 + 2] = dz
      aSize[idx] = size
      aPhase[idx] = rand() * Math.PI * 2
      aKind[idx] = kind
      aNormY[idx] = Math.max(0, Math.min(1, normY))
      aSeed[idx] = rand()
      idx += 1
    }

    // 1. Thick, dense vivid backbone rails (9,500 particles)
    const railCount = 9500
    for (let i = 0; i < railCount; i++) {
      const strand = i % 2 === 0 ? 0 : Math.PI
      const u = rand()
      const y = (u - 0.5) * HELIX_HEIGHT
      const theta = u * HELIX_TURNS + strand
      const cx = Math.cos(theta) * HELIX_RADIUS
      const cz = Math.sin(theta) * HELIX_RADIUS

      // Fuller, chunkier ribbon thickness with organic watercolor edge bleed
      const rad = Math.pow(rand(), 1.38) * 0.44
      const ang = rand() * Math.PI * 2
      const ox = Math.cos(ang) * rad
      const oy = (rand() - 0.5) * 0.26
      const oz = Math.sin(ang) * rad

      pushParticle(
        cx + ox,
        y + oy,
        cz + oz,
        ox * 2.0,
        oy * 1.3,
        oz * 2.0,
        2.6 + rand() * 5.0,
        0,
        u,
      )
    }

    // 2. Painterly dissolving watercolor ink plumes & bold flares off the helix edges (6,800 particles)
    const plumeCount = 6800
    for (let i = 0; i < plumeCount; i++) {
      const strand = rand() > 0.5 ? 0 : Math.PI
      const u = rand()
      const y = (u - 0.5) * HELIX_HEIGHT
      const theta = u * HELIX_TURNS + strand

      const flareWave =
        0.6 +
        1.08 * Math.exp(-Math.pow((u - 0.5) / 0.15, 2)) +
        0.75 * Math.exp(-Math.pow((u - 0.78) / 0.13, 2)) +
        0.6 * Math.exp(-Math.pow((u - 0.26) / 0.12, 2))

      const outAngle = theta + (rand() - 0.5) * 1.85
      const dist = Math.pow(rand(), 1.25) * 1.28 * flareWave

      const cx = Math.cos(theta) * HELIX_RADIUS
      const cz = Math.sin(theta) * HELIX_RADIUS
      const px = cx + Math.cos(outAngle) * dist
      const pz = cz + Math.sin(outAngle) * dist
      const py = y + (rand() - 0.5) * (0.5 + dist * 0.42)

      const dx = Math.cos(outAngle) * (0.28 + dist * 0.48)
      const dy = (rand() - 0.42) * 0.42
      const dz = Math.sin(outAngle) * (0.28 + dist * 0.48)

      pushParticle(px, py, pz, dx, dy, dz, 1.8 + rand() * 4.4, 1, u)
    }

    // 3. Thicker, crisper stippled ladder rungs (remaining ~9,000 particles)
    const remaining = PARTICLE_COUNT - idx
    const perRung = Math.floor(remaining / (RUNG_COUNT - 1))
    for (let r = 1; r < RUNG_COUNT; r++) {
      const u = r / RUNG_COUNT
      const pA = curveA.getPointAt(u)
      const pB = curveB.getPointAt(u)

      for (let j = 0; j < perRung; j++) {
        const rawT = rand()
        const t =
          rawT < 0.5
            ? Math.pow(rawT * 2, 0.88) * 0.5
            : 1 - Math.pow((1 - rawT) * 2, 0.88) * 0.5

        const lx = pA.x + (pB.x - pA.x) * t
        const ly = pA.y + (pB.y - pA.y) * t
        const lz = pA.z + (pB.z - pA.z) * t

        // Fuller, thicker rung band
        const spread = 0.13 + Math.pow(rand(), 1.9) * 0.34
        const ox = (rand() - 0.5) * spread
        const oy = (rand() - 0.5) * (spread * 0.85)
        const oz = (rand() - 0.5) * spread

        pushParticle(
          lx + ox,
          ly + oy,
          lz + oz,
          ox * 2.2,
          oy * 2.2,
          oz * 2.2,
          2.0 + rand() * 3.8,
          2,
          u,
        )
      }
    }

    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    pGeo.setAttribute('aDispersion', new THREE.BufferAttribute(dispersion, 3))
    pGeo.setAttribute('aSize', new THREE.BufferAttribute(aSize, 1))
    pGeo.setAttribute('aPhase', new THREE.BufferAttribute(aPhase, 1))
    pGeo.setAttribute('aKind', new THREE.BufferAttribute(aKind, 1))
    pGeo.setAttribute('aNormY', new THREE.BufferAttribute(aNormY, 1))
    pGeo.setAttribute('aSeed', new THREE.BufferAttribute(aSeed, 1))
    rungGeosToDispose.push(pGeo)

    const pMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
        uMouse: { value: new THREE.Vector2(0, 0) },
      },
      vertexShader: /* glsl */ `
        attribute vec3 aDispersion;
        attribute float aSize;
        attribute float aPhase;
        attribute float aKind;
        attribute float aNormY;
        attribute float aSeed;

        uniform float uTime;
        uniform float uPixelRatio;
        uniform vec2 uMouse;

        varying float vNormY;
        varying float vKind;
        varying float vAlpha;
        varying float vSeed;

        void main() {
          vec3 pos = position;

          // Gentle liquid ink suspension breathing & curl ripple
          float wave = sin(uTime * 0.9 + pos.y * 0.72 + aPhase) * 0.5 + 0.5;
          float driftStrength = aKind > 0.5 && aKind < 1.5 ? 0.36 : 0.065;
          pos += aDispersion * (sin(uTime * 0.58 + aPhase) * driftStrength);

          // Subtle organic helical liquid sway along Y
          pos.x += sin(uTime * 0.48 + pos.y * 0.45) * 0.06;
          pos.z += cos(uTime * 0.42 + pos.y * 0.4) * 0.06;

          vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);

          // Depth-aware soft atmospheric attenuation (front particles crisp, back softer)
          float depthFade = clamp((-mvPos.z - 5.5) / 10.5, 0.0, 1.0);
          vAlpha = mix(0.98, 0.42, depthFade);
          if (aKind > 0.5 && aKind < 1.5) {
            vAlpha *= (0.42 + wave * 0.36);
          } else if (aKind > 1.5) {
            vAlpha *= 0.84;
          }

          // Subtle mouse repulsion on ink particles in screen NDC space
          vec4 clipPos = projectionMatrix * mvPos;
          vec2 ndc = clipPos.xy / max(clipPos.w, 0.001);
          vec2 diff = ndc - uMouse;
          float dist = length(diff);
          float repel = smoothstep(0.32, 0.0, dist) * (aKind > 0.5 && aKind < 1.5 ? 0.34 : 0.08);
          pos.xy += normalize(diff + vec2(0.0001)) * repel;

          mvPos = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPos;

          float perspectiveScale = 26.5 / max(-mvPos.z, 1.5);
          gl_PointSize = clamp(aSize * perspectiveScale * uPixelRatio * 0.52, 1.6, 28.0);

          vNormY = aNormY;
          vKind = aKind;
          vSeed = aSeed;
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vNormY;
        varying float vKind;
        varying float vAlpha;
        varying float vSeed;

        void main() {
          vec2 uv = gl_PointCoord - vec2(0.5);
          float d = length(uv);
          if (d > 0.5) discard;

          // Soft watercolor stipple falloff with sharper crisp ink center for rail particles
          float softness = vKind < 0.5 ? smoothstep(0.5, 0.14, d) : smoothstep(0.5, 0.04, d);

          // Exact vertical ink gradient from screenshot:
          // electric violet (top) -> royal amethyst -> warm magenta-orchid -> dusty rose -> ice-blue (bottom)
          vec3 cIceBlue  = vec3(0.40, 0.60, 0.96);
          vec3 cDustRose = vec3(0.84, 0.53, 0.70);
          vec3 cMagenta  = vec3(0.76, 0.30, 0.74);
          vec3 cViolet   = vec3(0.53, 0.22, 0.96);
          vec3 cDeepInk  = vec3(0.39, 0.17, 0.88);

          vec3 col = mix(cIceBlue, cDustRose, smoothstep(0.02, 0.30, vNormY));
          col = mix(col, cMagenta, smoothstep(0.28, 0.58, vNormY));
          col = mix(col, cViolet, smoothstep(0.56, 0.85, vNormY));
          col = mix(col, cDeepInk, smoothstep(0.84, 1.0, vNormY));

          // Micro color variation so it reads like real mineral ink pigment rather than flat hex
          col += (vSeed - 0.5) * vec3(0.11, -0.05, 0.12);
          col = clamp(col, 0.0, 1.0);

          // Lighter pastel tint on outer dissolving ink mist
          if (vKind > 0.5 && vKind < 1.5) {
            col = mix(col, vec3(0.88, 0.76, 0.96), 0.24);
          }

          // Top & bottom subtle soft fade so DNA exits gracefully off-canvas
          float edgeFade = smoothstep(0.0, 0.04, vNormY) * smoothstep(1.0, 0.96, vNormY);
          float alpha = softness * vAlpha * edgeFade;
          if (alpha < 0.02) discard;

          gl_FragColor = vec4(col, alpha);
        }
      `,
    })

    const points = new THREE.Points(pGeo, pMat)
    spinGroup.add(points)

    // Pointer interaction (cursor scatter + drag-to-spin inertia)
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5
      const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5
      interactionRef.current.targetMouseX = Math.max(-0.55, Math.min(0.55, nx))
      interactionRef.current.targetMouseY = Math.max(-0.55, Math.min(0.55, ny))

      // NDC coordinates for GLSL particle scatter
      pMat.uniforms.uMouse.value.set(nx * 2, -ny * 2)

      if (interactionRef.current.isDragging) {
        const dx = e.clientX - interactionRef.current.lastX
        interactionRef.current.lastX = e.clientX
        interactionRef.current.dragYaw += dx * 0.009
        interactionRef.current.dragVel = dx * 0.009
      }
    }

    const onPointerDown = (e: PointerEvent) => {
      interactionRef.current.isDragging = true
      interactionRef.current.lastX = e.clientX
      interactionRef.current.dragVel = 0
    }

    const onPointerUp = () => {
      interactionRef.current.isDragging = false
    }

    const onPointerLeave = () => {
      pMat.uniforms.uMouse.value.set(10, 10)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    renderer.domElement.addEventListener('pointerdown', onPointerDown)
    renderer.domElement.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('pointerup', onPointerUp)

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth
      const h = container.clientHeight || window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      const pr = Math.min(window.devicePixelRatio || 1, 2)
      renderer.setPixelRatio(pr)
      pMat.uniforms.uPixelRatio.value = pr
      rootGroup.position.x = w < 768 ? 0.55 : w < 1100 ? 0.9 : 1.15
    }
    const resizeObs = new ResizeObserver(onResize)
    resizeObs.observe(container)

    const startTime = performance.now()
    let rafId = 0

    let isVisible = true
    const visObs = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
      },
      { threshold: 0.01 },
    )
    visObs.observe(container)

    const animate = () => {
      if (!prefersReduced) {
        rafId = requestAnimationFrame(animate)
      }
      if (!isVisible) return

      const t = (performance.now() - startTime) * 0.001
      const s = interactionRef.current

      s.mouseX += (s.targetMouseX - s.mouseX) * 0.06
      s.mouseY += (s.targetMouseY - s.mouseY) * 0.06
      if (!s.isDragging) {
        s.dragYaw += s.dragVel
        s.dragVel *= 0.94
      }

      const scrollV = s.scroll
      pMat.uniforms.uTime.value = prefersReduced ? 0.4 : t
      skeletonMat.uniforms.uTime.value = prefersReduced ? 0.4 : t

      // Continuous graceful axial rotation + drag inertia + scroll spin
      spinGroup.rotation.y =
        (prefersReduced ? 0.42 : t * 0.34) +
        s.dragYaw +
        scrollV * Math.PI * 1.45 +
        s.mouseX * 0.48

      rootGroup.rotation.x = 0.08 + s.mouseY * 0.16 + scrollV * 0.14
      rootGroup.rotation.z = 0.23 + s.mouseX * 0.06 - scrollV * 0.08
      rootGroup.position.y = 0.15 + (prefersReduced ? 0 : Math.sin(t * 0.72) * 0.12) - scrollV * 1.1
      camera.position.z = 10.6 - scrollV * 1.5

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      visObs.disconnect()
      resizeObs.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      renderer.domElement.removeEventListener('pointerdown', onPointerDown)
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('pointerup', onPointerUp)
      rungGeosToDispose.forEach((g) => g.dispose())
      skeletonMat.dispose()
      pMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D dissolving ink particle DNA double helix"
      className={`h-full w-full cursor-grab active:cursor-grabbing touch-none ${className}`}
    />
  )
}
