export interface StatItem {
  value: number
  suffix: string
  label: string
}

export interface OrbitalStage {
  id: string
  label: string
  shortLabel: string
  description: string
  radiusPercent: number
  dotAngleDeg: number
}

export interface ServiceCardItem {
  id: string
  title: string
  category: string
  description: string
  visualType: 'longevity' | 'cardio' | 'therapy'
  tilt: number
  image?: string
}

export interface TimelineStep {
  id: number
  title: string
  description: string
  detail: string
}

export interface AdvantageItem {
  num: string
  badge: string
  title: string
  description: string
}

export interface JournalArticle {
  id: string
  title: string
  excerpt: string
  readTime: string
  category: string
  visualType: 'spheres' | 'rings' | 'fibers'
}

export interface DoctorProfile {
  id: string
  name: string
  role: string
  bio: string
  credentials: string
  image: string
  objectPosition?: string
}

export interface HistoryMilestone {
  year: string
  title: string
  caption: string
  image: string
  location: string
  focus: string
  reach: string
}

export const STATS: StatItem[] = [
  { value: 15, suffix: '', label: 'Years of clinical\nexcellence' },
  { value: 50, suffix: '+', label: 'Specialist physicians\n& researchers' },
  { value: 98, suffix: '%', label: 'Diagnostic clarity &\nfollow-through rate' },
  { value: 30, suffix: 'k+', label: 'Patients guided\nworldwide' },
]

export const ORBITAL_STAGES: OrbitalStage[] = [
  {
    id: 'intake',
    label: 'Patient Intake &\nBiomarkers',
    shortLabel: 'Intake',
    description:
      'Every consultation begins with a comprehensive clinical history, baseline vitals, and targeted biomarker collection.',
    radiusPercent: 98,
    dotAngleDeg: -38,
  },
  {
    id: 'processing',
    label: 'Processing\nand Analysis',
    shortLabel: 'Analysis',
    description:
      'Specimens and diagnostic imaging are evaluated in our accredited pavilion using high-resolution instrumentation.',
    radiusPercent: 80,
    dotAngleDeg: -10,
  },
  {
    id: 'synthesis',
    label: 'Clinical\nSynthesis',
    shortLabel: 'Synthesis',
    description:
      'Multi-specialty physicians correlate laboratory, imaging, and lifestyle data into one clear longitudinal portrait.',
    radiusPercent: 62,
    dotAngleDeg: 22,
  },
  {
    id: 'consultation',
    label: 'Diagnostic\nConsultation',
    shortLabel: 'Consultation',
    description:
      'Unrushed 1-on-1 conversations translate complex findings into actionable preventive care plans tailored to your life.',
    radiusPercent: 45,
    dotAngleDeg: -65,
  },
  {
    id: 'quality',
    label: 'Quality Assurance',
    shortLabel: 'Assurance',
    description:
      'Dual-physician verification ensures every recommendation meets the highest clinical governance standards.',
    radiusPercent: 28,
    dotAngleDeg: 118,
  },
  {
    id: 'support',
    label: 'Collaboration\nand Support',
    shortLabel: 'Support',
    description:
      'Year-round clinical follow-up adapts your plan as your biomarkers, goals, and life rhythm evolve.',
    radiusPercent: 14,
    dotAngleDeg: 195,
  },
]

export const CAPABILITY_ROWS = [
  {
    id: 'diagnostics',
    title: 'Unparalleled\nDiagnostics',
    description:
      'We stand at the forefront of preventive medicine, combining high-field imaging with deep clinical insight.',
  },
  {
    id: 'reach',
    title: 'Coordinated\nCare Reach',
    description:
      'Seamless continuity across internal medicine, cardiology, endocrinology, and longevity specialists under one roof.',
  },
  {
    id: 'research',
    title: 'Research\nExcellence',
    description:
      'Peer-reviewed protocols and accredited clinical pathways shaped by ongoing translational research partnerships.',
  },
]

