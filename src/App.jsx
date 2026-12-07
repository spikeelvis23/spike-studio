import { MotionConfig } from 'framer-motion'
import { ContactProvider } from './components/ContactContext.jsx'
import { PreviewProvider } from './components/PreviewContext.jsx'
import TopBar from './components/TopBar.jsx'
import Hero from './components/Hero.jsx'
import Ticker from './components/Ticker.jsx'
import About from './components/About.jsx'
import WorkReel from './components/WorkReel.jsx'
import WorkGrid from './components/WorkGrid.jsx'
import Services from './components/Services.jsx'
import Pricing from './components/Pricing.jsx'
import MediaBand from './components/MediaBand.jsx'
import Faq from './components/Faq.jsx'
import SocialPit from './components/SocialPit.jsx'
import ContactOverlay from './components/ContactOverlay.jsx'
import SitePreview from './components/SitePreview.jsx'
import Footer from './components/Footer.jsx'

// The page, top to bottom. To move a section, move its line.
export default function App() {
  return (
    // reducedMotion="user" turns off movement for people who ask their
    // phone or computer for less motion.
    <MotionConfig reducedMotion="user">
      <ContactProvider>
        <PreviewProvider>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <TopBar />
          <main id="main">
            <Hero />
            <Ticker />
            <About />
            <WorkReel />
            <WorkGrid />
            <Services />
            <Pricing />
            <MediaBand />
            <Faq />
            <SocialPit />
          </main>
          <Footer />
          <ContactOverlay />
          <SitePreview />
        </PreviewProvider>
      </ContactProvider>
    </MotionConfig>
  )
}
