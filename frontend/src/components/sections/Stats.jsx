import { useEffect, useRef, useState } from 'react'
import './Stats.css'

const ITEMS = [
  { label: 'Loads Delivered', value: 500, suffix: '+' },
  { label: 'Factories Trust', value: 100, suffix: '+' },
  { label: 'Drivers', value: 50, suffix: '+' },
]

function StatItem({ label, value, suffix }) {
  const [n, setN] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let raf
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        obs.disconnect()
        const duration = 1100
        const t0 = performance.now()
        const tick = (now) => {
          const p = Math.min(1, (now - t0) / duration)
          setN(Math.floor(value * (0.15 + 0.85 * p)))
          if (p < 1) raf = requestAnimationFrame(tick)
          else setN(value)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.25 }
    )
    obs.observe(el)
    return () => {
      obs.disconnect()
      if (raf) cancelAnimationFrame(raf)
    }
  }, [value])

  return (
    <div className="stats__item" ref={ref}>
      <p className="stats__value">
        {n}
        {suffix}
      </p>
      <p className="stats__label">{label}</p>
    </div>
  )
}

export default function Stats() {
  return (
    <section className="stats section-block">
      <div className="container stats__inner">
        {ITEMS.map((item) => (
          <StatItem key={item.label} {...item} />
        ))}
      </div>
    </section>
  )
}