export const SERVICES: ServiceCardItem[] = [
  {
    id: 'longevity',
    title: 'Preventive Health\nAssessments',
    category: 'Speciality',
    description:
      'Full-spectrum executive evaluations uniting metabolic mapping, organ imaging, and personalized longevity planning.',
    visualType: 'longevity',
    tilt: -4,
    image: '/images/service-longevity.jpg',
  },
  {
    id: 'cardio',
    title: 'Cardiometabolic\nScreening',
    category: 'Speciality',
    description:
      'Early vascular profiling, high-resolution lipidomics, and continuous rhythm telemetry designed to detect risk decades ahead.',
    visualType: 'cardio',
    tilt: 5,
    image: '/images/service-cardio.jpg',
  },
  {
    id: 'therapy',
    title: 'Personalized\nCare Pathways',
    category: 'Speciality',
    description:
      'Tailored therapeutic programs across sleep architecture, hormonal balance, nutrition, and restorative recovery.',
    visualType: 'therapy',
    tilt: -3,
    image: '/images/service-therapy.jpg',
  },
]

export const SCIENCE_STEPS: TimelineStep[] = [
  {
    id: 1,
    title: 'Baseline Mapping',
    description:
      'Analyzing your complete clinical baseline to identify silent risk markers and early physiologic patterns.',
    detail: '90-minute intake · 80+ core biomarkers',
  },
  {
    id: 2,
    title: 'High-Resolution Imaging',
    description:
      'Radiation-conscious MRI and vascular ultrasound protocols for crystal-clear structural and functional insight.',
    detail: '3-Tesla quiet suite · Same-day review',
  },
  {
    id: 3,
    title: 'Algorithmic Synthesis',
    description:
      'Validated analytical models correlate multi-year trends across labs, sleep, recovery, and cardiovascular load.',
    detail: 'Physician-audited longitudinal models',
  },
  {
    id: 4,
    title: 'Predictive Risk Review',
    description:
      'Evidence-based modeling highlights modifiable pathways decades before symptoms typically emerge.',
    detail: '10-year & lifetime horizon framing',
  },
  {
    id: 5,
    title: 'Precision Interventions',
    description:
      'Targeted protocols that enable calm, measurable improvements in energy, resilience, and metabolic clarity.',
    detail: 'Quarterly biomarker recalibration',
  },
  {
    id: 6,
    title: 'Continuity Care Suite',
    description:
      'Dedicated clinical navigation and serene remote consultations keep your care team close wherever you travel.',
    detail: 'Direct physician access · Year-round',
  },
]

export const ADVANTAGES: AdvantageItem[] = [
  {
    num: '01',
    badge: 'Advantages',
    title: 'Personalized\nHealth Solutions',
    description: 'Every protocol is composed around your unique biology, schedule, and long-term ambitions.',
  },
  {
    num: '02',
    badge: 'Advantages',
    title: 'Precision And\nAccuracy',
    description: 'Accredited diagnostic instruments paired with dual-specialist clinical review eliminate guesswork.',
  },
  {
    num: '03',
    badge: 'Advantages',
    title: 'Clinical\nInnovation',
    description: 'Thoughtfully adopted medical advances that prioritize human calm alongside measurable outcomes.',
  },
]

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'longevity-intro',
    title: 'Introduction to\nPreventive Longevity',
    excerpt: 'An overview of modern biomarker science and how proactive care protects healthspan.',
    readTime: '6 min read',
    category: 'Longevity',
    visualType: 'spheres',
  },
  {
    id: 'cardio-screening',
    title: 'Cardiovascular Risk\nand Early Screening',
    excerpt: 'Exploring subtle vascular shifts and the imaging tools that clarify heart resilience early.',
    readTime: '8 min read',
    category: 'Cardiology',
    visualType: 'rings',
  },
  {
    id: 'metabolic-balance',
    title: 'Metabolic Clarity\nin Daily Practice',
    excerpt: 'Translating glucose rhythm, sleep recovery, and cellular signals into sustainable routines.',
    readTime: '5 min read',
    category: 'Metabolism',
    visualType: 'fibers',
  },
]

