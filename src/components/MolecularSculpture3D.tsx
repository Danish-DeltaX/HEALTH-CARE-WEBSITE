import { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface MolecularSculpture3DProps {
  className?: string
}

/**
 * Completely distinct 3D WebGL sculpture for the right card:
 * A gleaming sculpted GLSL toroidal particle wave (8,200 electric violet, cobalt &
 * silver mineral-ink micro-dots) weaving around a sharp translucent obsidian-indigo
 * optical crystal lens—echoing the Hero DNA's high-contrast painterly craftsmanship.
 */
export function MolecularSculpture3D({ className = '' }: MolecularSculpture3DProps) {
  const mountRef = useRef<HTMLDivElement>(null)
  const stateRef = useRef({
    mouseX: 0,
    mouseY: 0,
    targetMouseX: 0,
    targetMouseY: 0,
    isDragging: false,
    lastX: 0,
    lastY: 0,
    dragYaw: 0,
    dragPitch: 0,
    velYaw: 0,
    velPitch: 0,
  })

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const scene = new THREE.Scene()
    const initW = container.clientWidth || 360
    const initH = container.clientHeight || 360

    const camera = new THREE.PerspectiveCamera(36, initW / initH, 0.1, 100)
    camera.position.set(0, 0.1, 5.2)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    renderer.setSize(initW, initH)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    const rootGroup = new THREE.Group()
    rootGroup.position.set(0.18, 0.28, 0)
    rootGroup.rotation.x = 0.55
    rootGroup.rotation.z = -0.32
    scene.add(rootGroup)

    // 1. Central sharp faceted GLSL optical lens core (deep indigo-amethyst contrast)
    const coreGeo = new THREE.OctahedronGeometry(0.56, 2)
    const coreMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: /* glsl */ `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mv.xyz;
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vec3 N = normalize(vNormal);
          vec3 V = normalize(vViewPos);
          vec3 L = normalize(vec3(0.7, 0.85, 0.65));
          float diff = max(dot(N, L), 0.0);
          float fres = pow(1.0 - max(dot(N, V), 0.0), 2.2);
          float spec = pow(max(dot(N, normalize(L + V)), 0.0), 48.0);

          vec3 darkCore = vec3(0.16, 0.14, 0.36);
          vec3 midViol  = vec3(0.46, 0.32, 0.92);
          vec3 brightEdge = vec3(0.84, 0.88, 1.00);

          vec3 col = mix(darkCore, midViol, diff * 0.85 + 0.15);
          col = mix(col, brightEdge, fres * 0.72);
          col += vec3(1.0) * spec * 1.1;
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    })
    const coreMesh = new THREE.Mesh(coreGeo, coreMat)
    rootGroup.add(coreMesh)

    // 2. Sculpted twisted Torus-Knot particle cloud (8,200 crisp ink particles!)
    let seed = 55391
    const rand = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }

    const COUNT = 8200
    const pos = new Float32Array(COUNT * 3)
    const size = new Float32Array(COUNT)
    const tAttr = new Float32Array(COUNT)
    const sAttr = new Float32Array(COUNT)

    for (let i = 0; i < COUNT; i++) {
      const u = (i / COUNT) * Math.PI * 2
      const p = 2
      const q = 3
      const rKnot = 1.02 + 0.38 * Math.cos(q * u)
      const cx = rKnot * Math.cos(p * u)
      const cy = rKnot * Math.sin(p * u)
      const cz = 0.42 * Math.sin(q * u)

      // Painterly wispy ink thickness around knot curve
      const spread = Math.pow(rand(), 1.65) * 0.36
      const a1 = rand() * Math.PI * 2
      const a2 = (rand() - 0.5) * Math.PI

      pos[i * 3] = cx + Math.cos(a1) * Math.cos(a2) * spread
      pos[i * 3 + 1] = cy + Math.sin(a2) * spread
      pos[i * 3 + 2] = cz + Math.sin(a1) * Math.cos(a2) * spread
      size[i] = 1.6 + rand() * 4.2
      tAttr[i] = u / (Math.PI * 2)
      sAttr[i] = rand()
    }

    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    pGeo.setAttribute('aSize', new THREE.BufferAttribute(size, 1))
    pGeo.setAttribute('aU', new THREE.BufferAttribute(tAttr, 1))
    pGeo.setAttribute('aSeed', new THREE.BufferAttribute(sAttr, 1))

    const pMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      },
      vertexShader: /* glsl */ `
        attribute float aSize;
        attribute float aU;
        attribute float aSeed;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vU;
        varying float vSeed;
        varying float vAlpha;

        void main() {
          vec3 p = position;
          float ripple = sin(uTime * 1.4 + aU * 18.8 + aSeed * 6.0) * 0.04;
          p += normalize(p + vec3(0.001)) * ripple;

          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(aSize * (13.0 / max(-mv.z, 1.4)) * uPixelRatio * 0.56, 1.5, 16.0);

          vU = aU;
          vSeed = aSeed;
          vAlpha = 0.42 + 0.54 * smoothstep(-7.0, -3.4, mv.z);
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vU;
        varying float vSeed;
        varying float vAlpha;

        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float soft = smoothstep(0.5, 0.1, d);

          vec3 cViolet = vec3(0.46, 0.24, 0.92);
          vec3 cOrchid = vec3(0.74, 0.30, 0.76);
          vec3 cCobalt = vec3(0.30, 0.52, 0.92);
          vec3 cSlate  = vec3(0.28, 0.32, 0.44);

          vec3 col = mix(cViolet, cCobalt, 0.5 + 0.5 * sin(vU * 6.283));
          if (vSeed > 0.65) col = mix(col, cOrchid, 0.65);
          if (vSeed < 0.18) col = cSlate;

          gl_FragColor = vec4(col, soft * vAlpha);
        }
      `,
    })

    const knotPoints = new THREE.Points(pGeo, pMat)
    rootGroup.add(knotPoints)

    // Pointer tilt & drag-to-orbit
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5
      const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5
      stateRef.current.targetMouseX = Math.max(-0.55, Math.min(0.55, nx))
      stateRef.current.targetMouseY = Math.max(-0.55, Math.min(0.55, ny))

      if (stateRef.current.isDragging) {
        const dx = e.clientX - stateRef.current.lastX
        const dy = e.clientY - stateRef.current.lastY
        stateRef.current.lastX = e.clientX
        stateRef.current.lastY = e.clientY
        stateRef.current.dragYaw += dx * 0.012
        stateRef.current.dragPitch = Math.max(-0.8, Math.min(0.8, stateRef.current.dragPitch + dy * 0.01))
        stateRef.current.velYaw = dx * 0.012
        stateRef.current.velPitch = dy * 0.01
      }
    }

    const onPointerDown = (e: PointerEvent) => {
      stateRef.current.isDragging = true
      stateRef.current.lastX = e.clientX
      stateRef.current.lastY = e.clientY
      stateRef.current.velYaw = 0
      stateRef.current.velPitch = 0
    }

    const onPointerUp = () => {
      stateRef.current.isDragging = false
    }

    renderer.domElement.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerup', onPointerUp)

    const onResize = () => {
      const w = container.clientWidth || 360
      const h = container.clientHeight || 360
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      const pr = Math.min(window.devicePixelRatio || 1, 2)
      renderer.setPixelRatio(pr)
      pMat.uniforms.uPixelRatio.value = pr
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
      const s = stateRef.current

      s.mouseX += (s.targetMouseX - s.mouseX) * 0.06
      s.mouseY += (s.targetMouseY - s.mouseY) * 0.06

      if (!s.isDragging) {
        s.dragYaw += s.velYaw
        s.dragPitch = Math.max(-0.8, Math.min(0.8, s.dragPitch + s.velPitch))
        s.velYaw *= 0.94
        s.velPitch *= 0.94
      }

      pMat.uniforms.uTime.value = prefersReduced ? 0.5 : t
      coreMat.uniforms.uTime.value = prefersReduced ? 0.5 : t

      if (!prefersReduced) {
        knotPoints.rotation.z = t * 0.22
        coreMesh.rotation.y = -t * 0.42
        coreMesh.rotation.x = t * 0.28
      }

      rootGroup.rotation.y = s.dragYaw + s.mouseX * 0.55
      rootGroup.rotation.x = 0.55 + s.dragPitch + s.mouseY * 0.3

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      visObs.disconnect()
      resizeObs.disconnect()
      renderer.domElement.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      coreGeo.dispose()
      coreMat.dispose()
      pGeo.dispose()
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
      aria-label="Interactive 3D particle torus knot and optical crystal core"
      className={`h-full w-full cursor-grab active:cursor-grabbing touch-none ${className}`}
    />
  )
}
