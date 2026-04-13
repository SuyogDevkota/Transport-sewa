import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import './Hero.css'

const HERO_IMG =
  'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=80'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden />
      <div className="hero__inner container">
        <div className="hero__copy">
          <p className="hero__eyebrow">Factory logistics · India</p>
          <h1 className="hero__title">T-Sewa – Seamless Factory Logistics</h1>
          <p className="hero__subtitle">
            Book trucks instantly, track in real-time, stop relying on brokers
          </p>
          <div className="hero__actions">
            <Link to="/register" className="btn btn--primary hero__btn">
              Register Your Factory <ArrowRight size={18} aria-hidden />
            </Link>
            <Link to="/login" className="btn btn--outline hero__btn hero__btn--ghost">
              Login
            </Link>
          </div>
        </div>
        <div className="hero__visual">
          <div className="hero__card card">
            <img src={HERO_IMG} alt="Commercial trucks at a logistics facility" className="hero__img" loading="lazy" />
            <div className="hero__caption">Visibility from gate to destination.</div>
          </div>
        </div>
      </div>
    </section>
  )
}
