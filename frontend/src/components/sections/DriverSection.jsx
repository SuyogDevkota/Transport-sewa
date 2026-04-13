import { Smartphone } from 'lucide-react'
import './DriverSection.css'

const QR_SRC =
  'https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=' +
  encodeURIComponent('https://t-sewa.example/driver-app')

export default function DriverSection() {
  return (
    <section className="driver-section section-block">
      <div className="container driver-section__inner">
        <div className="driver-section__copy">
          <h2 className="section-title driver-section__title">For Drivers – Download Our Mobile App</h2>
          <p className="driver-section__text">
            Drivers use the T-Sewa mobile app to receive trip offers, navigate, and share live location with
            factories. This website is only for factory partners.
          </p>
          <p className="driver-section__note">
            Driver app available on Play Store &amp; App Store <strong>(coming soon)</strong>.
          </p>
          <button type="button" className="btn btn--secondary driver-section__btn" disabled>
            Download (demo)
          </button>
        </div>
        <div className="driver-section__qr card">
          <Smartphone className="driver-section__qr-icon" aria-hidden />
          <div className="driver-section__qr-box">
            <img src={QR_SRC} alt="Mock QR code for driver app" width={140} height={140} />
          </div>
          <p className="driver-section__qr-caption">Scan to preview (non-functional)</p>
        </div>
      </div>
    </section>
  )
}
