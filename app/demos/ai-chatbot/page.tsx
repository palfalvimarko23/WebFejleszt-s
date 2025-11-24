import AIChatbotNavigation from '@/components/AIChatbotNavigation'
import AIChatbotHero from '@/components/AIChatbotHero'
import AIChatbotBenefits from '@/components/AIChatbotBenefits'
import AIChatbotHowItWorks from '@/components/AIChatbotHowItWorks'
import AIChatbotUseCases from '@/components/AIChatbotUseCases'
import AIChatbotPricing from '@/components/AIChatbotPricing'
import AIChatbotInteractiveChat from '@/components/AIChatbotInteractiveChat'
import AIChatbotTestimonials from '@/components/AIChatbotTestimonials'
import AIChatbotFAQ from '@/components/AIChatbotFAQ'
import AIChatbotContact from '@/components/AIChatbotContact'
import AIChatbotFooter from '@/components/AIChatbotFooter'

export default function AIChatbotPage() {
  return (
    <main className="min-h-screen bg-white">
      <div id="home">
        <AIChatbotNavigation />
        <AIChatbotHero />
      </div>
      <AIChatbotBenefits />
      <AIChatbotHowItWorks />
      <AIChatbotUseCases />
      <AIChatbotPricing />
      <AIChatbotInteractiveChat />
      <AIChatbotTestimonials />
      <AIChatbotFAQ />
      <AIChatbotContact />
      <AIChatbotFooter />
    </main>
  )
}

