import TrainerNavigation from '@/components/TrainerNavigation'
import TrainerHero from '@/components/TrainerHero'
import TrainerPrograms from '@/components/TrainerPrograms'
import TrainerResults from '@/components/TrainerResults'
import TrainerTestimonials from '@/components/TrainerTestimonials'
import TrainerAbout from '@/components/TrainerAbout'
import TrainerFAQ from '@/components/TrainerFAQ'
import TrainerContact from '@/components/TrainerContact'
import TrainerFooter from '@/components/TrainerFooter'

export default function EdzoDemo() {
  return (
    <main className="min-h-screen bg-white">
      <div id="home">
        <TrainerNavigation />
        <TrainerHero />
      </div>
      <TrainerPrograms />
      <TrainerResults />
      <div id="velemenyek">
        <TrainerTestimonials />
      </div>
      <TrainerAbout />
      <TrainerFAQ />
      <TrainerContact />
      <TrainerFooter />
    </main>
  )
}

