import BeautyNavigation from '@/components/BeautyNavigation'
import BeautyHero from '@/components/BeautyHero'
import BeautyServices from '@/components/BeautyServices'
import BeautyTestimonials from '@/components/BeautyTestimonials'
import BeautyContact from '@/components/BeautyContact'
import BeautyFooter from '@/components/BeautyFooter'

export default function SalonDemo() {
  return (
    <main className="min-h-screen bg-white">
      <div id="home">
        <BeautyNavigation />
        <BeautyHero />
      </div>
      <BeautyServices />
      <div id="velemenyek">
        <BeautyTestimonials />
      </div>
      <BeautyContact />
      <BeautyFooter />
    </main>
  )
}

