import { useEffect, useState, type MouseEvent } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useModal } from '@/context/ModalContext'
import { useScrolled } from '@/hooks/useScrolled'
import css from './Header.module.css'

const SIGN_IN_TEXT =
  'The Sign In button works, but this page does not exist yet.'

export default function Header() {
  const { openModal } = useModal()
  const scrolled = useScrolled()
  const [menuOpen, setMenuOpen] = useState(false)

  // мобільне меню: Escape закриває, скрол body блокується
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  // клік по будь-якому посиланню/кнопці всередині меню закриває його
  const handleMenuClick = (e: MouseEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest('a, button')) setMenuOpen(false)
  }

  const signIn = () => openModal(SIGN_IN_TEXT)

  return (
    <header className={`${css.nav} ${scrolled ? css.isScrolled : ''}`} id="nav">
      <Link to="/" className={css.navLogo} aria-label="WEBLOOM — back to top">
        <img src="/logo.svg" alt="WEBLOOM" fetchPriority="high" />
      </Link>

      <nav
        className={`${css.navPill} ${menuOpen ? css.isOpen : ''}`}
        id="navMenu"
        aria-label="Main"
        onClick={handleMenuClick}
      >
        <div>
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/products">Products</NavLink>
          <Link to="/#about">About</Link>
        </div>
        <button className={css.navSigninMobile} type="button" onClick={signIn}>
          Sign In
        </button>
      </nav>

      <button
        className={`btn btnWhite ${css.navSigninDesktop}`}
        type="button"
        onClick={signIn}
      >
        Sign In
      </button>

      <button
        className={css.navBurger}
        id="burger"
        type="button"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="navMenu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <svg viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
          <use href="/sprite.svg#icon-burger" />
        </svg>
      </button>
    </header>
  )
}
