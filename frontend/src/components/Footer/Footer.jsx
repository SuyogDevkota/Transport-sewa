import { Link } from 'react-router-dom'
import { Code2, Mail, MessageCircle, Share2, Truck } from 'lucide-react'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__grid container">
        <div className="footer__col">
          <div className="footer__brand">
            <span className="footer__brand-icon" aria-hidden>
              <Truck size={20} />
            </span>
            <span className="footer__brand-text">T-Sewa</span>
          </div>
          <p className="footer__about">
            T-Sewa connects factories with verified truck capacity—book loads, track trips, and reduce
            broker dependency.
          </p>
        </div>
        <div className="footer__col">
          <h3 className="footer__heading">Quick Links</h3>
          <ul className="footer__list">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/register">Factory Register</Link>
            </li>
            <li>
              <Link to="/login">Factory Login</Link>
            </li>
            <li>
              <Link to="/dashboard">Dashboard</Link>
            </li>
          </ul>
        </div>
        <div className="footer__col">
          <h3 className="footer__heading">Contact</h3>
          <p className="footer__contact">hello@t-sewa.com</p>
          <p className="footer__contact">+91 1800-TS-SEWA</p>
          <div className="footer__social">
            <a href="#" className="footer__social-link" aria-label="Social">
              <Share2 size={20} />
            </a>
            <a href="#" className="footer__social-link" aria-label="Community chat">
              <MessageCircle size={20} />
            </a>
            <a href="#" className="footer__social-link" aria-label="Developer">
              <Code2 size={20} />
            </a>
            <a href="mailto:hello@t-sewa.com" className="footer__social-link" aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>© {new Date().getFullYear()} T-Sewa Logistics. All rights reserved.</span>
        </div>
      </div>
    </footer>
  )
}
