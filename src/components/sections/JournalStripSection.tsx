import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, BookOpen, Clock, X } from 'lucide-react'
import { TEAM_DOCTORS } from '../../data/clinicData'
import { BlurReveal, EDITORIAL_EASE } from '../MotionPrimitives'
import { ShimmerButton } from '../ui/ShimmerButton'

interface JournalStripSectionProps {
  onOpenAppointment: () => void
}

interface RichArticle {
  id: string
  category: 'Longevity' | 'Cardiology' | 'Metabolism'
  issue: string
  readTime: string
  title: string
  excerpt: string
  image: string
  authorIdx: number
  takeaways: string[]
  body: string
}

const ARTICLES: RichArticle[] = [
  {
    id: 'longevity-intro',
    category: 'Longevity',
    issue: 'Issue 14',
    readTime: '6 min read',
    title: 'Introduction to Preventive Longevity',
    excerpt:
      'An overview of modern biomarker science, quiet whole-body imaging, and how proactive baseline care protects long-term healthspan.',
    image: '/images/capabilities-cellular.jpg',
    authorIdx: 0,
    takeaways: [
      'Why longitudinal trends outperform single-point lab snapshots',
      'Core imaging and endothelial markers mapped at your first visit',
      'Structuring quarterly recalibrations without disrupting daily life',
    ],
    body: 'Modern longevity medicine replaces reactive guesswork with calm, longitudinal measurement. By tracking subtle shifts across metabolic, vascular, and inflammatory markers year after year, physicians intervene gently—years before symptoms surface.',
  },
  {
    id: 'cardio-screening',
    category: 'Cardiology',
    issue: 'Issue 13',
    readTime: '8 min read',
    title: 'Cardiovascular Risk and Early Screening',
    excerpt:
      'Exploring subtle vascular shifts, advanced lipidomics, and the radiation-conscious imaging tools that clarify heart resilience early.',
    image: '/images/capabilities-molecular.jpg',
    authorIdx: 1,
    takeaways: [
      'Moving beyond standard cholesterol panels with ApoB & Lp(a)',
      'Non-invasive resting telemetry and autonomic recovery profiling',
      'Translating imaging clarity into measurable lifestyle protocols',
    ],
    body: 'Cardiovascular risk builds quietly across decades. Combining high-resolution lipid analysis, quiet vascular ultrasound, and continuous heart-rate variability reveals your true arterial profile early enough to protect decades of vitality.',
  },
  {
    id: 'metabolic-balance',
    category: 'Metabolism',
    issue: 'Issue 12',
    readTime: '5 min read',
    title: 'Metabolic Clarity in Daily Practice',
    excerpt:
      'Translating glucose rhythm, sleep architecture, and cellular energy signals into calm, sustainable routines you can actually keep.',
    image: '/images/hero-sculpture.jpg',
    authorIdx: 2,
    takeaways: [
      'Reading fasting insulin and glucose variability in plain language',
      'How deep sleep recovery directly shapes daytime metabolic balance',
      'Building resilient nutrition habits guided by real physiology',
    ],
    body: 'Metabolic clarity is rarely about extremes. When physicians correlate continuous glucose rhythm, sleep staging, and micronutrient balance, the smallest sustainable shifts often produce the largest gains in daily focus and long-term resilience.',
  },
]

const CATEGORIES = ['All', 'Longevity', 'Cardiology', 'Metabolism'] as const

