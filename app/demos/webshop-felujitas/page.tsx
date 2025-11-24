import WebshopNavigation from '@/components/WebshopNavigation'
import WebshopHero from '@/components/WebshopHero'
import WebshopProblems from '@/components/WebshopProblems'
import WebshopSolution from '@/components/WebshopSolution'
import WebshopBeforeAfter from '@/components/WebshopBeforeAfter'
import WebshopPackages from '@/components/WebshopPackages'
import WebshopTestimonials from '@/components/WebshopTestimonials'
import WebshopFAQ from '@/components/WebshopFAQ'
import WebshopContact from '@/components/WebshopContact'
import WebshopFooter from '@/components/WebshopFooter'

export default function WebshopFelujitasDemo() {
  return (
    <main className="min-h-screen bg-white">
      <div id="home">
        <WebshopNavigation />
        <WebshopHero />
      </div>
      <WebshopProblems />
      <WebshopSolution />
      <WebshopBeforeAfter />
      <WebshopPackages />
      <WebshopTestimonials />
      <WebshopFAQ />
      <WebshopContact />
      <WebshopFooter />
    </main>
  )
}

