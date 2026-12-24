import { useState } from 'react'
import { Header } from './components/Header'
import { AppointmentModal } from './components/AppointmentModal'
import { HeroSection } from './components/sections/HeroSection'
import { MissionOrbitalSection } from './components/sections/MissionOrbitalSection'
import { CapabilitiesSection } from './components/sections/CapabilitiesSection'
import { ServicesStackSection } from './components/sections/ServicesStackSection'
import { ScienceTimelineSection } from './components/sections/ScienceTimelineSection'
import { AdvantagesSection } from './components/sections/AdvantagesSection'
import { FacilitiesBannerSection } from './components/sections/FacilitiesBannerSection'
import { JournalStripSection } from './components/sections/JournalStripSection'
import { TeamRevealSection } from './components/sections/TeamRevealSection'
import { HistoryTimelineSection } from './components/sections/HistoryTimelineSection'
import { PatientStoriesSection } from './components/sections/PatientStoriesSection'
import { BrandBannerSection } from './components/sections/BrandBannerSection'
import { ContactFinaleSection } from './components/sections/ContactFinaleSection'

export function App() {
  const [appointmentOpen, setAppointmentOpen] = useState(false)

  const openAppointment = () => setAppointmentOpen(true)

  return (
    <div className="min-h-screen w-full bg-white text-[#0A0A0D]">
      <Header onOpenAppointment={openAppointment} />

      <main>
        <HeroSection onOpenAppointment={openAppointment} />
        <MissionOrbitalSection />
        <CapabilitiesSection onOpenAppointment={openAppointment} />
        <ServicesStackSection onOpenAppointment={openAppointment} />
        <ScienceTimelineSection onOpenAppointment={openAppointment} />
        <AdvantagesSection onOpenAppointment={openAppointment} />
        <FacilitiesBannerSection onOpenAppointment={openAppointment} />
        <JournalStripSection onOpenAppointment={openAppointment} />
        <TeamRevealSection onOpenAppointment={openAppointment} />
        <HistoryTimelineSection onOpenAppointment={openAppointment} />
        <PatientStoriesSection />
        <BrandBannerSection />
        <ContactFinaleSection />
      </main>

      <AppointmentModal
        open={appointmentOpen}
        onClose={() => setAppointmentOpen(false)}
      />
    </div>
  )
}

export default App
