import { useState, useEffect, useLayoutEffect, useRef } from 'react'
import { GiHamburgerMenu } from 'react-icons/gi'
import gsap from 'gsap'
import { useStore } from '../../Zustand/store'
import españa from '../assets/espana.png'
import usa from '../assets/usa.png'

const SECTION_IDS = ['hero', 'projects', 'about', 'contact']

const Navbar = () => {
  const { lang, setlang, t } = useStore()
  const [isOpen, setOpen] = useState(false)
  const navbarRef = useRef(null)
  const glowAnimRef = useRef(null)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  // ── Entry animation ──
  useLayoutEffect(() => {
    const intro = gsap.fromTo(
      navbarRef.current,
      { y: -12, opacity: 0.85 },
      { y: 0, opacity: 1, duration: 0.65, ease: 'power2.out', clearProps: 'transform' }
    )

    return () => intro.kill()
  }, [])

  // ── Scroll-based opacity & border effect ──
  useEffect(() => {
    const navbar = navbarRef.current
    if (!navbar) return

    const handleScroll = () => {
      const scrollY = window.scrollY
      const opacity = Math.min(0.95, 0.85 + scrollY * 0.0008)
      const borderColor =
        scrollY > 50
          ? 'rgba(0, 217, 255, 0.16)'
          : 'rgba(27, 49, 80, 0.65)'

      gsap.to(navbar, {
        backgroundColor: `rgba(5, 11, 24, ${opacity})`,
        borderBottomColor: borderColor,
        duration: 0.3,
        ease: 'power1.out',
        overwrite: 'auto',
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // ── Active section detection with IntersectionObserver ──
  useEffect(() => {
    const linkEls = document.querySelectorAll('.navbar-links a')
    if (!linkEls.length) return

    // Set initial active state
    const setActive = (id) => {
      linkEls.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${id}`
        link.classList.toggle('nav-link-active', isActive)
      })

      // GSAP glow on active link
      const activeLink = document.querySelector('.nav-link-active')
      if (activeLink) {
        if (glowAnimRef.current) glowAnimRef.current.kill()
        glowAnimRef.current = gsap.to(activeLink, {
          color: '#00D9FF',
          textShadow: '0 0 12px rgba(0, 217, 255, 0.35)',
          duration: 0.4,
          ease: 'power2.out',
          overwrite: 'auto',
        })
        // Dim non-active links
        linkEls.forEach((link) => {
          if (!link.classList.contains('nav-link-active')) {
            gsap.to(link, {
              color: '#A5B2C8',
              textShadow: 'none',
              duration: 0.3,
              ease: 'power2.out',
            })
          }
        })
      }
    }

    // Default to hero
    setActive('hero')

    // IntersectionObserver for each section
    const observers = SECTION_IDS.map((id) => {
      const el = document.getElementById(id)
      if (!el) return null

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActive(id)
            }
          })
        },
        { threshold: 0.3, rootMargin: '-60px 0px 0px 0px' }
      )
      observer.observe(el)
      return observer
    }).filter(Boolean)

    return () => observers.forEach((obs) => obs.disconnect())
  }, [])

  function handlerOpen() {
    setOpen(!isOpen)
  }

  return (
    <nav className="navbar" ref={navbarRef}>
      <div className="navbar-logo">
        <a href="#hero" className="brand-mark" aria-label={lang === 'es' ? 'Claudio Barlassina, inicio' : 'Claudio Barlassina, home'}>CB<span>↗</span></a>
      </div>
      <div className="navbar-lang">
        <button className="navbar-button-lang" type="button" aria-label="Español" title="Español" onClick={() => setlang('es')}>
          <img src={españa} alt="Español" />
          <span>ES</span>
        </button>
        <button className="navbar-button-lang" type="button" aria-label="English" title="English" onClick={() => setlang('en')}>
          <img src={usa} alt="English" />
          <span>EN</span>
        </button>
      </div>
      <button className="icono-hambur" type="button" onClick={handlerOpen} aria-label={isOpen ? (lang === 'es' ? 'Cerrar menú' : 'Close menu') : (lang === 'es' ? 'Abrir menú' : 'Open menu')} aria-expanded={isOpen}>
        <GiHamburgerMenu />
      </button>
      <ul className="navbar-links">
        <li><a href="#hero">{t.navbar.home}</a></li>
        <li><a href="#projects">{t.navbar.projects}</a></li>
        <li><a href="#about">{t.navbar.about}</a></li>
        <li><a href="#contact">{t.navbar.contact}</a></li>
      </ul>
      <div className={`navbar-cont-desplegable ${isOpen ? 'open' : ''}`}>
        <ul className="navbar-desplegable">
          <li><a href="#hero" onClick={() => setOpen(false)}>{t.navbar.home}</a></li>
          <li><a href="#projects" onClick={() => setOpen(false)}>{t.navbar.projects}</a></li>
          <li><a href="#about" onClick={() => setOpen(false)}>{t.navbar.about}</a></li>
          <li><a href="#contact" onClick={() => setOpen(false)}>{t.navbar.contact}</a></li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