export function JournalStripSection({ onOpenAppointment }: JournalStripSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All')
  const [openArticle, setOpenArticle] = useState<RichArticle | null>(null)

  const visibleArticles =
    selectedCategory === 'All'
      ? ARTICLES
      : ARTICLES.filter((a) => a.category === selectedCategory)

  return (
    <section id="journal" className="relative w-full bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Header Row: Two-Tone Editorial Headline + Filter Pills & CTA */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <BlurReveal className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#7D72FF] mb-4">
              <BookOpen className="h-3.5 w-3.5" strokeWidth={1.7} />
              Clinical Insights & Monograph
            </div>
            <h2 className="font-display text-[clamp(1.85rem,3.1vw,2.75rem)] font-normal leading-[1.16] tracking-[-0.028em] text-[#0A0A0D]">
              Our{' '}
              <span className="text-[#8B7BFF]">Clinical Journal</span>{' '}
              is an invaluable resource for anyone deepening their understanding of preventive care.
            </h2>
          </BlurReveal>

          <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const isAct = selectedCategory === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-4 py-1.5 text-[11.5px] font-medium transition-all ${
                      isAct
                        ? 'bg-[#0A0A0D] text-white'
                        : 'bg-[#F4F5F8] text-[#5C6170] hover:bg-[#ECE9FF] hover:text-[#6D5DF5]'
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>

            <ShimmerButton
              type="button"
              onClick={() => setOpenArticle(ARTICLES[0])}
              variant="violet"
              className="rounded-full px-6 py-2.5 text-[10px] font-medium uppercase tracking-[0.11em]"
            >
              Read Latest Issue
            </ShimmerButton>
          </div>
        </div>

        {/* Rich 3-Column Editorial Article Grid (Replaces tiny floating circles!) */}
        <motion.div
          layout
          className="mt-12 md:mt-16 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {visibleArticles.map((article, idx) => {
              const author = TEAM_DOCTORS[article.authorIdx] ?? TEAM_DOCTORS[0]
              return (
                <motion.article
                  layout
                  key={article.id}
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.55, delay: idx * 0.06, ease: EDITORIAL_EASE }}
                  onClick={() => setOpenArticle(article)}
                  className="group flex h-full flex-col justify-between overflow-hidden rounded-[28px] border border-[#E9EBF2] bg-[#F6F7FA] p-4 transition-all duration-500 hover:-translate-y-1 hover:border-[#D6D0FF] hover:bg-white hover:shadow-[0_26px_60px_-30px_rgba(109,93,245,0.2)] cursor-pointer"
                >
                  <div>
                    {/* Large Lush Studio 3D Render Frame */}
                    <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[22px] bg-[#ECEEF3]">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute left-3.5 top-3.5 rounded-full bg-white/88 backdrop-blur-md px-3 py-1 text-[10px] font-medium uppercase tracking-[0.09em] text-[#0A0A0D]">
                        {article.category}
                      </span>
                      <span className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#8B7BFF] text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#6D5DF5]">
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                      </span>
                    </div>

                    {/* Meta + Title + Excerpt */}
                    <div className="px-2 pt-5">
                      <div className="flex items-center gap-3 text-[11px] text-[#8B90A0]">
                        <span className="tabular-nums">{article.issue}</span>
                        <span className="h-1 w-1 rounded-full bg-[#C6CAD6]" />
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {article.readTime}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-[21px] md:text-[22px] font-normal leading-[1.2] tracking-[-0.02em] text-[#0A0A0D] transition-colors group-hover:text-[#6D5DF5]">
                        {article.title}
                      </h3>

                      <p className="mt-2.5 text-[13px] leading-[1.58] text-[#666B78]">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  {/* Author Attribution Footer */}
                  <div className="mt-6 flex items-center justify-between border-t border-[#E6E8EE] px-2 pt-4">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={author.image}
                        alt={author.name}
                        className="h-8 w-8 rounded-full object-cover object-top ring-1 ring-white"
                      />
                      <div>
                        <p className="text-[12px] font-medium text-[#0A0A0D] leading-tight">
                          {author.name}
                        </p>
                        <p className="text-[10.5px] text-[#8B90A0] leading-tight">
                          {author.role}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0A0A0D] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#6D5DF5]">
                      Read <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                    </span>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Editorial Article Reader Modal */}
      <AnimatePresence>
        {openArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenArticle(null)}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-[#0A0A0D]/32 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-[680px] overflow-y-auto rounded-[32px] border border-white/85 bg-white p-5 md:p-7 shadow-2xl"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[24px] bg-[#ECEEF3]">
                <img
                  src={openArticle.image}
                  alt={openArticle.title}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setOpenArticle(null)}
                  aria-label="Close article reader"
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/92 text-[#0A0A0D] shadow-md hover:bg-[#0A0A0D] hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="px-1 pt-6">
                <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.1em] text-[#7D72FF]">
                  <span>{openArticle.category}</span>
                  <span>·</span>
                  <span>{openArticle.issue}</span>
                  <span>·</span>
                  <span>{openArticle.readTime}</span>
                </div>

                <h3 className="mt-2 font-display text-[26px] md:text-[32px] font-normal leading-[1.14] tracking-[-0.025em] text-[#0A0A0D]">
                  {openArticle.title}
                </h3>

                <p className="mt-4 text-[14.5px] leading-[1.68] text-[#3D404A]">
                  {openArticle.body}
                </p>

                <div className="mt-6 rounded-[22px] bg-[#F6F7FA] p-5">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#6E7382]">
                    Key Clinical Takeaways
                  </p>
                  <ul className="mt-3 space-y-2">
                    {openArticle.takeaways.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-[13px] text-[#2A2E39]">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7D72FF]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#ECEEF2] pt-5">
                  <div className="flex items-center gap-3">
                    <img
                      src={(TEAM_DOCTORS[openArticle.authorIdx] ?? TEAM_DOCTORS[0]).image}
                      alt={(TEAM_DOCTORS[openArticle.authorIdx] ?? TEAM_DOCTORS[0]).name}
                      className="h-10 w-10 rounded-full object-cover object-top"
                    />
                    <div>
                      <p className="text-[13px] font-medium text-[#0A0A0D]">
                        {(TEAM_DOCTORS[openArticle.authorIdx] ?? TEAM_DOCTORS[0]).name}
                      </p>
                      <p className="text-[11px] text-[#8B90A0]">
                        {(TEAM_DOCTORS[openArticle.authorIdx] ?? TEAM_DOCTORS[0]).credentials}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setOpenArticle(null)
                      onOpenAppointment()
                    }}
                    className="rounded-full bg-[#0A0A0D] px-6 py-2.5 text-[10.5px] font-medium uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#7D72FF]"
                  >
                    Discuss With Team
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