export const TEAM_DOCTORS: DoctorProfile[] = [
  {
    id: 'clara',
    name: 'Dr. Clara Lindholm',
    role: 'Chief Medical Director',
    bio: 'As Chief Medical Director, Dr. Lindholm shapes Aurelia’s preventive protocols and oversees our multidisciplinary clinical board.',
    credentials: 'MD, PhD · Internal Medicine',
    image: '/images/history-2017.jpg',
    objectPosition: 'center 10%',
  },
  {
    id: 'priya',
    name: 'Dr. Priya Nair',
    role: 'Head of Diagnostics',
    bio: 'Dr. Nair leads Aurelia’s precision diagnostic pavilion, translating complex biomarker panels into serene, actionable guidance.',
    credentials: 'MD · Preventive Cardiology',
    image: '/images/doctor-2.jpg',
    objectPosition: 'center 12%',
  },
  {
    id: 'arjun',
    name: 'Dr. Arjun Mehta',
    role: 'Senior Imaging Specialist',
    bio: 'Specializing in non-invasive whole-body screening, Dr. Mehta bridges quiet architectural imaging with nuanced clinical reading.',
    credentials: 'MD, FACR · Diagnostic Radiology',
    image: '/images/doctor-3.jpg',
    objectPosition: 'center 8%',
  },
]

export const HISTORY_MILESTONES: HistoryMilestone[] = [
  {
    year: '2012',
    title: 'Founding Vision',
    caption: 'Aurelia Clinic opens its first serene preventive practice dedicated to unhurried, evidence-led consultations.',
    image: '/images/capabilities-molecular.jpg',
    location: 'San Francisco',
    focus: 'Preventive Core',
    reach: '450 Members',
  },
  {
    year: '2015',
    title: 'Diagnostic Expansion',
    caption: 'We introduce integrated cardiovascular and metabolic screening suites beneath one architectural roof.',
    image: '/images/service-cardio.jpg',
    location: 'Pacific Ave Suite',
    focus: 'Cardiometabolic',
    reach: '2,800 Members',
  },
  {
    year: '2017',
    title: 'Clinical Recognition',
    caption: 'Recognized nationally for diagnostic precision, dual-physician review, and calm patient experience standards.',
    image: '/images/history-2017.jpg',
    location: 'West Coast Hub',
    focus: 'Dual-Review Board',
    reach: '6,500 Members',
  },
  {
    year: '2019',
    title: 'Precision Robotics Era',
    caption: 'Aurelia integrates next-generation automated optics and quiet imaging arms across our flagship diagnostic wing.',
    image: '/images/history-2019.jpg',
    location: 'Flagship Wing',
    focus: 'Optical Telemetry',
    reach: '12,000 Members',
  },
  {
    year: '2021',
    title: 'Global Patient Network',
    caption: 'Launching our coordinated continuity suite to support international patients with seamless longitudinal care.',
    image: '/images/service-longevity.jpg',
    location: 'Global Continuity',
    focus: 'Remote Guidance',
    reach: '19,400 Members',
  },
  {
    year: '2023',
    title: 'Accredited Longevity Wing',
    caption: 'Opening our dedicated restorative and preventive longevity floor with bespoke biomarker laboratories.',
    image: '/images/history-stethoscope.jpg',
    location: 'Longevity Floor',
    focus: 'Biomarker Lab',
    reach: '26,000 Members',
  },
  {
    year: '2025',
    title: 'The Modern Pavilion',
    caption: 'Uniting human warmth, architectural calm, and next-decade clinical clarity for over 30,000 patients worldwide.',
    image: '/images/hero-sculpture.jpg',
    location: 'Modern Pavilion',
    focus: 'Whole-Life Care',
    reach: '30,000+ Members',
  },
]
