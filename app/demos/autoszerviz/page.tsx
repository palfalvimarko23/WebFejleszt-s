import AutoNavigation from '@/components/AutoNavigation'
import AutoHero from '@/components/AutoHero'
import AutoServices from '@/components/AutoServices'
import AutoPackages from '@/components/AutoPackages'
import AutoTrust from '@/components/AutoTrust'
import AutoTestimonials from '@/components/AutoTestimonials'
import AutoAbout from '@/components/AutoAbout'
import AutoFAQ from '@/components/AutoFAQ'
import AutoContact from '@/components/AutoContact'
import AutoFooter from '@/components/AutoFooter'

export default function AutoszervizDemo() {
  return (
    <main className="min-h-screen bg-white">
      <div id="home">
        <AutoNavigation />
        <AutoHero />
      </div>
      <AutoServices />
      <AutoPackages />
      <AutoTrust />
      <div id="velemenyek">
        <AutoTestimonials />
      </div>
      <AutoAbout />
      <AutoFAQ />
      <AutoContact />
      <AutoFooter />
    </main>
  )
}

