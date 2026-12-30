import { MotionConfig } from 'framer-motion'
import { AdventureGrid } from './components/AdventureGrid'
import { FaqSection } from './components/FaqSection'
import { FinalCta } from './components/FinalCta'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { HighlightsStrip } from './components/HighlightsStrip'
import { HowItWorks } from './components/HowItWorks'
import { Navbar } from './components/Navbar'
import { OfflineFirst } from './components/OfflineFirst'
import { ProblemSection } from './components/ProblemSection'
import { ProductShowcase } from './components/ProductShowcase'
import { SettlementFlow } from './components/SettlementFlow'
import { SharedKitty } from './components/SharedKitty'
import { SmartSplitting } from './components/SmartSplitting'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink">
        <Navbar />
        <main>
          <HeroSection />
          <HighlightsStrip />
          <ProblemSection />
          <HowItWorks />
          <SharedKitty />
          <SmartSplitting />
          <SettlementFlow />
          <OfflineFirst />
          <ProductShowcase />
          <AdventureGrid />
          <FaqSection />
          <FinalCta />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
