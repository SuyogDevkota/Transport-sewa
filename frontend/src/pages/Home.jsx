import Hero from '../components/sections/Hero'
import HowItWorks from '../components/sections/HowItWorks'
import WhyChooseUs from '../components/sections/WhyChooseUs'
import DriverSection from '../components/sections/DriverSection'
import Stats from '../components/sections/Stats'
import './Home.css'

/**
 * Marketing home: composes all landing sections with consistent vertical rhythm.
 */
export default function Home() {
  return (
    <div className="home">
      <Hero />
      <HowItWorks />
      <WhyChooseUs />
      <DriverSection />
      <Stats />
    </div>
  )
}
