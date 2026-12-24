import { useEffect, useRef } from 'react'
import { MotionValue } from 'framer-motion'
import * as THREE from 'three'

interface CellularSculpture3DProps {
  scrollProgress: MotionValue<number>
  isPlaying: boolean
  className?: string
}

/**
 * High-craft real-time Three.js WebGL 3D biconcave red blood cells (erythrocytes)
 * flowing diagonally in calm 3D space with custom GLSL subsurface-scattering
 * ruby-rose-orchid membrane shading + 2,600 drifting plasma & platelet micro-particles.
 * Leaves the right card untouched (particle torus knot) for two completely distinct artworks.
 */
export function CellularSculpture3D({
  scrollProgress,
  isPlaying,
  className = '',
}: CellularSculpture3DProps) {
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
    scroll: 0,
    playing: isPlaying,
  })

  useEffect(() => {
    stateRef.current.playing = isPlaying
  }, [isPlaying])

  useEffect(() => {
    return scrollProgress.on('change', (v) => {
      stateRef.current.scroll = v
    })
  }, [scrollProgress])

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const scene = new THREE.Scene()
    const initW = container.clientWidth || 520
    const initH = container.clientHeight || 640

    const camera = new THREE.PerspectiveCamera(35, initW / initH, 0.1, 100)
    camera.position.set(0, 0, 6.2)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(initW, initH)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    const rootGroup = new THREE.Group()
    scene.add(rootGroup)

    // Deterministic seeded PRNG
    let seed = 20481
    const rand = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }

    // 1. Mathematically authentic Evans-Fung biconcave red blood cell profile via LatheGeometry
    const profilePts: THREE.Vector2[] = []
    const steps = 40
    const R = 0.56
    for (let i = 0; i <= steps; i++) {
      // theta goes from -PI/2 (bottom center dimple) -> 0 (outer rim) -> +PI/2 (top center dimple)
      const theta = -Math.PI * 0.5 + (i / steps) * Math.PI
      const rNorm = Math.cos(theta)
      const r = Math.max(0.0005, R * rNorm)
      const r2 = rNorm * rNorm
      const r4 = r2 * r2
      // Classic biomedical biconcave thickness formula: thinner sunken dimple, plump rounded rim
      const halfThick =
        R *
        0.5 *
        Math.sqrt(Math.max(0.0, 1.0 - r2)) *
        (0.22 + 1.12 * r2 - 0.56 * r4)
      const y = theta < 0 ? -halfThick : halfThick
      profilePts.push(new THREE.Vector2(r, y))
    }
    const rbcGeo = new THREE.LatheGeometry(profilePts, 48)
    rbcGeo.computeVertexNormals()

    // 2. Custom GLSL Subsurface-Scattering Translucent Blood Cell Shader
    // Harmonized with Aurelia's crimson-rose-magenta-violet pigment universe (no harsh neon!)
    const rbcMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: /* glsl */ `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        varying vec3 vLocalPos;
        varying float vDepth;
        void main() {
          vLocalPos = position;
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPos.xyz;
          vDepth = clamp((-mvPos.z - 3.6) / 6.2, 0.0, 1.0);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        varying vec3 vLocalPos;
        varying float vDepth;

        void main() {
          vec3 N = normalize(vNormal);
          vec3 V = normalize(vViewPos);

          vec3 keyDir  = normalize(vec3(0.68, 0.76, 0.72));
          vec3 backDir = normalize(vec3(-0.6, -0.45, -0.6));

          float diff = max(dot(N, keyDir), 0.0);
          float ndv = max(dot(N, V), 0.0);
          float fresnel = pow(1.0 - ndv, 2.2);

          // Glossy wet-cell-membrane studio highlight
          vec3 H = normalize(keyDir + V);
          float spec = pow(max(dot(N, H), 0.0), 46.0);

          // Subsurface glow (thinner center dimple transmits luminous ruby-rose light!)
          float radial = clamp(length(vLocalPos.xz) / 0.56, 0.0, 1.0);
          float thinCenter = 1.0 - smoothstep(0.1, 0.78, radial);
          float sssBack = pow(max(dot(V, -backDir), 0.0), 2.0) * 0.4 + thinCenter * 0.38;

          // Luxury hematology palette tied smoothly into Aurelia's DNA violet/rose family
          vec3 deepBurgundy = vec3(0.28, 0.05, 0.16);
          vec3 rubyCore     = vec3(0.72, 0.10, 0.28);
          vec3 roseTransmit = vec3(0.95, 0.34, 0.52);
          vec3 orchidRim    = vec3(0.72, 0.36, 0.88);
          vec3 fogTint      = vec3(0.89, 0.88, 0.93);

          vec3 col = mix(deepBurgundy, rubyCore, diff * 0.72 + 0.28);
          col = mix(col, roseTransmit, sssBack * 0.65);
          col = mix(col, orchidRim, fresnel * 0.52);
          col += vec3(1.0, 0.95, 0.98) * spec * 0.88;

          // Soft atmospheric distance haze so background cells sit gracefully behind foreground cells
          col = mix(col, fogTint, vDepth * 0.45);

          gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
        }
      `,
    })

    // 3. Create 22 thoughtfully composed floating/tumbling biconcave blood cells
    const cellSpecs = Array.from({ length: 22 }, (_, i) => {
      // Cluster artfully across a graceful diagonal current from lower-left to upper-right
      const isHero = i < 5
      const u = i / 21
      const baseX = (u - 0.5) * 2.85 + (rand() - 0.5) * 1.65
      const baseY = (u - 0.5) * 4.4 + (rand() - 0.5) * 1.35
      const baseZ = isHero ? 0.55 + rand() * 0.95 : -2.1 + rand() * 2.5
      const scale = isHero ? 0.92 + rand() * 0.34 : 0.42 + rand() * 0.46

      const mesh = new THREE.Mesh(rbcGeo, rbcMat)
      mesh.scale.setScalar(scale)
      mesh.position.set(baseX, baseY, baseZ)
      mesh.rotation.set(rand() * Math.PI, rand() * Math.PI, rand() * Math.PI)
      rootGroup.add(mesh)

      return {
        mesh,
        baseX,
        baseY,
        baseZ,
        rx: (rand() - 0.5) * 0.55,
        ry: (rand() - 0.5) * 0.65,
        rz: (rand() - 0.5) * 0.42,
        phase: rand() * Math.PI * 2,
        speed: 0.25 + rand() * 0.32,
      }
    })

    // 4. 2,600 serene translucent serum, platelet & violet-rose ink micro-particles
    const PCOUNT = 2600
    const pPos = new Float32Array(PCOUNT * 3)
    const pSize = new Float32Array(PCOUNT)
    const pSeed = new Float32Array(PCOUNT)

    for (let i = 0; i < PCOUNT; i++) {
      pPos[i * 3] = (rand() - 0.5) * 5.6
      pPos[i * 3 + 1] = (rand() - 0.5) * 6.8
      pPos[i * 3 + 2] = (rand() - 0.5) * 5.2
      pSize[i] = 1.4 + rand() * 3.8
      pSeed[i] = rand()
    }

    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3))
    pGeo.setAttribute('aSize', new THREE.BufferAttribute(pSize, 1))
    pGeo.setAttribute('aSeed', new THREE.BufferAttribute(pSeed, 1))

    const pMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      },
      vertexShader: /* glsl */ `
        attribute float aSize;
        attribute float aSeed;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vSeed;
        varying float vAlpha;

        void main() {
          vec3 p = position;
          // Calm upward laminar plasma flow wrapping cleanly inside the card
          float flow = mod(p.y + 3.4 + uTime * (0.28 + aSeed * 0.32), 6.8) - 3.4;
          p.y = flow;
          p.x += sin(uTime * 0.7 + aSeed * 12.0) * 0.14;

          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(aSize * (15.0 / max(-mv.z, 1.4)) * uPixelRatio * 0.52, 1.2, 13.0);

          vSeed = aSeed;
          vAlpha = 0.25 + 0.5 * smoothstep(-9.0, -4.0, mv.z);
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vSeed;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float soft = smoothstep(0.5, 0.1, d);
          vec3 cRose   = vec3(0.88, 0.32, 0.50);
          vec3 cViolet = vec3(0.56, 0.32, 0.90);
          vec3 cPearl  = vec3(0.95, 0.96, 1.00);
          vec3 col = vSeed < 0.42 ? cRose : (vSeed < 0.72 ? cViolet : cPearl);
          gl_FragColor = vec4(col, soft * vAlpha);
        }
      `,
    })

    const serumPoints = new THREE.Points(pGeo, pMat)
    rootGroup.add(serumPoints)

    // Pointer interactivity (hover tilt + drag-to-orbit 360°)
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
        stateRef.current.dragYaw += dx * 0.011
        stateRef.current.dragPitch = Math.max(-0.7, Math.min(0.7, stateRef.current.dragPitch + dy * 0.009))
        stateRef.current.velYaw = dx * 0.011
        stateRef.current.velPitch = dy * 0.009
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
      const w = container.clientWidth || 520
      const h = container.clientHeight || 640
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

    const animate = () => {
      const t = (performance.now() - startTime) * 0.001
      const s = stateRef.current

      s.mouseX += (s.targetMouseX - s.mouseX) * 0.06
      s.mouseY += (s.targetMouseY - s.mouseY) * 0.06

      if (!s.isDragging) {
        s.dragYaw += s.velYaw
        s.dragPitch = Math.max(-0.7, Math.min(0.7, s.dragPitch + s.velPitch))
        s.velYaw *= 0.94
        s.velPitch *= 0.94
      }

      const speedMul = s.playing ? 2.2 : 1.0
      pMat.uniforms.uTime.value = prefersReduced ? 0.4 : t * speedMul
      rbcMat.uniforms.uTime.value = prefersReduced ? 0.4 : t * speedMul

      // Calm organic tumbling and gentle rising drift of each biconcave blood cell
      if (!prefersReduced) {
        cellSpecs.forEach((c) => {
          const driftY = ((c.baseY + 3.1 + t * c.speed * 0.42 * speedMul) % 6.2) - 3.1
          c.mesh.position.y = driftY
          c.mesh.position.x = c.baseX + Math.sin(t * 0.55 + c.phase) * 0.16
          c.mesh.rotation.x += c.rx * 0.012 * speedMul
          c.mesh.rotation.y += c.ry * 0.012 * speedMul
          c.mesh.rotation.z += c.rz * 0.012 * speedMul
        })
      }

      rootGroup.rotation.y = s.dragYaw + s.mouseX * 0.5 + s.scroll * 0.85
      rootGroup.rotation.x = s.dragPitch + s.mouseY * 0.28

      renderer.render(scene, camera)
      if (!prefersReduced) {
        rafId = requestAnimationFrame(animate)
      }
    }

    animate()

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      resizeObs.disconnect()
      renderer.domElement.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      rbcGeo.dispose()
      rbcMat.dispose()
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
      aria-label="Interactive 3D biconcave red blood cells flowing in plasma"
      className={`h-full w-full cursor-grab active:cursor-grabbing touch-none ${className}`}
    />
  )
}
