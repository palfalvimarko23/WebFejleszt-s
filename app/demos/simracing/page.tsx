import SimRacingNavigation from '@/components/SimRacingNavigation'
import SimRacingHero from '@/components/SimRacingHero'
import SimRacingProducts from '@/components/SimRacingProducts'
import SimRacingBrands from '@/components/SimRacingBrands'
import SimRacingBenefits from '@/components/SimRacingBenefits'
import SimRacingTestimonials from '@/components/SimRacingTestimonials'
import SimRacingFAQ from '@/components/SimRacingFAQ'
import SimRacingContact from '@/components/SimRacingContact'
import SimRacingFooter from '@/components/SimRacingFooter'

export default function SimRacingDemo() {
  return (
    <main className="min-h-screen bg-black">
      <div id="home">
        <SimRacingNavigation />
        <SimRacingHero />
      </div>
      <SimRacingProducts />
      <SimRacingBrands />
      <SimRacingBenefits />
      <SimRacingTestimonials />
      <SimRacingFAQ />
      <SimRacingContact />
      <SimRacingFooter />
    </main>
  )
}

