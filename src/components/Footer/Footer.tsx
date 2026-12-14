import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useModal } from '@/context/ModalContext'
import { useReveal } from '@/hooks/useReveal'
import css from './Footer.module.css'

const CONTACT_TEXT = 'The Contact Us button works.'

export default function Footer() {
  const { openModal } = useModal()
  const sectionRef = useRef<HTMLElement>(null)

  useReveal(sectionRef)

  return (
    <section className={css.cta} id="contacts" ref={sectionRef}>
      <picture>
        <source media="(max-width: 767px)" srcSet="/images/footer.webp" />
        <img
          className={css.ctaBg}
          src="/images/blurred-green-hills-background.webp"
          alt="Blurred green hills background"
          loading="lazy"
        />
      </picture>

      <div className={css.ctaContent}>
        <h2 className={`${css.ctaTitle} reveal`}>
          Ready to start your personal nutrition longevity
          <img
            className="inlineImg inlineImgPill"
            src="/images/inline-moss-pill.webp"
            alt="Inline moss pill"
            loading="lazy"
          />{' '}
          journey today?
        </h2>
        <p className={`${css.ctaP} reveal`}>
          Book a short call, and our doctors and nutritionists will turn your
          blood <br /> work into a personal meal plan with regular consultations
          for you.
        </p>
        <button
          className={`btn btnWhite ${css.ctaBtn} reveal`}
          type="button"
          onClick={() => openModal(CONTACT_TEXT)}
        >
          Contact Us
        </button>
      </div>

      <footer className={`${css.footer} glass glassDark`}>
        <div className={css.footerTop}>
          <span>© 2026 WEBLOOM</span>
          <i className={css.footerLine}></i>
          <span>All rights reserved</span>
        </div>
        <nav className={css.footerNav} aria-label="Footer">
          <Link to="/">Home</Link>
          <Link to="/#about">About</Link>
          <Link to="/products">Products</Link>
          <button type="button" onClick={() => openModal(CONTACT_TEXT)}>
            Contacts
          </button>
        </nav>
        <img
          className={css.footerLogo}
          src="/logo.svg"
          alt="WEBLOOM Logo"
          loading="lazy"
        />
      </footer>
    </section>
  )
}
