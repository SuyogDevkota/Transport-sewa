import './HowItWorks.css'

const STEPS = [
  {
    icon: '📝',
    title: 'Factory Registers',
    text: 'Create your account and verify GSTIN so your plant is onboarded as a trusted shipper.',
  },
  {
    icon: '🚛',
    title: 'Book Truck',
    text: 'Choose truck type, pickup and drop locations, and schedule — matched to verified drivers.',
  },
  {
    icon: '📍',
    title: 'Track Live',
    text: 'Follow GPS movement and ETA from your dashboard without chasing brokers on calls.',
  },
]

export default function HowItWorks() {
  return (
    <section className="how-it-works section-block">
      <div className="container">
        <h2 className="section-title">How T-Sewa Works</h2>
        <p className="section-lead">From signup to live visibility in three clear steps.</p>
        <div className="how-it-works__grid">
          {STEPS.map((s) => (
            <article key={s.title} className="how-it-works__card card">
              <div className="how-it-works__icon" aria-hidden>
                {s.icon}
              </div>
              <h3 className="how-it-works__card-title">{s.title}</h3>
              <p className="how-it-works__card-text">{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
