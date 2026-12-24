import { BlurReveal } from '../MotionPrimitives'
import { SpotlightCard } from '../ui/SpotlightCard'

interface Story {
  name: string
  meta: string
  initials: string
  quote: string
}

const ROW_ONE: Story[] = [
  {
    name: 'Hannah Lind',
    meta: 'Preventive Assessment · SF',
    initials: 'HL',
    quote:
      'For the first time in my life, a clinic slowed down enough to connect every lab, sleep marker, and scan into one calm picture.',
  },
  {
    name: 'David Chen',
    meta: 'Cardiometabolic Screening',
    initials: 'DC',
    quote:
      'Catching early vascular shifts ten years ahead of schedule changed how I train, eat, and plan for the next decade.',
  },
  {
    name: 'Amara Okafor',
    meta: 'Longevity Program',
    initials: 'AO',
    quote:
      'The space feels closer to a quiet gallery than a hospital, yet the diagnostic rigor is sharper than anywhere I have visited.',
  },
  {
    name: 'Thomas Richter',
    meta: 'Annual Care Continuity',
    initials: 'TR',
    quote:
      'Having direct access to my physician after a seamless same-day imaging review brought real peace of mind to my whole family.',
  },
]

const ROW_TWO: Story[] = [
  {
    name: 'Sophia Moretti',
    meta: 'Metabolic Clarity Suite',
    initials: 'SM',
    quote:
      'No generic checklists or rushed ten-minute talks—just thoughtful science translated into habits I can actually keep.',
  },
  {
    name: 'Karan Patel',
    meta: 'Whole-Body Check-Up',
    initials: 'KP',
    quote:
      'Every step from intake to the final physician briefing felt orchestrated with remarkable precision and warmth.',
  },
  {
    name: 'Claire Dubois',
    meta: 'Restorative Care Plan',
    initials: 'CD',
    quote:
      'Six months into my personalized plan, my energy and recovery markers look stronger than they did in my twenties.',
  },
  {
    name: 'Noah Alvarez',
    meta: 'Executive Screening',
    initials: 'NA',
    quote:
      'Aurelia turned preventive healthcare into something proactive, clear, and genuinely effortless to stay committed to.',
  },
]

function StoryCard({ story }: { story: Story }) {
  return (
    <SpotlightCard className="w-[320px] sm:w-[370px] shrink-0 rounded-[26px] border border-[#ECEEF2] bg-[#F6F7FA] p-6 transition-colors duration-300 hover:bg-[#F1F0FF]/80 hover:border-[#DCD8FF]">
      <p className="text-[13.5px] leading-[1.6] text-[#2F3340]">
        “{story.quote}”
      </p>
      <div className="mt-6 flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white border border-[#E5E7F0] font-display text-[12px] font-medium text-[#6E63F6] shadow-xs">
          {story.initials}
        </span>
        <div>
          <p className="font-display text-[14px] font-medium text-[#0A0A0D] leading-tight">
            {story.name}
          </p>
          <p className="text-[11.5px] text-[#8B90A0]">{story.meta}</p>
        </div>
      </div>
    </SpotlightCard>
  )
}

export function PatientStoriesSection() {
  return (
    <section
      id="stories"
      className="relative w-full overflow-x-clip bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <BlurReveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8D83FF]">
              Patient Voices
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.4rem)] font-normal leading-[1.08] tracking-[-0.03em] text-[#0A0A0D]">
              Trusted by people who{' '}
              <span className="text-[#9296A3]">value clarity.</span>
            </h2>
          </BlurReveal>
          <p className="max-w-[290px] text-[13px] leading-[1.55] text-[#7D8290]">
            Real perspectives from our preventive care members. Hover any row to pause and read.
          </p>
        </div>
      </div>

      {/* Dual Opposing Infinite Marquee Rows (21st.dev Testimonials Marquee pattern) */}
      <div className="marquee-fade-mask mt-12 md:mt-14 flex flex-col gap-5">
        <div className="marquee-wrapper overflow-hidden w-full">
          <div className="animate-marquee-slow flex gap-5 pr-5">
            {[...ROW_ONE, ...ROW_ONE].map((story, idx) => (
              <StoryCard key={`r1-${story.name}-${idx}`} story={story} />
            ))}
          </div>
        </div>

        <div className="marquee-wrapper overflow-hidden w-full">
          <div className="animate-marquee-reverse flex gap-5 pr-5">
            {[...ROW_TWO, ...ROW_TWO].map((story, idx) => (
              <StoryCard key={`r2-${story.name}-${idx}`} story={story} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
