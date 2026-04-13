import { Clock, Headphones, MapPin, Wallet } from 'lucide-react'
import './WhyChooseUs.css'

const FEATURES = [
  {
    icon: Wallet,
    title: 'No Broker Middleman',
    text: 'Transparent pricing patterns help teams save up to 30% versus opaque broker chains.',
  },
  {
    icon: MapPin,
    title: 'Real-time Tracking',
    text: 'Live GPS and status updates keep your dispatch aligned with ground reality.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    text: 'Operations assistance when loads are time-sensitive or routes change mid-trip.',
  },
  {
    icon: Clock,
    title: 'Verified Drivers',
    text: 'Drivers onboarded via the T-Sewa driver app with document checks and trip history.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="why-choose section-block">
      <div className="container">
        <h2 className="section-title">Why Choose T-Sewa</h2>
        <p className="section-lead">Built for factory ops teams that need reliability, not noise.</p>
        <div className="why-choose__grid">
          {FEATURES.map((feature) => {
            const IconComponent = feature.icon
            return (
              <article key={feature.title} className="why-choose__card card">
                <div className="why-choose__icon-wrap">
                  <IconComponent className="why-choose__icon" aria-hidden />
                </div>
                <h3 className="why-choose__card-title">{feature.title}</h3>
                <p className="why-choose__card-text">{feature.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
