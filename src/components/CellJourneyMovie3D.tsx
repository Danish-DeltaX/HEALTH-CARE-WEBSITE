import { useEffect, useRef } from 'react'
import { MotionValue } from 'framer-motion'
import * as THREE from 'three'

interface CellJourneyMovie3DProps {
  scrollProgress: MotionValue<number>
  isPlaying: boolean
  manualStage?: number | null
  onStageChange?: (stage: number) => void
  className?: string
}

/**
 * 4-Act Scroll-Driven Microscopic 3D Movie inside the Capabilities Left Card:
 *  Act 1 (0.00–0.28): Biconcave Red Blood Cells — Camera dives into the hero erythrocyte
 *  Act 2 (0.28–0.62): Inside the Cell — Glowing GLSL Particle DNA Double Helix
 *  Act 3 (0.62–0.86): Molecular Core — Diagnostic Biomarker Lattice & Telemetry Rings
 *  Act 4 (0.86–1.00): Clarity — Balanced Pearl-Blue Restorative Horizon
 *
 * Also supports hands-free auto-playback via the card's Play button, direct chapter jumps,
 * and 360° drag-to-orbit at any moment.
 */
export function CellJourneyMovie3D({
  scrollProgress,
  isPlaying,
  manualStage = null,
  onStageChange,
  className = '',
}: CellJourneyMovie3DProps) {
  const mountRef = useRef<HTMLDivElement>(null)
  const stateRef = useRef({
    targetProgress: 0,
    currentProgress: 0,
    isPlaying,
    autoTime: 0,
    manualProgress: null as number | null,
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
    lastStage: -1,
    onStageChange,
  })

  useEffect(() => {
    stateRef.current.isPlaying = isPlaying
    if (isPlaying) {
      stateRef.current.manualProgress = null
      stateRef.current.autoTime = stateRef.current.currentProgress * 16
    }
  }, [isPlaying])

  useEffect(() => {
    stateRef.current.onStageChange = onStageChange
  }, [onStageChange])

  useEffect(() => {
    if (manualStage !== null) {
      const targets = [0.06, 0.44, 0.74, 0.94]
      stateRef.current.manualProgress = targets[manualStage] ?? 0.06
    } else {
      stateRef.current.manualProgress = null
    }
  }, [manualStage])

  useEffect(() => {
    return scrollProgress.on('change', (v) => {
      stateRef.current.targetProgress = Math.max(0, Math.min(1, v))
      // Scrolling clears manual jump so movie follows scroll naturally
      if (!stateRef.current.isPlaying) {
        stateRef.current.manualProgress = null
      }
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

    const camera = new THREE.PerspectiveCamera(40, initW / initH, 0.05, 100)
    camera.position.set(0, 0, 6.2)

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
    scene.add(rootGroup)

    // Seeded PRNG for deterministic luxury composition
    let seed = 64219
    const rand = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }

    const smoothstep = (e0: number, e1: number, x: number) => {
      const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)))
      return t * t * (3 - 2 * t)
    }

    // ---------------------------------------------------------
    // ACT 1: BICONCAVE RED BLOOD CELLS (Evans-Fung LatheGeometry)
    // ---------------------------------------------------------
    const act1Group = new THREE.Group()
    rootGroup.add(act1Group)

    const profilePts: THREE.Vector2[] = []
    const steps = 38
    const R = 0.62
    for (let i = 0; i <= steps; i++) {
      const theta = -Math.PI * 0.5 + (i / steps) * Math.PI
      const rNorm = Math.cos(theta)
      const r = Math.max(0.0005, R * rNorm)
      const r2 = rNorm * rNorm
      const r4 = r2 * r2
      const halfThick = R * 0.5 * Math.sqrt(Math.max(0, 1 - r2)) * (0.22 + 1.12 * r2 - 0.56 * r4)
      profilePts.push(new THREE.Vector2(r, theta < 0 ? -halfThick : halfThick))
    }
    const rbcGeo = new THREE.LatheGeometry(profilePts, 48)
    rbcGeo.computeVertexNormals()

    const rbcMat = new THREE.ShaderMaterial({
      transparent: true,
      uniforms: {
        uOpacity: { value: 1 },
      },
      vertexShader: /* glsl */ `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        varying vec3 vLocalPos;
        void main() {
          vLocalPos = position;
          vNormal = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mv.xyz;
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uOpacity;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        varying vec3 vLocalPos;
        void main() {
          vec3 N = normalize(vNormal);
          vec3 V = normalize(vViewPos);
          vec3 L = normalize(vec3(0.65, 0.78, 0.72));
          float diff = max(dot(N, L), 0.0);
          float fres = pow(1.0 - max(dot(N, V), 0.0), 2.2);
          float spec = pow(max(dot(N, normalize(L + V)), 0.0), 46.0);
          float radial = clamp(length(vLocalPos.xz) / 0.62, 0.0, 1.0);
          float sss = (1.0 - smoothstep(0.1, 0.8, radial)) * 0.45;

          vec3 deepBurg = vec3(0.32, 0.14, 0.44);
          vec3 ruby     = vec3(0.66, 0.18, 0.48);
          vec3 roseGlow = vec3(0.90, 0.42, 0.68);
          vec3 orchid   = vec3(0.60, 0.46, 0.96);

          vec3 col = mix(deepBurg, ruby, diff * 0.75 + 0.25);
          col = mix(col, roseGlow, sss * 0.72);
          col = mix(col, orchid, fres * 0.52);
          col += vec3(1.0, 0.96, 0.98) * spec * 0.85;
          gl_FragColor = vec4(col, uOpacity);
        }
      `,
    })

    // Central hero blood cell positioned right on camera axis so we literally FLY INTO IT!
    const heroCell = new THREE.Mesh(rbcGeo, rbcMat)
    heroCell.position.set(0, 0.12, 1.35)
    heroCell.rotation.set(1.08, 0.2, 0.15)
    heroCell.scale.setScalar(1.32)
    act1Group.add(heroCell)

    const outerCells = Array.from({ length: 16 }, (_, i) => {
      const ang = (i / 16) * Math.PI * 2
      const rad = 1.65 + (i % 3) * 0.65
      const m = new THREE.Mesh(rbcGeo, rbcMat)
      const bx = Math.cos(ang) * rad
      const by = (rand() - 0.5) * 4.4
      const bz = -1.8 + rand() * 3.2
      m.position.set(bx, by, bz)
      m.rotation.set(rand() * 3, rand() * 3, rand() * 3)
      m.scale.setScalar(0.5 + rand() * 0.52)
      act1Group.add(m)
      return { mesh: m, bx, by, bz, phase: rand() * 6, spd: 0.25 + rand() * 0.35 }
    })

    // ---------------------------------------------------------
    // ACT 2: INSIDE THE CELL — GLOWING PARTICLE DNA DOUBLE HELIX
    // ---------------------------------------------------------
    const act2Group = new THREE.Group()
    act2Group.rotation.z = 0.28
    rootGroup.add(act2Group)

    const DNA_COUNT = 9500
    const dnaPos = new Float32Array(DNA_COUNT * 3)
    const dnaSize = new Float32Array(DNA_COUNT)
    const dnaY = new Float32Array(DNA_COUNT)
    const dnaKind = new Float32Array(DNA_COUNT)
    const H = 6.2
    const HR = 0.92
    const TURNS = Math.PI * 2 * 1.65
    const RUNGS = 18

    let di = 0
    for (let i = 0; i < 4800; i++) {
      const strand = i % 2 === 0 ? 0 : Math.PI
      const u = rand()
      const y = (u - 0.5) * H
      const th = u * TURNS + strand
      const rad = Math.pow(rand(), 1.5) * 0.16
      const a = rand() * Math.PI * 2
      dnaPos[di * 3] = Math.cos(th) * HR + Math.cos(a) * rad
      dnaPos[di * 3 + 1] = y + (rand() - 0.5) * 0.1
      dnaPos[di * 3 + 2] = Math.sin(th) * HR + Math.sin(a) * rad
      dnaSize[di] = 2.0 + rand() * 4.2
      dnaY[di] = u
      dnaKind[di] = 0
      di++
    }

    const rungCountP = 2800
    const perR = Math.floor(rungCountP / RUNGS)
    for (let r = 0; r < RUNGS; r++) {
      const u = (r + 0.5) / RUNGS
      const y = (u - 0.5) * H
      const th = u * TURNS
      const ax = Math.cos(th) * HR
      const az = Math.sin(th) * HR
      const bx = -ax
      const bz = -az
      for (let j = 0; j < perR && di < DNA_COUNT; j++) {
        const t = rand()
        dnaPos[di * 3] = ax + (bx - ax) * t + (rand() - 0.5) * 0.06
        dnaPos[di * 3 + 1] = y + (rand() - 0.5) * 0.06
        dnaPos[di * 3 + 2] = az + (bz - az) * t + (rand() - 0.5) * 0.06
        dnaSize[di] = 1.6 + rand() * 3.1
        dnaY[di] = u
        dnaKind[di] = 1
        di++
      }
    }

    while (di < DNA_COUNT) {
      const u = rand()
      const th = u * TURNS + (rand() > 0.5 ? 0 : Math.PI)
      const dist = 0.25 + rand() * 0.85
      const out = th + (rand() - 0.5) * 1.6
      dnaPos[di * 3] = Math.cos(th) * HR + Math.cos(out) * dist
      dnaPos[di * 3 + 1] = (u - 0.5) * H + (rand() - 0.5) * 0.45
      dnaPos[di * 3 + 2] = Math.sin(th) * HR + Math.sin(out) * dist
      dnaSize[di] = 1.4 + rand() * 2.8
      dnaY[di] = u
      dnaKind[di] = 2
      di++
    }

    const dnaGeo = new THREE.BufferGeometry()
    dnaGeo.setAttribute('position', new THREE.BufferAttribute(dnaPos, 3))
    dnaGeo.setAttribute('aSize', new THREE.BufferAttribute(dnaSize, 1))
    dnaGeo.setAttribute('aU', new THREE.BufferAttribute(dnaY, 1))
    dnaGeo.setAttribute('aKind', new THREE.BufferAttribute(dnaKind, 1))

    const dnaMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      },
      vertexShader: /* glsl */ `
        attribute float aSize;
        attribute float aU;
        attribute float aKind;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vU;
        varying float vKind;
        void main() {
          vec3 p = position;
          if (aKind > 1.5) {
            p += normalize(p + vec3(0.01)) * sin(uTime * 1.2 + aU * 14.0) * 0.14;
          }
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(aSize * (16.0 / max(-mv.z, 1.2)) * uPixelRatio * 0.52, 1.5, 18.0);
          vU = aU;
          vKind = aKind;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uOpacity;
        varying float vU;
        varying float vKind;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float soft = smoothstep(0.5, 0.06, d);
          vec3 cCyan   = vec3(0.30, 0.54, 0.94);
          vec3 cRose   = vec3(0.78, 0.30, 0.72);
          vec3 cViolet = vec3(0.46, 0.22, 0.92);
          vec3 col = mix(cCyan, cRose, smoothstep(0.0, 0.5, vU));
          col = mix(col, cViolet, smoothstep(0.48, 1.0, vU));
          float alpha = soft * uOpacity * (vKind > 1.5 ? 0.48 : 0.88);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    })
    const dnaPoints = new THREE.Points(dnaGeo, dnaMat)
    act2Group.add(dnaPoints)

    // ---------------------------------------------------------
    // ACT 3: MOLECULAR DIAGNOSTIC FIELD (7,200 GLSL Particles + Neural Vectors + Fluid Core)
    // ---------------------------------------------------------
    const act3Group = new THREE.Group()
    rootGroup.add(act3Group)

    // Central sculpting GLSL energy core with sharp indigo/cyan subsurface contrast
    const coreGeo = new THREE.IcosahedronGeometry(0.68, 48)
    const coreMat = new THREE.ShaderMaterial({
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
      },
      vertexShader: /* glsl */ `
        uniform float uTime;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        varying float vWave;
        void main() {
          vec3 p = normalize(position);
          float w = sin(p.x * 5.0 + uTime * 1.6) * cos(p.y * 5.0 - uTime * 1.2) * sin(p.z * 5.0 + uTime * 1.4);
          vWave = w;
          vec3 displaced = position + normal * w * 0.08;
          vNormal = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(displaced, 1.0);
          vViewPos = -mv.xyz;
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uOpacity;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        varying float vWave;
        void main() {
          vec3 N = normalize(vNormal);
          vec3 V = normalize(vViewPos);
          vec3 L = normalize(vec3(0.6, 0.8, 0.7));
          float diff = max(dot(N, L), 0.0);
          float fres = pow(1.0 - max(dot(N, V), 0.0), 2.1);
          float spec = pow(max(dot(N, normalize(L + V)), 0.0), 52.0);
          vec3 deepIndigo = vec3(0.24, 0.22, 0.56);
          vec3 elecViolet = vec3(0.52, 0.40, 0.96);
          vec3 cyanEdge   = vec3(0.60, 0.82, 1.00);
          vec3 col = mix(deepIndigo, elecViolet, smoothstep(-0.3, 0.8, vWave + diff * 0.6));
          col = mix(col, cyanEdge, fres * 0.78);
          col += vec3(1.0) * spec * 1.1;
          gl_FragColor = vec4(col, uOpacity * 0.96);
        }
      `,
    })
    const act3Core = new THREE.Mesh(coreGeo, coreMat)
    act3Group.add(act3Core)

    // 7,200 GLSL particles arranged across 3 MRI-style scan rings & Fibonacci biomarker shells
    const A3_COUNT = 7200
    const a3Pos = new Float32Array(A3_COUNT * 3)
    const a3Size = new Float32Array(A3_COUNT)
    const a3Kind = new Float32Array(A3_COUNT) // 0=shell, 1=scan ring, 2=mist
    const a3Seed = new Float32Array(A3_COUNT)
    const golden = Math.PI * (3 - Math.sqrt(5))

    let k3 = 0
    // 2 Fibonacci spherical biomarker data shells
    for (let s = 0; s < 2; s++) {
      const shellR = s === 0 ? 1.18 : 1.56
      const cnt = s === 0 ? 1600 : 1200
      for (let i = 0; i < cnt && k3 < A3_COUNT; i++) {
        const y = 1 - (i / cnt) * 2
        const rr = Math.sqrt(Math.max(0, 1 - y * y))
        const th = golden * i + s * 1.2
        a3Pos[k3 * 3] = Math.cos(th) * rr * shellR
        a3Pos[k3 * 3 + 1] = y * shellR
        a3Pos[k3 * 3 + 2] = Math.sin(th) * rr * shellR
        a3Size[k3] = 1.6 + rand() * 3.0
        a3Kind[k3] = 0
        a3Seed[k3] = rand()
        k3++
      }
    }
    // 3 tilted razor-crisp tomography particle rings
    for (let rIdx = 0; rIdx < 3; rIdx++) {
      const ringR = 1.38 + rIdx * 0.28
      const tiltX = rIdx === 0 ? 0.55 : rIdx === 1 ? -0.78 : 1.15
      const tiltZ = rIdx === 0 ? 0.2 : rIdx === 1 ? 0.6 : -0.4
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(tiltX, 0, tiltZ))
      const tv = new THREE.Vector3()
      for (let i = 0; i < 1100 && k3 < A3_COUNT; i++) {
        const th = (i / 1100) * Math.PI * 2
        const spread = (rand() - 0.5) * 0.1
        tv.set(Math.cos(th) * (ringR + spread), (rand() - 0.5) * 0.06, Math.sin(th) * (ringR + spread))
        tv.applyQuaternion(q)
        a3Pos[k3 * 3] = tv.x
        a3Pos[k3 * 3 + 1] = tv.y
        a3Pos[k3 * 3 + 2] = tv.z
        a3Size[k3] = 1.5 + rand() * 3.2
        a3Kind[k3] = 1
        a3Seed[k3] = rand()
        k3++
      }
    }
    while (k3 < A3_COUNT) {
      const rr = 1.7 + rand() * 0.9
      const th = rand() * Math.PI * 2
      const ph = Math.acos(2 * rand() - 1)
      a3Pos[k3 * 3] = rr * Math.sin(ph) * Math.cos(th)
      a3Pos[k3 * 3 + 1] = rr * Math.cos(ph)
      a3Pos[k3 * 3 + 2] = rr * Math.sin(ph) * Math.sin(th)
      a3Size[k3] = 1.2 + rand() * 2.4
      a3Kind[k3] = 2
      a3Seed[k3] = rand()
      k3++
    }

    const a3Geo = new THREE.BufferGeometry()
    a3Geo.setAttribute('position', new THREE.BufferAttribute(a3Pos, 3))
    a3Geo.setAttribute('aSize', new THREE.BufferAttribute(a3Size, 1))
    a3Geo.setAttribute('aKind', new THREE.BufferAttribute(a3Kind, 1))
    a3Geo.setAttribute('aSeed', new THREE.BufferAttribute(a3Seed, 1))

    const a3Mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      },
      vertexShader: /* glsl */ `
        attribute float aSize;
        attribute float aKind;
        attribute float aSeed;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vKind;
        varying float vPulse;
        varying float vSeed;
        void main() {
          vec3 p = position;
          float pulse = 0.5 + 0.5 * sin(uTime * 2.4 + aSeed * 18.0 + p.y * 2.8);
          p *= (1.0 + sin(uTime * 1.1 + aSeed * 6.28) * 0.025);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(aSize * (15.0 / max(-mv.z, 1.3)) * uPixelRatio * 0.52 * (0.85 + pulse * 0.35), 1.3, 16.0);
          vKind = aKind;
          vPulse = pulse;
          vSeed = aSeed;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uOpacity;
        varying float vKind;
        varying float vPulse;
        varying float vSeed;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float soft = smoothstep(0.5, 0.06, d);
          vec3 cCyan   = vec3(0.24, 0.54, 0.92);
          vec3 cViolet = vec3(0.46, 0.26, 0.92);
          vec3 cRose   = vec3(0.74, 0.32, 0.78);
          vec3 col = vKind > 0.5 && vKind < 1.5 ? mix(cCyan, cViolet, vSeed) : mix(cViolet, cRose, vSeed * 0.65);
          float alpha = soft * uOpacity * (vKind > 1.5 ? 0.34 : 0.68 + vPulse * 0.22);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    })
    const a3Points = new THREE.Points(a3Geo, a3Mat)
    act3Group.add(a3Points)

    // Delicate glowing neural connection vectors linking nearby biomarker hub points
    const hubPts: THREE.Vector3[] = []
    for (let i = 0; i < 48; i++) {
      const y = 1 - (i / 47) * 2
      const rr = Math.sqrt(Math.max(0, 1 - y * y))
      const th = golden * i
      hubPts.push(new THREE.Vector3(Math.cos(th) * rr * 1.18, y * 1.18, Math.sin(th) * rr * 1.18))
    }
    const lineVerts: number[] = []
    for (let i = 0; i < hubPts.length; i++) {
      for (let j = i + 1; j < hubPts.length; j++) {
        if (hubPts[i].distanceTo(hubPts[j]) < 0.72) {
          lineVerts.push(hubPts[i].x, hubPts[i].y, hubPts[i].z, hubPts[j].x, hubPts[j].y, hubPts[j].z)
        }
      }
    }
    const connGeo = new THREE.BufferGeometry()
    connGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineVerts, 3))
    const connMat = new THREE.LineBasicMaterial({
      color: 0x6c63d9,
      transparent: true,
      opacity: 0,
      blending: THREE.NormalBlending,
    })
    const connLines = new THREE.LineSegments(connGeo, connMat)
    act3Group.add(connLines)

    // ---------------------------------------------------------
    // ACT 4: CLARITY — IRIDESCENT SILK-PETAL HARMONY SCULPTURE + 5,200 PEARL PARTICLES
    // ---------------------------------------------------------
    const act4Group = new THREE.Group()
    rootGroup.add(act4Group)

    // Sculpted silky pearlescent harmonic resonance shell (ZERO plain boring sphere!)
    const orbGeo = new THREE.IcosahedronGeometry(1.02, 56)
    const orbMat = new THREE.ShaderMaterial({
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
      },
      vertexShader: /* glsl */ `
        uniform float uTime;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        varying float vFold;
        void main() {
          vec3 p = normalize(position);
          // Soft sculptural lotus/silk-wave harmonic ripples
          float fold = (sin(p.x * 3.8 + uTime * 0.7) * cos(p.y * 3.4 - uTime * 0.55) + sin(p.z * 4.2 + uTime * 0.6) * 0.6) * 0.085;
          vFold = fold;
          vec3 displaced = position + normal * fold;
          vNormal = normalize(normalMatrix * normalize(normal + vec3(fold * 2.0)));
          vec4 mv = modelViewMatrix * vec4(displaced, 1.0);
          vViewPos = -mv.xyz;
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uOpacity;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        varying float vFold;
        void main() {
          vec3 N = normalize(vNormal);
          vec3 V = normalize(vViewPos);
          vec3 L = normalize(vec3(0.55, 0.75, 0.78));
          float diff = max(dot(N, L), 0.0);
          float fres = pow(1.0 - max(dot(N, V), 0.0), 2.0);
          float spec = pow(max(dot(N, normalize(L + V)), 0.0), 48.0);

          vec3 pearlShadow = vec3(0.46, 0.54, 0.88);
          vec3 pearlWhite  = vec3(0.97, 0.98, 1.00);
          vec3 softViolet  = vec3(0.62, 0.44, 0.98);
          vec3 iceCyan     = vec3(0.58, 0.84, 1.00);

          vec3 base = mix(pearlShadow, pearlWhite, smoothstep(-0.08, 0.1, vFold) * 0.45 + diff * 0.55);
          vec3 irid = mix(softViolet, iceCyan, fres * 0.65 + 0.35 * sin(vFold * 18.0));
          base = mix(base, irid, fres * 0.72);
          base += vec3(1.0) * spec * 1.1;

          gl_FragColor = vec4(clamp(base, 0.0, 1.0), uOpacity);
        }
      `,
    })
    const clarityOrb = new THREE.Mesh(orbGeo, orbMat)
    act4Group.add(clarityOrb)

    // 3 Delicate translucent glass orbital ribbon rings around the harmony core
    const ribbonGeo = new THREE.TorusGeometry(1.48, 0.032, 16, 128)
    const ribbonMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uOpacity: { value: 0 },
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
        uniform float uOpacity;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          float fres = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPos))), 1.6);
          vec3 col = mix(vec3(0.56, 0.46, 0.98), vec3(0.84, 0.92, 1.0), fres);
          gl_FragColor = vec4(col, (0.35 + fres * 0.55) * uOpacity);
        }
      `,
    })
    const rib1 = new THREE.Mesh(ribbonGeo, ribbonMat)
    rib1.rotation.set(1.15, 0.3, 0.2)
    const rib2 = new THREE.Mesh(ribbonGeo, ribbonMat)
    rib2.scale.setScalar(1.14)
    rib2.rotation.set(0.65, -0.8, 0.5)
    const rib3 = new THREE.Mesh(ribbonGeo, ribbonMat)
    rib3.scale.setScalar(0.86)
    rib3.rotation.set(1.48, 0.5, -0.35)
    act4Group.add(rib1, rib2, rib3)

    // 5,200 sparkling pearl, sky-blue & soft violet dissolving aura particles matching the DNA style!
    const A4_COUNT = 5200
    const a4Pos = new Float32Array(A4_COUNT * 3)
    const a4Size = new Float32Array(A4_COUNT)
    const a4Seed = new Float32Array(A4_COUNT)
    for (let i = 0; i < A4_COUNT; i++) {
      const rr = 1.24 + Math.pow(rand(), 1.55) * 1.15
      const th = rand() * Math.PI * 2
      const ph = Math.acos(2 * rand() - 1)
      a4Pos[i * 3] = rr * Math.sin(ph) * Math.cos(th)
      a4Pos[i * 3 + 1] = rr * Math.cos(ph)
      a4Pos[i * 3 + 2] = rr * Math.sin(ph) * Math.sin(th)
      a4Size[i] = 1.4 + rand() * 3.8
      a4Seed[i] = rand()
    }
    const a4Geo = new THREE.BufferGeometry()
    a4Geo.setAttribute('position', new THREE.BufferAttribute(a4Pos, 3))
    a4Geo.setAttribute('aSize', new THREE.BufferAttribute(a4Size, 1))
    a4Geo.setAttribute('aSeed', new THREE.BufferAttribute(a4Seed, 1))
    const a4Mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      },
      vertexShader: /* glsl */ `
        attribute float aSize;
        attribute float aSeed;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vSeed;
        void main() {
          vec3 p = position;
          p += normalize(p) * sin(uTime * 0.9 + aSeed * 12.0) * 0.09;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(aSize * (15.0 / max(-mv.z, 1.4)) * uPixelRatio * 0.5, 1.3, 14.0);
          vSeed = aSeed;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uOpacity;
        varying float vSeed;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float soft = smoothstep(0.5, 0.1, d);
          vec3 cViolet = vec3(0.49, 0.36, 0.92);
          vec3 cBlue   = vec3(0.38, 0.68, 0.96);
          vec3 cRose   = vec3(0.76, 0.44, 0.88);
          vec3 col = vSeed < 0.45 ? cViolet : (vSeed < 0.8 ? cBlue : cRose);
          gl_FragColor = vec4(col, soft * uOpacity * 0.72);
        }
      `,
    })
    const a4Points = new THREE.Points(a4Geo, a4Mat)
    act4Group.add(a4Points)

    // Pointer interaction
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
        stateRef.current.dragPitch = Math.max(-0.65, Math.min(0.65, stateRef.current.dragPitch + dy * 0.009))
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
      dnaMat.uniforms.uPixelRatio.value = pr
      a3Mat.uniforms.uPixelRatio.value = pr
      a4Mat.uniforms.uPixelRatio.value = pr
    }
    const resizeObs = new ResizeObserver(onResize)
    resizeObs.observe(container)

    const startTime = performance.now()
    let lastNow = startTime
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

      const now = performance.now()
      const dt = Math.min(0.05, (now - lastNow) * 0.001)
      lastNow = now
      const t = (now - startTime) * 0.001
      const s = stateRef.current

      // Smoothly drive progress from auto-play, manual chapter jump, or scroll
      let goal = s.targetProgress
      if (s.isPlaying) {
        s.autoTime = (s.autoTime + dt) % 16
        goal = s.autoTime / 16
      } else if (s.manualProgress !== null) {
        goal = s.manualProgress
      }
      s.currentProgress += (goal - s.currentProgress) * 0.08
      const p = s.currentProgress

      // Report active stage (0..3) cleanly to React UI
      const stage = p < 0.28 ? 0 : p < 0.62 ? 1 : p < 0.86 ? 2 : 3
      if (stage !== s.lastStage) {
        s.lastStage = stage
        s.onStageChange?.(stage)
      }

      // Pointer spring & drag inertia
      s.mouseX += (s.targetMouseX - s.mouseX) * 0.06
      s.mouseY += (s.targetMouseY - s.mouseY) * 0.06
      if (!s.isDragging) {
        s.dragYaw += s.velYaw
        s.dragPitch = Math.max(-0.65, Math.min(0.65, s.dragPitch + s.velPitch))
        s.velYaw *= 0.94
        s.velPitch *= 0.94
      }

      // Smooth overlapping crossfade weights for all 4 acts
      const w1 = 1 - smoothstep(0.18, 0.34, p)
      const w2 = smoothstep(0.20, 0.35, p) * (1 - smoothstep(0.55, 0.68, p))
      const w3 = smoothstep(0.54, 0.68, p) * (1 - smoothstep(0.80, 0.92, p))
      const w4 = smoothstep(0.79, 0.92, p)

      // ACT 1: Camera zooms dramatically straight INTO the hero red blood cell!
      const diveT = smoothstep(0.0, 0.32, p)
      heroCell.scale.setScalar(1.32 + diveT * 6.8)
      heroCell.position.z = 1.35 + diveT * 3.8
      heroCell.rotation.x = 1.08 + t * 0.16 + diveT * 0.6
      heroCell.rotation.y = 0.2 + t * 0.22
      rbcMat.uniforms.uOpacity.value = w1
      act1Group.visible = w1 > 0.01

      outerCells.forEach((c) => {
        c.mesh.position.x = c.bx * (1 + diveT * 1.45)
        c.mesh.position.y = c.by + Math.sin(t * c.spd + c.phase) * 0.22
        c.mesh.rotation.x += 0.005
        c.mesh.rotation.y += 0.007
      })

      // ACT 2: Inside the cell — vibrant glowing particle DNA emerges and rotates
      dnaMat.uniforms.uTime.value = prefersReduced ? 0.4 : t
      dnaMat.uniforms.uOpacity.value = w2
      act2Group.visible = w2 > 0.01
      const dnaScale = 0.45 + smoothstep(0.2, 0.45, p) * 0.72 + smoothstep(0.5, 0.68, p) * 0.55
      act2Group.scale.setScalar(dnaScale)
      act2Group.rotation.y = (prefersReduced ? 0.3 : t * 0.42) + p * 3.8

      // ACT 3: 7,200-Particle Diagnostic Biomarker Field + Neural Vectors + Fluid Core
      act3Group.visible = w3 > 0.01
      coreMat.uniforms.uTime.value = prefersReduced ? 0.5 : t
      coreMat.uniforms.uOpacity.value = w3
      a3Mat.uniforms.uTime.value = prefersReduced ? 0.5 : t
      a3Mat.uniforms.uOpacity.value = w3
      connMat.opacity = w3 * 0.42
      const lScale = 0.62 + smoothstep(0.54, 0.74, p) * 0.44
      act3Group.scale.setScalar(lScale)
      act3Core.rotation.y = t * 0.28
      a3Points.rotation.y = t * 0.24
      a3Points.rotation.x = Math.sin(t * 0.35) * 0.14
      connLines.rotation.y = t * 0.24
      connLines.rotation.x = Math.sin(t * 0.35) * 0.14

      // ACT 4: Iridescent Silk-Petal Harmony Sculpture + Glass Ribbons + Pearl Aura Particles
      act4Group.visible = w4 > 0.01
      orbMat.uniforms.uTime.value = prefersReduced ? 0.5 : t
      orbMat.uniforms.uOpacity.value = w4
      ribbonMat.uniforms.uOpacity.value = w4
      a4Mat.uniforms.uTime.value = prefersReduced ? 0.5 : t
      a4Mat.uniforms.uOpacity.value = w4
      clarityOrb.scale.setScalar(0.76 + smoothstep(0.79, 0.96, p) * 0.34)
      clarityOrb.rotation.y = t * 0.22
      rib1.rotation.z = 0.2 + t * 0.3
      rib2.rotation.z = 0.5 - t * 0.24
      rib3.rotation.z = -0.35 + t * 0.2
      a4Points.rotation.y = -t * 0.12

      // Global subtle mouse tilt & user 360° orbit
      rootGroup.rotation.y = s.dragYaw + s.mouseX * 0.45
      rootGroup.rotation.x = s.dragPitch + s.mouseY * 0.25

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
      rbcGeo.dispose()
      rbcMat.dispose()
      dnaGeo.dispose()
      dnaMat.dispose()
      coreGeo.dispose()
      coreMat.dispose()
      a3Geo.dispose()
      a3Mat.dispose()
      connGeo.dispose()
      connMat.dispose()
      orbGeo.dispose()
      orbMat.dispose()
      ribbonGeo.dispose()
      ribbonMat.dispose()
      a4Geo.dispose()
      a4Mat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={mountRef}
      aria-label="Scroll-driven 3D microscopic movie: Blood cells to DNA to biomarker matrix to clarity"
      className={`h-full w-full cursor-grab active:cursor-grabbing touch-none ${className}`}
    />
  )
}
